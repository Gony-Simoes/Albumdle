(function () {
  "use strict";

  const MAX_ATTEMPTS = 6;      // começa com 1 quadrado; a 6ª tentativa vê a capa inteira
  const MAX_HINTS = 3;         // artista, tamanho do nome, primeiras letras
  const TILE_COUNT = 6;
  const EPOCH = new Date(2026, 11, 1); // dia #1 do Albumdle (1º de dezembro de 2026, horário local)
  const STORAGE_STATE = "albumdle:state";
  const STORAGE_STATS = "albumdle:stats";
  const STORAGE_INF = "albumdle:infinite";
  const STORAGE_INF_STATS = "albumdle:stats-infinite";
  const STORAGE_MODE = "albumdle:mode";

  const ALBUMS = window.ALBUMS;
  const $ = (id) => document.getElementById(id);

  // ---------- Utilidades ----------

  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(arr, seed) {
    const rnd = mulberry32(seed);
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalize(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  }

  function dateKey(d) {
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // ---------- Álbum do dia ----------

  // ?dia=AAAA-MM-DD permite testar outro dia.
  function today() {
    const param = new URLSearchParams(location.search).get("dia");
    if (param && /^\d{4}-\d{2}-\d{2}$/.test(param)) {
      const [y, m, d] = param.split("-").map(Number);
      return new Date(y, m - 1, d);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  const day = today();
  const dayNumber = Math.round((day - EPOCH) / 86400000) + 1;
  // A lista é embaralhada uma vez (semente fixa) e percorrida em ordem, um álbum por dia.
  const order = seededShuffle(ALBUMS.map((_, i) => i), 20261201);
  const cycle = ((dayNumber - 1) % order.length + order.length) % order.length;
  const dailyAnswer = ALBUMS[order[cycle]];
  // Ordem em que os quadrados da capa são revelados, diferente a cada dia.
  const dailyReveal = seededShuffle([0, 1, 2, 3, 4, 5], dayNumber * 7919 + 13);

  // Modo atual ("diario" ou "infinito") e o álbum da partida em andamento.
  let mode = "diario";
  try { if (localStorage.getItem(STORAGE_MODE) === "infinito") mode = "infinito"; } catch (e) { /* ignora */ }
  let answer = dailyAnswer;
  let revealOrder = dailyReveal;

  // ---------- Capas ----------
  // Cada álbum tem um link fixo da capa (window.coverUrl, em albums.js).

  function thumbPlaceholder(album) {
    let h = 0;
    for (const c of album.title + album.artist) h = (h * 31 + c.charCodeAt(0)) % 360;
    const initials = album.title.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    const el = document.createElement("span");
    el.className = "thumb";
    el.style.background = `linear-gradient(135deg, hsl(${h} 55% 40%), hsl(${(h + 60) % 360} 55% 25%))`;
    el.textContent = initials;
    return el;
  }

  function makeThumb(album, extraClass) {
    const ph = thumbPlaceholder(album);
    if (extraClass) ph.classList.add(extraClass);
    const img = new Image();
    img.className = ph.className;
    img.alt = "";
    img.onload = () => ph.replaceWith(img);
    img.src = window.coverUrl(album, 250);
    return ph;
  }

  // ---------- Estado salvo ----------

  const albumKey = (a) => `${a.artist}|${a.title}`;
  const albumIndex = (k) => ALBUMS.findIndex((a) => albumKey(a) === k);

  function shuffled(arr) {
    return seededShuffle(arr, Math.floor(Math.random() * 2 ** 31));
  }

  // ---------- Modo infinito ----------
  // Álbuns aleatórios, um atrás do outro. A fila embaralhada garante que nenhum
  // álbum se repete até a lista inteira ter saído.

  let inf = null; // { queue: [chaves], answer: chave, reveal: [...], round: n }

  function loadInfinite() {
    try { inf = JSON.parse(localStorage.getItem(STORAGE_INF)); } catch (e) { inf = null; }
    if (!inf || albumIndex(inf.answer) < 0) { inf = { queue: [], round: 0, guesses: [], status: "playing" }; nextRound(); saveInfinite0(); }
  }

  function nextRound() {
    let queue = (inf.queue || []).filter((k) => albumIndex(k) >= 0 && k !== inf.answer);
    if (!queue.length) queue = shuffled(ALBUMS.map(albumKey)).filter((k) => k !== inf.answer);
    inf.answer = queue.shift();
    inf.queue = queue;
    inf.reveal = shuffled([0, 1, 2, 3, 4, 5]);
    inf.round = (inf.round || 0) + 1;
    inf.guesses = [];
    inf.hints = 0;
    inf.status = "playing";
  }

  function saveInfinite() {
    inf.guesses = state.guesses.map((i) => albumKey(ALBUMS[i]));
    inf.status = state.status;
    inf.hints = state.hints;
    try { localStorage.setItem(STORAGE_INF, JSON.stringify(inf)); } catch (e) { /* ignora */ }
  }

  function loadState() {
    if (mode === "infinito") {
      loadInfinite();
      answer = ALBUMS[albumIndex(inf.answer)];
      revealOrder = inf.reveal;
      return fixState({ guesses: inf.guesses.map(albumIndex).filter((i) => i >= 0), status: inf.status, hints: inf.hints || 0 });
    }
    answer = dailyAnswer;
    revealOrder = dailyReveal;
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_STATE));
      if (s && s.date === dateKey(day) && Array.isArray(s.guesses)) {
        // guarda palpites como "artista|título" para não quebrar se a lista mudar
        const guesses = s.guesses
          .map((k) => ALBUMS.findIndex((a) => `${a.artist}|${a.title}` === k))
          .filter((i) => i >= 0);
        return fixState({ guesses, status: s.status || "playing", hints: s.hints || 0 });
      }
    } catch (e) { /* ignora */ }
    return { guesses: [], status: "playing", hints: 0 };
  }

  // Partida salva quando ainda eram 7 tentativas: com 6 ou mais palpites, acabou.
  function fixState(st) {
    if (st.status === "playing" && st.guesses.length >= MAX_ATTEMPTS) st.status = "lost";
    return st;
  }

  function saveState() {
    if (mode === "infinito") { saveInfinite(); return; }
    try {
      localStorage.setItem(STORAGE_STATE, JSON.stringify({
        date: dateKey(day),
        guesses: state.guesses.map((i) => `${ALBUMS[i].artist}|${ALBUMS[i].title}`),
        status: state.status,
        hints: state.hints,
      }));
    } catch (e) { /* ignora */ }
  }

  function loadStats() {
    try {
      return JSON.parse(localStorage.getItem(mode === "infinito" ? STORAGE_INF_STATS : STORAGE_STATS)) || null;
    } catch (e) { return null; }
  }

  function recordResult(won, attempts) {
    const s = loadStats() || { played: 0, wins: 0, streak: 0, best: 0, last: null, dist: {} };
    const tag = mode === "infinito" ? `inf-${inf.round}` : dateKey(day);
    if (s.last === tag) return;
    s.played++;
    if (won) {
      s.wins++;
      s.streak++;
      s.best = Math.max(s.best, s.streak);
      s.dist[attempts] = (s.dist[attempts] || 0) + 1;
    } else {
      s.streak = 0;
    }
    s.last = tag;
    try { localStorage.setItem(mode === "infinito" ? STORAGE_INF_STATS : STORAGE_STATS, JSON.stringify(s)); } catch (e) { /* ignora */ }
  }

  // ---------- Comparação das dicas ----------

  function compare(guess) {
    const res = {};

    // Gênero
    const gSet = new Set([guess.genre, ...guess.genres]);
    const aSet = new Set([answer.genre, ...answer.genres]);
    const overlap = [...gSet].some((g) => aSet.has(g));
    const sameFamily = window.genreFamily(guess.genre) === window.genreFamily(answer.genre);
    res.genre = guess.genre === answer.genre ? "green" : overlap || sameFamily ? "yellow" : "gray";

    // Ano
    const diff = answer.year - guess.year;
    res.year = diff === 0 ? "green" : Math.abs(diff) <= 5 ? "yellow" : "gray";
    res.yearArrow = diff > 0 ? "↑" : diff < 0 ? "↓" : "";

    // País
    const gc = window.COUNTRIES[guess.country] || {};
    const ac = window.COUNTRIES[answer.country] || {};
    res.country = guess.country === answer.country ? "green" : gc.continent && gc.continent === ac.continent ? "yellow" : "gray";

    // Artista: amarelo se alguém em comum (ex.: "Elis Regina & Tom Jobim" x "Tom Jobim")
    const parts = (s) => s.split(/\s*&\s*/).map(normalize);
    const gp = parts(guess.artist), ap = parts(answer.artist);
    res.artist = normalize(guess.artist) === normalize(answer.artist) ? "green" : gp.some((p) => ap.includes(p)) ? "yellow" : "gray";

    res.album = guess === answer ? "green" : "gray";
    return res;
  }

  // ---------- Renderização ----------

  let state = { guesses: [], status: "playing", hints: 0 };

  function revealedCount() {
    if (state.status !== "playing") return TILE_COUNT;
    return Math.min(state.guesses.length + 1, TILE_COUNT);
  }

  function renderTiles() {
    const n = revealedCount();
    const shown = new Set(revealOrder.slice(0, n));
    const tiles = $("tiles");
    if (!tiles.children.length) {
      for (let i = 0; i < TILE_COUNT; i++) {
        const t = document.createElement("div");
        t.className = "tile";
        tiles.appendChild(t);
      }
    }
    [...tiles.children].forEach((t, i) => t.classList.toggle("revealed", shown.has(i)));
  }

  function renderAttempts() {
    const used = state.guesses.length;
    if (state.status === "playing") {
      const left = MAX_ATTEMPTS - used;
      $("attempts").innerHTML = `Tentativa <b>${used + 1}</b> de ${MAX_ATTEMPTS}` +
        (left === 1 ? " · última chance, capa inteira!" : "");
    } else {
      $("attempts").textContent = "";
    }
  }

  function cell(cls, html, color) {
    const d = document.createElement("div");
    d.className = `cell ${cls} ${color === "gray" ? "" : color}`.trim();
    d.innerHTML = html;
    return d;
  }

  function renderRow(i, animate) {
    const g = ALBUMS[i];
    const r = compare(g);
    const row = document.createElement("div");
    row.className = "row";

    const albumCell = cell("album", "", r.album);
    albumCell.appendChild(makeThumb(g, null));
    const label = document.createElement("span");
    label.textContent = g.title;
    albumCell.appendChild(label);
    row.appendChild(albumCell);

    row.appendChild(cell("", escapeHtml(g.genre), r.genre));
    row.appendChild(cell("", `<span class="big">${g.year}</span>${r.yearArrow ? `<span class="arrow">${r.yearArrow}</span>` : ""}`, r.year));
    const country = window.COUNTRIES[g.country] || { name: g.country };
    const flag = `<img class="flag" src="https://flagcdn.com/w40/${g.country.toLowerCase()}.png" alt="" onerror="this.remove()">`;
    row.appendChild(cell("", `${flag}${escapeHtml(country.name)}`, r.country));
    row.appendChild(cell("", escapeHtml(g.artist), r.artist));

    if (!animate) row.querySelectorAll(".cell").forEach((c) => (c.style.animation = "none"));
    return row;
  }

  function renderBoard() {
    const rows = $("rows");
    rows.innerHTML = "";
    // palpite mais recente em cima
    [...state.guesses].reverse().forEach((i) => rows.appendChild(renderRow(i, false)));
  }

  function shareText() {
    const emoji = { green: "🟩", yellow: "🟨", gray: "⬛" };
    const lines = state.guesses.map((i) => {
      const r = compare(ALBUMS[i]);
      return [r.genre, r.year, r.country, r.artist].map((c) => emoji[c]).join("") + (r.album === "green" ? " 💿" : "");
    });
    const score = state.status === "won" ? state.guesses.length : "X";
    const title = mode === "infinito" ? "Albumdle ∞" : `Albumdle #${dayNumber}`;
    const hints = state.hints ? ` 💡${state.hints}` : "";
    return `${title} ${score}/${MAX_ATTEMPTS}${hints}\n${lines.join("\n")}\n${location.origin}${location.pathname}`;
  }

  function renderResult() {
    const box = $("result");
    if (state.status === "playing") { box.hidden = true; return; }
    const won = state.status === "won";
    box.hidden = false;
    box.className = `result ${won ? "win" : "lose"}`;
    box.innerHTML = `
      <h2>${won ? "Acertou! 🎉" : "Não foi dessa vez"}</h2>
      <p>${won ? `Você acertou em ${state.guesses.length} de ${MAX_ATTEMPTS} tentativas.` : "O álbum era:"}</p>
      <p><b style="color:var(--text)">${escapeHtml(answer.title)}</b> · ${escapeHtml(answer.artist)} (${answer.year})</p>
      ${mode === "infinito"
        ? `<button class="btn" id="next-btn">Próximo álbum →</button>
           <button class="btn btn-ghost" id="share-btn">Compartilhar</button>`
        : `<button class="btn" id="share-btn">Compartilhar resultado</button>
           <p style="margin-top:10px">Volte amanhã para um novo álbum, ou jogue no modo infinito.</p>`}`;
    if (mode === "infinito") $("next-btn").onclick = () => { nextRound(); saveInfinite0(); startGame(); $("guess-input").focus(); };
    $("share-btn").onclick = async () => {
      const text = shareText();
      try {
        if (navigator.share && /Mobi/i.test(navigator.userAgent)) await navigator.share({ text });
        else { await navigator.clipboard.writeText(text); $("share-btn").textContent = "Copiado!"; }
      } catch (e) { /* cancelado */ }
    };
  }

  function renderForm() {
    const over = state.status !== "playing";
    $("guess-input").disabled = over;
    $("guess-btn").disabled = over;
    $("guess-form").hidden = over;
  }

  function renderAll() {
    $("day-label").textContent = mode === "infinito"
      ? `MODO INFINITO · ÁLBUM ${inf.round}`
      : `ÁLBUM DO DIA #${dayNumber}`;
    document.querySelectorAll(".mode-tab").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    renderTiles();
    renderAttempts();
    renderHint();
    renderBoard();
    renderResult();
    renderForm();
  }

  // ---------- Jogada ----------

  function submitGuess(i) {
    if (state.status !== "playing") return;
    if (state.guesses.includes(i)) { msg("Você já tentou esse álbum."); return; }
    state.guesses.push(i);
    if (ALBUMS[i] === answer) state.status = "won";
    else if (state.guesses.length >= MAX_ATTEMPTS) state.status = "lost";
    if (state.status !== "playing") recordResult(state.status === "won", state.guesses.length);
    saveState();

    $("rows").prepend(renderRow(i, true));
    renderTiles();
    renderAttempts();
    renderHint();
    renderResult();
    renderForm();
    msg("");
  }

  function msg(text) { $("form-msg").textContent = text; }

  // ---------- Dica ----------
  // 1ª: o artista. 2ª: o tamanho do nome do álbum (uma barra por letra).
  // 3ª: a primeira letra de cada palavra.

  function titleShape(title, showFirst) {
    return title.split(" ").map((word) => {
      let first = true;
      const chars = [...word].map((c) => {
        if (!/[\p{L}\p{N}]/u.test(c)) return `<span class="ch sym">${escapeHtml(c)}</span>`;
        const show = showFirst && first;
        first = false;
        return `<span class="ch">${show ? escapeHtml(c.toUpperCase()) : ""}</span>`;
      }).join("");
      return `<span class="word">${chars}</span>`;
    }).join("");
  }

  function renderHint() {
    const btn = $("hint-btn");
    const box = $("hint");
    const over = state.status !== "playing";
    btn.hidden = over;
    btn.disabled = state.hints >= MAX_HINTS;
    btn.textContent = state.hints >= MAX_HINTS ? "💡 Sem mais dicas" : `💡 Dica (${MAX_HINTS - state.hints})`;
    const parts = [];
    if (!over && state.hints >= 1) parts.push(`<div>Artista: <b>${escapeHtml(answer.artist)}</b></div>`);
    if (!over && state.hints >= 2) parts.push(`<div class="shape" aria-label="Nome do álbum">${titleShape(answer.title, state.hints >= 3)}</div>`);
    box.innerHTML = parts.join("");
    box.hidden = !parts.length;
  }

  $("hint-btn").onclick = () => {
    if (state.status !== "playing" || state.hints >= MAX_HINTS) return;
    state.hints++;
    saveState();
    renderHint();
  };

  // ---------- Autocomplete ----------

  const input = $("guess-input");
  const list = $("suggestions");
  let matches = [];
  let active = -1;

  function search(q) {
    const n = normalize(q);
    if (!n) return [];
    return ALBUMS.map((a, i) => ({ a, i }))
      .filter(({ a, i }) => !state.guesses.includes(i) &&
        (normalize(a.title).includes(n) || normalize(a.artist).includes(n)))
      .sort((x, y) => {
        const xs = normalize(x.a.title).startsWith(n) ? 0 : 1;
        const ys = normalize(y.a.title).startsWith(n) ? 0 : 1;
        return xs - ys || x.a.title.localeCompare(y.a.title);
      })
      .slice(0, 8)
      .map(({ i }) => i);
  }

  function showSuggestions() {
    matches = search(input.value);
    active = matches.length ? 0 : -1;
    list.innerHTML = "";
    matches.forEach((i, k) => {
      const a = ALBUMS[i];
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.id = `opt-${k}`;
      li.innerHTML = `<span>${escapeHtml(a.title)}<br><small>${escapeHtml(a.artist)}</small></span>`;
      li.addEventListener("mousedown", (e) => { e.preventDefault(); choose(i); });
      list.appendChild(li);
    });
    list.hidden = !matches.length;
    input.setAttribute("aria-expanded", String(!list.hidden));
    highlight();
  }

  function highlight() {
    [...list.children].forEach((li, k) => li.classList.toggle("active", k === active));
    if (active >= 0) {
      input.setAttribute("aria-activedescendant", `opt-${active}`);
      list.children[active].scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  }

  function hideSuggestions() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
  }

  function choose(i) {
    input.value = "";
    hideSuggestions();
    submitGuess(i);
    input.focus();
  }

  input.addEventListener("input", showSuggestions);
  input.addEventListener("blur", hideSuggestions);
  input.addEventListener("keydown", (e) => {
    if (list.hidden) return;
    if (e.key === "ArrowDown") { e.preventDefault(); active = (active + 1) % matches.length; highlight(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); active = (active - 1 + matches.length) % matches.length; highlight(); }
    else if (e.key === "Escape") hideSuggestions();
  });

  $("guess-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!list.hidden && active >= 0) { choose(matches[active]); return; }
    const n = normalize(input.value);
    if (!n) return;
    const exact = ALBUMS.findIndex((a) => normalize(a.title) === n);
    if (exact >= 0) choose(exact);
    else msg("Escolha um álbum da lista.");
  });

  // ---------- Diálogos ----------

  function renderStats() {
    const s = loadStats() || { played: 0, wins: 0, streak: 0, best: 0 };
    $("stats-title").textContent = mode === "infinito" ? "Estatísticas · modo infinito" : "Estatísticas · modo diário";
    const pct = s.played ? Math.round((s.wins / s.played) * 100) : 0;
    $("stats").innerHTML = `
      <div><b>${s.played}</b><small>jogos</small></div>
      <div><b>${pct}%</b><small>vitórias</small></div>
      <div><b>${s.streak}</b><small>sequência</small></div>
      <div><b>${s.best}</b><small>recorde</small></div>`;
  }

  $("help-btn").onclick = () => $("help-dialog").showModal();
  $("stats-btn").onclick = () => { renderStats(); $("stats-dialog").showModal(); };

  // ---------- Início ----------

  function saveInfinite0() {
    try { localStorage.setItem(STORAGE_INF, JSON.stringify(inf)); } catch (e) { /* ignora */ }
  }

  function loadCover() {
    const img = $("cover-img");
    img.hidden = true;
    $("cover-fallback").hidden = true;
    img.onload = () => { img.hidden = false; };
    img.onerror = () => { img.hidden = true; $("cover-fallback").hidden = false; };
    img.src = window.coverUrl(answer, 500);
  }

  // Começa (ou recomeça) a partida do modo atual.
  function startGame() {
    state = loadState();
    // cobre a capa na hora, sem a animação, para a capa nova não aparecer
    const tiles = $("tiles");
    tiles.classList.add("instant");
    renderAll();
    void tiles.offsetWidth;
    tiles.classList.remove("instant");
    loadCover();
    msg("");
    input.value = "";
    hideSuggestions();
  }

  document.querySelectorAll(".mode-tab").forEach((b) => {
    b.onclick = () => {
      if (b.dataset.mode === mode) return;
      mode = b.dataset.mode;
      try { localStorage.setItem(STORAGE_MODE, mode); } catch (e) { /* ignora */ }
      startGame();
    };
  });

  startGame();
  try {
    if (!localStorage.getItem("albumdle:seen-help")) {
      localStorage.setItem("albumdle:seen-help", "1");
      $("help-dialog").showModal();
    }
  } catch (e) { /* ignora */ }
})();
