/* Monta as seções dinâmicas a partir do config.js */
{
  const B = BANDA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t = "") => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const linkRede = {
    instagram: B.instagram,
    youtube: B.youtube,
    spotify: B.spotify,
    whatsapp: B.whatsapp ? `https://wa.me/${B.whatsapp}?text=${encodeURIComponent("Olá! Quero saber sobre um show da Social Stigma.")}` : "",
    email: B.email ? `mailto:${B.email}` : "",
  };

  $$("[data-ano]").forEach(el => (el.textContent = new Date().getFullYear()));
  $$("[data-link]").forEach(a => {
    const url = linkRede[a.dataset.link];
    if (url) a.href = url; else a.remove();
  });

  // Topo fica sólido ao rolar
  const topo = $(".topo");
  const marcaTopo = () => topo.classList.toggle("solido", scrollY > 40);
  addEventListener("scroll", marcaTopo, { passive: true });
  marcaTopo();

  // Fotos do hero em rodízio
  const heroBox = $("[data-hero]");
  const pontos = $("[data-hero-pontos]");
  const heroFotos = B.hero || [];
  heroBox.innerHTML = heroFotos.map((src, i) => `<img src="${esc(src)}" alt="" ${i ? 'loading="lazy"' : ""}>`).join("");
  const heroImgs = $$("img", heroBox);
  let atual = 0, timer = null;
  const mostra = i => {
    atual = (i + heroImgs.length) % heroImgs.length;
    heroImgs.forEach((img, k) => img.classList.toggle("ativa", k === atual));
    $$("button", pontos).forEach((b, k) => b.setAttribute("aria-current", k === atual));
  };
  if (heroImgs.length > 1) {
    pontos.innerHTML = heroImgs.map((_, i) => `<button aria-label="Foto ${i + 1}"></button>`).join("");
    pontos.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      mostra($$("button", pontos).indexOf(b));
      clearInterval(timer);
    });
    if (!calmo) timer = setInterval(() => mostra(atual + 1), 4000);
  }
  if (heroImgs.length) mostra(0);

  // YouTube: player + playlist
  const videos = (B.videos || []).filter(v => v.id);
  const tela = $("[data-player]");
  const lista = $("[data-playlist]");
  const thumb = (id, q = "mqdefault") => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/${q}.jpg`;
  const capa = v => {
    tela.innerHTML = `<button class="capa-btn" aria-label="Assistir ${esc(v.titulo)}">
        <img alt="">
        <span class="capa-info"><span class="play"></span><strong>${esc(v.titulo)}</strong></span>
      </button>`;
    $$("button", lista).forEach(b => b.setAttribute("aria-current", b.dataset.id === v.id));
    melhorCapa($("img", tela), v.id);
  };
  // tenta a capa em alta; se não existir (o YouTube devolve uma imagem cinza de 120px), cai para a próxima
  const melhorCapa = (img, id) => {
    const ordem = ["maxresdefault", "sddefault", "hqdefault"];
    let i = 0;
    const tenta = () => { img.src = thumb(id, ordem[i]); };
    img.onload = () => { if (img.naturalWidth <= 120 && i < ordem.length - 1) { i++; tenta(); } };
    img.onerror = () => { if (i < ordem.length - 1) { i++; tenta(); } };
    tenta();
  };
  const toca = id => {
    // aberto direto do arquivo (file://), o YouTube recusa tocar embutido: abre no YouTube
    if (location.protocol === "file:") {
      window.open(`https://www.youtube.com/watch?v=${encodeURIComponent(id)}`, "_blank", "noopener");
      return;
    }
    tela.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    $$("button", lista).forEach(b => b.setAttribute("aria-current", b.dataset.id === id));
  };
  if (videos.length) {
    lista.innerHTML = videos.map(v =>
      `<li><button data-id="${esc(v.id)}">
         <img src="${thumb(v.id)}" alt="" loading="lazy">
         <span>${esc(v.titulo)}<small>${esc(v.duracao || "")}</small></span>
       </button></li>`
    ).join("");
    capa(videos[0]);
    tela.addEventListener("click", e => { if (e.target.closest(".capa-btn")) toca($("[aria-current=true]", lista)?.dataset.id || videos[0].id); });
    lista.addEventListener("click", e => {
      const b = e.target.closest("button[data-id]");
      if (b) toca(b.dataset.id);
    });
  } else {
    $("#videos").remove();
  }

  // Reels do Instagram
  const reels = B.reels || [];
  if (reels.length) {
    $("[data-reels]").innerHTML = reels.map(r =>
      `<a class="reel" href="${esc(r.url)}" target="_blank" rel="noopener" aria-label="Assistir ${esc(r.titulo)} no Instagram">
         <img src="${esc(r.capa)}" alt="" loading="lazy">
         <span class="play"></span>
         <span class="reel-info"><strong>${esc(r.titulo)}</strong><small>${esc(r.data || "")}</small></span>
       </a>`
    ).join("");
  } else {
    $("#reels").remove();
  }

  // Carrossel de fotos
  const fotos = (typeof GALERIA !== "undefined" && GALERIA.length) ? GALERIA : (B.fotos || []);
  const lb = $(".lightbox");
  const car = $("[data-carrossel]");
  const contador = $("[data-contador]");
  if (!fotos.length) {
    $("#fotos").remove();
  } else {
    car.innerHTML = fotos.map((f, i) =>
      `<figure class="slide"><button data-i="${i}" aria-label="Ampliar foto ${i + 1}"><img src="${esc(f.mini || f.src)}" alt="${esc(f.legenda || "Social Stigma ao vivo")}" loading="lazy"${f.w ? ` width="${f.w}" height="${f.h}"` : ""}></button>
       ${f.legenda ? `<figcaption>${esc(f.legenda)}</figcaption>` : ""}</figure>`
    ).join("");
    // mural em duas fileiras: setas rolam quase uma tela por vez
    const passo = dir => car.scrollBy({ left: dir * car.clientWidth * 0.8, behavior: calmo ? "auto" : "smooth" });
    const conta = () => {
      const fim = car.scrollLeft + car.clientWidth >= car.scrollWidth - 4;
      const vistos = fim ? fotos.length : Math.max(1, Math.round(fotos.length * (car.scrollLeft + car.clientWidth) / car.scrollWidth));
      contador.textContent = `${vistos} / ${fotos.length}`;
    };
    car.addEventListener("scroll", () => requestAnimationFrame(conta), { passive: true });
    addEventListener("resize", conta);
    conta();
    $$("[data-seta]").forEach(b => b.addEventListener("click", () => passo(Number(b.dataset.seta))));
    car.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") passo(1);
      if (e.key === "ArrowLeft") passo(-1);
    });
    car.addEventListener("click", e => {
      const btn = e.target.closest("button[data-i]");
      if (!btn) return;
      const f = fotos[btn.dataset.i];
      $("img", lb).src = f.src;
      $("img", lb).alt = f.legenda || "";
      $(".lightbox-legenda", lb).textContent = f.legenda || "";
      lb.hidden = false;
    });
  }
  const fechar = () => (lb.hidden = true);
  lb.addEventListener("click", e => { if (e.target === lb || e.target.closest(".lightbox-fechar")) fechar(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") fechar(); });

  // Palcos
  $("[data-palcos]").innerHTML = (B.palcos || []).map(p =>
    `<li><strong>${esc(p.nome)}</strong>${p.local ? `<span>${esc(p.local)}</span>` : ""}</li>`
  ).join("");

  // Agenda
  const hoje = new Date().toISOString().slice(0, 10);
  const futuras = (B.agenda || []).filter(s => s.data >= hoje).sort((a, b) => a.data.localeCompare(b.data));
  $("[data-agenda]").innerHTML = futuras.length
    ? futuras.map(s => {
        const d = new Date(s.data + "T12:00:00");
        const dia = d.toLocaleDateString("pt-BR", { day: "2-digit" });
        const mes = d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
        return `<li>
          <div class="data">${dia} ${esc(mes)}</div>
          <div class="info"><h3>${esc(s.show)}</h3><p>${esc(s.local)}, ${esc(s.cidade)}</p></div>
          ${s.link ? `<a class="btn" href="${esc(s.link)}" target="_blank" rel="noopener">Ingressos</a>` : ""}
        </li>`;
      }).join("")
    : `<li class="agenda-vazia">Novas datas em breve. As próximas saem primeiro no ${linkRede.instagram ? `<a href="${esc(linkRede.instagram)}" target="_blank" rel="noopener">Instagram da banda</a>` : "Instagram da banda"}.</li>`;

  // Integrantes
  $("[data-integrantes]").innerHTML = (B.integrantes || []).map(p =>
    `<div class="integrante">
       <p class="funcao">${esc(p.funcao)}</p>
       <h3>${esc(p.nome)}</h3>
       ${p.instagram ? `<a class="arroba" href="https://www.instagram.com/${esc(p.instagram)}/" target="_blank" rel="noopener">@${esc(p.instagram)}</a>` : ""}
     </div>`
  ).join("");

  // Contato
  const contato = [];
  if (linkRede.whatsapp) contato.push(`<a class="btn" href="${esc(linkRede.whatsapp)}" target="_blank" rel="noopener">Chamar no WhatsApp</a>`);
  if (linkRede.instagram) contato.push(`<a class="btn${contato.length ? " btn-vazado" : ""}" href="${esc(linkRede.instagram)}" target="_blank" rel="noopener">Direct no Instagram</a>`);
  if (linkRede.email) contato.push(`<a class="btn btn-vazado" href="${esc(linkRede.email)}">${esc(B.email)}</a>`);
  $("[data-contato]").innerHTML = contato.join("");

  // Menu no celular
  const menuBtn = $(".menu-btn");
  const menu = $(".menu");
  const abreMenu = aberto => {
    menu.classList.toggle("aberto", aberto);
    menuBtn.setAttribute("aria-expanded", aberto);
    menuBtn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  };
  menuBtn.addEventListener("click", () => abreMenu(!menu.classList.contains("aberto")));
  $$("a", menu).forEach(a => a.addEventListener("click", () => abreMenu(false)));
  // fecha ao tocar fora do topo ou apertar Esc
  document.addEventListener("click", e => { if (!e.target.closest(".topo")) abreMenu(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("aberto")) { abreMenu(false); menuBtn.focus(); }
  });
}
