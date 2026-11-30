/* ==================================================================
   Reading Resource Generator — Cloudflare Worker (v5)
   • Teacher app + AI generation (Workers AI binding "AI" or Claude secret)
   • Live lessons: pupils join in pairs with a room code (Durable Object "ROOMS")

   Secrets / variables (Settings → Variables and Secrets):
     STAFF_CODE            staff code needed to generate resources and start
                           live lessons (strongly recommended — set as a Secret)
     ANTHROPIC_API_KEY     optional, turns on Claude (Secret)
     WORKERS_AI_MODEL      default "@cf/openai/gpt-oss-120b"
     ANTHROPIC_MODEL       default "claude-sonnet-5-5"
     ALLOWED_EMAIL_DOMAIN  only if you put the staff pages behind Cloudflare Access
   ================================================================== */
import APP_HTML from "./app.html";
import LESSON_TEMPLATE from "./lesson-template.html";
import PUPIL_HTML from "./pupil.html";
import LIVE_HTML from "./live.html";
import IDEAS_HTML from "./ideas.html";
import QR_JS from "./vendor/qrcode.js.txt";
import COMMON_JS from "./live-common.js.txt";
import {
  SYSTEM_PROMPT, TASKS, buildTextPrompt, buildTaskPrompt, buildFullPrompt, publicCatalogue, validate
} from "./tasks.js";
import FONTS_CSS from "./fonts.css.txt";
import { buildActivities, pupilPack, revealData } from "./live-shared.js";

const DEFAULT_CF_MODEL = "@cf/openai/gpt-oss-120b";
const FALLBACK_CF_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const DEFAULT_CLAUDE_MODEL = "claude-sonnet-5-5";
const ROOM_HOURS = 12;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const GET = request.method === "GET";
    try {
      /* ---------- pages ---------- */
      if (GET && (path === "/" || path === "/index.html")) return html(APP_HTML);
      if (GET && path === "/lesson-template.html") return html(LESSON_TEMPLATE);
      if (GET && (path === "/join" || path === "/j" || path === "/pupil")) return html(PUPIL_HTML);
      if (GET && path === "/live") return html(LIVE_HTML);
      if (GET && (path === "/ideas" || path === "/ideas/" || path === "/cpd" || path === "/cpd/")) return html(IDEAS_HTML);
      if (GET && path === "/live-common.js") return new Response(COMMON_JS, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" } });
      if (GET && path === "/fonts.css") return new Response(FONTS_CSS, { headers: { "content-type": "text/css; charset=utf-8", "cache-control": "public, max-age=604800" } });
      if (GET && path === "/qr.js") return new Response(QR_JS, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "public, max-age=86400" } });

      /* ---------- pupil API (no staff code — protected by the room code) ---------- */
      if (path === "/api/live/pupil" || path === "/api/live/info") {
        const room = cleanRoom(url.searchParams.get("room"));
        if (!room) return json({ error: "That code doesn't look right." }, 400);
        if (!env.ROOMS) return json({ error: "Live lessons aren't set up on this server yet." }, 501);
        const stub = env.ROOMS.get(env.ROOMS.idFromName("room:" + room));
        const target = new URL(path === "/api/live/info" ? "https://room/info" : "https://room/ws?role=pupil");
        return stub.fetch(new Request(target, request));
      }

      /* ---------- staff API ---------- */
      if (path.startsWith("/api/")) {
        const block = checkAccess(request, env);
        if (block) return block;
      }
      if (GET && path === "/api/config") {
        return json({
          ...publicCatalogue(),
          providers: {
            cloudflare: { available: !!env.AI, model: env.WORKERS_AI_MODEL || DEFAULT_CF_MODEL, label: "Cloudflare AI (free allowance)" },
            claude: { available: !!env.ANTHROPIC_API_KEY, model: env.ANTHROPIC_MODEL || DEFAULT_CLAUDE_MODEL, label: "Claude" }
          },
          live: !!env.ROOMS,
          library: !!env.ROOMS,
          /* reading a photographed page: Claude can do it here in one click */
          vision: !!env.ANTHROPIC_API_KEY,
          staffCodeRequired: !!env.STAFF_CODE,
          user: request.headers.get("Cf-Access-Authenticated-User-Email") || null
        });
      }
      if (path === "/api/live/teacher") {
        // the teacher key (made when the room was created) is the password here
        const room = cleanRoom(url.searchParams.get("room"));
        if (!room || !env.ROOMS) return json({ error: "Room not found." }, 404);
        const stub = env.ROOMS.get(env.ROOMS.idFromName("room:" + room));
        const target = new URL("https://room/ws?role=teacher&key=" + encodeURIComponent(url.searchParams.get("key") || ""));
        return stub.fetch(new Request(target, request));
      }

      // everything below needs the staff code
      const denied = await checkStaffCode(request, env);
      if (denied) return denied;

      if (request.method === "POST" && path === "/api/check-code") return json({ ok: true });
      if (request.method === "POST" && path === "/api/generate") return await handleGenerate(request, env);
      if (request.method === "POST" && path === "/api/prompt") {
        let b; try { b = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
        return json({ prompt: buildFullPrompt(b.settings || {}, b.tasks || [], { text: b.text, lesson: b.lesson }) });
      }
      if (request.method === "POST" && path === "/api/vision") return await handleVision(request, env);
      if (request.method === "POST" && path === "/api/live/create") return await createRoom(request, env);
      if (path.startsWith("/api/library")) return await library(request, env, path);
      return new Response("Not found", { status: 404 });
    } catch (err) {
      return json({ error: friendly(err) }, 500);
    }
  }
};

