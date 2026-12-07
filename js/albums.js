// Lista inicial de álbuns do Albumdle.
//
// Campos:
//   title    nome do álbum
//   artist   nome do artista (como aparece na dica)
//   year     ano de lançamento
//   country  país do artista (nome em pt-BR; precisa existir em COUNTRIES abaixo)
//   genre    gênero principal (precisa existir em GENRE_FAMILY abaixo)
//   genres   outros gêneros/estilos do álbum, usados para a dica "próximo"
//   mbid     (opcional) ID do release group no MusicBrainz. Se faltar, o jogo
//            procura no MusicBrainz ao carregar. Rode `node scripts/fill-mbids.mjs`
//            para preencher todos de uma vez.

window.ALBUMS = [
  { title: "Abbey Road", artist: "The Beatles", year: 1969, country: "Reino Unido", genre: "Rock", genres: ["Pop Rock"] },
  { title: "The Dark Side of the Moon", artist: "Pink Floyd", year: 1973, country: "Reino Unido", genre: "Rock Progressivo", genres: ["Rock Psicodélico", "Art Rock"] },
  { title: "Thriller", artist: "Michael Jackson", year: 1982, country: "EUA", genre: "Pop", genres: ["R&B", "Funk"] },
  { title: "Nevermind", artist: "Nirvana", year: 1991, country: "EUA", genre: "Grunge", genres: ["Rock Alternativo"] },
  { title: "OK Computer", artist: "Radiohead", year: 1997, country: "Reino Unido", genre: "Rock Alternativo", genres: ["Art Rock"] },
  { title: "To Pimp a Butterfly", artist: "Kendrick Lamar", year: 2015, country: "EUA", genre: "Hip Hop", genres: ["Jazz Rap", "Funk"] },
  { title: "My Beautiful Dark Twisted Fantasy", artist: "Kanye West", year: 2010, country: "EUA", genre: "Hip Hop", genres: ["Art Pop"] },
  { title: "Random Access Memories", artist: "Daft Punk", year: 2013, country: "França", genre: "Eletrônica", genres: ["Disco", "Funk"] },
  { title: "Back to Black", artist: "Amy Winehouse", year: 2006, country: "Reino Unido", genre: "Soul", genres: ["R&B", "Jazz"] },
  { title: "21", artist: "Adele", year: 2011, country: "Reino Unido", genre: "Pop", genres: ["Soul"] },
  { title: "1989", artist: "Taylor Swift", year: 2014, country: "EUA", genre: "Pop", genres: ["Synthpop"] },
  { title: "Blonde", artist: "Frank Ocean", year: 2016, country: "EUA", genre: "R&B", genres: ["Soul", "Art Pop"] },
  { title: "Lemonade", artist: "Beyoncé", year: 2016, country: "EUA", genre: "R&B", genres: ["Pop", "Soul"] },
  { title: "Purple Rain", artist: "Prince", year: 1984, country: "EUA", genre: "Pop", genres: ["Funk", "Rock"] },
  { title: "Kind of Blue", artist: "Miles Davis", year: 1959, country: "EUA", genre: "Jazz", genres: ["Jazz Modal"] },
  { title: "The Velvet Underground & Nico", artist: "The Velvet Underground", year: 1967, country: "EUA", genre: "Rock", genres: ["Art Rock", "Rock Psicodélico"] },
  { title: "Master of Puppets", artist: "Metallica", year: 1986, country: "EUA", genre: "Metal", genres: ["Thrash Metal"] },
  { title: "Back in Black", artist: "AC/DC", year: 1980, country: "Austrália", genre: "Hard Rock", genres: ["Rock"] },
  { title: "A Night at the Opera", artist: "Queen", year: 1975, country: "Reino Unido", genre: "Rock", genres: ["Hard Rock", "Rock Progressivo"] },
  { title: "AM", artist: "Arctic Monkeys", year: 2013, country: "Reino Unido", genre: "Rock Alternativo", genres: ["Indie Rock"] },
  { title: "Currents", artist: "Tame Impala", year: 2015, country: "Austrália", genre: "Rock Psicodélico", genres: ["Synthpop"] },
  { title: "Homogenic", artist: "Björk", year: 1997, country: "Islândia", genre: "Eletrônica", genres: ["Art Pop"] },
  { title: "Exodus", artist: "Bob Marley & The Wailers", year: 1977, country: "Jamaica", genre: "Reggae", genres: [] },
  { title: "Un Verano Sin Ti", artist: "Bad Bunny", year: 2022, country: "Porto Rico", genre: "Reggaeton", genres: ["Pop Latino"] },
  { title: "El Mal Querer", artist: "Rosalía", year: 2018, country: "Espanha", genre: "Pop", genres: ["Flamenco", "R&B"] },
  { title: "Os Mutantes", artist: "Os Mutantes", year: 1968, country: "Brasil", genre: "Tropicália", genres: ["Rock Psicodélico", "MPB"] },
  { title: "Clube da Esquina", artist: "Milton Nascimento & Lô Borges", year: 1972, country: "Brasil", genre: "MPB", genres: ["Rock Progressivo"] },
  { title: "Elis & Tom", artist: "Elis Regina & Tom Jobim", year: 1974, country: "Brasil", genre: "Bossa Nova", genres: ["MPB", "Jazz"] },
  { title: "A Tábua de Esmeralda", artist: "Jorge Ben", year: 1974, country: "Brasil", genre: "MPB", genres: ["Samba Rock", "Funk"] },
  { title: "Sobrevivendo no Inferno", artist: "Racionais MC's", year: 1997, country: "Brasil", genre: "Hip Hop", genres: ["Rap"] },
];

// Família de cada gênero principal: gêneros da mesma família contam como "próximo".
window.GENRE_FAMILY = {
  "Rock": "rock", "Rock Progressivo": "rock", "Rock Alternativo": "rock", "Grunge": "rock",
  "Hard Rock": "rock", "Rock Psicodélico": "rock", "Metal": "rock",
  "Pop": "pop",
  "Hip Hop": "hiphop",
  "R&B": "soul", "Soul": "soul",
  "Eletrônica": "eletronica",
  "Jazz": "jazz",
  "Reggae": "caribe", "Reggaeton": "caribe",
  "MPB": "brasil", "Bossa Nova": "brasil", "Tropicália": "brasil",
};

// País -> continente (mesmo continente conta como "próximo") e bandeira.
window.COUNTRIES = {
  "EUA":         { continent: "América do Norte", flag: "🇺🇸" },
  "Jamaica":     { continent: "América do Norte", flag: "🇯🇲" },
  "Porto Rico":  { continent: "América do Norte", flag: "🇵🇷" },
  "Brasil":      { continent: "América do Sul",   flag: "🇧🇷" },
  "Reino Unido": { continent: "Europa",           flag: "🇬🇧" },
  "França":      { continent: "Europa",           flag: "🇫🇷" },
  "Espanha":     { continent: "Europa",           flag: "🇪🇸" },
  "Islândia":    { continent: "Europa",           flag: "🇮🇸" },
  "Austrália":   { continent: "Oceania",          flag: "🇦🇺" },
};
