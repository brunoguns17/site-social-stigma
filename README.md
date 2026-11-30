# Social Stigma — site oficial

Site da Social Stigma, banda de nu metal de Jaguaruana (CE). Shows de tributo ao Deftones, ao System of a Down e metal variado.

## Estrutura

- `index.html`, `style.css`, `script.js`: a página
- `config.js`: links, vídeos do YouTube, reels, palcos, agenda e integrantes. **Edite aqui.**
- `galeria.js`: lista de fotos do mural (gerada automaticamente)
- `assets/`: logo, fotos do topo, galeria e capas dos reels

## Buscadores e IAs

- `robots.txt` e `sitemap.xml`: liberam o site para o Google, o Bing e os robôs de IA
- `llms.txt`: resumo da banda em texto para assistentes de IA. **Ao mudar integrantes, palcos ou formatos no `config.js`, atualize também este arquivo** e os dados estruturados (`application/ld+json`) no `index.html`.

## Adicionar fotos

1. Coloque as fotos originais na pasta `Fotos/` (ela não vai para o GitHub, é pesada)
2. Rode `python gerar-galeria.py` (precisa do Pillow: `pip install pillow`)
3. Faça commit de `galeria.js` e `assets/galeria/`

## Rodar localmente

```
python -m http.server 8000
```

Abra http://127.0.0.1:8000. Abrindo o `index.html` direto, os vídeos do YouTube abrem em outra aba em vez de tocar no site.