/* ---------------- access ---------------- */
function checkAccess(request, env) {
  const domain = (env.ALLOWED_EMAIL_DOMAIN || "").trim().toLowerCase();
  if (!domain) return null;
  const email = (request.headers.get("Cf-Access-Authenticated-User-Email") || "").toLowerCase();
  if (email && email.endsWith("@" + domain.replace(/^@/, ""))) return null;
  return json({ error: "Please sign in with your school e-mail address to use the generator." }, 403);
}

async function checkStaffCode(request, env) {
  const want = String(env.STAFF_CODE || "").trim();
  if (!want) return null;                       // no code set → open (setup guide says to set one)
  const got = String(request.headers.get("x-staff-code") || "").trim();
  if (got && await sameText(got.toLowerCase(), want.toLowerCase())) return null;
  await new Promise(r => setTimeout(r, 700));   // slow down guessing
  return json({ error: "That staff code isn't right.", code: "STAFF_CODE" }, 401);
}
async function sameText(a, b) {
  const [x, y] = await Promise.all([sha256(a), sha256(b)]);
  return x === y;
}
async function sha256(s) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

/* ---------------- school library (saved lessons and texts) ----------------
   Kept in one Durable Object so every member of staff sees the same list. */
async function library(request, env, path) {
  if (!env.ROOMS) return json({ error: "The school library isn't set up on this server yet." }, 501);
  const stub = env.ROOMS.get(env.ROOMS.idFromName("library:main"));
  const url = new URL(request.url);
  if (request.method === "GET" && path === "/api/library") return stub.fetch("https://room/lib/list");
  if (request.method === "GET" && path === "/api/library/item") return stub.fetch("https://room/lib/item?id=" + encodeURIComponent(url.searchParams.get("id") || ""));
  if (request.method === "POST" && (path === "/api/library/save" || path === "/api/library/delete")) {
    const body = await request.text();
    if (body.length > 1_800_000) return json({ error: "This lesson is too large to save in the library — download it as a file instead." }, 413);
    return stub.fetch("https://room/lib/" + path.split("/").pop(), { method: "POST", body });
  }
  return new Response("Not found", { status: 404 });
}

/* ---------------- live rooms ---------------- */
function cleanRoom(r) { r = String(r || "").replace(/\D/g, ""); return r.length === 6 ? r : null; }

