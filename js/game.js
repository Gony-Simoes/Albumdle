(function () {
  "use strict";

  const MAX_ATTEMPTS = 7;      // 6 revelações + a última tentativa com a capa inteira
  const TILE_COUNT = 6;
  const EPOCH = new Date(2026, 11, 1); // dia #1 do Albumdle (1º de dezembro de 2026, horário local)
  const STORAGE_STATE = "albumdle:state";
  const STORAGE_STATS = "albumdle:stats";
  const STORAGE_MBID = "albumdle:mbid:";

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
  const answerIndex = order[cycle];
  const answer = ALBUMS[answerIndex];
  // Ordem em que os quadrados da capa são revelados, diferente a cada dia.
  const revealOrder = seededShuffle([0, 1, 2, 3, 4, 5], dayNumber * 7919 + 13);

  // ---------- Capas (MusicBrainz + Cover Art Archive) ----------

  const coverCache = new Map();
  let mbQueue = Promise.resolve();

  // O MusicBrainz pede no máximo 1 requisição por segundo.
  function mbSearch(album) {
    const esc = (s) => s.replace(/[\\"]/g, "\\$&");
    const q = `releasegroup:"${esc(album.title)}" AND artist:"${esc(album.artist)}" AND primarytype:album`;
    const url = `https://musicbrainz.org/ws/2/release-group/?fmt=json&limit=5&query=${encodeURIComponent(q)}`;
    const run = () =>
      fetch(url, { headers: { Accept: "application/json" } })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          const rg = data && data["release-groups"] && data["release-groups"][0];
          return rg && rg.score >= 80 ? rg.id : null;
        })
        .catch(() => null);
    const p = mbQueue.then(run);
    mbQueue = p.then(() => new Promise((res) => setTimeout(res, 1100)));
    return p;
  }

  function coverUrl(album, size) {
    const key = `${album.artist}|${album.title}`;
    if (!coverCache.has(key)) {
      coverCache.set(key, (async () => {
        let mbid = album.mbid;
        if (!mbid) {
          try { mbid = localStorage.getItem(STORAGE_MBID + key); } catch (e) { /* sem storage */ }
        }
        if (!mbid) {
          mbid = await mbSearch(album);
          if (mbid) try { localStorage.setItem(STORAGE_MBID + key, mbid); } catch (e) { /* sem storage */ }
        }
        return mbid;
      })());
    }
    return coverCache.get(key).then((mbid) =>
      mbid ? `https://coverartarchive.org/release-group/${mbid}/front-${size}` : null
    );
  }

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
    coverUrl(album, 250).then((url) => {
      if (!url) return;
      const img = new Image();
      img.className = ph.className;
      img.alt = "";
      img.onload = () => ph.replaceWith(img);
      img.src = url;
    });
    return ph;
  }

  // ---------- Estado salvo ----------

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_STATE));
      if (s && s.date === dateKey(day) && Array.isArray(s.guesses)) {
        // guarda palpites como "artista|título" para não quebrar se a lista mudar
        const guesses = s.guesses
          .map((k) => ALBUMS.findIndex((a) => `${a.artist}|${a.title}` === k))
          .filter((i) => i >= 0);
        return { guesses, status: s.status || "playing" };
      }
    } catch (e) { /* ignora */ }
    return { guesses: [], status: "playing" };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_STATE, JSON.stringify({
        date: dateKey(day),
        guesses: state.guesses.map((i) => `${ALBUMS[i].artist}|${ALBUMS[i].title}`),
        status: state.status,
      }));
    } catch (e) { /* ignora */ }
  }

  function loadStats() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_STATS)) || null;
    } catch (e) { return null; }
  }

  function recordResult(won, attempts) {
    const s = loadStats() || { played: 0, wins: 0, streak: 0, best: 0, last: null, dist: {} };
    if (s.last === dateKey(day)) return;
    s.played++;
    if (won) {
      s.wins++;
      s.streak++;
      s.best = Math.max(s.best, s.streak);
      s.dist[attempts] = (s.dist[attempts] || 0) + 1;
    } else {
      s.streak = 0;
    }
    s.last = dateKey(day);
    try { localStorage.setItem(STORAGE_STATS, JSON.stringify(s)); } catch (e) { /* ignora */ }
  }

  // ---------- Comparação das dicas ----------

  function compare(guess) {
    const res = {};

    // Gênero
    const gSet = new Set([guess.genre, ...guess.genres]);
    const aSet = new Set([answer.genre, ...answer.genres]);
    const overlap = [...gSet].some((g) => aSet.has(g));
    const sameFamily = window.GENRE_FAMILY[guess.genre] && window.GENRE_FAMILY[guess.genre] === window.GENRE_FAMILY[answer.genre];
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

  let state = loadState();

  function revealedCount() {
    if (state.status !== "playing") return TILE_COUNT;
    return Math.min(state.guesses.length, TILE_COUNT);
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
    const flag = (window.COUNTRIES[g.country] || {}).flag || "";
    row.appendChild(cell("", `<span class="big">${flag}</span>${escapeHtml(g.country)}`, r.country));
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
    return `Albumdle #${dayNumber} ${score}/${MAX_ATTEMPTS}\n${lines.join("\n")}\n${location.origin}${location.pathname}`;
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
      <button class="btn" id="share-btn">Compartilhar resultado</button>
      <p style="margin-top:10px">Volte amanhã para um novo álbum.</p>`;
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
    $("day-label").textContent = `ÁLBUM DO DIA #${dayNumber}`;
    renderTiles();
    renderAttempts();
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
    renderResult();
    renderForm();
    msg("");
  }

  function msg(text) { $("form-msg").textContent = text; }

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

  coverUrl(answer, 500).then((url) => {
    const img = $("cover-img");
    const fail = () => { img.hidden = true; $("cover-fallback").hidden = false; };
    if (!url) return fail();
    img.onload = () => { img.hidden = false; };
    img.onerror = fail;
    img.src = url;
  });

  renderAll();
  try {
    if (!localStorage.getItem("albumdle:seen-help")) {
      localStorage.setItem("albumdle:seen-help", "1");
      $("help-dialog").showModal();
    }
  } catch (e) { /* ignora */ }
})();
