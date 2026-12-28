"use strict";
// Fondo general a prueba: vías con el trazo redondo de la marca y pulsos que las recorren.
{
  const lienzo = document.createElement("canvas"), ctx = lienzo.getContext("2d");
  lienzo.className = "fondo"; lienzo.setAttribute("aria-hidden", "true");
  document.body.prepend(lienzo);
  const ALTO = 1000, quieto = JP.quieto;
  let w = 0, h = 0, vias = [], colores = {}, antes = 0, scrollAntes = scrollY;

  // Une los puntos con tramos rectos y esquinas redondeadas.
  const trazo = (p, r) => p.map(([x, y], i) => {
    if (!i) return `M${x} ${y}`;
    const s = p[i + 1];
    if (!s) return `L${x} ${y}`;
    const a = p[i - 1], corte = ([m, n]) => { const d = Math.hypot(m - x, n - y), k = Math.min(r, d / 2) / d; return `${x + (m - x) * k} ${y + (n - y) * k}`; };
    return `L${corte(a)}Q${x} ${y} ${corte(s)}`;
  }).join("");

  function armar() {
    w = lienzo.clientWidth; h = lienzo.clientHeight;
    const d = Math.min(devicePixelRatio || 1, 1.5), f = 80;
    lienzo.width = w * d; lienzo.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.lineCap = "round"; ctx.lineWidth = w < 640 ? 34 : 60;
    vias = [
      [[-f, 110], [w * .3, 110], [w * .3, 330], [w * .74, 330], [w * .74, 190], [w + f, 190]],
      [[w + f, 500], [w * .6, 500], [w * .6, 690], [w * .16, 690], [w * .16, 540], [-f, 540]],
      [[-f, 860], [w * .42, 860], [w * .42, 780], [w * .86, 780], [w * .86, 930], [w + f, 930]]
    ].map((p, i) => {
      const e = document.createElementNS("http://www.w3.org/2000/svg", "path"), t = trazo(p, w < 640 ? 60 : 95);
      e.setAttribute("d", t);
      return { e, forma: new Path2D(t), largo: e.getTotalLength(), en: vias[i]?.en ?? .25 + i * .22 };
    });
    dibujar();
  }
  function pintura() {
    const c = getComputedStyle(document.documentElement);
    colores = { via: c.getPropertyValue("--via"), pulso: c.getPropertyValue("--pulso"), punto: c.getPropertyValue("--ambar") };
  }
  function dibujar() {
    ctx.clearRect(0, 0, w, h);
    const corrido = quieto.matches ? 0 : (scrollY * .25) % ALTO, cola = Math.min(300, w * .4);
    for (let y = -corrido; y < h; y += ALTO) {
      ctx.save(); ctx.translate(0, y);
      for (const v of vias) {
        ctx.strokeStyle = colores.via; ctx.setLineDash([]); ctx.stroke(v.forma);
        const punta = v.en * (v.largo + cola);
        ctx.strokeStyle = colores.pulso; ctx.setLineDash([cola, v.largo + cola * 2]); ctx.lineDashOffset = cola - punta; ctx.stroke(v.forma);
        if (punta < v.largo) { const p = v.e.getPointAtLength(punta); ctx.fillStyle = colores.punto; ctx.beginPath(); ctx.arc(p.x, p.y, ctx.lineWidth * .13, 0, 6.2832); ctx.fill(); }
      }
      ctx.restore();
    }
  }
  // Unos 30 cuadros por segundo alcanzan; con la pestaña oculta el navegador lo detiene.
  function cuadro(t) {
    if (quieto.matches) return;
    requestAnimationFrame(cuadro);
    if (t - antes < 30) return;
    const dt = Math.min(t - antes, 100) / 1000; antes = t;
    // Al desplazarse, los pulsos avanzan un poco más rápido.
    const empuje = Math.min(Math.abs(scrollY - scrollAntes), 120) * .5; scrollAntes = scrollY;
    for (const v of vias) v.en = (v.en + (dt * 95 + empuje) / v.largo) % 1;
    dibujar();
  }
  pintura();
  new ResizeObserver(armar).observe(lienzo);
  new MutationObserver(() => { pintura(); dibujar(); }).observe(document.documentElement, { attributeFilter: ["data-tema"] });
  quieto.addEventListener("change", () => { dibujar(); requestAnimationFrame(cuadro); });
  requestAnimationFrame(cuadro);
}