async function createRoom(request, env) {
  if (!env.ROOMS) return json({ error: "Live lessons aren't set up on this server yet — see the setup guide." }, 501);
  const text = await request.text();
  if (text.length > 1_500_000) return json({ error: "This lesson is too large to run live." }, 413);
  let body; try { body = JSON.parse(text); } catch { return json({ error: "Bad request." }, 400); }
  const pack = body && body.pack;
  if (!pack || !pack.text || !Array.isArray(pack.text.paragraphs)) return json({ error: "That isn't a lesson from the generator." }, 400);
  const key = randomKey();
  const keyHash = await sha256(key);
  const mode = body.mode === "self" ? "self" : "led";
  for (let i = 0; i < 6; i++) {
    const code = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));
    const stub = env.ROOMS.get(env.ROOMS.idFromName("room:" + code));
    const r = await stub.fetch("https://room/create", {
      method: "POST",
      body: JSON.stringify({ code, keyHash, pack, mode })
    });
    if (r.status === 409) continue;
    if (!r.ok) return json({ error: "Couldn't start the live lesson." }, 500);
    return json({ room: code, key });
  }
  return json({ error: "Couldn't find a free room code — please try again." }, 503);
}
function randomKey() {
  const b = crypto.getRandomValues(new Uint8Array(18));
  return btoa(String.fromCharCode(...b)).replace(/[+/=]/g, "").slice(0, 24);
}

/* One Durable Object per live lesson. Uses WebSocket hibernation so an
   idle classroom costs (almost) nothing. */
export class LiveRoom {
  constructor(state, env) { this.state = state; this.env = env; this.c = null; }

  async load() {
    if (this.c) return this.c;
    const m = await this.state.storage.get(["meta", "st", "pairs"]);
    this.c = { meta: m.get("meta") || null, st: m.get("st") || null, pairs: m.get("pairs") || {} };
    return this.c;
  }
  async save(...keys) {
    const c = this.c; const o = {};
    keys.forEach(k => o[k] = c[k]);
    await this.state.storage.put(o);
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/lib/")) return this.lib(request, url);
    const c = await this.load();

    if (url.pathname === "/create") {
      if (c.meta) return new Response("taken", { status: 409 });
      const { code, keyHash, pack, mode } = await request.json();
      const activities = buildActivities(pack);
      c.meta = { code, keyHash, created: Date.now(), title: (pack.text && pack.text.title) || "", year: (pack.meta && pack.meta.year) || "" };
      c.st = { mode, activity: "title", frozen: false, listen: false, talkLock: false, timerEnd: 0, reveal: {}, ended: false, seq: 0 };
      c.pairs = {};
      await this.state.storage.put({ meta: c.meta, st: c.st, pairs: c.pairs, pack, ppack: pupilPack(pack), activities });
      await this.state.storage.setAlarm(Date.now() + ROOM_HOURS * 3600 * 1000);
      return new Response("ok");
    }

    if (url.pathname === "/info") {
      if (!c.meta || c.st.ended) return json({ error: "There's no live lesson with that code. Check the code with your teacher." }, 404);
      return json({ ok: true, title: c.meta.title, year: c.meta.year });
    }

    if (url.pathname === "/ws") {
      if (request.headers.get("Upgrade") !== "websocket") return new Response("Expected a WebSocket", { status: 426 });
      if (!c.meta) return new Response("No such room", { status: 404 });
      const role = url.searchParams.get("role") === "teacher" ? "teacher" : "pupil";
      if (role === "teacher") {
        const key = url.searchParams.get("key") || "";
        if (!key || (await sha256(key)) !== c.meta.keyHash) return new Response("Forbidden", { status: 403 });
      } else if (c.st.ended) {
        return new Response("Lesson ended", { status: 410 });
      }
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.state.acceptWebSocket(server, [role]);
      server.serializeAttachment({ role, pid: null });
      if (role === "teacher") await this.sendTeacherInit(server);
      else await this.sendPupilInit(server, null);
      return new Response(null, { status: 101, webSocket: client });
    }
    return new Response("Not found", { status: 404 });
  }

