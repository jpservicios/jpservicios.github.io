"use strict";
{
  const $ = (id) => document.getElementById(id);
  const WHATSAPP = "5493417184601";

  // ---------- Portada: las palabras se funden, sin mover nada ----------
  const frases = [...$("frases").children], locales = [...$("cuadra").querySelectorAll(".local")];
  if (!JP.quieto.matches) {
    // Tres vueltas y queda en la frase principal.
    let i = 0, quedan = frases.length * 3;
    const cambiar = () => {
      if (document.hidden) return;
      frases[i].classList.remove("ve");
      i = (i + 1) % frases.length;
      frases[i].classList.add("ve");
      // «De lo demás» enciende toda la cuadra; cada otra frase, su local.
      locales.forEach((l, n) => l.classList.toggle("on", i === 0 || n === i - 1));
      if (--quedan === 0) clearInterval(reloj);
    };
    const reloj = setInterval(cambiar, 2800);
  }

  // El punto del logo salta en su lugar al pasar el mouse o tocarlo.
  const marca = $("marca"), punto = $("punto");
  let salto = null;
  marca.addEventListener("pointerenter", () => {
    if (JP.quieto.matches || salto?.playState === "running") return;
    const y = (n) => `translateY(${n}px)`;
    salto = punto.animate([
      { transform: y(0), easing: "cubic-bezier(.2,.7,.4,1)" },
      { transform: y(-30), offset: 0.32, easing: "cubic-bezier(.6,0,.8,.3)" },
      { transform: y(0), offset: 0.6, easing: "cubic-bezier(.2,.7,.4,1)" },
      { transform: y(-10), offset: 0.78, easing: "cubic-bezier(.6,0,.8,.3)" },
      { transform: y(0) }
    ], { duration: 760 });
  });

  function validar(campo, texto) {
    const mal = !campo.value.trim();
    campo.setAttribute("aria-invalid", String(mal));
    $("e-" + campo.id).textContent = mal ? texto : "";
    return !mal;
  }

  // ---------- Servicios: lo encendido viaja en el mensaje de WhatsApp ----------
  const llaves = [...document.querySelectorAll(".llave")];
  const elegidos = new Set();
  const nombresElegidos = () => llaves.filter((l) => elegidos.has(l.dataset.servicio)).map((l) => l.dataset.nombre);
  // Lo elegido se escribe en «Contame un poco». Si la persona ya cambió ese texto, se respeta el suyo.
  const mensaje = $("mensaje");
  let borrador = "";
  function redactar() {
    const textos = llaves.filter((l) => elegidos.has(l.dataset.servicio)).map((l) => l.dataset.texto);
    const nuevo = !textos.length ? "" : textos.length === 1 ? `Necesito ${textos[0]}.` : `Necesito:\n${textos.map((t) => "- " + t).join("\n")}`;
    const actual = mensaje.value;
    if (nuevo === borrador) return;
    if (!actual.trim()) mensaje.value = nuevo;
    else if (!borrador) mensaje.value = nuevo + "\n\n" + actual;
    else if (actual.includes(borrador)) mensaje.value = actual.replace(borrador, () => nuevo).trim();
    borrador = nuevo;
    if (nuevo && mensaje.getAttribute("aria-invalid") === "true") validar(mensaje, "");
  }
  function sincronizar() {
    redactar();
    for (const l of llaves) l.setAttribute("aria-pressed", String(elegidos.has(l.dataset.servicio)));
    const nombres = nombresElegidos();
    $("elegidos").textContent = !nombres.length ? "Tocá un servicio para encenderlo." : nombres.length === llaves.length ? "Todo encendido: imagen e infraestructura completos." : `Encendiste: ${nombres.join(", ")}.`;
    $("pedir").textContent = nombres.length ? "Pedir presupuesto" : "Pedir diagnóstico";
    $("resumen").classList.toggle("activo", nombres.length > 0);
  }
  const alternar = (id, si) => { if (si) elegidos.add(id); else elegidos.delete(id); sincronizar(); };
  for (const l of llaves) l.addEventListener("click", () => alternar(l.dataset.servicio, !elegidos.has(l.dataset.servicio)));
  const pedido = new URLSearchParams(location.search).get("quiero");
  if (pedido) for (const id of pedido.split(",")) if (llaves.some((l) => l.dataset.servicio === id)) elegidos.add(id);
  sincronizar();

  // ---------- Cintas de trabajos ----------
  // Andan solas; las flechas, el dedo y el teclado corren la misma animación.
  function mover(cinta, pista) {
    const anim = pista.getAnimations()[0], sentido = cinta.classList.contains("inversa") ? -1 : 1;
    const paso = () => pista.children[1].offsetLeft - pista.children[0].offsetLeft;
    const correr = (px) => {
      const d = anim.effect.getComputedTiming().duration, t = Number(anim.currentTime) + sentido * px / (pista.offsetWidth / 2) * d;
      anim.currentTime = ((t % d) + d) % d;
    };
    let falta = 0, antes = 0;
    const cuadro = (t) => {
      const px = Math.abs(falta) < 0.5 ? falta : falta * (1 - Math.exp(-Math.min(t - antes, 50) / 110));
      antes = t; falta -= px; correr(px);
      if (falta) requestAnimationFrame(cuadro);
    };
    const deslizar = (px) => { const andando = falta !== 0; falta += px; if (!andando && falta) { antes = performance.now(); requestAnimationFrame(cuadro); } };
    for (const b of cinta.parentElement.querySelectorAll(".flecha")) b.addEventListener("click", () => {
      const px = Number(b.dataset.lado) * paso();
      if (anim) deslizar(px); else cinta.scrollBy({ left: px });
    });
    if (!anim) return;
    // Con el teclado, el trabajo enfocado se trae a la vista.
    pista.addEventListener("focusin", (e) => {
      if (!e.target.matches(":focus-visible")) return;
      const r = e.target.getBoundingClientRect();
      if (r.left < 80 || r.right > innerWidth - 80) deslizar(r.left - (innerWidth - r.width) / 2);
    });
    let x = null, recorrido = 0;
    const soltar = () => { x = null; cinta.classList.remove("agarrada"); };
    cinta.addEventListener("pointerdown", (e) => { recorrido = 0; if (e.pointerType === "mouse") return; x = e.clientX; cinta.classList.add("agarrada"); });
    cinta.addEventListener("pointermove", (e) => { if (x === null) return; const px = x - e.clientX; x = e.clientX; recorrido += Math.abs(px); correr(px); });
    for (const n of ["pointerup", "pointercancel", "pointerleave"]) cinta.addEventListener(n, soltar);
    cinta.addEventListener("click", (e) => { if (recorrido > 10) e.preventDefault(); }, true);
  }
  for (const area of ["infraestructura", "diseno"]) {
    const cinta = $("cinta-" + area), pista = document.createElement("div");
    const lista = window.TRABAJOS.filter((t) => (t.areas.length === 2 ? true : t.areas[0] === area));
    for (const copia of [0, 1]) for (const t of lista) {
      const a = document.createElement("a"), img = document.createElement("img"), s = document.createElement("span");
      a.href = "trabajos.html#" + t.id;
      // En los proyectos con las dos áreas, cada cinta muestra su mitad.
      img.src = `assets/trabajos/${t.id}/m${area === "diseno" && t.areas.length === 2 ? 2 : 1}.jpg`;
      img.alt = ""; img.width = 720; img.height = 480; img.loading = "lazy"; img.draggable = false;
      s.textContent = t.titulo;
      if (copia) { a.tabIndex = -1; a.setAttribute("aria-hidden", "true"); }
      a.append(img, s); pista.append(a);
    }
    cinta.append(pista);
    mover(cinta, pista);
  }

  // ---------- Proceso: el punto avanza con el desplazamiento ----------
  const pasos = $("pasos"), items = [...pasos.children];
  let pedidoCuadro = false;
  const avanzar = () => {
    pedidoCuadro = false;
    pasos.style.setProperty("--largo", items.at(-1).offsetTop + "px");
    const r = pasos.getBoundingClientRect();
    const p = JP.quieto.matches ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.82 - r.top) / (innerHeight * 0.34 + r.height * 0.5)));
    pasos.style.setProperty("--avance", p);
    items.forEach((li, i) => li.classList.toggle("hecho", p >= i / (items.length - 1) - 0.01));
  };
  addEventListener("scroll", () => { if (!pedidoCuadro) { pedidoCuadro = true; requestAnimationFrame(avanzar); } }, { passive: true });
  addEventListener("resize", avanzar);
  avanzar();

  // ---------- Reporte de ejemplo ----------
  for (const i of document.querySelectorAll(".disco i")) {
    if (JP.quieto.matches) i.style.width = i.dataset.valor + "%";
    else JP.alVer(i.closest("table"), () => { i.style.width = i.dataset.valor + "%"; });
    if (Number(i.dataset.valor) > 85) i.classList.add("alerta");
  }
  if (!JP.quieto.matches) {
    const globos = [...document.querySelectorAll("#chat .globo")];
    for (const g of globos) g.classList.add("espera");
    JP.alVer($("chat"), () => globos.forEach((g, i) => setTimeout(() => g.classList.remove("espera"), 250 + i * 1100)));
  }

  // ---------- Contacto ----------
  document.querySelector("[data-promo]").addEventListener("click", () => { $("promo").checked = true; });
  $("duda").addEventListener("submit", (e) => {
    e.preventDefault();
    const pregunta = $("pregunta");
    if (!validar(pregunta, "Escribí tu pregunta.")) { pregunta.focus(); return; }
    JP.medir("whatsapp");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola JP, tengo una pregunta:\n\n" + pregunta.value.trim())}`, "_blank", "noopener,noreferrer");
  });
  $("formulario").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("nombre");
    const okNombre = validar(nombre, "Escribí tu nombre.");
    const okMensaje = validar(mensaje, "Contame en una línea qué necesitás.");
    if (!okNombre || !okMensaje) { (okNombre ? mensaje : nombre).focus(); return; }
    const negocio = $("negocio").value.trim();
    const nombres = nombresElegidos();
    const texto = [
      `Hola JP, soy ${nombre.value.trim()}${negocio ? `, de ${negocio}` : ""}.`,
      // Si el texto sugerido sigue en el mensaje, no hace falta repetir los servicios.
      !nombres.length ? "Quiero un diagnóstico para saber qué necesito." : mensaje.value.includes(borrador) ? "" : `Servicios elegidos: ${nombres.join(", ")}.`,
      mensaje.value.trim(),
      $("promo").checked ? "Me interesa la promo lanzamiento." : ""
    ].filter(Boolean).join("\n\n");
    JP.medir("formulario");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
    $("aviso").textContent = "Listo: el mensaje está en WhatsApp. Falta que lo envíes desde ahí. Si no se abrió, usá el botón de WhatsApp.";
  });
}
