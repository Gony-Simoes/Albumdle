// Lista de álbuns do Albumdle.
//
// Os 100 primeiros vêm do ranking "Best Albums of All Time by User Score" do
// Album of the Year (páginas 1 a 4), na ordem do ranking. No fim ficam alguns
// álbuns brasileiros que não estão nesse top 100.
//
// Para adicionar álbuns, acrescente linhas no fim da lista (antes do "];"):
//   title    nome do álbum
//   artist   nome do artista
//   year     ano de lançamento
//   country  código do país do artista (ISO, ex.: "US", "BR"; precisa existir em COUNTRIES)
//   genre    gênero principal (igual = verde)
//   genres   outros gêneros; um gênero em comum ou da mesma família = amarelo
//   mbid     ID do release group no MusicBrainz: o código no fim do link
//            musicbrainz.org/release-group/<mbid>. A capa vem desse ID.

window.ALBUMS = [
  { title: "To Pimp a Butterfly", artist: "Kendrick Lamar", year: 2015, country: "US", genre: "Hip Hop Consciente", genres: ["Jazz Rap", "Hip Hop da Costa Oeste", "Hip Hop Político"], mbid: "d9103c72-3807-4378-9ce7-b6f3e8fdd547" },
  { title: "Songs in the Key of Life", artist: "Stevie Wonder", year: 1976, country: "US", genre: "Soul", genres: ["Soul Progressivo"], mbid: "ea88b09b-fd34-33cf-a3e5-25a3a2fb4c6f" },
  { title: "good kid, m.A.A.d city", artist: "Kendrick Lamar", year: 2012, country: "US", genre: "Hip Hop da Costa Oeste", genres: ["Hip Hop Consciente"], mbid: "499c19c8-0dab-4824-884b-6191d145e95b" },
  { title: "Wish You Were Here", artist: "Pink Floyd", year: 1975, country: "GB", genre: "Rock Progressivo", genres: ["Art Rock"], mbid: "1a272023-10d3-38ee-bab3-317b55fcc21d" },
  { title: "Lift Yr. Skinny Fists Like Antennas to Heaven!", artist: "Godspeed You Black Emperor!", year: 2000, country: "CA", genre: "Pós-Rock", genres: [], mbid: "3822abb6-ca53-3ae1-a4ec-7718cb321e9b" },
  { title: "In Rainbows", artist: "Radiohead", year: 2007, country: "GB", genre: "Art Rock", genres: ["Rock Alternativo"], mbid: "6e335887-60ba-38f0-95af-fae7774336bf" },
  { title: "OK Computer", artist: "Radiohead", year: 1997, country: "GB", genre: "Rock Alternativo", genres: ["Art Rock"], mbid: "b1392450-e666-3926-a536-22c65f834433" },
  { title: "Vespertine", artist: "Björk", year: 2001, country: "IS", genre: "Art Pop", genres: ["Eletrônica"], mbid: "271faeb3-fdd1-3ebb-80aa-97b3116e9341" },
  { title: "Illmatic", artist: "Nas", year: 1994, country: "US", genre: "Boom Bap", genres: ["Hip Hop da Costa Leste", "Hip Hop Hardcore"], mbid: "28298e2c-4d70-3eed-a0f5-a3280c662b3d" },
  { title: "Madvillainy", artist: "Madvillain", year: 2004, country: "US", genre: "Hip Hop Abstrato", genres: ["Hip Hop Experimental"], mbid: "ab570ccb-b06b-3746-8147-4903163ba895" },
  { title: "What's Going On", artist: "Marvin Gaye", year: 1971, country: "US", genre: "Soul Progressivo", genres: [], mbid: "c1fa4d2c-ec62-37d5-b01d-6df7f8fd2c90" },
  { title: "Abbey Road", artist: "The Beatles", year: 1969, country: "GB", genre: "Pop Rock", genres: [], mbid: "9162580e-5df4-32de-80cc-f45a8d8a9b1d" },
  { title: "Grace", artist: "Jeff Buckley", year: 1994, country: "US", genre: "Rock Alternativo", genres: ["Cantor e Compositor"], mbid: "ea29c347-696f-3165-986d-7bad1394b178" },
  { title: "In the Court of the Crimson King", artist: "King Crimson", year: 1969, country: "GB", genre: "Rock Progressivo", genres: ["Art Rock"], mbid: "a50636b5-5233-3329-a7f3-dba3d0e00ef7" },
  { title: "The Black Saint and the Sinner Lady", artist: "Charles Mingus", year: 1963, country: "US", genre: "Jazz Avant-Garde", genres: ["Third Stream"], mbid: "48070ee2-1865-3b11-ba36-360b1453a37a" },
  { title: "The Dark Side of the Moon", artist: "Pink Floyd", year: 1973, country: "GB", genre: "Art Rock", genres: ["Rock Progressivo", "Rock Psicodélico"], mbid: "f5093c06-23e3-404f-aeaa-40f72885ee3a" },
  { title: "The College Dropout", artist: "Kanye West", year: 2004, country: "US", genre: "Chipmunk Soul", genres: ["Pop Rap"], mbid: "8a01217e-6947-3927-a39b-6691104694f1" },
  { title: "Enter the Wu-Tang (36 Chambers)", artist: "Wu-Tang Clan", year: 1993, country: "US", genre: "Hip Hop Hardcore", genres: ["Boom Bap", "Hip Hop da Costa Leste"], mbid: "610fb60f-900a-3c42-ac7d-f6b6aa8035f9" },
  { title: "The Rise and Fall of Ziggy Stardust and the Spiders from Mars", artist: "David Bowie", year: 1972, country: "GB", genre: "Glam Rock", genres: ["Pop Rock"], mbid: "6c9ae3dd-32ad-472c-96be-69d0a3536261" },
  { title: "Deathconsciousness", artist: "Have a Nice Life", year: 2008, country: "US", genre: "Pós-Punk", genres: ["Shoegaze", "Pós-Rock", "Rock Gótico"], mbid: "bb449522-eefd-3d7e-b712-b2cf7e9de0b1" },
  { title: "Love Deluxe", artist: "Sade", year: 1992, country: "GB", genre: "Smooth Soul", genres: ["Sophisti-Pop", "Downtempo"], mbid: "e4a67add-6aab-390c-bb82-53939fb9cd0a" },
  { title: "When the Pawn...", artist: "Fiona Apple", year: 1999, country: "US", genre: "Piano Rock", genres: ["Cantor e Compositor", "Rock Alternativo"], mbid: "3d3ff0b9-5858-33f3-9d67-8ba5977899a8" },
  { title: "The Miseducation of Lauryn Hill", artist: "Lauryn Hill", year: 1998, country: "US", genre: "Neo-Soul", genres: ["R&B Contemporâneo", "Hip Hop da Costa Leste"], mbid: "8691d12c-abd8-385c-b1eb-d841190124f7" },
  { title: "Animals", artist: "Pink Floyd", year: 1977, country: "GB", genre: "Rock Progressivo", genres: ["Art Rock"], mbid: "20c77fb4-1c9f-33c8-9d7e-c4977f11e847" },
  { title: "Homogenic", artist: "Björk", year: 1997, country: "IS", genre: "Art Pop", genres: ["Eletrônica"], mbid: "810272e0-aef1-3d85-b2d3-e512e87fc38c" },
  { title: "Discovery", artist: "Daft Punk", year: 2001, country: "FR", genre: "French House", genres: [], mbid: "48117b90-a16e-34ca-a514-19c702df1158" },
  { title: "Thriller", artist: "Michael Jackson", year: 1982, country: "US", genre: "Dance Pop", genres: ["R&B Contemporâneo"], mbid: "f32fab67-77dd-3937-addc-9062e28e4c37" },
  { title: "Illinois", artist: "Sufjan Stevens", year: 2005, country: "US", genre: "Chamber Pop", genres: ["Cantor e Compositor"], mbid: "1fb75447-c513-38c4-ad8f-1bfc441aa74c" },
  { title: "Electric Ladyland", artist: "The Jimi Hendrix Experience", year: 1968, country: "GB", genre: "Rock Psicodélico", genres: ["Blues Rock", "Rock Ácido"], mbid: "47ba2d59-5544-34a4-b108-dc08c0956298" },
  { title: "The Glow Pt. 2", artist: "The Microphones", year: 2001, country: "US", genre: "Indie Folk", genres: ["Folk Psicodélico"], mbid: "f478fad9-a746-3625-9f14-bc4a74918c0e" },
  { title: "Purple Rain", artist: "Prince and The Revolution", year: 1984, country: "US", genre: "Pop Rock", genres: ["Synth Funk"], mbid: "b93a7c47-a6d4-33f2-9034-53fdd991f4ba" },
  { title: "Disintegration", artist: "The Cure", year: 1989, country: "GB", genre: "Rock Gótico", genres: ["Pós-Punk", "Dream Pop"], mbid: "494bf606-d2f7-36d0-8340-eadad8601d2b" },
  { title: "Imaginal Disk", artist: "Magdalena Bay", year: 2024, country: "US", genre: "Neopsicodelia", genres: ["Synthpop"], mbid: "9c710cb4-6b20-47d7-a31a-5adb064c6c6b" },
  { title: "Slow Riot for New Zero Kanada E.P.", artist: "Godspeed You Black Emperor!", year: 1999, country: "CA", genre: "Pós-Rock", genres: [], mbid: "7a474ed2-8f4a-3295-8943-68818da3af3e" },
  { title: "IGOR", artist: "Tyler, The Creator", year: 2019, country: "US", genre: "Neo-Soul", genres: ["R&B Alternativo"], mbid: "0f1b9e07-b38b-4bba-9794-55e0924d7177" },
  { title: "Kind of Blue", artist: "Miles Davis", year: 1959, country: "US", genre: "Cool Jazz", genres: ["Jazz Modal"], mbid: "8e8a594f-2175-38c7-a871-abb68ec363e7" },
  { title: "The Low End Theory", artist: "A Tribe Called Quest", year: 1991, country: "US", genre: "Jazz Rap", genres: ["Hip Hop da Costa Leste", "Hip Hop Consciente"], mbid: "c3733436-fcba-3c08-b082-d548df5c5139" },
  { title: "Piñata", artist: "Freddie Gibbs & Madlib", year: 2014, country: "US", genre: "Gangsta Rap", genres: [], mbid: "6b9a9e04-abd7-4666-86ba-bb220ef4c3b2" },
  { title: "The Infamous", artist: "Mobb Deep", year: 1995, country: "US", genre: "Gangsta Rap", genres: ["Boom Bap", "Hip Hop da Costa Leste"], mbid: "03f3c216-bd40-322b-ac8a-254816ff5573" },
  { title: "Ants From Up There", artist: "Black Country, New Road", year: 2022, country: "GB", genre: "Art Rock", genres: ["Pós-Rock", "Chamber Pop"], mbid: "d622ed70-ccc3-4658-8a0a-b7a2d577c28d" },
  { title: "Kid A", artist: "Radiohead", year: 2000, country: "GB", genre: "Art Rock", genres: ["Eletrônica", "Rock Experimental"], mbid: "e75c0549-ad55-39e3-8025-c72c5d4a3c5d" },
  { title: "Late Registration", artist: "Kanye West", year: 2005, country: "US", genre: "Pop Rap", genres: [], mbid: "c563d738-3841-31ce-b29d-ec6b40fd1e7b" },
  { title: "Toxicity", artist: "System of a Down", year: 2001, country: "US", genre: "Metal Alternativo", genres: [], mbid: "f50fbcb4-bfcd-3784-b4c9-44f4793e66b2" },
  { title: "Twin Fantasy (Face to Face)", artist: "Car Seat Headrest", year: 2018, country: "US", genre: "Indie Rock", genres: [], mbid: "eeab54c6-ad8d-40c9-b595-87bae6a42397" },
  { title: "Heaven or Las Vegas", artist: "Cocteau Twins", year: 1990, country: "GB", genre: "Dream Pop", genres: ["Ethereal Wave"], mbid: "12fab6b9-4eaf-33b0-963e-cae03ac332fe" },
  { title: "LONG SEASON", artist: "Fishmans", year: 1996, country: "JP", genre: "Neopsicodelia", genres: ["Dream Pop", "Ambient Pop"], mbid: "fc38cdba-ea52-328c-aa3d-41edf8811a0c" },
  { title: "Black on Both Sides", artist: "Mos Def", year: 1999, country: "US", genre: "Hip Hop Consciente", genres: ["Hip Hop da Costa Leste"], mbid: "d6658b47-463a-390e-9417-99c818aea004" },
  { title: "Red", artist: "King Crimson", year: 1974, country: "GB", genre: "Rock Progressivo", genres: ["Art Rock"], mbid: "89bc97c8-921a-3758-8481-3b39c564e297" },
  { title: "Aquemini", artist: "OutKast", year: 1998, country: "US", genre: "Hip Hop Consciente", genres: ["Hip Hop Sulista"], mbid: "eb655897-6cc5-3fc1-b9ed-5008eb80c682" },
  { title: "A Love Supreme", artist: "John Coltrane", year: 1965, country: "US", genre: "Jazz Espiritual", genres: [], mbid: "77cf47ba-58cd-3f3d-a5f9-79bf89860421" },
  { title: "The Forever Story", artist: "JID", year: 2022, country: "US", genre: "Hip Hop Sulista", genres: ["Hip Hop Consciente"], mbid: "9817edbb-b1a1-419d-afab-b0ee3f214550" },
  { title: "Blackstar", artist: "David Bowie", year: 2016, country: "GB", genre: "Art Rock", genres: ["Jazz-Rock", "Rock Experimental"], mbid: "1fd18f5b-9a92-41fd-a590-da6b5cc60d85" },
  { title: "Clube da Esquina", artist: "Milton Nascimento & Lô Borges", year: 1972, country: "BR", genre: "MPB", genres: [], mbid: "b29e94e7-0b0b-3a66-ab06-e02f8fa5054f" },
  { title: "All Things Must Pass", artist: "George Harrison", year: 1970, country: "GB", genre: "Folk Rock", genres: ["Pop Rock", "Cantor e Compositor"], mbid: "d4b0f3e2-e3eb-3531-b305-ed8105cb5be4" },
  { title: "Off the Wall", artist: "Michael Jackson", year: 1979, country: "US", genre: "Disco", genres: [], mbid: "ee749c63-5699-38e0-b565-7e84414648d9" },
  { title: "Nevermind", artist: "Nirvana", year: 1991, country: "US", genre: "Grunge", genres: ["Rock Alternativo"], mbid: "1b022e01-4da6-387b-8658-8678046e4cef" },
  { title: "Dummy", artist: "Portishead", year: 1994, country: "GB", genre: "Trip Hop", genres: [], mbid: "48140466-cff6-3222-bd55-63c27e43190d" },
  { title: "Atrocity Exhibition", artist: "Danny Brown", year: 2016, country: "US", genre: "Hip Hop Experimental", genres: ["Hip Hop Hardcore"], mbid: "88f4f8e5-ee88-4050-84ad-cf73f7c2b19a" },
  { title: "Innervisions", artist: "Stevie Wonder", year: 1973, country: "US", genre: "Soul Progressivo", genres: [], mbid: "e626b377-74c5-3b97-8f16-8cef5e1c04ea" },
  { title: "Paranoid", artist: "Black Sabbath", year: 1970, country: "GB", genre: "Heavy Metal", genres: ["Hard Rock"], mbid: "cc053745-c447-3566-8f27-bed5438c9133" },
  { title: "Symbolic", artist: "Death", year: 1995, country: "US", genre: "Death Metal Técnico", genres: [], mbid: "bd675025-abcb-3536-9e19-ba3204c0183d" },
  { title: "Blonde", artist: "Frank Ocean", year: 2016, country: "US", genre: "R&B Alternativo", genres: ["Art Pop", "Neo-Soul"], mbid: "0da340a0-6ad7-4fc2-a272-6f94393a7831" },
  { title: "My Beautiful Dark Twisted Fantasy", artist: "Kanye West", year: 2010, country: "US", genre: "Pop Rap", genres: [], mbid: "5d6e21e1-deb5-428e-bb42-c2a567f3619b" },
  { title: "Metaphorical Music", artist: "Nujabes", year: 2003, country: "JP", genre: "Hip Hop Instrumental", genres: ["Jazz Rap", "Boom Bap", "Hip Hop Japonês"], mbid: "2e52bd6a-53e6-325c-925b-19eaa449db44" },
  { title: "Voodoo", artist: "D'Angelo", year: 2000, country: "US", genre: "Neo-Soul", genres: [], mbid: "9605c075-c64c-366b-ad7f-ec98523fc162" },
  { title: "F♯ A♯ ∞", artist: "Godspeed You Black Emperor!", year: 1997, country: "CA", genre: "Pós-Rock", genres: [], mbid: "01d06c6e-a4e6-3d8b-8a45-42a598fe87d7" },
  { title: "The Glowing Man", artist: "Swans", year: 2016, country: "US", genre: "Pós-Rock", genres: ["Rock Experimental"], mbid: "3e6586d2-46ce-4d75-b9bb-b3c6f422a8d2" },
  { title: "Either/Or", artist: "Elliott Smith", year: 1997, country: "US", genre: "Indie Folk", genres: ["Cantor e Compositor"], mbid: "dfb85157-313b-3f5f-8739-a5162bcb6345" },
  { title: "The Downward Spiral", artist: "Nine Inch Nails", year: 1994, country: "US", genre: "Rock Industrial", genres: [], mbid: "7c4cab8d-dead-3870-b501-93c90fd0a580" },
  { title: "Revolver", artist: "The Beatles", year: 1966, country: "GB", genre: "Pop Rock", genres: ["Pop Psicodélico"], mbid: "72d15666-99a7-321e-b1f3-a3f8c09dff9f" },
  { title: "Bitches Brew", artist: "Miles Davis", year: 1970, country: "US", genre: "Jazz Fusion", genres: ["Jazz Avant-Garde"], mbid: "a9e30282-5b37-3f92-b897-b9659a1a312b" },
  { title: "Hounds of Love", artist: "Kate Bush", year: 1985, country: "GB", genre: "Art Pop", genres: ["Pop Progressivo"], mbid: "017f2a37-a78f-3578-9611-fa40408e5d90" },
  { title: "LP! (OFFLINE)", artist: "JPEGMAFIA", year: 2021, country: "US", genre: "Hip Hop Experimental", genres: ["Hip Hop Hardcore"], mbid: "c89e9cff-c0c9-4e34-95e7-185056956caf" },
  { title: "Carrie & Lowell", artist: "Sufjan Stevens", year: 2015, country: "US", genre: "Cantor e Compositor", genres: ["Indie Folk"], mbid: "21666540-83c8-4c54-9be1-0363a0848f33" },
  { title: "Exmilitary", artist: "Death Grips", year: 2011, country: "US", genre: "Hip Hop Industrial", genres: ["Hip Hop Hardcore", "Hip Hop Experimental", "Hip Hop Abstrato"], mbid: "f1f6c7e2-7848-4554-b36c-2190e1d6bfb0" },
  { title: "Remain in Light", artist: "Talking Heads", year: 1980, country: "US", genre: "New Wave", genres: ["Pós-Punk"], mbid: "f6b1b900-6108-32f0-abbd-2855af9151eb" },
  { title: "Liquid Swords", artist: "GZA", year: 1995, country: "US", genre: "Hip Hop Hardcore", genres: ["Hip Hop da Costa Leste", "Boom Bap"], mbid: "6075a004-e983-3a00-8a13-50af32f0e200" },
  { title: "Be", artist: "Common", year: 2005, country: "US", genre: "Hip Hop Consciente", genres: [], mbid: "93b891c9-4fc4-3085-960e-5da4c7fe8113" },
  { title: "Construção", artist: "Chico Buarque", year: 1971, country: "BR", genre: "MPB", genres: ["Cantor e Compositor"], mbid: "5da13507-7e60-3dec-b2e7-0e75dba03997" },
  { title: "Bocanada", artist: "Gustavo Cerati", year: 1999, country: "AR", genre: "Neopsicodelia", genres: ["Downtempo", "Art Pop", "Art Rock"], mbid: "22d84dc0-84cb-3934-8aa6-4af8fa6671f8" },
  { title: "We got it from Here... Thank You 4 Your service", artist: "A Tribe Called Quest", year: 2016, country: "US", genre: "Jazz Rap", genres: ["Hip Hop Consciente", "Hip Hop da Costa Leste"], mbid: "b445860f-edd9-4160-841c-fccf5533ecbd" },
  { title: "UNEVEN COMPROMISE", artist: "Lil Ugly Mane", year: 2012, country: "US", genre: "Hip Hop Experimental", genres: ["Memphis Rap"], mbid: "de07386c-f339-4197-89d0-4ef4aad937dd" },
  { title: "A Crow Looked at Me", artist: "Mount Eerie", year: 2017, country: "US", genre: "Cantor e Compositor", genres: ["Indie Folk"], mbid: "ef53005d-918f-49c1-9e65-4c595d5939ae" },
  { title: "solace", artist: "Earl Sweatshirt", year: 2015, country: "US", genre: "Hip Hop Abstrato", genres: ["Hip Hop Experimental", "Hip Hop Drumless"], mbid: "6d444ac8-3ea4-4406-8955-b0bb89c6c0e9" },
  { title: "In Utero", artist: "Nirvana", year: 1993, country: "US", genre: "Grunge", genres: ["Noise Rock"], mbid: "2a0981fb-9593-3019-864b-ce934d97a16e" },
  { title: "Donuts", artist: "J Dilla", year: 2006, country: "US", genre: "Hip Hop Instrumental", genres: ["Plunderphonics"], mbid: "6b78c33a-64c4-3472-99e9-be45a392acb4" },
  { title: "Ray of Light", artist: "Madonna", year: 1998, country: "US", genre: "Downtempo", genres: ["Art Pop"], mbid: "cb93e87f-5d21-3447-a6e8-22d44f9b0d7a" },
  { title: "The Winter Ray", artist: "Natural Snow Buildings", year: 2004, country: "FR", genre: "Drone", genres: ["Ambient", "Pós-Rock"], mbid: "e6cb792c-a4fa-42ec-b361-45ade1c85518" },
  { title: "The Velvet Rope", artist: "Janet Jackson", year: 1997, country: "US", genre: "R&B Contemporâneo", genres: [], mbid: "5bb501c6-2e78-393d-bcac-27d7d1b44a27" },
  { title: "Midnight Marauders", artist: "A Tribe Called Quest", year: 1993, country: "US", genre: "Jazz Rap", genres: ["Boom Bap", "Hip Hop da Costa Leste"], mbid: "c2afedfb-034a-3683-ad47-e4404cd7c485" },
  { title: "Mezzanine", artist: "Massive Attack", year: 1998, country: "GB", genre: "Trip Hop", genres: [], mbid: "6f9f6899-c0d3-311d-ae87-a10ae6bc53a9" },
  { title: "Karma", artist: "Pharoah Sanders", year: 1969, country: "US", genre: "Jazz Espiritual", genres: [], mbid: "22f978cb-26e6-3757-a13a-347970574eec" },
  { title: "Close to the Edge", artist: "Yes", year: 1972, country: "GB", genre: "Prog Sinfônico", genres: ["Rock Progressivo"], mbid: "5a59b948-1961-32ff-80d9-e970c7d4ebe9" },
  { title: "Since I Left You", artist: "The Avalanches", year: 2000, country: "AU", genre: "Sampledelia", genres: ["Plunderphonics"], mbid: "28438e4f-3710-459f-a332-a1eba9dd1f26" },
  { title: "In a Silent Way", artist: "Miles Davis", year: 1969, country: "US", genre: "Jazz Fusion", genres: ["Jazz Modal"], mbid: "7d0a9612-7636-34fe-84d9-445c8df9c0f3" },
  { title: "Master of Puppets", artist: "Metallica", year: 1986, country: "US", genre: "Thrash Metal", genres: [], mbid: "3d00fb45-f8ab-3436-a8e1-b4bfc4d66913" },
  { title: "Titanic Rising", artist: "Weyes Blood", year: 2019, country: "US", genre: "Pop Barroco", genres: ["Art Pop"], mbid: "b30447b9-8e32-4e98-a128-9c18d9378e8d" },
  { title: "Station to Station", artist: "David Bowie", year: 1976, country: "GB", genre: "Art Rock", genres: ["Funk Rock"], mbid: "686cdbd1-b400-32d8-8cb8-9317a2e41a58" },
  { title: "THE RAINBOW GOBLINS", artist: "Masayoshi Takanaka", year: 1981, country: "JP", genre: "Jazz Fusion", genres: ["Jazz-Rock"], mbid: "bb67af19-2a36-4af7-9b86-78f5ff077991" },
  { title: "Highway 61 Revisited", artist: "Bob Dylan", year: 1965, country: "US", genre: "Folk Rock", genres: ["Cantor e Compositor"], mbid: "fb48b1dc-412f-36aa-8820-1023c08c46c6" },
  { title: "Os Mutantes", artist: "Os Mutantes", year: 1968, country: "BR", genre: "Tropicália", genres: ["Rock Psicodélico", "MPB"], mbid: "f3578417-4c90-3891-a2cf-d1eab06cc084" },
  { title: "Elis & Tom", artist: "Elis Regina & Tom Jobim", year: 1974, country: "BR", genre: "Bossa Nova", genres: ["MPB", "Jazz"], mbid: "f9520003-6075-310e-b650-bbaa8aaeab4d" },
  { title: "A Tábua de Esmeralda", artist: "Jorge Ben", year: 1974, country: "BR", genre: "MPB", genres: ["Samba Rock"], mbid: "a29259f6-8623-34b8-b7d0-fa6461f31f6b" },
  { title: "Sobrevivendo no Inferno", artist: "Racionais MC's", year: 1997, country: "BR", genre: "Gangsta Rap", genres: ["Hip Hop Consciente"], mbid: "cf4383c2-30e2-38bd-be61-83bc32fe5f2a" },
];