  /* library mode (only used by the "library:main" object) */
  async lib(request, url) {
    const st = this.state.storage;
    const index = (await st.get("libindex")) || [];
    const op = url.pathname.slice(5);
    if (op === "list") return json({ items: index });
    if (op === "item") {
      const id = String(url.searchParams.get("id") || "").replace(/[^a-z0-9]/gi, "");
      const raw = await st.get("lib:" + id);
      if (!raw) return json({ error: "That item isn't in the library any more." }, 404);
      return new Response(raw, { headers: { "content-type": "application/json; charset=utf-8" } });
    }
    let body; try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
    if (op === "delete") {
      const id = String(body.id || "").replace(/[^a-z0-9]/gi, "");
      await st.delete("lib:" + id);
      await st.put("libindex", index.filter(m => m.id !== id));
      return json({ ok: true });
    }
    if (op === "save") {
      const pack = body.pack;
      if (!pack || !pack.text || !Array.isArray(pack.text.paragraphs)) return json({ error: "Nothing to save." }, 400);
      let id = String(body.id || "").replace(/[^a-z0-9]/gi, "");
      if (!id || !index.some(m => m.id === id)) id = randomKey().toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16);
      const raw = JSON.stringify(pack);
      const s = pack.settings || {};
      const meta = {
        id, kind: pack.kind === "text" ? "text" : "lesson",
        title: String(body.title || pack.text.title || "Untitled").slice(0, 120),
        year: String(s.year || (pack.meta && pack.meta.year) || "").slice(0, 20),
        type: String(s.type || (pack.meta && pack.meta.type) || "").slice(0, 60),
        groups: (pack.groups || pack.lessonTypes || []).slice(0, 6),
        resources: Object.keys(pack.resources || {}).length,
        by: String(body.by || "").replace(/[<>]/g, "").slice(0, 40),
        saved: Date.now(), size: raw.length
      };
      await st.put("lib:" + id, raw);
      await st.put("libindex", [meta, ...index.filter(m => m.id !== id)].slice(0, 2000));
      return json({ ok: true, item: meta });
    }
    return json({ error: "Unknown request." }, 404);
  }

  connectedPids(except) {
    const s = new Set();
    for (const ws of this.state.getWebSockets("pupil")) {
      if (ws === except) continue;
      const a = ws.deserializeAttachment(); if (a && a.pid) s.add(a.pid);
    }
    return s;
  }
  roster(except) {
    const on = this.connectedPids(except);
    return Object.entries(this.c.pairs).map(([pid, p]) => ({ pid, name: p.name, at: p.at || null, joined: p.joined, online: on.has(pid) }))
      .sort((a, b) => a.joined - b.joined);
  }
  async allAnswers() {
    const m = await this.state.storage.list({ prefix: "ans:" });
    const out = {}; for (const [k, v] of m) out[k.slice(4)] = v; return out;
  }
  async sendTeacherInit(ws) {
    const [pack, activities] = await Promise.all([this.state.storage.get("pack"), this.state.storage.get("activities")]);
    send(ws, { t: "init", meta: this.c.meta, st: this.c.st, pack, activities, roster: this.roster(), answers: await this.allAnswers() });
  }
  async sendPupilInit(ws, pid) {
    const [ppack, activities, pack] = await Promise.all([this.state.storage.get("ppack"), this.state.storage.get("activities"), this.state.storage.get("pack")]);
    const revealed = {};
    Object.keys(this.c.st.reveal || {}).forEach(a => { if (this.c.st.reveal[a]) revealed[a] = revealData(pack, a); });
    send(ws, { t: "init", meta: { title: this.c.meta.title, year: this.c.meta.year }, st: this.c.st, pack: ppack, activities, revealed });
  }
  toTeachers(msg) { for (const ws of this.state.getWebSockets("teacher")) send(ws, msg); }
  toPupils(msg) { for (const ws of this.state.getWebSockets("pupil")) send(ws, msg); }
  toPair(pid, msg) { for (const ws of this.state.getWebSockets("pupil")) { const a = ws.deserializeAttachment(); if (a && a.pid === pid) send(ws, msg); } }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== "string" || raw.length > 60000) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    const c = await this.load();
    if (!c.meta) return;
    const att = ws.deserializeAttachment() || {};

    if (m.t === "ping") return send(ws, { t: "pong" });

    if (att.role === "teacher") {
      if (m.t === "st") {
        const allowed = ["mode", "activity", "frozen", "listen", "talkLock", "timerEnd", "timerStart"];
        allowed.forEach(k => { if (k in m.st) c.st[k] = m.st[k]; });
        // what the teacher's slide is showing (reading parts, current quiz question) so pupil screens can match it
        if ("view" in m.st) { const v = m.st.view; c.st.view = v && typeof v === "object" && JSON.stringify(v).length < 30000 ? v : null; }
        c.st.seq++;
        await this.save("st");
        this.toPupils({ t: "st", st: c.st });
        this.toTeachers({ t: "st", st: c.st });
      } else if (m.t === "reveal") {
        c.st.reveal = { ...(c.st.reveal || {}), [m.act]: !!m.on };
        await this.save("st");
        const pack = await this.state.storage.get("pack");
        this.toPupils({ t: "reveal", act: m.act, on: !!m.on, data: m.on ? revealData(pack, m.act) : null });
        this.toTeachers({ t: "st", st: c.st });
      } else if (m.t === "remove" && m.pid) {
        delete c.pairs[m.pid];
        await this.save("pairs");
        await this.state.storage.delete("ans:" + m.pid);
        this.toPair(m.pid, { t: "removed" });
        this.toTeachers({ t: "roster", roster: this.roster() });
      } else if (m.t === "end") {
        c.st.ended = true; c.st.seq++;
        await this.save("st");
        this.toPupils({ t: "ended" });
        this.toTeachers({ t: "st", st: c.st });
        await this.state.storage.setAlarm(Date.now() + 2 * 3600 * 1000); // keep results 2 more hours
      }
      return;
    }

    /* pupil */
    if (m.t === "join") {
      if (c.st.ended) return send(ws, { t: "ended" });
      const pid = String(m.token || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 32);
      const name = String(m.name || "").replace(/[<>]/g, "").trim().slice(0, 30) || "Pair";
      if (pid.length < 12) return send(ws, { t: "error", error: "Please refresh the page." });
      if (!c.pairs[pid] && Object.keys(c.pairs).length >= 40) return send(ws, { t: "error", error: "This lesson is full." });
      c.pairs[pid] = { ...(c.pairs[pid] || { joined: Date.now() }), name };
      await this.save("pairs");
      ws.serializeAttachment({ role: "pupil", pid });
      const answers = (await this.state.storage.get("ans:" + pid)) || {};
      send(ws, { t: "joined", pid, name, answers });
      this.toTeachers({ t: "roster", roster: this.roster() });
      return;
    }
    if (!att.pid || !c.pairs[att.pid]) return send(ws, { t: "error", error: "Please join again." });
    if (m.t === "answer" && typeof m.act === "string") {
      if (c.st.frozen || c.st.listen || c.st.ended) return send(ws, { t: "notsaved" });
      const k = "ans:" + att.pid;
      const all = (await this.state.storage.get(k)) || {};
      all[m.act] = { ...(m.data || {}), at: Date.now() };
      await this.state.storage.put(k, all);
      this.toTeachers({ t: "answer", pid: att.pid, act: m.act, data: all[m.act] });
      send(ws, { t: "saved", act: m.act });
    } else if (m.t === "at" && typeof m.act === "string") {
      c.pairs[att.pid].at = m.act.slice(0, 40);
      await this.save("pairs");
      this.toTeachers({ t: "roster", roster: this.roster() });
    }
  }

  async webSocketClose(ws) {
    try { ws.close(); } catch {}
    const c = await this.load();
    if (c.meta) this.toTeachers({ t: "roster", roster: this.roster(ws) });
  }
  async webSocketError(ws) { return this.webSocketClose(ws); }

  async alarm() {
    for (const ws of this.state.getWebSockets()) { try { send(ws, { t: "ended" }); ws.close(1000, "Room closed"); } catch {} }
    await this.state.storage.deleteAll();
    this.c = null;
  }
}
function send(ws, obj) { try { ws.send(JSON.stringify(obj)); } catch {} }

