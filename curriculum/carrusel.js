const dialogo = document.querySelector(".visor");
const titulo = document.querySelector("#titulo-visor");
const imagen = document.querySelector(".imagen-visor");
const pagina = document.querySelector(".pagina-visor");
const zoom = document.querySelector("#zoom-certificado");
const abrir = document.querySelector("#abrir-certificado");

function ajustarVista(ampliado) {
  dialogo.classList.toggle("ampliado", ampliado);
  zoom.textContent = ampliado ? "Ajustar" : "Ampliar";
  pagina.scrollLeft = ampliado ? (pagina.scrollWidth - pagina.clientWidth) / 2 : 0;
  pagina.scrollTop = 0;
}

zoom.addEventListener("click", () => ajustarVista(!dialogo.classList.contains("ampliado")));

for (const carrusel of document.querySelectorAll(".carrusel")) {
  const controles = carrusel.closest("section").querySelector(".controles");
  const [anterior, siguiente] = controles.querySelectorAll("button");
  const posicion = controles.querySelector(".posicion");
  const tarjetas = Array.from(carrusel.querySelectorAll(".tarjeta"));

  function actualizarControles() {
    anterior.disabled = carrusel.scrollLeft <= 2;
    siguiente.disabled = carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth - 2;

    const vista = carrusel.getBoundingClientRect();
    const visibles = tarjetas.flatMap((tarjeta, indice) => {
      const rect = tarjeta.getBoundingClientRect();
      return rect.left >= vista.left - 2 && rect.right <= vista.right + 2 ? [indice + 1] : [];
    });
    if (visibles.length) {
      const primero = visibles[0];
      const ultimo = visibles[visibles.length - 1];
      const rango = primero === ultimo ? primero : `${primero}–${ultimo}`;
      posicion.textContent = `${rango} de ${tarjetas.length}`;
    }
  }

  controles.hidden = false;

  function mover(paso) {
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
    if (typeof dialogo.showModal !== "function") return;
    const miniatura = enlace.querySelector("img");
    titulo.textContent = enlace.querySelector(".titulo-tarjeta").textContent;
    imagen.alt = miniatura.alt;
    imagen.style.setProperty("--ancho-imagen", `${miniatura.getAttribute("width")}px`);
    imagen.src = enlace.href;
    abrir.href = enlace.href;
    dialogo.showModal();
    ajustarVista(false);
    evento.preventDefault();
  });
}