// Países: nome em pt-BR e continente (mesmo continente = amarelo).
window.COUNTRIES = {
  US: { name: "EUA",         continent: "América do Norte" },
  CA: { name: "Canadá",      continent: "América do Norte" },
  JM: { name: "Jamaica",     continent: "América do Norte" },
  BR: { name: "Brasil",      continent: "América do Sul" },
  AR: { name: "Argentina",   continent: "América do Sul" },
  GB: { name: "Reino Unido", continent: "Europa" },
  FR: { name: "França",      continent: "Europa" },
  IS: { name: "Islândia",    continent: "Europa" },
  ES: { name: "Espanha",     continent: "Europa" },
  JP: { name: "Japão",       continent: "Ásia" },
  AU: { name: "Austrália",   continent: "Oceania" },
};

// Família de um gênero, pelo nome. Gêneros da mesma família contam como "perto".
// A ordem importa: "Jazz Rap" é hip hop, "Pop Rock" é rock.
window.genreFamily = function (genre) {
  const g = genre.toLowerCase();
  const families = [
    ["hiphop", /hip hop|rap|boom bap|trap/],
    ["brasil", /mpb|samba|bossa|tropic/],
    ["metal", /metal/],
    ["jazz", /jazz|third stream/],
    ["rock", /rock|grunge|punk|^prog|shoegaze|wave/],
    ["soul", /soul|r&b|funk|disco/],
    ["eletronica", /eletr|house|trip hop|downtempo|sampledelia|plunderphonics|drone|ambient/],
    ["folk", /folk|cantor/],
    ["pop", /pop|neopsicodelia/],
  ];
  const f = families.find(([, re]) => re.test(g));
  return f ? f[0] : g;
};

// Link fixo da capa no Cover Art Archive (tamanho: 250, 500 ou 1200).
window.coverUrl = function (album, size) {
  return "https://coverartarchive.org/release-group/" + album.mbid + "/front-" + (size || 500);
};
