# Nossa História em Vinho

## Personalizar
1. Em `js/config.js`, troque nomes, **ano** das datas, textos e cartas.
2. Coloque em `assets/fotos/`: `foto-01.jpg` (capa), `02` a `05` (capítulos) e `06` a `09` (cliques).
3. Opcional: `assets/audio/musica.mp3`.

Os nomes dos arquivos diferenciam maiúsculas: `foto-01.JPG` ou `.HEIC` não funcionam.

## Publicar no GitHub Pages
1. Crie um repositório (ex.: `nossa-historia`).
2. Em **Add file → Upload files**, envie o *conteúdo* desta pasta (o `index.html` deve ficar na raiz).
3. Vá em **Settings → Pages → Deploy from a branch**, escolha `main` e `/ (root)` e salve.
4. Em alguns minutos: `https://SEU-USUARIO.github.io/nossa-historia/`

> Atenção: o site publicado é público. Quem tiver o link vê fotos e cartas.

## Músicas
Em `js/config.js`, na lista `musicas`: troque `titulo`, `artista` e `dedicatoria`. Para usar sua própria capa/áudio, coloque os arquivos em `assets/fotos/` e `assets/audio/` e preencha `capa` e `audio` (ex.: `"./assets/fotos/capa-1.jpg"`). Em `link`, cole o link exato da música no Spotify/YouTube.