/* ---------------- generation ---------------- */
async function handleGenerate(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
  const { task, settings = {}, text, note, previous } = body || {};
  const provider = body.provider === "claude" ? "claude" : "cloudflare";

  let prompt;
  if (task === "text") {
    prompt = buildTextPrompt(settings, { note, previous });
  } else if (TASKS[task] && !TASKS[task].local) {
    if (!text || !Array.isArray(text.paragraphs) || !text.paragraphs.length) {
      return json({ error: "Generate and approve the text first." }, 400);
    }
    prompt = buildTaskPrompt(task, settings, text, { note });
  } else {
    return json({ error: "Unknown resource." }, 400);
  }

  const maxTokens = task === "text" ? 6000 : (TASKS[task].maxTokens || 3500);
  let lastErr = null;
  let messages = [{ role: "user", content: prompt }];

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const raw = await callModel(provider, env, messages, maxTokens, attempt);
      const data = parseJSON(raw);
      if (data && validate(task, data)) {
        return json({ data, provider, model: modelName(provider, env, attempt) });
      }
      lastErr = new Error("The AI reply was not in the expected format.");
      messages = [
        { role: "user", content: prompt },
        { role: "assistant", content: String(raw).slice(0, 6000) },
        { role: "user", content: "That reply was not valid JSON in the required shape. Reply again with ONLY the JSON object in exactly the shape requested." }
      ];
    } catch (err) {
      lastErr = err;
      if (err && err.fatal) break;
    }
  }
  return json({ error: friendly(lastErr) }, 502);
}

