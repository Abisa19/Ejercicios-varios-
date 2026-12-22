import { Toast } from "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";
const carrito = new Map();

const buscar = document.getElementById("buscar");
const categoria = document.getElementById("categoria");

function filtrar() {
  let visibles = 0;
  document.querySelectorAll(".producto").forEach((p) => {
    const coincide =
      p.dataset.nombre
        .toLowerCase()
        .includes(buscar.value.trim().toLowerCase()) &&
      (!categoria.value || p.dataset.categoria === categoria.value);
    p.classList.toggle("d-none", !coincide);
    if (coincide) visibles++;
  });
  document
    .getElementById("sinResultados")
    .classList.toggle("d-none", visibles !== 0);
}

buscar.addEventListener("input", filtrar);
categoria.addEventListener("change", filtrar);

function renderizar() {
  const lista = document.getElementById("lista");
  lista.replaceChildren();
  let total = 0,
    cantidad = 0;
  carrito.forEach((p, id) => {
    total += p.precio * p.cantidad;
    cantidad += p.cantidad;
    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center gap-2";
    const texto = document.createElement("span");
    texto.textContent = `${p.nombre} × ${p.cantidad} — $${(p.precio * p.cantidad).toFixed(2)}`;
    const quitar = document.createElement("button");
    quitar.className = "btn-outline theme-danger btn-sm";
    quitar.textContent = "Quitar";
    quitar.addEventListener("click", () => {
      if (--p.cantidad === 0) carrito.delete(id);
      renderizar();
    });
    li.append(texto, quitar);
    lista.append(li);
  });
  if (!cantidad) {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = "Tu carrito está vacío";
    lista.append(li);
  }
  document.getElementById("total").textContent = "$" + total.toFixed(2);
  document.getElementById("cantidad").textContent = cantidad;
}
document.querySelectorAll(".agregar").forEach((boton) =>
  boton.addEventListener("click", () => {
    const { id, nombre, precio } = boton.dataset;
    const p = carrito.get(id) || {
      nombre,
      precio: Number(precio),
      cantidad: 0,
    };
    p.cantidad++;
    carrito.set(id, p);
    renderizar();
    document.getElementById("mensajeToast").textContent =
      nombre + " agregado al carrito";
    Toast.getOrCreateInstance(document.getElementById("aviso")).show();
  }),
);
document.getElementById("vaciar").addEventListener("click", () => {
  carrito.clear();
  renderizar();
});
renderizar();
