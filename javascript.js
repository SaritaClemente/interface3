// ============================================================
// MENÚ HAMBURGUESA
// ============================================================
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("open");

  if (menu.classList.contains("open")) {
    menuBtn.textContent = "✕";
    menuBtn.setAttribute("aria-label", "Cerrar menú");
  } else {
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-label", "Abrir menú");
  }
});

// ============================================================
// BOTONES DE NAVEGACIÓN
// Inicio, Platos, Bebidas y Pedido
// ============================================================
const menuLinks = document.querySelectorAll(".menu-link");
const sections = document.querySelectorAll(".section");

menuLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const sectionId = link.dataset.section;

    // Ocultar todas las secciones
    sections.forEach(section => {
      section.classList.remove("active");
    });

    // Mostrar la sección seleccionada
    document.getElementById(sectionId).classList.add("active");

    // Quitar estado activo de todos los enlaces
    menuLinks.forEach(item => {
      item.classList.remove("active");
    });

    // Activar el enlace seleccionado
    link.classList.add("active");

    // Cerrar menú en móvil
    menu.classList.remove("open");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-label", "Abrir menú");

    // Subir al inicio de la página
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

// ============================================================
// PEDIDO DIGITAL
// ============================================================
let cantidadProductos = 0;
let totalPedido = 0;
let productos = [];

const botonesAgregar = document.querySelectorAll(".btn-add");
const countBadge = document.getElementById("countBadge");
const totalText = document.getElementById("totalText");
const listaPedido = document.getElementById("listaPedido");
const totalPedidoVista = document.getElementById("totalPedidoVista");
const vaciarPedido = document.getElementById("vaciarPedido");

// Agregar productos al pedido
botonesAgregar.forEach(boton => {
  boton.addEventListener("click", () => {
    const nombre = boton.dataset.name;
    const precio = Number(boton.dataset.price);

    cantidadProductos++;
    totalPedido += precio;

    productos.push({
      nombre: nombre,
      precio: precio
    });

    actualizarPedido();

    // Estado visual del botón
    boton.textContent = "Agregado";
    boton.classList.add("added");

    setTimeout(() => {
      boton.textContent = "Agregar";
      boton.classList.remove("added");
    }, 900);
  });
});

// Actualizar contador, total y lista del pedido
function actualizarPedido() {
  countBadge.textContent = cantidadProductos;
  totalText.textContent = `Total: S/ ${totalPedido.toFixed(2)}`;
  totalPedidoVista.textContent = `Total: S/ ${totalPedido.toFixed(2)}`;

  listaPedido.innerHTML = "";

  if (productos.length === 0) {
    listaPedido.innerHTML = "<li>Aún no agregaste productos.</li>";
  } else {
    productos.forEach((producto, index) => {
      const item = document.createElement("li");
      item.textContent = `${index + 1}. ${producto.nombre} - S/ ${producto.precio.toFixed(2)}`;
      listaPedido.appendChild(item);
    });
  }

  // Animación del contador
  countBadge.classList.remove("bump");
  void countBadge.offsetWidth;
  countBadge.classList.add("bump");
}

// ============================================================
// BOTÓN VACIAR PEDIDO
// ============================================================
vaciarPedido.addEventListener("click", () => {
  cantidadProductos = 0;
  totalPedido = 0;
  productos = [];

  actualizarPedido();
});

// ============================================================
// BARRA FIJA DEL PEDIDO
// Al tocarla, lleva a la sección Pedido
// ============================================================
const orderBar = document.querySelector(".order-bar");

orderBar.addEventListener("click", () => {
  // Ocultar secciones
  sections.forEach(section => {
    section.classList.remove("active");
  });

  // Mostrar pedido
  document.getElementById("pedido").classList.add("active");

  // Activar enlace Pedido
  menuLinks.forEach(item => {
    item.classList.remove("active");
  });

  document.querySelector('[data-section="pedido"]').classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});