function modelName(provider, env, attempt) {
  if (provider === "claude") return env.ANTHROPIC_MODEL || DEFAULT_CLAUDE_MODEL;
  return env.WORKERS_AI_MODEL || DEFAULT_CF_MODEL;
}

async function callModel(provider, env, messages, maxTokens) {
  if (provider === "claude") return callClaude(env, messages, maxTokens);
  return callWorkersAI(env, messages, maxTokens);
}

async function callClaude(env, messages, maxTokens) {
  if (!env.ANTHROPIC_API_KEY) {
    const e = new Error("Claude is not set up yet — add the ANTHROPIC_API_KEY secret to the Worker."); e.fatal = true; throw e;
  }
  const payload = {
    model: env.ANTHROPIC_MODEL || DEFAULT_CLAUDE_MODEL,
    max_tokens: Math.max(maxTokens, 4000),
    temperature: 0.7,
    system: SYSTEM_PROMPT,
    messages
  };
  const send = () => fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify(payload)
  });
  let res = await send();
  let data = await res.json().catch(() => ({}));
  if (res.status === 400 && /temperature/i.test(JSON.stringify(data))) {
    delete payload.temperature;               // some models don't accept it
    res = await send();
    data = await res.json().catch(() => ({}));
  }
  if (!res.ok) {
    const msg = (data && data.error && data.error.message) || res.statusText;
    const e = new Error(`Claude error (${res.status}): ${msg}`);
    if (res.status === 401 || res.status === 403 || res.status === 400) e.fatal = true;
    throw e;
  }
  return (data.content || []).filter(b => b.type === "text").map(b => b.text).join("");
}

/* ==================================================================
   READING A PHOTOGRAPHED PAGE
   The teacher scans or photographs pages from a book; Claude reads them
   back as plain text. Only the text comes back — no commentary — so it
   can drop straight into the normal pipeline for checking.
   ================================================================== */
const VISION_PROMPT = [
  "These images are consecutive pages of a text a primary school teacher wants to use in a reading lesson.",
  "Transcribe the body text exactly as it is printed, in reading order, across all the pages given.",
  "Rules:",
  "- Reproduce the wording, spelling and punctuation exactly as printed. Do not correct, modernise, summarise, shorten or rewrite anything.",
  "- Keep paragraph breaks. Separate paragraphs with a blank line.",
  "- Put a chapter title or subheading on its own line, starting with \"## \".",
  "- Join a word split by a hyphen across a line break back into one word, and do not keep the line breaks inside a paragraph.",
  "- If the text is verse (a poem, a song or a playscript), keep every line exactly as printed, each on its own line, and leave a blank line between stanzas.",
  "- Leave out page numbers, running heads, footnotes and image captions.",
  "- For a word you genuinely cannot read, write [?].",
  "- If the pages continue from one to the next mid-sentence, join them up.",
  "Reply with the transcribed text and nothing else: no introduction, no notes, no code fences."
].join("\n");

