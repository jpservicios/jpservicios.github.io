"use strict";
// Se aplica antes de pintar la página. El modo oscuro es el predeterminado.
{
  let guardado = null;
  try { guardado = localStorage.getItem("tema"); } catch {}
  document.documentElement.dataset.tema = guardado === "claro" ? "claro" : "oscuro";
}
