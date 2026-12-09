const dialogo = document.querySelector(".visor");
const titulo = document.querySelector("#titulo-visor");
const imagen = document.querySelector(".imagen-visor");

for (const carrusel of document.querySelectorAll(".carrusel")) {
  const controles = carrusel.closest("section").querySelector(".controles");
  const [anterior, siguiente] = controles.querySelectorAll("button");

  function actualizarControles() {
    anterior.disabled = carrusel.scrollLeft <= 2;
    siguiente.disabled = carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth - 2;
  }

  controles.hidden = false;

  function mover(paso) {
    const tarjetas = carrusel.querySelectorAll(".tarjeta");
    if (tarjetas.length < 2) return;
    const distancia = tarjetas[1].offsetLeft - tarjetas[0].offsetLeft;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    carrusel.scrollBy({ left: paso * distancia, behavior });
  }

  anterior.addEventListener("click", () => mover(-1));
  siguiente.addEventListener("click", () => mover(1));
  carrusel.addEventListener("scroll", actualizarControles, { passive: true });
  new ResizeObserver(actualizarControles).observe(carrusel);
  actualizarControles();

  carrusel.addEventListener("keydown", (evento) => {
    if (evento.target !== carrusel || !["ArrowLeft", "ArrowRight"].includes(evento.key)) return;
    evento.preventDefault();
    mover(evento.key === "ArrowLeft" ? -1 : 1);
  });
}

for (const enlace of document.querySelectorAll(".documento")) {
  enlace.addEventListener("click", (evento) => {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    evento.preventDefault();
    titulo.textContent = enlace.querySelector(".titulo-tarjeta").textContent;
    imagen.src = enlace.href;
    imagen.alt = enlace.querySelector("img").alt;
    dialogo.showModal();
  });
}
