"use strict";
{
  const $ = (id) => document.getElementById(id);
  const T = window.TRABAJOS, FILTROS = ["todo", "diseno", "infraestructura", "integral"];
  const area = (t) => t.rotulo || (t.areas.length === 2 ? "Imagen + Infraestructura" : t.areas[0] === "diseno" ? "Imagen" : "Infraestructura");
  const crear = (tag, clase, texto) => { const n = document.createElement(tag); if (clase) n.className = clase; if (texto) n.textContent = texto; return n; };

  const tarjetas = T.map((t) => {
    const a = crear("a", "obra-tarjeta"), marco = crear("div", "marco"), img = crear("img"), pts = crear("div", "indice");
    a.href = "#" + t.id;
    img.src = `assets/trabajos/${t.id}/m1.jpg`; img.alt = ""; img.width = 720; img.height = 480; img.loading = "lazy";
    for (let i = 0; i < 3; i++) pts.append(crear("i"));
    pts.firstChild.className = "si";
    marco.append(img, pts);
    const etiqueta = crear("span", "area" + (t.areas.length === 2 ? " doble" : ""), area(t));
    a.append(marco, etiqueta, crear("h3", "", t.tipo), crear("p", "", t.titulo));
    // Al recorrer la tarjeta con el mouse se ven otras imágenes del trabajo.
    let n = 0;
    const ver = (i) => { if (i === n) return; n = i; img.src = `assets/trabajos/${t.id}/m${i + 1}.jpg`; [...pts.children].forEach((p, j) => p.classList.toggle("si", j === i)); };
    marco.addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; const r = marco.getBoundingClientRect(); ver(Math.min(2, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * 3)))); });
    marco.addEventListener("pointerleave", () => ver(0));
    $("grilla").append(a);
    return a;
  });

  let filtro = "todo";
  const entra = (t, f) => f === "todo" || (f === "integral" ? t.areas.length === 2 : t.areas.includes(f));
  function filtrar(f, animado) {
    filtro = f;
    const aplicar = () => {
      T.forEach((t, i) => { tarjetas[i].hidden = !entra(t, f); });
      for (const b of $("filtros").children) b.setAttribute("aria-pressed", String(b.dataset.filtro === f));
      $("cuenta").textContent = `${T.filter((t) => entra(t, f)).length} trabajos`;
    };
    if (!animado || !document.startViewTransition || JP.quieto.matches) return aplicar();
    tarjetas.forEach((c, i) => { c.style.viewTransitionName = "obra-" + T[i].id; });
    const v = document.startViewTransition(aplicar);
    v.ready.catch(() => {});
    v.finished.finally(() => tarjetas.forEach((c) => { c.style.viewTransitionName = ""; }));
  }
  $("filtros").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.filtro === filtro) return;
    history.replaceState(null, "", b.dataset.filtro === "todo" ? location.pathname : "#" + b.dataset.filtro);
    filtrar(b.dataset.filtro, true);
  });

  // ---------- Ficha de cada trabajo ----------
  const ficha = $("ficha");
  let t = null, n = 1;
  function imagen(i) {
    n = ((i - 1 + t.fotos) % t.fotos) + 1;
    $("f-imagen").src = `assets/trabajos/${t.id}/${n}.jpg`;
    $("f-imagen").alt = `${t.titulo}, imagen ${n} de ${t.fotos}`;
    [...$("f-minis").children].forEach((b, j) => b.setAttribute("aria-pressed", String(j + 1 === n)));
    if (!JP.quieto.matches) $("f-imagen").animate({ opacity: [0.25, 1] }, { duration: 220 });
  }
  // Anterior y siguiente recorren lo que muestra el filtro y, al terminar, vuelven a empezar.
  const vecino = (paso) => {
    const visibles = T.filter((x) => entra(x, filtro)), lista = visibles.includes(t) ? visibles : T;
    return lista[(lista.indexOf(t) + paso + lista.length) % lista.length];
  };
  function pasar(paso) {
    const id = vecino(paso).id;
    history.replaceState(null, "", "#" + id);
    abrir(id);
    if (!JP.quieto.matches) ficha.querySelector(".f-cuerpo").animate({ opacity: [0, 1], transform: [`translateX(${paso * 24}px)`, "none"] }, { duration: 240, easing: "ease-out" });
  }
  function abrir(id) {
    t = T.find((x) => x.id === id);
    if (!t) return;
    $("f-tipo").textContent = area(t);
    $("f-titulo").textContent = t.tipo;
    $("f-nombre").textContent = t.titulo;
    $("f-resumen").textContent = t.resumen;
    $("f-puntos").replaceChildren(...t.puntos.map((p) => crear("li", "", p)));
    $("f-pedir").href = `./?quiero=${t.pide.join(",")}#contacto`;
    $("f-manual").hidden = !t.manual;
    if (t.manual) $("f-manual").href = t.manual;
    $("f-previo").querySelector("b").textContent = vecino(-1).tipo;
    $("f-proximo").querySelector("b").textContent = vecino(1).tipo;
    $("f-minis").replaceChildren(...Array.from({ length: t.fotos }, (_, i) => {
      const b = crear("button"), img = crear("img");
      b.type = "button"; b.setAttribute("aria-label", `Ver imagen ${i + 1}`);
      img.src = `assets/trabajos/${t.id}/${i < 3 ? "m" : ""}${i + 1}.jpg`; img.alt = "";
      b.append(img); b.addEventListener("click", () => imagen(i + 1));
      return b;
    }));
    imagen(1);
    if (!ficha.open) ficha.showModal();
    ficha.scrollTop = 0;
  }
  function leerDireccion() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (FILTROS.includes(h)) { if (ficha.open) ficha.close(); filtrar(h, false); }
    else if (T.some((x) => x.id === h)) abrir(h);
    else if (ficha.open) ficha.close();
  }
  $("f-antes").addEventListener("click", () => imagen(n - 1));
  $("f-despues").addEventListener("click", () => imagen(n + 1));
  $("f-previo").addEventListener("click", () => pasar(-1));
  $("f-proximo").addEventListener("click", () => pasar(1));
  // En pantallas táctiles, las imágenes se pasan deslizando el dedo.
  let toque = null;
  $("f-imagen").addEventListener("touchstart", (e) => { toque = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  $("f-imagen").addEventListener("touchend", (e) => {
    if (!toque) return;
    const x = e.changedTouches[0].clientX - toque[0], y = e.changedTouches[0].clientY - toque[1];
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) imagen(n + (x < 0 ? 1 : -1));
    toque = null;
  }, { passive: true });
  $("f-cerrar").addEventListener("click", () => ficha.close());
  ficha.addEventListener("click", (e) => { if (e.target === ficha) ficha.close(); });
  ficha.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") imagen(n - 1); if (e.key === "ArrowRight") imagen(n + 1); });
  ficha.addEventListener("close", () => {
    if (T.some((x) => "#" + x.id === location.hash)) history.replaceState(null, "", location.pathname + (filtro === "todo" ? "" : "#" + filtro));
  });
  addEventListener("hashchange", leerDireccion);
  filtrar("todo", false);
  leerDireccion();
}
