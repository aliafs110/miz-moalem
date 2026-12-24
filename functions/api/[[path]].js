// مغز هوش مصنوعی «میز کار معلم» روی Cloudflare Workers (رایگان)
// /ai  متن و JSON  ← Gemini (کلید رایگان، روی سرور) و اگر نشد Workers AI
// /stt تبدیل صدا به متن ← Gemini یا Whisper
// /yt  جستجوی واقعی یوتیوب  ·  /thumb  تصویر بندانگشتی (برای ایران)
// /img ساخت تصویر برای اینستاگرام ← FLUX (Workers AI)
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json; charset=utf-8" } });
const TEXT_MODELS = ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/meta/llama-4-scout-17b-16e-instruct"];
function cfOut(r) {
  if (!r) return "";
  if (typeof r.response === "string") return r.response;
  if (r.response && typeof r.response === "object") return JSON.stringify(r.response);
  const c = r.choices?.[0]?.message?.content;
  if (typeof c === "string") return c;
  if (Array.isArray(c)) return c.map(x => x.text || "").join("");
  if (r.result) return cfOut(r.result);
  return "";
}

async function gemini(env, parts, { system, json, temp, model }) {
  const key = env.GEMINI_API_KEY; if (!key) throw new Error("no gemini key");
  const models = model ? [model] : ["gemini-flash-latest", "gemini-flash-lite-latest"];
  let last = "";
  for (const m of models) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${key}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
        contents: [{ role: "user", parts }],
        generationConfig: { temperature: temp ?? 0.9, maxOutputTokens: 8192, ...(json ? { responseMimeType: "application/json" } : {}) }
      })
    });
    if (!r.ok) { last = `gemini ${m} ${r.status}`; continue; }
    const j = await r.json();
    const t = j.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("");
    if (t) return { text: t, by: "Gemini" };
    last = "gemini empty";
  }
  throw new Error(last);
}

async function cfText(env, { system, prompt, json, temp }) {
  let last = "";
  for (const m of TEXT_MODELS) {
    try {
      const r = await env.AI.run(m, {
        messages: [...(system ? [{ role: "system", content: system }] : []), { role: "user", content: prompt + (json ? "\n\nReturn ONLY valid JSON." : "") }],
        temperature: temp ?? 0.8, max_tokens: 4096
      });
      const t = cfOut(r);
      if (t) return { text: t, by: "Cloudflare AI" };
      last = "empty: " + JSON.stringify(r).slice(0, 200);
    } catch (e) { last = String(e.message || e); }
  }
  throw new Error(last || "cf ai failed");
}

async function ai(env, b) {
  const errs = [];
  if (env.GEMINI_API_KEY) {
    try { return await gemini(env, [{ text: b.prompt }, ...(b.images || []).slice(0, 3).map(d => ({ inline_data: { mime_type: "image/jpeg", data: String(d).split(",").pop() } }))], b); }
    catch (e) { errs.push(String(e.message)); }
  }
  if ((b.images || []).length && !env.GEMINI_API_KEY) throw new Error("image needs gemini");
  try { return await cfText(env, b); } catch (e) { errs.push(String(e.message)); }
  throw new Error(errs.join(" | "));
}

function b64(buf) { let s = ""; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); }

async function stt(env, req) {
  const buf = await req.arrayBuffer();
  const mime = (req.headers.get("Content-Type") || "audio/webm").split(";")[0];
  if (buf.byteLength < 500) throw new Error("audio too short");
  const data = b64(buf);
  if (env.GEMINI_API_KEY) {
    try {
      const r = await gemini(env, [{ text: "این فایل صوتی را دقیقاً و کامل به متن فارسی بنویس (کلمه‌های انگلیسی را به انگلیسی). فقط متن را بنویس، بدون توضیح." }, { inline_data: { mime_type: mime, data } }], { temp: 0 });
      return { text: r.text.trim(), by: "Gemini" };
    } catch (e) { }
  }
  const r = await env.AI.run("@cf/openai/whisper-large-v3-turbo", { audio: data, language: "fa" });
  return { text: (r.text || "").trim(), by: "Whisper" };
}

async function ytSearch(q, n) {
  const r = await fetch("https://www.youtube.com/results?hl=en&gl=US&sp=EgIQAQ%253D%253D&search_query=" + encodeURIComponent(q), {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", "Accept-Language": "en-US,en;q=0.9", "Cookie": "CONSENT=YES+1; SOCS=CAI" }
  });
  const h = await r.text();
  const m = h.match(/var ytInitialData = (\{.*?\});<\/script>/s) || h.match(/ytInitialData"\]\s*=\s*(\{.*?\});/s);
  if (!m) return [];
  const data = JSON.parse(m[1]); const out = [];
  const walk = o => {
    if (!o || typeof o !== "object" || out.length >= n) return;
    if (o.videoRenderer && o.videoRenderer.videoId) {
      const v = o.videoRenderer;
      out.push({ id: v.videoId, title: v.title?.runs?.map(x => x.text).join("") || "", len: v.lengthText?.simpleText || "", ch: v.ownerText?.runs?.[0]?.text || "", views: v.viewCountText?.simpleText || "" });
      return;
    }
    for (const k in o) walk(o[k]);
  };
  walk(data);
  return out;
}

export async function onRequest({ request: req, env }) {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  const url = new URL(req.url); const p = url.pathname.replace(/^\/api/, "") || "/";
  try {
    if (p === "/" || p === "/ping") return J({ ok: true, ai: !!env.AI, gemini: !!env.GEMINI_API_KEY });
    if (!env.AI) return J({ error: "Workers AI binding missing" }, 500);
    if (p === "/aitest") {
      const out = {};
      for (const m of TEXT_MODELS) {
        const t0 = Date.now();
        try { const r = await env.AI.run(m, { messages: [{ role: "user", content: "Say hello in Persian in 5 words. Return JSON {\"t\":\"...\"}" }], max_tokens: 100 }); out[m] = { ms: Date.now() - t0, type: typeof r.response, text: cfOut(r).slice(0, 200) }; }
        catch (e) { out[m] = { ms: Date.now() - t0, error: String(e.message || e) }; }
      }
      return J(out);
    }
    if (p === "/ai" && req.method === "POST") return J(await ai(env, await req.json()));
    if (p === "/stt" && req.method === "POST") return J(await stt(env, req));
    if (p === "/yt") {
      const q = url.searchParams.get("q") || ""; const n = Math.min(8, +(url.searchParams.get("n") || 4));
      return J({ items: await ytSearch(q, n) });
    }
    if (p === "/thumb") {
      const id = (url.searchParams.get("id") || "").replace(/[^\w-]/g, "");
      const r = await fetch(`https://i.ytimg.com/vi/${id}/mqdefault.jpg`, { cf: { cacheTtl: 86400 } });
      return new Response(r.body, { headers: { ...CORS, "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=604800" } });
    }
    if (p === "/img" && req.method === "POST") {
      const b = await req.json();
      const r = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", { prompt: String(b.prompt || "").slice(0, 2000), steps: 6, seed: Math.floor(Math.random() * 1e6) });
      return J({ image: "data:image/jpeg;base64," + r.image });
    }
  } catch (e) { return J({ error: String(e.message || e) }, 500); }
  return J({ error: "not found" }, 404);
}
