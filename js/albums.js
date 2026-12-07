// Lista inicial de álbuns do Albumdle.
//
// Campos:
//   title    nome do álbum
//   artist   nome do artista (como aparece na dica)
//   year     ano de lançamento
//   country  país do artista (nome em pt-BR; precisa existir em COUNTRIES abaixo)
//   genre    gênero principal (precisa existir em GENRE_FAMILY abaixo)
//   genres   outros gêneros/estilos do álbum, usados para a dica "próximo"
//   mbid     ID do release group no MusicBrainz: o código no fim do link
//            musicbrainz.org/release-group/<mbid>. A capa vem desse ID, pelo
//            Cover Art Archive (veja coverUrl abaixo).

window.ALBUMS = [
  { title: "Abbey Road", artist: "The Beatles", mbid: "9162580e-5df4-32de-80cc-f45a8d8a9b1d", year: 1969, country: "Reino Unido", genre: "Rock", genres: ["Pop Rock"] },
  { title: "The Dark Side of the Moon", artist: "Pink Floyd", mbid: "f5093c06-23e3-404f-aeaa-40f72885ee3a", year: 1973, country: "Reino Unido", genre: "Rock Progressivo", genres: ["Rock Psicodélico", "Art Rock"] },
  { title: "Thriller", artist: "Michael Jackson", mbid: "f32fab67-77dd-3937-addc-9062e28e4c37", year: 1982, country: "EUA", genre: "Pop", genres: ["R&B", "Funk"] },
  { title: "Nevermind", artist: "Nirvana", mbid: "1b022e01-4da6-387b-8658-8678046e4cef", year: 1991, country: "EUA", genre: "Grunge", genres: ["Rock Alternativo"] },
  { title: "OK Computer", artist: "Radiohead", mbid: "b1392450-e666-3926-a536-22c65f834433", year: 1997, country: "Reino Unido", genre: "Rock Alternativo", genres: ["Art Rock"] },
  { title: "To Pimp a Butterfly", artist: "Kendrick Lamar", mbid: "d9103c72-3807-4378-9ce7-b6f3e8fdd547", year: 2015, country: "EUA", genre: "Hip Hop", genres: ["Jazz Rap", "Funk"] },
  { title: "My Beautiful Dark Twisted Fantasy", artist: "Kanye West", mbid: "5d6e21e1-deb5-428e-bb42-c2a567f3619b", year: 2010, country: "EUA", genre: "Hip Hop", genres: ["Art Pop"] },
  { title: "Random Access Memories", artist: "Daft Punk", mbid: "aa997ea0-2936-40bd-884d-3af8a0e064dc", year: 2013, country: "França", genre: "Eletrônica", genres: ["Disco", "Funk"] },
  { title: "Back to Black", artist: "Amy Winehouse", mbid: "6eac2e57-ee50-36f8-b0c4-c4c847a2c098", year: 2006, country: "Reino Unido", genre: "Soul", genres: ["R&B", "Jazz"] },
  { title: "21", artist: "Adele", mbid: "e4174758-d333-4a8e-a31f-dd0edd51518e", year: 2011, country: "Reino Unido", genre: "Pop", genres: ["Soul"] },
  { title: "1989", artist: "Taylor Swift", mbid: "4d9ec1c2-58ec-48a4-aa0a-916718adead0", year: 2014, country: "EUA", genre: "Pop", genres: ["Synthpop"] },
  { title: "Blonde", artist: "Frank Ocean", mbid: "0da340a0-6ad7-4fc2-a272-6f94393a7831", year: 2016, country: "EUA", genre: "R&B", genres: ["Soul", "Art Pop"] },
  { title: "Lemonade", artist: "Beyoncé", mbid: "c1f22e07-7bdf-4a4f-8b50-7747c1091ef6", year: 2016, country: "EUA", genre: "R&B", genres: ["Pop", "Soul"] },
  { title: "Purple Rain", artist: "Prince", mbid: "b93a7c47-a6d4-33f2-9034-53fdd991f4ba", year: 1984, country: "EUA", genre: "Pop", genres: ["Funk", "Rock"] },
  { title: "Kind of Blue", artist: "Miles Davis", mbid: "8e8a594f-2175-38c7-a871-abb68ec363e7", year: 1959, country: "EUA", genre: "Jazz", genres: ["Jazz Modal"] },
  { title: "The Velvet Underground & Nico", artist: "The Velvet Underground", mbid: "5cbd9d7b-597a-3c5e-bfd1-c2b364215560", year: 1967, country: "EUA", genre: "Rock", genres: ["Art Rock", "Rock Psicodélico"] },
  { title: "Master of Puppets", artist: "Metallica", mbid: "3d00fb45-f8ab-3436-a8e1-b4bfc4d66913", year: 1986, country: "EUA", genre: "Metal", genres: ["Thrash Metal"] },
  { title: "Back in Black", artist: "AC/DC", mbid: "d3bc1a64-7561-3787-b680-0003aa50f8f1", year: 1980, country: "Austrália", genre: "Hard Rock", genres: ["Rock"] },
  { title: "A Night at the Opera", artist: "Queen", mbid: "6b47c9a0-b9e1-3df9-a5e8-50a6ce0dbdbd", year: 1975, country: "Reino Unido", genre: "Rock", genres: ["Hard Rock", "Rock Progressivo"] },
  { title: "AM", artist: "Arctic Monkeys", mbid: "a348ba2f-f8b3-4686-b928-e63d8d94d543", year: 2013, country: "Reino Unido", genre: "Rock Alternativo", genres: ["Indie Rock"] },
  { title: "Currents", artist: "Tame Impala", mbid: "08aa7a6c-3e43-4459-87b2-e47faf3a088a", year: 2015, country: "Austrália", genre: "Rock Psicodélico", genres: ["Synthpop"] },
  { title: "Homogenic", artist: "Björk", mbid: "810272e0-aef1-3d85-b2d3-e512e87fc38c", year: 1997, country: "Islândia", genre: "Eletrônica", genres: ["Art Pop"] },
  { title: "Exodus", artist: "Bob Marley & The Wailers", mbid: "c5650313-60f3-34d3-92e4-300545133792", year: 1977, country: "Jamaica", genre: "Reggae", genres: [] },
  { title: "Un Verano Sin Ti", artist: "Bad Bunny", mbid: "e992b449-141b-4aea-b07b-9b2a478a8570", year: 2022, country: "Porto Rico", genre: "Reggaeton", genres: ["Pop Latino"] },
  { title: "El Mal Querer", artist: "Rosalía", mbid: "bb525db3-81e4-4c05-b529-23fa05f35c12", year: 2018, country: "Espanha", genre: "Pop", genres: ["Flamenco", "R&B"] },
  { title: "Os Mutantes", artist: "Os Mutantes", mbid: "f3578417-4c90-3891-a2cf-d1eab06cc084", year: 1968, country: "Brasil", genre: "Tropicália", genres: ["Rock Psicodélico", "MPB"] },
  { title: "Clube da Esquina", artist: "Milton Nascimento & Lô Borges", mbid: "b29e94e7-0b0b-3a66-ab06-e02f8fa5054f", year: 1972, country: "Brasil", genre: "MPB", genres: ["Rock Progressivo"] },
  { title: "Elis & Tom", artist: "Elis Regina & Tom Jobim", mbid: "f9520003-6075-310e-b650-bbaa8aaeab4d", year: 1974, country: "Brasil", genre: "Bossa Nova", genres: ["MPB", "Jazz"] },
  { title: "A Tábua de Esmeralda", artist: "Jorge Ben", mbid: "a29259f6-8623-34b8-b7d0-fa6461f31f6b", year: 1974, country: "Brasil", genre: "MPB", genres: ["Samba Rock", "Funk"] },
  { title: "Sobrevivendo no Inferno", artist: "Racionais MC's", mbid: "cf4383c2-30e2-38bd-be61-83bc32fe5f2a", year: 1997, country: "Brasil", genre: "Hip Hop", genres: ["Rap"] },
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

// País -> continente (mesmo continente conta como "próximo") e código ISO da bandeira.
window.COUNTRIES = {
  "EUA":         { continent: "América do Norte", code: "us" },
  "Jamaica":     { continent: "América do Norte", code: "jm" },
  "Porto Rico":  { continent: "América do Norte", code: "pr" },
  "Brasil":      { continent: "América do Sul",   code: "br" },
  "Reino Unido": { continent: "Europa",           code: "gb" },
  "França":      { continent: "Europa",           code: "fr" },
  "Espanha":     { continent: "Europa",           code: "es" },
  "Islândia":    { continent: "Europa",           code: "is" },
  "Austrália":   { continent: "Oceania",          code: "au" },
};

// Link fixo da capa no Cover Art Archive (tamanho: 250, 500 ou 1200).
window.coverUrl = function (album, size) {
  return "https://coverartarchive.org/release-group/" + album.mbid + "/front-" + (size || 500);
};
