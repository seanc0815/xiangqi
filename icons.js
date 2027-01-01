/* icons.js — 首頁和開始畫面共用的圖示、名稱、一句話說明 */
(function () {
const W = "#e1bd84", G = "#5b3c1c";
const ICON = {
  xiangqi: `<rect width="64" height="64" fill="${W}"/><g stroke="${G}" stroke-width="1.4"><path d="M8 14H56M8 32H56M8 50H56M14 8V56M32 8V56M50 8V56"/></g><circle cx="32" cy="32" r="13" fill="#f7ecd2" stroke="#8c6a3b" stroke-width="2"/><text x="32" y="38" font-size="17" text-anchor="middle" fill="#b0261d" font-weight="900" font-family="serif">帥</text>`,
  go: `<rect width="64" height="64" fill="${W}"/><g stroke="${G}" stroke-width="1"><path d="M8 8H56M8 20H56M8 32H56M8 44H56M8 56H56M8 8V56M20 8V56M32 8V56M44 8V56M56 8V56"/></g><circle cx="20" cy="20" r="6" fill="#111"/><circle cx="32" cy="20" r="6" fill="#f4f2ec" stroke="#888"/><circle cx="32" cy="32" r="6" fill="#111"/><circle cx="44" cy="44" r="6" fill="#f4f2ec" stroke="#888"/>`,
  gomoku: `<rect width="64" height="64" fill="${W}"/><g stroke="${G}" stroke-width=".8"><path d="M4 12H60M4 22H60M4 32H60M4 42H60M4 52H60M12 4V60M22 4V60M32 4V60M42 4V60M52 4V60"/></g>${[12, 22, 32, 42, 52].map(v => `<circle cx="${v}" cy="${v}" r="4.4" fill="#111"/>`).join("")}<circle cx="22" cy="42" r="4.4" fill="#f4f2ec" stroke="#888"/>`,
  darkchess: `<rect width="64" height="64" fill="#3f5b49"/><g fill="#1f2d25"><rect x="6" y="6" width="24" height="24" rx="12"/><rect x="34" y="34" width="24" height="24" rx="12"/></g><circle cx="46" cy="18" r="12" fill="#f7ecd2" stroke="#8c6a3b" stroke-width="2"/><text x="46" y="23.5" font-size="14" text-anchor="middle" fill="#b0261d" font-weight="900" font-family="serif">炮</text><circle cx="18" cy="46" r="12" fill="#f7ecd2" stroke="#8c6a3b" stroke-width="2"/><text x="18" y="51.5" font-size="14" text-anchor="middle" fill="#1b1d1c" font-weight="900" font-family="serif">將</text>`,
  chess: `<rect width="64" height="64" fill="#e8dcc4"/>${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => (r + c) % 2 ? `<rect x="${c * 16}" y="${r * 16}" width="16" height="16" fill="#9a7650"/>` : "").join("")).join("")}<text x="32" y="44" font-size="34" text-anchor="middle" fill="#111" stroke="#f3ead6" stroke-width="1.2">♞</text>`,
  othello: `<rect width="64" height="64" fill="#2f7a4f"/><g stroke="#1d4f33" stroke-width="1"><path d="M16 4V60M32 4V60M48 4V60M4 16H60M4 32H60M4 48H60"/></g><circle cx="24" cy="24" r="6.5" fill="#f4f2ec"/><circle cx="40" cy="24" r="6.5" fill="#111"/><circle cx="24" cy="40" r="6.5" fill="#111"/><circle cx="40" cy="40" r="6.5" fill="#f4f2ec"/>`,
  checkers: `<rect width="64" height="64" fill="${W}"/>${[[32, 10], [27, 18], [37, 18], [22, 26], [32, 26], [42, 26], [17, 34], [27, 34], [37, 34], [47, 34], [22, 42], [32, 42], [42, 42], [27, 50], [37, 50], [32, 58]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${i < 3 ? "#b0261d" : i > 12 ? "#2e5fa8" : "#5b3c1c55"}"/>`).join("")}`,
  lingxi: `<rect width="64" height="64" fill="var(--panel)"/><rect x="6" y="14" width="24" height="16" rx="6" fill="none" stroke="#b0261d" stroke-width="3"/><rect x="34" y="34" width="24" height="16" rx="6" fill="none" stroke="#2e5fa8" stroke-width="3"/><path d="M18 30L24 38M46 34L40 26" stroke="var(--muted)" stroke-width="2.4" stroke-linecap="round"/><path d="M32 22c-3-4-9-2-8 3 1 4 8 8 8 8s7-4 8-8c1-5-5-7-8-3z" fill="#b8860b"/>`,
  ooxx: `<rect width="64" height="64" fill="var(--panel)"/><g stroke="var(--muted)" stroke-width="2.4" stroke-linecap="round"><path d="M24 10V54M40 10V54M10 24H54M10 40H54"/></g><g stroke="#b0261d" stroke-width="3" stroke-linecap="round"><path d="M12 12L20 20M20 12L12 20M44 44L52 52M52 44L44 52"/></g><circle cx="32" cy="32" r="5" fill="none" stroke="#2e5fa8" stroke-width="3"/><circle cx="48" cy="16" r="5" fill="none" stroke="#2e5fa8" stroke-width="3"/>`,
  connect4: `<rect width="64" height="64" rx="6" fill="#2e5fa8"/>${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => `<circle cx="${9 + c * 11.5}" cy="${12 + r * 13}" r="4.6" fill="${r === 3 && c < 4 ? "#e8b923" : r === 2 && c === 1 ? "#b0261d" : r === 3 && c === 4 ? "#b0261d" : "#dfe7f2"}"/>`).join("")).join("")}`,
  quoridor: `<rect width="64" height="64" fill="#d9c39a"/>${[0,1,2,3,4].map(r=>[0,1,2,3,4].map(c=>`<rect x="${3+c*12.4}" y="${3+r*12.4}" width="9.5" height="9.5" rx="1.5" fill="#c4a874"/>`).join("")).join("")}<rect x="14" y="26.5" width="22" height="3" rx="1" fill="#6b3f1d"/><rect x="38.5" y="14" width="3" height="22" rx="1" fill="#6b3f1d"/><circle cx="32" cy="57.5" r="4.6" fill="#b0261d"/><circle cx="32" cy="8" r="4.6" fill="#2e5fa8"/>`,
  g2048: `<rect width="64" height="64" fill="#bbada0"/><rect x="6" y="6" width="24" height="24" rx="3" fill="#eee4da"/><rect x="34" y="6" width="24" height="24" rx="3" fill="#f2b179"/><rect x="6" y="34" width="24" height="24" rx="3" fill="#cdc1b4"/><rect x="34" y="34" width="24" height="24" rx="3" fill="#edc22e"/>`,
  crowdrun: `<rect width="64" height="64" fill="#9aa9b8"/><path d="M22 0H42L58 64H6Z" fill="#b4c1cd"/><rect x="18" y="14" width="13" height="9" rx="2" fill="#3b82f6"/><rect x="33" y="14" width="13" height="9" rx="2" fill="#ef4444"/><circle cx="32" cy="7" r="4.5" fill="#4c1d95"/>${[[26,40],[32,38],[38,40],[23,47],[29,45],[35,45],[41,47],[26,53],[32,52],[38,53],[20,55],[44,55]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#2563eb"/>`).join("")}`,
  crosswire: `<rect width="64" height="64" fill="#0d3b37"/><g fill="none" stroke-linecap="round" stroke-width="3.4"><path d="M6 22h9l5-11 8 22 6-15 3 4h21" stroke="#ff8a7a"/><path d="M6 45h12l5-9 7 19 7-16 4 6h17" stroke="#8fc0ff"/></g><circle cx="45" cy="33" r="12" fill="none" stroke="#ffd37a" stroke-width="3.4"/><path d="M54 42l7 8" stroke="#ffd37a" stroke-width="4.5" stroke-linecap="round"/>`,
  spywords: `<rect width="64" height="64" fill="var(--panel)"/><g stroke="var(--panel)" stroke-width="2"><rect x="6" y="10" width="17" height="14" rx="3" fill="#b0261d"/><rect x="24" y="10" width="17" height="14" rx="3" fill="#b39f79"/><rect x="42" y="10" width="17" height="14" rx="3" fill="#22599f"/><rect x="6" y="26" width="17" height="14" rx="3" fill="#22599f"/><rect x="24" y="26" width="17" height="14" rx="3" fill="#15191a"/><rect x="42" y="26" width="17" height="14" rx="3" fill="#b0261d"/><rect x="6" y="42" width="17" height="14" rx="3" fill="#b39f79"/><rect x="24" y="42" width="17" height="14" rx="3" fill="#b0261d"/><rect x="42" y="42" width="17" height="14" rx="3" fill="#22599f"/></g>`,
  undercover: `<rect width="64" height="64" fill="var(--panel)"/><g fill="#2e5fa8"><circle cx="14" cy="24" r="7"/><path d="M3 52a11 15 0 0 1 22 0Z"/><circle cx="50" cy="24" r="7"/><path d="M39 52a11 15 0 0 1 22 0Z"/></g><g fill="#b0261d"><circle cx="32" cy="24" r="9"/><path d="M18 58a14 20 0 0 1 28 0Z"/><path d="M20 19H44L38 8H26Z"/></g><path d="M25 25H39" stroke="#111" stroke-width="5" stroke-linecap="round"/>`,
  charades: `<rect width="64" height="64" fill="var(--panel)"/><circle cx="32" cy="14" r="7" fill="#b0261d"/><path d="M32 24V42M32 28L14 16M32 28L50 34M32 42L20 58M32 42L46 57" fill="none" stroke="#b0261d" stroke-width="5" stroke-linecap="round"/><text x="54" y="22" font-size="18" text-anchor="middle" fill="#2e5fa8" font-weight="900" font-family="Arial">?</text>`,
  arrowrain: `<rect width="64" height="64" fill="#9aa9b8"/><path d="M20 0H44L60 64H4Z" fill="#b4c1cd"/>${[[24,10],[30,8],[36,10],[42,12],[27,17],[33,15],[39,18],[30,23],[36,22]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#dc2626"/>`).join("")}<g stroke="#fef3c7" stroke-width="2" stroke-linecap="round"><path d="M28 44V34M32 42V31M36 44V34"/></g><circle cx="32" cy="54" r="5" fill="#2563eb"/><path d="M24 50Q32 40 40 50" fill="none" stroke="#78350f" stroke-width="2.5"/>`,
  rummy: `<rect width="64" height="64" fill="#2f6b55"/>${[[6,"#c0392b","7"],[22,"#1f5fae","7"],[38,"#1b1d1c","7"]].map(([x,c,t])=>`<rect x="${x}" y="10" width="15" height="21" rx="2.5" fill="#fbf6e9"/><text x="${x+7.5}" y="26" font-size="13" text-anchor="middle" fill="${c}" font-weight="900" font-family="Arial">${t}</text>`).join("")}${[[14,"3"],[30,"4"],[46,"5"]].map(([x,t])=>`<rect x="${x-7}" y="35" width="15" height="21" rx="2.5" fill="#fbf6e9"/><text x="${x+.5}" y="51" font-size="13" text-anchor="middle" fill="#d98200" font-weight="900" font-family="Arial">${t}</text>`).join("")}`,
  fengtd: `<rect width="64" height="64" fill="#18221d"/><path d="M14 4 V24 H50 V40 H14 V60" fill="none" stroke="#5e4b36" stroke-width="9" stroke-linejoin="round"/><rect x="26" y="9" width="12" height="12" rx="3" fill="#0f1512" stroke="#8fd17f" stroke-width="2"/><rect x="34" y="45" width="12" height="12" rx="3" fill="#0f1512" stroke="#eea153" stroke-width="2"/><circle cx="14" cy="11" r="3.4" fill="#e0574b"/><circle cx="43" cy="24" r="3.4" fill="#f0e6cc"/><path d="M32 15 L43 24" stroke="#8fd17f" stroke-width="1.6"/>`,
};
window.BX_ICON = ICON;
window.BX_INFO = {
 "xiangqi": {
  "icon": "xiangqi",
  "zh": "象棋",
  "en": "Chinese Chess",
  "zd": "把對方的將帥將死就贏。",
  "ed": "Checkmate the enemy general to win.",
  "band": "#e1bd84",
  "dark": 0
 },
 "go": {
  "icon": "go",
  "zh": "圍棋",
  "en": "Go",
  "zd": "圍住比較多地盤的人贏。",
  "ed": "Surround more territory than your opponent.",
  "band": "#e1bd84",
  "dark": 0
 },
 "darkchess": {
  "icon": "darkchess",
  "zh": "暗棋",
  "en": "Banqi",
  "zd": "棋子全部蓋著，翻開才知道是什麼。",
  "ed": "All the pieces start face down. Flip them to see what you get.",
  "band": "#3f5b49",
  "dark": 1
 },
 "gomoku": {
  "icon": "gomoku",
  "zh": "五子棋",
  "en": "Gomoku",
  "zd": "先連成五顆就贏。",
  "ed": "First to get five in a row wins.",
  "band": "#e1bd84",
  "dark": 0
 },
 "chess": {
  "icon": "chess",
  "zh": "西洋棋",
  "en": "Chess",
  "zd": "把對方的國王將死就贏。",
  "ed": "Checkmate the enemy king to win.",
  "band": "#e8dcc4",
  "dark": 0
 },
 "othello": {
  "icon": "othello",
  "zh": "黑白棋",
  "en": "Reversi",
  "zd": "夾住對方就翻面，最後子多的贏。",
  "ed": "Trap discs to flip them. Most discs at the end wins.",
  "band": "#2f7a4f",
  "dark": 1
 },
 "checkers": {
  "icon": "checkers",
  "zh": "跳棋",
  "en": "Chinese Checkers",
  "zd": "先把棋子全部走到對面就贏。",
  "ed": "Move all your pieces to the opposite corner first to win.",
  "band": "#e1bd84",
  "dark": 0
 },
 "connect4": {
  "icon": "connect4",
  "zh": "四子棋",
  "en": "Four in a Row",
  "zd": "棋子從上面往下掉，先連成四顆就贏。",
  "ed": "Drop your discs and line up four before they do.",
  "band": "#2e5fa8",
  "dark": 1
 },
 "quoridor": {
  "icon": "quoridor",
  "zh": "步步為營",
  "en": "Walls & Pawns",
  "zd": "先走到對面就贏，可以放牆擋路。",
  "ed": "Reach the far side first. Place walls to slow your opponent down.",
  "band": "#d9c39a",
  "dark": 0
 },
 "quoridor4": {
  "icon": "quoridor",
  "zh": "步步為營",
  "en": "Walls & Pawns",
  "zd": "四個人搶正中間，可以放牆擋路。",
  "ed": "Four players race to the center. Place walls to slow the others down.",
  "band": "#d9c39a",
  "dark": 0
 },
 "ooxx": {
  "icon": "ooxx",
  "zh": "OOXX",
  "en": "Tic-Tac-Toe",
  "zd": "先連成一直線就贏。",
  "ed": "Get three in a row to win.",
  "band": "#dfe5ea",
  "dark": 0
 },
 "fengtd": {
  "icon": "fengtd",
  "zh": "烽火對壘",
  "en": "Beacon Siege",
  "zd": "蓋塔守城、派兵攻城，雙方出好牌再一起開打。",
  "ed": "Build towers and send troops. Both sides plan in secret, then the battle begins.",
  "band": "#18221d",
  "dark": 1
 },
 "lingxi": {
  "icon": "lingxi",
  "zh": "心有靈犀",
  "en": "Mind Meld",
  "zd": "大家同時說一個詞，直到說出一樣的。",
  "ed": "Everyone says a word at once. Keep going until you all say the same one.",
  "band": "#dfe5ea",
  "dark": 0
 },
 "rummy": {
  "icon": "rummy",
  "zh": "拉密",
  "en": "Rummy Tiles",
  "zd": "湊同號或連號，先把手牌出完就贏。",
  "ed": "Make groups and runs. First to play all your tiles wins.",
  "band": "#2f6b55",
  "dark": 1
 }
};
})();
