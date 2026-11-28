/* ============================================================
   SOCIAL STIGMA — CONFIGURAÇÃO DO SITE
   Edite SÓ este arquivo para trocar links, fotos, vídeos e agenda.
   ============================================================ */

const BANDA = {
  nome: "Social Stigma",
  cidade: "Jaguaruana — CE",

  // Redes (deixe "" para esconder)
  instagram: "https://www.instagram.com/social_stigma.official/",
  youtube:   "https://www.youtube.com/@socialstigmaoficial",
  spotify:   "",
  whatsapp:  "",                        // só números, com DDI 55 + DDD. ex.: "5588999999999"
  email:     "",

  // Fotos do fundo do topo (versões P&B, passam sozinhas)
  hero: ["assets/hero/hero-1.jpg", "assets/hero/hero-2.jpg", "assets/hero/hero-3.jpg", "assets/hero/hero-4.jpg", "assets/hero/hero-5.jpg", "assets/hero/hero-6.jpg", "assets/hero/hero-7.jpg", "assets/hero/hero-8.jpg", "assets/hero/hero-9.jpg", "assets/hero/hero-10.jpg", "assets/hero/hero-11.jpg", "assets/hero/hero-12.jpg", "assets/hero/hero-13.jpg"],

  // YouTube: o primeiro é o destaque; os outros formam a playlist ao lado
  videos: [
    { id: "tkEsa5fzC8k", titulo: "My Own Summer (Shove It) — cover Deftones", duracao: "3:38" },
    { id: "Ew0vOqzOdeo", titulo: "Show na Cervejaria Cabocla, Mossoró-RN — Mini-doc", duracao: "1:04:21" },
    { id: "_Z6kqHIQsCA", titulo: "Change (In the House of Flies) — ao vivo em Fortaleza", duracao: "5:04" },
    { id: "bAM6x10tiyg", titulo: "Pink Maggit — ao vivo em Fortaleza", duracao: "4:43" },
    { id: "3yglicL-rvs", titulo: "RX Queen — ao vivo em Fortaleza", duracao: "3:42" },
    { id: "kN5IhnxBpX4", titulo: "Korea — ao vivo em Fortaleza", duracao: "3:07" },
  ],

  // Reels do Instagram (capa salva em assets/reels/)
  reels: [
    { url: "https://www.instagram.com/reel/Dd_6dNHMZHw/", capa: "assets/reels/Dd_6dNHMZHw.jpg", titulo: "Tempest", data: "2 out 2026" },
    { url: "https://www.instagram.com/reel/DXxxI6LslwY/", capa: "assets/reels/DXxxI6LslwY.jpg", titulo: "Ao vivo", data: "30 abr 2026" },
    { url: "https://www.instagram.com/reel/DXVGJslD6f5/", capa: "assets/reels/DXVGJslD6f5.jpg", titulo: "Especial Deftones", data: "19 abr 2026" },
    { url: "https://www.instagram.com/reel/DWj2aVxDy1v/", capa: "assets/reels/DWj2aVxDy1v.jpg", titulo: "Ao vivo", data: "31 mar 2026" },
    { url: "https://www.instagram.com/reel/DWiQtI_jaLP/", capa: "assets/reels/DWiQtI_jaLP.jpg", titulo: "Ao vivo", data: "30 mar 2026" },
    { url: "https://www.instagram.com/reel/DWiQZ31DeEQ/", capa: "assets/reels/DWiQZ31DeEQ.jpg", titulo: "Ao vivo", data: "30 mar 2026" },
  ],

  // Fotos do carrossel: vêm da pasta Fotos/ via "python gerar-galeria.py" (galeria.js)

  // Palcos e eventos (do YouTube e dos destaques do Instagram)
  palcos: [
    { nome: "Especial Deftones", local: "Limoeiro do Norte, CE" },
    { nome: "Cervejaria Cabocla", local: "Mossoró, RN · mar 2025" },
    { nome: "Rock em Rio", local: "Chorozinho, CE" },
    { nome: "JGG 2026", local: "Jaguaruana, CE" },
    { nome: "Rock in Praça", local: "Jaguaruana, CE" },
    { nome: "Rock UFC", local: "Russas, CE" },
    { nome: "Tabula Rock", local: "Tabuleiro do Norte, CE" },
    { nome: "Nu Generation 2", local: "Fortaleza, CE" },
    { nome: "A Praça É Rock", local: "Quixadá, CE" },
    { nome: "Valhalla", local: "Mossoró, RN" },
    { nome: "Rock Beer", local: "Mossoró, RN" },
  ],

  // Agenda (deixe vazio para mostrar "novas datas em breve")
  agenda: [
    // { data: "2026-12-13", local: "Nome da Casa", cidade: "Jaguaruana — CE", show: "Tributo Deftones", link: "" },
  ],

  // Integrantes (instagram = só o @, sem o símbolo)
  integrantes: [
    { nome: "Gabriel Fariaz", funcao: "Voz", instagram: "fariaz.g" },
    { nome: "Carlos Alberto", funcao: "Guitarra", instagram: "carlos_alberto0220" },
    { nome: "Bruno Gustavo", funcao: "Baixo", instagram: "brunoguns17" },
    { nome: "Dárcio Matheus", funcao: "Bateria", instagram: "darciomatheus" },
  ],
};