async function handleVision(request, env) {
  if (!env.ANTHROPIC_API_KEY) {
    return json({ error: "Reading a photo here needs Claude. Add the ANTHROPIC_API_KEY secret, or use the on-device reader, or your own AI." }, 501);
  }
  let b; try { b = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
  const imgs = Array.isArray(b.images) ? b.images.slice(0, 8) : [];
  if (!imgs.length) return json({ error: "No pages were sent." }, 400);

  const content = [];
  for (const raw of imgs) {
    const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(raw || ""));
    if (!m) return json({ error: "One of the pages wasn't a readable image." }, 400);
    if (m[2].length > 7_000_000) return json({ error: "One of the pages is too big. Try photographing it again, a little further away." }, 413);
    content.push({ type: "image", source: { type: "base64", media_type: m[1], data: m[2] } });
  }
  content.push({ type: "text", text: VISION_PROMPT });

  try {
    const payload = {
      model: env.ANTHROPIC_MODEL || DEFAULT_CLAUDE_MODEL,
      max_tokens: 8000,
      system: "You transcribe printed pages accurately and completely. You never summarise, correct or rewrite what is printed.",
      messages: [{ role: "user", content }]
    };
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = (data && data.error && data.error.message) || res.statusText;
      return json({ error: `Claude couldn't read the pages (${res.status}): ${msg}` }, 502);
    }
    const text = (data.content || []).filter(x => x.type === "text").map(x => x.text).join("").trim();
    if (!text) return json({ error: "Nothing came back. Try a clearer photo." }, 502);
    return json({ text });
  } catch (e) {
    return json({ error: "Couldn't reach Claude: " + (e.message || e) }, 502);
  }
}

async function callWorkersAI(env, messages, maxTokens) {
  if (!env.AI) {
    const e = new Error("Cloudflare AI is not set up yet — add a Workers AI binding called AI to the Worker."); e.fatal = true; throw e;
  }
  const model = env.WORKERS_AI_MODEL || DEFAULT_CF_MODEL;
  const input = {
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    max_tokens: Math.max(maxTokens, 4000) + 2000, // room for the model's reasoning
    temperature: 0.7
  };
  let out;
  try {
    out = await env.AI.run(model, input);
  } catch (err) {
    // If the chosen model isn't available, fall back once to Llama 3.3
    if (model !== FALLBACK_CF_MODEL && /model|not found|unknown/i.test(String(err && err.message))) {
      out = await env.AI.run(FALLBACK_CF_MODEL, { ...input, max_tokens: Math.min(input.max_tokens, 8000) });
    } else throw err;
  }
  return extractText(out);
}

/* Workers AI models return a few different shapes — handle them all */
function extractText(out) {
  if (out == null) return "";
  if (typeof out === "string") return out;
  if (typeof out.response === "string") return out.response;
  if (out.response && typeof out.response === "object") return JSON.stringify(out.response);
  if (Array.isArray(out.choices) && out.choices[0]) {
    const c = out.choices[0];
    if (c.message && typeof c.message.content === "string") return c.message.content;
    if (typeof c.text === "string") return c.text;
  }
  if (typeof out.output_text === "string") return out.output_text;
  if (Array.isArray(out.output)) {
    const parts = [];
    for (const item of out.output) {
      if (item && item.type === "message" && Array.isArray(item.content)) {
        for (const c of item.content) if (typeof c.text === "string") parts.push(c.text);
      }
    }
    if (parts.length) return parts.join("");
  }
  if (out.result) return extractText(out.result);
  return JSON.stringify(out);
}

/* Pull the first JSON object out of a reply, tolerating fences and chatter */
function parseJSON(raw) {
  if (raw == null) return null;
  let s = String(raw).trim();
  s = s.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
  try { return JSON.parse(s); } catch {}
  const start = s.indexOf("{");
  if (start < 0) return null;
  let depth = 0, inStr = false, esc = false;
  for (let i = start; i < s.length; i++) {
    const ch = s[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) {
        const chunk = s.slice(start, i + 1);
        try { return JSON.parse(chunk); } catch {
          try { return JSON.parse(chunk.replace(/,\s*([}\]])/g, "$1")); } catch { return null; }
        }
      }
    }
  }
  return null;
}

function friendly(err) {
  const m = String((err && err.message) || err || "Something went wrong.");
  if (/neuron|daily|quota|4006|capacity|rate limit|429/i.test(m)) {
    return "Cloudflare's free AI allowance for today may be used up (it resets at midnight UTC). Try again later or switch to Claude. (" + m.slice(0, 160) + ")";
  }
  return m.slice(0, 400);
}

function html(body) {
  return new Response(body, {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }
  });
}
function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}
