// Preenche o campo `mbid` (release group do MusicBrainz) dos álbuns em js/albums.js.
// Assim o jogo não precisa procurar no MusicBrainz quando carrega, e as capas
// vêm direto do Cover Art Archive.
//
// Uso:  node scripts/fill-mbids.mjs          (mostra o que encontrou)
//       node scripts/fill-mbids.mjs --write  (salva em js/albums.js)
//
// Confira os resultados: a busca pode escolher o álbum errado em casos ambíguos.

import { readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";

const FILE = new URL("../js/albums.js", import.meta.url);
const UA = "Albumdle/0.1 (https://github.com/gony-simoes/albumdle)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const src = await readFile(FILE, "utf8");
const ctx = { window: {} };
vm.runInNewContext(src, ctx);
const albums = ctx.window.ALBUMS;

let out = src;
for (const a of albums) {
  if (a.mbid) continue;
  const esc = (s) => s.replace(/[\\"]/g, "\\$&");
  const q = `releasegroup:"${esc(a.title)}" AND artist:"${esc(a.artist)}" AND primarytype:album`;
  const url = `https://musicbrainz.org/ws/2/release-group/?fmt=json&limit=3&query=${encodeURIComponent(q)}`;
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  const data = await res.json();
  const rg = data["release-groups"]?.[0];
  if (rg && rg.score >= 80) {
    const credit = rg["artist-credit"]?.map((c) => c.name).join(" & ");
    console.log(`✓ ${a.artist} – ${a.title}  ->  ${rg.id}  (${credit} – ${rg.title}, score ${rg.score})`);
    const line = `title: ${JSON.stringify(a.title)}, artist: ${JSON.stringify(a.artist)},`;
    out = out.replace(line, `${line} mbid: "${rg.id}",`);
  } else {
    console.log(`✗ ${a.artist} – ${a.title}: não encontrado`);
  }
  await sleep(1100); // limite do MusicBrainz: 1 requisição por segundo
}

if (process.argv.includes("--write")) {
  await writeFile(FILE, out);
  console.log("js/albums.js atualizado.");
}
