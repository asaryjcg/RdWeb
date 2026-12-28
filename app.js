(() => {
  const $ = (s) => document.querySelector(s);
  const FAV_KEY = "rd27-favoritos";
  const favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"));
  let filtro = "todos";

  /* ---------- Hero ---------- */
  $("#hero-bg").style.backgroundImage = `url("${FOTO_PORTADA}")`;
  $("#titulo").innerHTML = CONFIG.titulo;
  $("#anio").textContent = CONFIG.anio;
  $("#kicker").textContent = CONFIG.kicker;
  $("#intro").textContent = CONFIG.intro;

  if (CONFIG.fechaViaje) {
    const cd = $("#countdown");
    const objetivo = new Date(CONFIG.fechaViaje + "T00:00:00");
    const tick = () => {
      const ms = objetivo - new Date();
      if (ms <= 0) { cd.innerHTML = "<div><b>🌴</b><span>¡Ya estamos!</span></div>"; return; }
      const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
      cd.innerHTML = `<div><b>${d}</b><span>días</span></div><div><b>${h}</b><span>horas</span></div><div><b>${m}</b><span>min</span></div>`;
    };
    cd.hidden = false; tick(); setInterval(tick, 30000);
  }

  /* ---------- Nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("load", onScroll); onScroll();

  /* ---------- Helpers ---------- */
  const comoLlegar = (s) => s.coords
    ? `https://www.google.com/maps/dir/?api=1&destination=${s.coords.join(",")}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.nombre + ", " + (s.zona || "") + ", República Dominicana")}`;
  const cat = (s) => CATEGORIAS[s.categoria] || { nombre: s.categoria, emoji: "📍" };
  const combinaHTML = (s) => {
    const otro = s.combina && SITIOS.find((x) => x.id === s.combina.id);
    if (!otro) return "";
    return `<div class="combina">
      <button data-ir="${otro.id}">🔗 Combínalo con <b>${otro.nombre}</b> →</button>
      ${s.combina.nota ? `<p>${s.combina.nota}</p>` : ""}
    </div>`;
  };

  /* ---------- Chips ---------- */
  const chips = $("#chips");
  const renderChips = () => {
    const usadas = Object.keys(CATEGORIAS).filter((k) => SITIOS.some((s) => s.categoria === k));
    const opciones = [["todos", "✨ Todo", SITIOS.length],
      ...usadas.map((k) => [k, `${CATEGORIAS[k].emoji} ${CATEGORIAS[k].nombre}`, SITIOS.filter((s) => s.categoria === k).length])];
    if (favs.size) opciones.push(["favs", "❤️ Mis favoritos", SITIOS.filter((s) => favs.has(s.id)).length]);
    chips.innerHTML = opciones.map(([k, label, n]) =>
      `<button class="chip ${filtro === k ? "active" : ""}" data-k="${k}" role="tab">${label}<span class="n">${n}</span></button>`).join("");
  };
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    filtro = b.dataset.k; renderChips(); renderGrid();
  });

  /* ---------- Cards ---------- */
  const grid = $("#grid");
  const renderGrid = () => {
    const lista = SITIOS.filter((s) => filtro === "todos" || (filtro === "favs" ? favs.has(s.id) : s.categoria === filtro));
    if (!lista.length) { grid.innerHTML = `<p class="empty">Aquí no hay nada todavía… ¡pronto más sitios! 🌴</p>`; return; }
    grid.innerHTML = lista.map((s, i) => `
      <article class="card" id="sitio-${s.id}" style="animation-delay:${i * 70}ms">
        <div class="card-img ${s.foto ? "" : "sin-foto"}" ${s.foto ? `data-foto="${s.foto}"` : ""}>
          ${s.foto
            ? `<img src="${s.foto}" alt="${s.nombre}" loading="lazy" />`
            : `<div class="placeholder"><span>${s.icono || cat(s).emoji}</span></div>`}
          <span class="tag">${cat(s).emoji} ${cat(s).nombre}</span>
          <button class="fav ${favs.has(s.id) ? "on" : ""}" data-id="${s.id}" aria-label="Favorito">${favs.has(s.id) ? "❤️" : "🤍"}</button>
          ${s.credito
            ? s.credito.enlace
              ? `<a class="credito" href="${s.credito.enlace}" target="_blank" rel="noopener">${s.credito.texto}</a>`
              : `<span class="credito">${s.credito.texto}</span>`
            : ""}
        </div>
        <div class="card-body">
          ${s.zona ? `<p class="zona">📍 ${s.zona}</p>` : ""}
          <h3>${s.nombre}</h3>
          ${s.descripcion ? `<p class="desc">${s.descripcion}</p>` : ""}
          <ul class="meta">
            ${s.precio ? `<li>💵 ${s.precio}</li>` : ""}
            ${s.duracion ? `<li>⏱️ ${s.duracion}</li>` : ""}
            ${s.nivel ? `<li>🥾 Nivel ${s.nivel.toLowerCase()}</li>` : ""}
          </ul>
          ${s.consejo ? `<div class="tip">${s.consejo}</div>` : ""}
          ${combinaHTML(s)}
          ${s.puntos && s.puntos.length ? `<details class="puntos"><summary>📌 Qué ver (${s.puntos.length})</summary><ul>${s.puntos.map((p) => `<li>${p}</li>`).join("")}</ul></details>` : ""}
          ${s.masInfo ? `<details><summary>Más detalles</summary><p>${s.masInfo}</p></details>` : ""}
          <div class="actions">
            ${s.enlace ? `<a class="btn" href="${s.enlace}" target="_blank" rel="noopener">🌐 Ver web</a>` : ""}
            <a class="btn ghost" href="${comoLlegar(s)}" target="_blank" rel="noopener">🧭 Cómo llegar</a>
            ${s.coords ? `<button class="btn ghost" data-mapa="${s.id}">🗺️ Mapa</button>` : ""}
          </div>
        </div>
      </article>`).join("");
  };

  grid.addEventListener("click", (e) => {
    if (e.target.closest(".credito")) return;
    const fav = e.target.closest(".fav");
    if (fav) {
      const id = fav.dataset.id;
      favs.has(id) ? favs.delete(id) : favs.add(id);
      localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
      if (filtro === "favs" && !favs.size) filtro = "todos";
      renderChips(); renderGrid(); return;
    }
    const m = e.target.closest("[data-mapa]");
    if (m) { verEnMapa(m.dataset.mapa); return; }
    const ir = e.target.closest("[data-ir]");
    if (ir) { irAFicha(ir.dataset.ir); return; }
    const img = e.target.closest(".card-img[data-foto]");
    if (img) abrirLightbox([img.dataset.foto], 0);
  });

  /* ---------- Map ---------- */
  const marcadores = {};
  let map;
  const conCoords = SITIOS.filter((s) => s.coords);
  if (window.L && conCoords.length) {
    map = L.map("map", { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);
    conCoords.forEach((s) => {
      const icon = L.divIcon({ className: "", html: `<div class="pin"><span>${cat(s).emoji}</span></div>`, iconSize: [42, 42], iconAnchor: [21, 42], popupAnchor: [0, -40] });
      marcadores[s.id] = L.marker(s.coords, { icon }).addTo(map).bindPopup(`
        <div class="popup">
          ${s.foto ? `<img src="${s.foto}" alt="" />` : ""}
          <div><b>${s.nombre}</b>${s.zona || ""}<br><a href="#sitio-${s.id}" data-ir="${s.id}">Ver ficha ↑</a></div>
        </div>`);
    });
    map.fitBounds(L.latLngBounds(conCoords.map((s) => s.coords)), { padding: [60, 60], maxZoom: 12 });
    map.on("popupopen", (e) => {
      const a = e.popup.getElement().querySelector("[data-ir]");
      if (a) a.onclick = (ev) => { ev.preventDefault(); irAFicha(a.dataset.ir); };
    });
  } else {
    $("#mapa").hidden = true;
  }

  function verEnMapa(id) {
    $("#mapa").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => { map.flyTo(marcadores[id].getLatLng(), 13, { duration: 1.2 }); marcadores[id].openPopup(); }, 500);
  }
  function irAFicha(id) {
    if (!document.getElementById("sitio-" + id)) { filtro = "todos"; renderChips(); renderGrid(); }
    const card = document.getElementById("sitio-" + id);
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("highlight");
    setTimeout(() => card.classList.remove("highlight"), 2000);
  }

  /* ---------- Gallery + Lightbox ---------- */
  $("#gallery").innerHTML = GALERIA.map((src, i) => `<img src="${src}" alt="" loading="lazy" data-i="${i}" />`).join("");
  $("#gallery").addEventListener("click", (e) => { if (e.target.dataset.i) abrirLightbox(GALERIA, +e.target.dataset.i); });

  const lb = $("#lightbox"), lbImg = $("#lb-img");
  let lbLista = [], lbIdx = 0;
  function abrirLightbox(lista, i) {
    lbLista = lista; lbIdx = i; lbImg.src = lista[i];
    lb.querySelector(".lb-prev").hidden = lb.querySelector(".lb-next").hidden = lista.length < 2;
    lb.hidden = false; document.body.style.overflow = "hidden";
  }
  const cerrar = () => { lb.hidden = true; document.body.style.overflow = ""; };
  const mover = (d) => { lbIdx = (lbIdx + d + lbLista.length) % lbLista.length; lbImg.src = lbLista[lbIdx]; };
  lb.addEventListener("click", (e) => {
    if (e.target.closest(".lb-prev")) mover(-1);
    else if (e.target.closest(".lb-next")) mover(1);
    else if (e.target !== lbImg) cerrar();
  });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowLeft" && lbLista.length > 1) mover(-1);
    if (e.key === "ArrowRight" && lbLista.length > 1) mover(1);
  });

  renderChips(); renderGrid();
})();
