/* start.js — 每個遊戲的開始畫面（Gabi 12-31：「點象棋 然後選擇跟電腦 本機 連線這種 就不會那麼雜」）
   首頁 → 選玩法（→ 選強度）→ 棋盤。放在每頁最後、遊戲程式和 ui.js 之後。
   不改遊戲程式：玩法、強度都是按下「開始」才去點頁面上原本的按鈕，所以還沒按之前，上一盤不會不見。 */
(function () {
  "use strict";
  const page = (location.pathname.split("/").pop() || "").replace(/\.html$/, ""), INFO = window.BX_INFO, ICON = window.BX_ICON;
  const modeSeg = document.getElementById("modeSeg"); if (!modeSeg || !INFO[page]) return;
  const en = BX.en, T = (z, e) => en ? e : z, $ = s => document.querySelector(s), I = INFO[page];
  const st = () => { try { return S; } catch (e) { return {}; } };
  const mp = () => { try { return MP; } catch (e) { } try { return M; } catch (e) { } return null; };
  const line = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const MODES = {
    ai: [T("跟電腦玩", "Play the computer"), T("可以選強度", "Choose a difficulty"), line('<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V4M9 12v2M15 12v2M2 12v3M22 12v3"/>')],
    local: [T("同一支手機", "Share one device"), page === "lingxi" ? T("輪流偷偷輸入", "Pass it around and type in secret") : T("面對面輪流玩", "Take turns, face to face"), line('<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>')],
    online: [T("連線玩", "Play online"), T("用房號找朋友", "Invite friends with a room code"), line('<rect x="2.5" y="8" width="7" height="13" rx="2"/><rect x="14.5" y="8" width="7" height="13" rx="2"/><path d="M8 4.5a6 6 0 0 1 8 0"/>')],
    puzzle: [T("殘局挑戰", "Puzzles"), T("限定步數內將死對方", "Checkmate within the move limit"), line('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>')],
  };
  const PEOPLE = line('<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0M14 14a5.5 5.5 0 0 1 7.5 5"/>');
  // 按「開始」之前要先選的（頁面上原本的選項列）；其他細項都在 ⚙
  const OPTS = {
    xiangqi: { ai: ["sideSeg", "lvlSeg"] }, go: { all: ["sizeSeg"], ai: ["sideSeg", "lvlSeg"] }, gomoku: { all: ["ruleSeg"], ai: ["sideSeg", "lvlSeg"] }, ooxx: { all: ["varSeg"], ai: ["sideSeg", "lvlSeg"] },
    fengtd: { ai: ["lvlSeg"] }, lingxi: { local: ["countSeg", "thinkSeg"] }, rummy: { ai: ["nSeg", "lvSeg"] }, quoridor4: { local: ["humSeg", "lvSeg"] },
  }[page] || { ai: ["sideSeg", "lvlSeg"] };
  const optsOf = m => m === "online" ? (OPTS.all && page !== "gomoku" && page !== "go" ? OPTS.all : OPTS.all || []) : [...(OPTS.all || []), ...(OPTS[m] || [])];

  const box = document.createElement("div"); box.className = "st"; box.hidden = true;
  document.body.appendChild(box);
  const wrap = $(".wrap"), net = $("#netBox") || $("#onlineBox"), mark = document.createComment("net"); const cf = $("#confirm"), cmark = document.createComment("confirm"); let netHere = false, timer = 0, picks = {}, was = null;
  const n = () => { const s = st(); return Array.isArray(s.moves) ? s.moves.length : 0; };
  const inRoom = () => { const m = mp(); if (m) return !!m.code; try { if (typeof NETP !== "undefined" && NETP) return NETP.active(); } catch (e) { } return !!st().online; };
  const over = () => { const s = st(); try { if (G && G.over) return true; } catch (e) { } return !!(s.over || s.result || s.resign); };
  const playing = () => { const s = st(); return s.mode === "online" ? inRoom() : n() > 0 && !over() && s.mode !== "puzzle"; };
  const begun = () => {                                            // 連線的那一盤開始了沒（開始了就自動進棋盤）
    const m = mp();
    try {
      if (page === "rummy") return !!(m && m.code && m.start());
      if (page === "lingxi") return !!(m && m.code && m.players().length > 1);
      if (page === "quoridor4") return !!(m && m.mine && m.mine.game && !m.mine.game.lobby);
      if (page === "xiangqi") return !!(NET.game && NET.game.red && NET.game.black);
      return !!(NETP && NETP.connected());
    } catch (e) { return false; }
  };
  const yes = () => { const c = $("#confirm"); if (c && !c.hidden) $("#confirmYes").click(); };
  const hit = b => { if (b) { b.click(); yes(); } };
  const modeBtn = m => modeSeg.querySelector(`[data-mode="${m}"]`);
  const label = s => { let l = s.previousElementSibling; while (l && !l.matches(".label")) l = l.previousElementSibling; return l ? l.textContent.trim() : ""; };

  function back(html, title) {
    return `<div class="st-top"><button type="button" class="st-back" data-go="${html}">${line('<path d="M15 5l-7 7 7 7"/>')}<span>${title}</span></button>${BX.gear()}</div>`;
  }
  const row = (go, ic, a, b, cls = "") => `<button type="button" class="st-row ${cls}" data-go="${go}"><i>${ic}</i><span><b>${a}</b>${b ? `<small>${b}</small>` : ""}</span>${line('<path d="M9 5l7 7-7 7"/>')}</button>`;
  const hero = small => `<div class="st-hero${small ? " sm" : ""}">${back(small ? "first" : "home", small ? T("返回", "Back") : T("全部遊戲", "All games"))}<div class="st-id"><svg viewBox="0 0 64 64" aria-hidden="true">${ICON[I.icon]}</svg><h1>${T(I.zh, I.en)}</h1></div></div>`;

  function first() {
    putNet(false); was = null;
    const ms = [...modeSeg.querySelectorAll("button")].filter(b => !b.hidden).map(b => b.dataset.mode), order = page === "rummy" || page === "lingxi" ? ["online", "local", "ai"] : ["ai", "local", "online", "puzzle"];
    let h = hero() + `<div class="st-body"><p>${T(I.zd, I.ed)}</p>`;
    if (playing()) h += st().mode === "online" ? row("resume", MODES.online[2], T("回到房間", "Back to your room"), "", "on")
      : row("resume", line('<path d="M7 5l11 7-11 7z"/>'), T("繼續上一盤", "Continue your game"), MODES[st().mode] ? MODES[st().mode][0] : "", "on");
    h += order.filter(m => ms.includes(m)).map(m => row("m:" + m, MODES[m][2], MODES[m][0], page === "quoridor4" && m === "local" ? T("不到 4 個人可以加電腦", "Fill empty seats with computers") : page === "lingxi" && m === "online" ? T("2～4 人，用房號加入", "2–4 players, join with a room code") : MODES[m][1])).join("");
    if (page === "quoridor") h += row("four", PEOPLE, T("四個人玩", "Four players"), T("先搶到正中間就贏", "First to the center wins"));
    if (page === "quoridor4") h += row("two", PEOPLE, T("兩個人玩", "Two players"), T("先走到對面就贏", "First to the far side wins"));
    box.innerHTML = h + `</div>`; box.scrollTop = 0;
  }
  function second(m) {                                             // 選強度、先後手…；按「開始」才生效
    putNet(false); picks = {};
    let h = hero(true) + `<div class="st-body"><h2>${MODES[m][0]}</h2>`;
    for (const id of optsOf(m)) {
      const s = document.getElementById(id); if (!s) continue;
      const bs = [...s.children]; picks[id] = Math.max(0, bs.findIndex(b => b.getAttribute("aria-pressed") === "true"));
      h += `<div class="st-opt"><div class="label">${label(s)}</div><div class="st-seg n${bs.length}" data-id="${id}">${bs.map((b, i) => `<button type="button" aria-pressed="${i === picks[id]}">${b.textContent.trim()}</button>`).join("")}</div></div>`;
    }
    if (playing()) h += `<p class="st-warn">${T("開始之後，上一盤就會結束。", "Starting a new game ends your current one.")}</p>`;
    box.innerHTML = h + `<button type="button" class="btn primary st-start" data-go="start:${m}">${m === "online" ? T("下一步", "Next") : T("開始", "Start")}</button></div>`; box.scrollTop = 0;
  }
  function apply(m) {
    if (st().mode !== m) hit(modeBtn(m));
    if (m !== "online" && m !== "puzzle" && n()) hit($("#btnNew"));
    for (const id in picks) { const b = document.getElementById(id).children[picks[id]]; if (b && b.getAttribute("aria-pressed") !== "true") hit(b); }
    if (page === "quoridor4" && m === "local" && !st().started) hit($("#btnNew"));
    picks = {};
  }
  function choose(m) { if (m !== "puzzle" && optsOf(m).length || playing()) second(m); else go(m); }
  function go(m) { if (m === "online") { was = st().mode; apply(m); online(); } else { apply(m); enter(); } }
  function online() {
    box.innerHTML = hero(true) + `<div class="st-body st-on-line"><h2>${MODES.online[0]}</h2><div class="st-net"></div><button type="button" class="btn st-start" data-go="enter" hidden></button></div>`;
    putNet(true);
    const b = box.querySelector(".st-start"); let seen = false;
    clearInterval(timer);
    timer = setInterval(() => {
      const r = inRoom(); if (b.hidden === r) { b.hidden = !r; b.textContent = page === "rummy" || page === "lingxi" || page === "quoridor4" ? T("到桌上", "Go to the table") : T("先看棋盤", "Show the board"); }
      if (begun()) { if (!seen) { seen = true; enter(); } }
    }, 300);
  }
  function putNet(on) {
    clearInterval(timer);
    if (!net || on === netHere) return; netHere = on;
    if (on) { net.before(mark); box.querySelector(".st-net").append(net); if (cf) { cf.before(cmark); box.querySelector(".st-net").after(cf); } }   // 「離開房間？」的確認也要跟著過來
    else { mark.before(net); mark.remove(); if (cf) { cmark.before(cf); cmark.remove(); } }
  }
  function show() { if (!box.hidden) return; box.hidden = false; if (wrap) wrap.inert = true; document.documentElement.classList.add("st-on"); first(); }
  function enter(quiet) {
    putNet(false); box.hidden = true; box.innerHTML = ""; if (wrap) wrap.inert = false; document.documentElement.classList.remove("st-on"); scrollTo(0, 0); dispatchEvent(new Event("resize"));
    if (!quiet && !(history.state && history.state.st)) history.pushState({ st: 1 }, "");      // 手機的「上一頁」＝回到選玩法
  }
  function backFromSecond() { if (netHere && !inRoom() && was && was !== "online") { const w = was; putNet(false); hit(modeBtn(w)); } first(); }
  box.addEventListener("click", e => {
    const o = e.target.closest(".st-seg button");
    if (o) { const s = o.parentElement; [...s.children].forEach((b, i) => { b.setAttribute("aria-pressed", String(b === o)); if (b === o) picks[s.dataset.id] = i; }); return; }
    const act = e.target.closest("[data-act]");                     // 四人步步為營的按鈕是在 .wrap 上統一收的，搬過來要自己轉
    if (act) { if (!act.disabled) try { ACT[act.dataset.act](act); } catch (x) { } return; }
    const b = e.target.closest("[data-go]"); if (!b) return; const g = b.dataset.go;
    if (g === "home") location.href = home.href;
    else if (g === "first") backFromSecond();
    else if (g === "resume") { if (st().mode === "online" && !begun()) online(); else enter(); }
    else if (g === "enter") enter();
    else if (g === "four") location.href = "quoridor4.html"; else if (g === "two") location.href = "quoridor.html";
    else if (g.startsWith("m:")) choose(g.slice(2)); else if (g.startsWith("start:")) go(g.slice(6));
  });
  if (page === "quoridor4") {
    box.addEventListener("keydown", e => { if (e.target.id === "code" && e.key === "Enter") ACT.join(); });
    box.addEventListener("input", e => { if (e.target.id === "nick") { S.name = e.target.value; save(); } });
    box.addEventListener("change", e => { if (e.target.id === "nick" && M.code) { M.publish(); setTimeout(render, 400); } });
  }
  addEventListener("popstate", () => { if (history.state && history.state.st) enter(true); else show(); });
  const home = $("a.home, nav.switch a"); home.textContent = T("← 返回", "← Back"); home.dataset.raw = "";
  home.addEventListener("click", e => { e.preventDefault(); if (history.state && history.state.st) history.back(); else show(); });
  for (const s of ["#modeSeg", "#numSeg"]) { const e = $(s), g = e && e.closest(".group"); if (g) g.classList.add("st-gone"); }
  // 棋盤頁右上角的 ⚙：settings.js 看到開始畫面已經有一顆就不放，這裡補上
  if (!document.querySelector(".wrap .bx-gear")) home.closest("header, .head, .top").querySelector("a.home, nav.switch").insertAdjacentHTML("afterend", BX.gear());
  document.body.classList.add("has-st");

  const saved = () => { try { return Object.keys(sessionStorage).some(k => /room/.test(k) && k.split("-").includes(page)); } catch (e) { return false; } };
  if (new URLSearchParams(location.search).get("room") || saved() || inRoom() || (history.state && history.state.st)) return;   // 邀請連結、重新整理：直接進棋盤
  show();
})();
