"""
Gera as fotos do site a partir da pasta Fotos/ (originais em alta).

Como usar: coloque fotos novas em Fotos/ e rode
    python gerar-galeria.py

O script:
  - cria versões leves em assets/galeria/ (grande para ampliar, pequena para o carrossel)
  - ignora cópias com "(1)" no nome
  - escreve galeria.js com a lista, que o site lê sozinho
  - gera as logos (vermelha e branca) a partir de "SOCIAL STIGMA - LOGO.jpeg"
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageOps

RAIZ = Path(__file__).parent
ORIGEM = RAIZ / "Fotos"
DESTINO = RAIZ / "assets" / "galeria"
LOGO = RAIZ / "SOCIAL STIGMA - LOGO.jpeg"
EXT = {".jpg", ".jpeg", ".png", ".webp"}

# fotos da pasta Fotos/ que NÃO entram no mural (nome do arquivo sem extensão)
OCULTAR = {"_MG_7450"}

GRANDE = 1800      # lado maior da foto ampliada
PEQUENA = 720      # altura da miniatura no carrossel


def salvar(im, caminho, lado, por_altura=False):
    im = im.copy()
    if por_altura:
        im.thumbnail((lado * 3, lado), Image.LANCZOS)
    else:
        im.thumbnail((lado, lado), Image.LANCZOS)
    im.save(caminho, "JPEG", quality=80, optimize=True, progressive=True)
    return im.size


def fotos():
    DESTINO.mkdir(parents=True, exist_ok=True)
    arquivos = [f for f in ORIGEM.iterdir()
                if f.suffix.lower() in EXT and "(1)" not in f.name and f.stem not in OCULTAR]
    # mais recentes primeiro
    arquivos.sort(key=lambda f: (f.stat().st_mtime, f.name), reverse=True)
    lista = []
    for f in arquivos:
        nome = f.stem.lower().replace(" ", "-").lstrip("_")
        g, p = DESTINO / f"{nome}.jpg", DESTINO / f"{nome}-p.jpg"
        if not (g.exists() and p.exists() and g.stat().st_mtime >= f.stat().st_mtime):
            im = Image.open(f)
            im.draft("RGB", (GRANDE, GRANDE))
            im = ImageOps.exif_transpose(im).convert("RGB")
            salvar(im, g, GRANDE)
            salvar(im, p, PEQUENA, por_altura=True)
            print("ok ", f.name)
        w, h = Image.open(p).size
        lista.append({"src": f"assets/galeria/{nome}.jpg", "mini": f"assets/galeria/{nome}-p.jpg", "w": w, "h": h})
    (RAIZ / "galeria.js").write_text(
        "/* Gerado por gerar-galeria.py — não edite à mão */\nconst GALERIA = "
        + json.dumps(lista, ensure_ascii=False, indent=1)
        + ";\n",
        encoding="utf-8",
    )
    print(f"{len(lista)} fotos em galeria.js")


def logos():
    if not LOGO.exists():
        return
    im = Image.open(LOGO).convert("RGB")
    cinza = im.convert("L")
    caixa = cinza.point(lambda v: 255 if v > 40 else 0).getbbox()
    pad = 8
    caixa = (max(caixa[0] - pad, 0), max(caixa[1] - pad, 0), min(caixa[2] + pad, im.width), min(caixa[3] + pad, im.height))
    rec = im.crop(caixa)
    # canal de transparência a partir do brilho do vermelho
    alfa = rec.split()[0].point(lambda v: 0 if v < 35 else min(255, int((v - 35) * 1.25)))
    for cor, nome in [((255, 255, 255), "logo-branca.png"), ((227, 50, 27), "logo.png")]:
        out = Image.new("RGBA", rec.size, cor + (0,))
        out.putalpha(alfa)
        out = out.resize((rec.width * 2, rec.height * 2), Image.LANCZOS)
        out.save(RAIZ / "assets" / nome, optimize=True)
    print("logos", rec.width * 2, "x", rec.height * 2)


if __name__ == "__main__":
    logos()
    fotos()
