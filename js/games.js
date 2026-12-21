/* ============================================================
   GAME LIST

   BASE_URL is the folder your games live in (your GitHub Pages
   directory). Each game's "path" is added onto the end of it.

   Example:
     BASE_URL = "https://username.github.io/directory/"
     path     = "game-name"
     -> loads   https://username.github.io/directory/game-name

   A game can also use a full URL as its path if it lives somewhere
   else, e.g. "https://otheruser.github.io/other/game/".
   Leave path as "" and the card shows as "coming soon".
   ============================================================ */
const BASE_URL = "https://qxrj.github.io/game-file/";

const GAMES = [
  { name: "2048", path: "2048" },
  { name: "Basket Ball Stars", path: "Basket-Ball-Stars" },
  { name: "Cookie Clicker", path: "Cookie-Clicker" },
  { name: "Crossy Road", path: "Crossy-Road" },
  { name: "Doge Miner", path: "Doge-Miner" },
  { name: "EmulatorJS", path: "EmulatorJS" },
  { name: "House Of Hazards", path: "House-of-Hazards" },
  { name: "Little Alchemy 2", path: "LittleAlchemy2" },
  { name: "Minecraft 1.5", path: "Minecraft-15" },
  { name: "Monkey Mart", path: "Monkey-Mart" },
  { name: "Plants vs Zombies", path: "PVZ" },
  { name: "Paper.io 2", path: "Paper-io-2" },
  { name: "Run 3", path: "Run3" },
  { name: "Slope", path: "Slope" },
  { name: "Snow Battle.io", path: "Snow-Battle-io" },
  { name: "Snow Rider 3D", path: "Snow-Rider-3d" },
  { name: "Tiny Fishing", path: "Tiny-Fishing" },
  { name: "Tunnel Rush", path: "Tunnel-Rush" },
  { name: "BitLife", path: "bitlife" },
  { name: "Bloxorz", path: "bloxorz" },
  { name: "Bob The Robber 2", path: "bob-the-robber-2" },
  { name: "Bob The Robber 4", path: "bob-the-robber-4" },
  { name: "Brain Test: Tricky Puzzles", path: "brain-test-tricky-puzzles" },
  { name: "CraftMine", path: "craftmine" },
  { name: "Dinosaurs Merge Master", path: "dinosaurs-merge-master" },
  { name: "Drift Boss", path: "drift-boss" },
  { name: "Eggy Car", path: "eggy-car" },
  { name: "Flash", path: "flash" },
  { name: "Gladihoppers", path: "gladihoppers" },
  { name: "Google Snake", path: "google-snake" },
  { name: "Grind Craft", path: "grind-craft" },
  { name: "Idle Ants", path: "idle-ants" },
  { name: "Idle Breakout", path: "idle-breakout" },
  { name: "Idle Digging Tycoon", path: "idle-digging-tycoon" },
  { name: "Idle Lumber Inc", path: "idle-lumber-inc" },
  { name: "Idle Shark", path: "idle-shark" },
  { name: "Idle Tree City", path: "idle-tree-city" },
  { name: "Money Rush", path: "money-rush" },
  { name: "Moto X3M", path: "motox3m" },
  { name: "Mr Bullet", path: "mr-bullet" },
  { name: "Murder", path: "murder" },
  { name: "Red Ball 4", path: "red-ball-4" },
  { name: "Retro Bowl College Football", path: "retro-bowl-college-football" },
  { name: "Retro Bowl", path: "retro-bowl" },
  { name: "Sausage Flipping", path: "sausage-flipping" },
  { name: "Save The Doge", path: "save-the-doge" },
  { name: "Smash Karts V2", path: "smash-karts-v2" },
  { name: "Stickman Hook", path: "stickman-hook" },
  { name: "Subway Surfers San Francisco", path: "subway-surfers-sanfancisc" },
  { name: "Subway Surfers", path: "subway-surfers" },
  { name: "Super Mario 64", path: "supermario64" },
  { name: "Vex 8", path: "vex-8" },
  { name: "Water Color Sort", path: "water-color-sort" },
  { name: "Wordle Unlimited", path: "wordle-unlimited" },
  { name: "Zeepkist Crash 2D", path: "zeepkist-crash-2d" }
];

function gameUrl(g) {
  if (!g.path) return "";
  if (/^https?:\/\//i.test(g.path)) return g.path;           // full URL given
  return BASE_URL.replace(/\/+$/, "") + "/" + g.path.replace(/^\/+/, "");
}

(function () {
  const grid = document.getElementById("grid");
  if (!grid) return;
  const search = document.getElementById("search");
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");

  const esc = s => String(s).replace(/[&<>"']/g, m =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  // lowercase, letters+numbers only: "Paper.io 2" -> "paperio2"
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");

  // Every word the person typed must appear somewhere in the game's name or folder name.
  // "bob robber" finds "Bob The Robber 2", "pvz" finds Plants vs Zombies, order doesn't matter.
  function matches(g, tokens) {
    const hay = norm(g.name) + " " + norm(g.path || "");
    return tokens.every(t => hay.includes(t));
  }

  function find(query) {
    const tokens = String(query).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    if (!tokens.length) return GAMES;
    const first = tokens[0];
    return GAMES
      .filter(g => matches(g, tokens))
      .map(g => ({ g, rank: norm(g.name).startsWith(first) ? 0 : 1 }))   // names that start with it come first
      .sort((a, b) => a.rank - b.rank)                                   // (sort is stable: keeps your order otherwise)
      .map(x => x.g);
  }

  function card(g) {
    const label = `<span class="grad">${esc(g.name)}</span>`;
    const url = gameUrl(g);
    if (!url) return `<div class="card soon" title="Coming soon">${label}</div>`;
    const href = `play.html?src=${encodeURIComponent(url)}&name=${encodeURIComponent(g.name)}`;
    return `<a class="card" href="${href}">${label}</a>`;
  }

  function render() {
    const q = search ? search.value : "";
    const list = find(q);
    grid.innerHTML = list.map(card).join("");
    empty.hidden = list.length > 0;
    if (count) count.textContent = q.trim()
      ? list.length + " of " + GAMES.length + " games"
      : GAMES.length + " games";
  }

  if (search) search.addEventListener("input", render);
  render();
})();
