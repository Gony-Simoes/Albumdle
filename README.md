# Albumdle

Adivinhe o álbum do dia pela capa.

A capa é dividida em 6 quadrados e começa com um deles à mostra. A cada palpite errado, mais um quadrado é revelado. São 6 tentativas: na 6ª você vê a capa inteira.

Cada palpite mostra 4 dicas comparadas com o álbum certo:

| Dica | Verde | Amarelo |
|---|---|---|
| Gênero | mesmo gênero | gênero parecido (mesma família ou estilo em comum) |
| Ano | mesmo ano | até 5 anos de diferença; a seta ↑↓ indica se o ano certo é maior ou menor |
| País | mesmo país | mesmo continente |
| Artista | mesmo artista | alguém em comum (ex.: colaborações) |

## Como rodar

É um site estático, sem servidor e sem build. Abra `index.html` no navegador, ou sirva a pasta:

```sh
python3 -m http.server 8000
```

O jogo tem dois modos: **Diário** (um álbum por dia, igual para todo mundo) e **Infinito ∞** (álbuns aleatórios seguidos, sem repetir até passar pela lista toda, com estatísticas separadas).

Para testar outro dia: `index.html?dia=2026-12-25`.

## Como funciona

- **Álbum do dia**: a lista em `js/albums.js` é embaralhada com uma semente fixa e percorrida em ordem, um álbum por dia (horário local do jogador). Todo mundo vê o mesmo álbum no mesmo dia.
- **Capas**: cada álbum em `js/albums.js` tem o `mbid`, o ID do álbum no [MusicBrainz](https://musicbrainz.org). O jogo monta com ele o link fixo da capa no [Cover Art Archive](https://coverartarchive.org), sem nenhuma busca na hora.
- **Progresso e estatísticas**: ficam no `localStorage` do navegador.

## Adicionar álbuns

Adicione uma linha no fim de `window.ALBUMS` (`js/albums.js`); o comentário no topo do arquivo explica cada campo. O país é o código ISO (`US`, `BR`…) e precisa estar em `COUNTRIES`. A família do gênero (para a dica amarela) sai do nome do gênero, em `genreFamily`. Para o `mbid`, procure o álbum no MusicBrainz e copie o código do fim do link `musicbrainz.org/release-group/...`. Por enquanto, adicionar álbuns muda a ordem de todos os dias (inclusive o de hoje).

## Publicar no GitHub Pages

Em **Settings → Pages**, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.

## Ao publicar mudanças

O GitHub Pages deixa o navegador guardar o CSS e o JS por alguns minutos. Para ninguém ficar com a versão velha, aumente o número `?v=` nos três links do `index.html` (`style.css`, `js/albums.js`, `js/game.js`) sempre que mudar algum desses arquivos.

## Texto nas capas

O arquivo `js/blur.js` guarda, para cada capa, as áreas que têm texto (em % da imagem). Durante a partida essas áreas ficam borradas; quando a partida acaba a capa aparece nítida. Ao adicionar um álbum novo com texto na capa, inclua uma entrada `"<mbid>": [[x, y, largura, altura]]`.
