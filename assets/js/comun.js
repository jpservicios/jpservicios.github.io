"use strict";
// Barra, tema y apariciones: lo que comparten todas las páginas.
window.JP = {
  quieto: matchMedia("(prefers-reduced-motion: reduce)"),
  // En la web publicada no se mide nada.
  medir() {},
  // Avisa una sola vez, cuando el elemento entra en pantalla.
  alVer(el, hacer, margen = "0px 0px -12% 0px") {
    const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { o.disconnect(); hacer(el); } }, { rootMargin: margen });
    o.observe(el);
  }
};
{
  const $ = (id) => document.getElementById(id), raiz = document.documentElement;

  const menu = $("menu"), nav = $("nav");
  if (menu) {
    const abrir = (si) => { nav.classList.toggle("abierto", si); menu.setAttribute("aria-expanded", String(si)); };
    menu.addEventListener("click", () => abrir(menu.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) abrir(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("abierto")) { abrir(false); menu.focus(); } });
  }

  const tema = $("tema");
  const pintar = () => tema.setAttribute("aria-checked", String(raiz.dataset.tema === "oscuro"));
  pintar();
  tema.addEventListener("click", () => {
    const nuevo = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";
    const cambiar = () => { raiz.dataset.tema = nuevo; pintar(); };
    try { localStorage.setItem("tema", nuevo); } catch {}
    if (!document.startViewTransition || JP.quieto.matches) return cambiar();
    // El tema nuevo se abre como un círculo desde el punto del deslizante.
    const r = tema.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    raiz.classList.add("cambia-tema");
    const v = document.startViewTransition(cambiar);
    v.ready.then(() => raiz.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radio}px at ${x}px ${y}px)`] }, { duration: 520, easing: "ease-out", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
    v.finished.finally(() => raiz.classList.remove("cambia-tema"));
  });

  // Flecha para volver arriba: aparece al bajar y se corre si la barra de servicios ocupa su lugar.
  const arriba = $("arriba");
  if (arriba) {
    const barra = $("resumen");
    let pedido = false;
    const ubicar = () => {
      pedido = false;
      arriba.classList.toggle("ve", scrollY > innerHeight * 0.6);
      const r = barra?.classList.contains("activo") ? barra.getBoundingClientRect() : null;
      const tapa = r && r.top < innerHeight - 16 && r.bottom > innerHeight - 72;
      arriba.style.setProperty("--sube", tapa ? `${Math.round(r.top - innerHeight + 8)}px` : "0px");
    };
    const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(ubicar); } };
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    document.addEventListener("click", pedir);
    arriba.addEventListener("click", () => scrollTo({ top: 0, behavior: JP.quieto.matches ? "auto" : "smooth" }));
    ubicar();
  }

  if (!JP.quieto.matches) {
    for (const el of document.querySelectorAll("[data-ver]")) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.classList.add("espera");
      JP.alVer(el, () => el.classList.remove("espera"));
    }
  }
  for (const a of document.querySelectorAll("[data-evento]")) a.addEventListener("click", () => JP.medir(a.dataset.evento));
}
