# linkArt, landing page v5
Site estático (HTML, CSS, JS, sem dependências). Publique na raiz do repositório GitHub Pages.

- `js/data.js`: contactos, redes sociais, cartões, cartazes, portefólio e `cvCount`.
- **CVs:** estão `assets/cvs/modelo-01..04.webp`. Para os 60 modelos: `python3 tools/preparar_cvs.py pasta_dos_pdfs` e depois `cvCount: 60` em `data.js`.
- **Pré-visualização do link:** `assets/og/og-linkart.jpg` (1200x630). O WhatsApp guarda a pré-visualização em cache; para forçar a actualização, partilhe o link com `?v=2` no fim.
- **Protecção:** CVs são mostrados como imagem de média resolução com marca d'água; bloqueados clique direito, arrastar, copiar e imprimir. Não impede capturas de ecrã.

## Novidades da v5
- **Hero com 5 cenas** (`js/motion.js`, array `SC`): cada cena tem título, texto, botão, objectos flutuantes e cores próprias (`cenas` em `data.js`). Troca automática a cada 6 s; pára ao passar o rato ou tocar, e há botão Pausar. Setas ← → mudam de cena.
- **Cores por secção:** cada `<section>` com `data-bg` e `data-theme` (dark, orange, light, violet, blue) faz o fundo mudar de cor ao fazer scroll. Para mudar a cor de uma secção, altere esses dois atributos em `index.html`.
- **Campanha de Dezembro** (`#dezembro`): texto em `index.html`; imagens em `assets/campanha/`. Mude o texto do botão de WhatsApp em `js/script.js` (`dezCta`).
- **Cartão digital** (`#cartao-digital`): vídeo `assets/video/cartao-digital-demo.mp4`, toca só quando está visível.
- **Cartazes com scroll fixo** só em computador (rato e ecrã acima de 900 px). No telemóvel é o carrossel normal com deslize.
- **Carrossel "Cartaz que vende"**: 5 imagens em `assets/carrossel/`; a lista está em `data.js > slides`.
- **Vídeos** (`#video`): lista em `data.js > videos`. Para acrescentar um: copie o `.mp4` para `assets/video/`, gere o poster e acrescente uma linha em `videos` (e outra em `portfolio` com `c:"video"` e `v:"caminho.mp4"`).
  ```
  ffmpeg -i entrada.mp4 -vf "scale=576:-2" -c:v libx264 -crf 29 -preset slow -movflags +faststart -c:a aac -b:a 64k saida.mp4
  ffmpeg -ss 1 -i saida.mp4 -frames:v 1 -c:v libwebp -quality 78 saida-poster.webp
  ```
- **Recortes do hero:** `assets/recortes/` (cantos arredondados nos cartões e cartazes, fundo removido nos logótipos).
- **`js/dims.js`** guarda o tamanho das imagens para a página não saltar ao carregar. Se acrescentar imagens novas, volte a gerá-lo.
- **Movimento reduzido:** com `prefers-reduced-motion` ligado não há troca automática, flutuação, parallax, cursor personalizado nem scroll fixo.
- Não usa GSAP nem outras bibliotecas: tudo em JavaScript e CSS puros. A fonte `Anton` vem do Google Fonts.
- Pré-visualização do WhatsApp: partilhe o link com `?v=5` no fim para forçar a actualização.
