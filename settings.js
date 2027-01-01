/* settings.js — 揪團小館 共用的「設定」面板＋中英文切換（2026-12-31，Gabi：「做一個可以開設定 然後可以調整成英文…不然好雜」）
   由 build_pages.py 放進每一頁的 <head>；遊戲的程式不用知道它存在。
   1. ⚙ 按鈕放在「← 全部遊戲」旁邊，打開後是這個遊戲的參數（電腦棋力、限時…）＋語言。
      BX.add([元素…])：把整塊設定搬進面板（id、事件都不變）；BX.row(元素)：在它後面放一行「目前的設定」，點了也會打開。
   2. 語言存在 localStorage "bbx-lang"。英文時載入 en.js（字典），用 MutationObserver 把畫面上的中文換掉；
      字典沒有的句子留中文，並記在 BX.miss（測試用）。使用者自己打的字放在 SKIP 裡，不會被翻。 */
(function () {
  "use strict";
  const LS = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  const en = LS.get("bbx-lang") === "en", OWN = page === "spywords" || page === "undercover" || page === "crosswire";   // 這兩個自己就有中英文
  const ZH = /[\u3400-\u9fff]/;
  document.documentElement.lang = en ? "en" : "zh-Hant";

  /* ───── 面板 ───── */
  const css = document.createElement("style");
  css.textContent = `
  .bx-gear { flex: none; width: 36px; height: 36px; padding: 0; border-radius: 50%; border: 1px solid var(--rule, #64748b); background: var(--panel, #1e293b); color: var(--ink, #e2e8f0); display: inline-grid; place-items: center; cursor: pointer; align-self: center; vertical-align: middle; }
  .bx-gear svg { width: 20px; height: 20px; }
  .bx-row { width: 100%; display: flex; align-items: center; gap: 8px; text-align: left; font: inherit; font-size: 14px; min-height: 44px; padding: 8px 12px; border-radius: 10px; border: 1px solid var(--rule); background: transparent; color: var(--ink); cursor: pointer; }
  .bx-row[hidden] { display: none; }
  .bx-row svg { width: 18px; height: 18px; flex: none; color: var(--muted); }
  .bx-row span { flex: 1; min-width: 0; line-height: 1.4; }
  .bx-row::after { content: "›"; color: var(--muted); font-size: 20px; line-height: 1; }
  .bx-gear:focus-visible, .bx-row:focus-visible, dialog.bx button:focus-visible { outline: 3px solid var(--jade, #5fb59d); outline-offset: 2px; }
  dialog.bx { box-sizing: border-box; width: min(460px, 100%); max-width: none; max-height: 88dvh; margin: auto; padding: 0; border: 1px solid var(--rule, #334155); border-radius: 16px; background: var(--panel, #1b2320); color: var(--ink, #e2e9e4); font-family: inherit; font-size: 15px; line-height: 1.5; text-align: left; overflow: auto; overscroll-behavior: contain; }
  dialog.bx::backdrop { background: rgba(0, 0, 0, .55); }
  @media (max-width: 600px) { dialog.bx { margin: auto 0 0; width: 100%; border-radius: 16px 16px 0 0; border-width: 1px 0 0; } }
  .bx-head { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; justify-content: space-between; padding: 14px 18px 10px; background: inherit; }
  .bx-head b { font-size: 19px; }
  .bx-head button { font: inherit; font-weight: 700; min-height: 40px; padding: 6px 18px; border-radius: 999px; border: 0; background: var(--jade, #2e7a67); color: var(--ground, #fff); cursor: pointer; }
  .bx-body { display: grid; gap: 18px; padding: 6px 18px calc(22px + env(safe-area-inset-bottom, 0px)); }
  .bx-slot { display: contents; }
  .bx-lab { font-size: 13px; font-weight: 700; color: var(--muted, #95a59d); margin-bottom: 6px; }
  .bx-lang { display: flex; border: 1px solid var(--rule, #334155); border-radius: 10px; overflow: hidden; }
  .bx-lang button { flex: 1; min-height: 44px; border: 0; background: transparent; color: var(--muted, #95a59d); font: inherit; cursor: pointer; }
  .bx-lang button + button { border-left: 1px solid var(--rule, #334155); }
  .bx-lang button[aria-pressed="true"] { background: var(--jade-soft, rgba(95, 181, 157, .25)); color: inherit; font-weight: 700; }
  .setbox { display: grid; gap: 14px; }
  .screen > .top h1 { font-size: clamp(24px, 7.6vw, 36px); }
  .bx-snd { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  html[lang="en"] .stamp .big, html[lang="en"] .stamp.mate .big { font-size: clamp(34px, 11vw, 72px); letter-spacing: .01em; white-space: nowrap; }
  html[lang="en"] header.top h1 { letter-spacing: 0; }
  @media (max-width: 600px) { html[lang="en"] header.top { gap: 10px; } html[lang="en"] header.top h1, html[lang="en"] body.m-lay header.top h1 { font-size: 23px; } html[lang="en"] nav.switch a, html[lang="en"] a.home { padding-inline: 11px; font-size: 13px; white-space: nowrap; } }`;
  document.head.appendChild(css);
  const GEAR = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>`;

  let dlg = null, slot = null, rowBtn = null;
  function make() {
    if (dlg) return dlg;
    dlg = document.createElement("dialog"); dlg.className = "bx"; dlg.setAttribute("aria-label", en ? "Settings" : "設定");
    dlg.innerHTML = `<div class="bx-head"><b>${en ? "Settings" : "設定"}</b><button type="button">${en ? "Done" : "完成"}</button></div>
      <div class="bx-body"><div class="bx-slot"></div><div><div class="bx-lab" data-raw>${/^(charades|undercover|spywords)$/.test(page) ? "整個網站的語言 Site language" : "語言 Language"}</div><div class="bx-lang" data-raw><button type="button" data-l="zh" aria-pressed="${!en}">中文</button><button type="button" data-l="en" aria-pressed="${en}">English</button></div></div></div>`;
    slot = dlg.querySelector(".bx-slot");
    dlg.querySelector(".bx-head button").onclick = close;
    dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
    dlg.querySelectorAll("[data-l]").forEach(b => b.onclick = () => setLang(b.dataset.l));
    document.body.appendChild(dlg);
    return dlg;
  }
  function open() { make(); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
  function close() { if (dlg && dlg.open) dlg.close(); }
  function setLang(l) {
    if ((l === "en") === en) return;
    LS.set("bbx-lang", l);
    for (const k of ["charades-set", "undercover-set", "spywords-set"]) {          // 有自己語言選項的三個：跟著換（中文＝預設的中英並列）
      let s = {}; try { s = JSON.parse(LS.get(k)) || {}; } catch (e) { }
      s.lang = l === "en" ? "en" : "both"; if (k === "undercover-set") s.v = 2;
      LS.set(k, JSON.stringify(s));
    }
    location.reload();
  }
  function add(els) { make(); els.filter(Boolean).forEach(el => slot.appendChild(el)); }
  function row(after) {
    if (rowBtn || !after) return;
    rowBtn = document.createElement("button"); rowBtn.type = "button"; rowBtn.className = "bx-row"; rowBtn.dataset.raw = "";
    rowBtn.innerHTML = GEAR + "<span></span>"; rowBtn.onclick = open; after.after(rowBtn);
    sum(); setInterval(sum, 400);
  }
  function sum() {                                    // 「電腦棋力 業餘・我執 黑」
    const out = [];
    slot.querySelectorAll(".seg").forEach(s => {
      if (s.closest("[hidden]")) return;
      let l = s.previousElementSibling; while (l && !l.matches(".label, h2")) l = l.previousElementSibling;
      const v = s.querySelector('button[aria-pressed="true"]');
      if (v) out.push((l ? l.textContent.trim().replace(/\s*[（(].*$/, "") + (en ? ": " : " ") : "") + v.textContent.trim().replace(/\s*[（(].*$/, ""));
    });
    const t = out.join(en ? " · " : "・"), sp = rowBtn.lastElementChild;
    rowBtn.hidden = !t; if (sp.textContent !== t) sp.textContent = t;
  }
  const gear = () => { const b = document.createElement("button"); b.type = "button"; b.className = "bx-gear"; b.dataset.bxOpen = ""; b.setAttribute("aria-label", en ? "Settings" : "設定"); b.innerHTML = GEAR; return b; };
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-bx-open]")) open(); });

  /* ───── 翻譯 ───── */
  const BX = window.BX = { en, open, close, add, row, gear: () => gear().outerHTML, miss: new Set(), tr: s => s };
  if (en && !OWN) document.write('<script src="en.js"><\/script>');
  const SKIP = "[data-raw], script, style, textarea, svg, .mem, .members, .rcode, .code, " + ({ charades: "#word, #sub, #rsWords span:first-child", lingxi: "#cards .card, #hist .w" }[page] || ".none");
  const PUN = { "。": ". ", "，": ", ", "、": ", ", "：": ": ", "；": "; ", "｜": " · ", "・": " · ", "（": " (", "）": ") ", "！": "! ", "？": "? ", "／": " / ", "　": "  ", "→": " → ", "＋": " + " };
  const PC = { 帥: "K", 將: "K", 仕: "A", 士: "A", 相: "E", 象: "E", 傌: "H", 馬: "H", 俥: "R", 車: "R", 炮: "C", 砲: "C", 包: "C", 兵: "P", 卒: "P" }, NU = "一二三四五六七八九", FW = "１２３４５６７８９";
  const num = c => NU.indexOf(c) + 1 || FW.indexOf(c) + 1 || +c;
  let D = null, pats = null; const cache = new Map();
  function note4(s) {                                 // 象棋棋譜 → 國際通用寫法：炮二平五 = C2=5
    const m = /^([前後中])?([帥將仕士相象傌馬俥車炮砲包兵卒])([一二三四五六七八九１-９1-9])?([進退平])([一二三四五六七八九１-９1-9])$/.exec(s);
    if (!m || !m[1] === !m[3]) return null;
    return PC[m[2]] + (m[3] ? num(m[3]) : { 前: "+", 後: "-", 中: "." }[m[1]]) + { 進: "+", 退: "-", 平: "=" }[m[4]] + num(m[5]);
  }
  function load() {
    D = window.BX_EN || {}; pats = [];
    for (const k in D) if (k.includes("{}")) pats.push([new RegExp("^" + k.split("{}").map(x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("([^。｜；：]+?)") + "$"), D[k], k.replace(/\{\}/g, "").length]);
    pats.sort((a, b) => b[2] - a[2]);
  }
  const fill = (v, a) => v.replace(/\{(\d)(?::([^}]+))?\}/g, (_, i, w) => { const x = core(a[i - 1]); return w ? `${x} ${w}${x === "1" ? "" : "s"}` : x; });
  function core(s) {
    s = s.trim(); if (!ZH.test(s) && !/[（）。，：；｜・！？]/.test(s)) return s;
    if (cache.has(s)) return cache.get(s);
    if (cache.size > 4000) cache.clear();
    const has = k => Object.prototype.hasOwnProperty.call(D, k), CN = "一二三四五六七八九十".indexOf(s) + 1;
    let r = has(s) ? D[s] : s.length === 1 && CN ? String(CN) : note4(s);
    if (r == null && s.length > 1 && /^[：，；・]/.test(s)) r = PUN[s[0]] + core(s.slice(1));
    if (r == null && has(s + "。")) r = D[s + "。"].replace(/\.$/, "");
    if (r == null && s.endsWith("。") && s.length > 1 && s.indexOf("。") === s.length - 1) r = core(s.slice(0, -1)).replace(/([^.!?…])$/, "$1.");
    if (r == null) for (const [re, v] of pats) { const m = re.exec(s); if (m) { r = fill(v, m.slice(1)); break; } }
    if (r == null) {
      for (const re of [/([。｜　])/, /([；：])/, /([，・！？／→＋])/, /(、)/, /([（）])/, /(\s+)/]) {          // 先切句子、再切小段，每一段都再查一次字典
        const ps = s.split(re).filter(x => x !== ""); if (ps.length < 2) continue;
        r = ps.map((p, i) => p in PUN ? PUN[p] : /^\s+$/.test(p) ? " " : ps[i + 1] === "。" && has(p + "。") ? D[p + "。"].replace(/\.$/, "") : core(p)).join("").replace(/ {2,}/g, " ").replace(/ ([,.;:!?)])/g, "$1").replace(/\( /g, "(").trim(); break;
      }
    }
    if (r == null) { r = s; if (ZH.test(s)) BX.miss.add(s); }
    r = r.replace(/\bYou (wins|is|has|was)\b/g, (_, w) => "You " + { wins: "win", is: "are", has: "have", was: "were" }[w]).replace(/^You to move\b/, "Your turn");
    cache.set(s, r); return r;
  }
  const tr = BX.tr = s => {
    if (!en || OWN || !s || !ZH.test(s)) return s;
    if (!D) load();
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); return m[1] + core(m[2].replace(/\s+/g, " ")) + m[3];
  };
  const ATTR = ["placeholder", "aria-label", "title"];
  const PAWN = { 紅: "R", 黃: "Y", 藍: "B", 綠: "G", 你: "Me" };                                                       // 步步為營的棋子上只放得下一個字母
  function text(n) { const v = n.nodeValue; if (!ZH.test(v)) return; const p = n.parentElement;
    if (p && p.ownerSVGElement && PAWN[v] && page.startsWith("quoridor")) { n.nodeValue = PAWN[v]; return; }
     if (!p || p.closest(SKIP)) return; const t = tr(v); if (t !== v) n.nodeValue = t; }
  function attrs(e) { for (const a of ATTR) { const v = e.getAttribute(a); if (v && ZH.test(v) && !e.closest("[data-raw]")) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
  function walk(n) {
    if (n.nodeType === 3) return text(n);
    if (n.nodeType !== 1) return;
    attrs(n); if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) return;
    for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  if (en && !OWN) {
    new MutationObserver(ms => {
      if (!window.BX_EN) return;
      for (const m of ms) {
        if (m.type === "characterData") text(m.target);
        else if (m.type === "attributes") attrs(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
    for (const f of ["fillText", "strokeText"]) {     // 畫在畫布上的字（人海衝鋒、箭雨守關）；單一個字是棋子、塔的圖案，不翻
      const o = CanvasRenderingContext2D.prototype[f];
      CanvasRenderingContext2D.prototype[f] = function (s, ...a) { return o.call(this, typeof s === "string" && s.length > 1 ? tr(s) : s, ...a); };
    }
  }

  /* ───── 每一頁要搬進面板的東西 ───── */
  document.addEventListener("DOMContentLoaded", () => {
    if (en && page === "spywords") document.title = "Secret Words";
    if (en && page === "crosswire") document.title = "Crosswire";
    const $ = s => document.querySelector(s), up = (s, p) => { const e = $(s); return e && e.closest(p); };
    if (en && !OWN) {
      document.title = tr(document.title);
      const ul = $("details.rules ul"), r = (window.BX_RULES || {})[page]; if (ul && r) ul.innerHTML = r.map(x => `<li>${x}</li>`).join("");
      walk(document.body);
      document.querySelectorAll(".name small").forEach(x => { if (x.textContent === x.previousSibling.nodeValue) x.remove(); });   // 首頁：副標跟名字翻出來一樣就不用寫兩次
    }
    if (page === "xiangqi") {
      const snd = document.createElement("div"); snd.className = "group";
      for (const [id, t] of [["#btnSound", "棋子音效"], ["#btnVoice", "絕殺語音"]]) { const d = document.createElement("div"); d.className = "bx-snd"; d.innerHTML = `<span>${t}</span>`; d.append($(id)); snd.append(d); }
      add([$("#aiOpts"), $("#localOpts"), $("#undoOpts"), $("#timeOpts"), snd]); row($("#setup"));
      $("#setup summary .label").textContent = "玩法"; $("#setup > .group .label").remove();
    } else if (page === "fengtd") { const m = up("#modeSeg", ".group"); add([$("#aiOpts"), up("#sndSeg", ".group")]); row($("#netBox") || m); }
    else if (page === "charades") add([up("#lang", "section"), $("#roundBox"), $("#ownBox")]);
    if (!$("[data-bx-open]")) {
      const h = $("a.home, nav.switch, a.back, a.pill"), g = gear();
      if (h && h.id === "homeLink") { g.className = "btn alt"; g.innerHTML = en ? "Settings" : "設定"; h.before(g); }     // 人海衝鋒、箭雨守關：放在選單裡
      else if (h) { h.after(g); if (page === "2048") g.style.cssText = "position:absolute;top:6px;right:16px"; } else { const t = $(".wrap > header"); if (t) { t.style.position = "relative"; g.style.cssText = "position:absolute;top:6px;right:0;width:44px;height:44px"; t.append(g); } }
    }
    const c = $("#confirm"); if (c) new MutationObserver(() => {       // 改設定要先確認（「會重新開始，確定？」）：關掉面板才看得到
      if (!c.hidden && dlg && dlg.open) { close(); c.scrollIntoView({ block: "nearest" }); }
    }).observe(c, { attributes: true, attributeFilter: ["hidden"] });
  });
})();
