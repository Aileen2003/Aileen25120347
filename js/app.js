// ====== Datos (simulan catálogo tipo tienda) ======
const productos = [
  { id: 1, nombre: "Ramo Rosado", precio: 899, destacado: true,  tag: "Best Seller" },
  { id: 2, nombre: "Caja Boutique", precio: 1199, destacado: true, tag: "Edición" },
  { id: 3, nombre: "Edición Minimal", precio: 699, destacado: false, tag: "Nuevo" },
  { id: 4, nombre: "Set Deluxe", precio: 1499, destacado: false, tag: "Regalo" }
];

// Clave de localStorage
const LS_KEY = "registros_practica2";

// ====== Helpers ======
function $(selector) {
  return document.querySelector(selector);
}

function formatearMXN(valor) {
  return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(valor);
}

// ====== DOM: render de productos ======
function renderProductos(lista) {
  const grid = $("#gridProductos");
  grid.innerHTML = "";

  // Control de flujo: si no hay items
  if (lista.length === 0) {
    grid.innerHTML = `<div class="col-12"><div class="alert alert-light border">No hay productos para mostrar.</div></div>`;
    return;
  }

  // Ciclo (for...of) para pintar cards
  for (const p of lista) {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-3";

    col.innerHTML = `
      <div class="card product-card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
        <div class="card-body p-3">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <span class="pill pill-pink">${p.tag}</span>
            <span class="small text-muted">#${p.id}</span>
          </div>

          <h3 class="h6 fw-semibold mt-3 mb-1">${p.nombre}</h3>
          <p class="text-muted small mb-3">Diseño limpio + acento rosa.</p>

          <div class="d-flex justify-content-between align-items-center">
            <span class="fw-semibold">${formatearMXN(p.precio)}</span>
            <button class="btn btn-sm btn-pink" data-add="${p.id}">Agregar</button>
          </div>
        </div>
      </div>
    `;

    grid.appendChild(col);
  }

  // Eventos de botones "Agregar"
  grid.querySelectorAll("button[data-add]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-add"));
      const prod = productos.find(x => x.id === id);
      $("#producto").value = prod ? prod.nombre : "";
      $("#estado").textContent = "Producto seleccionado desde el catálogo ✔";
    });
  });
}

// ====== localStorage (CRUD básico) ======
function leerRegistros() {
  const raw = localStorage.getItem(LS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function guardarRegistros(lista) {
  localStorage.setItem(LS_KEY, JSON.stringify(lista));
}

function mostrarLocalStorage() {
  const data = leerRegistros();
  $("#salida").textContent = JSON.stringify(data, null, 2);
}

// ====== Crear registro desde formulario ======
function onSubmitRegistro(e) {
  e.preventDefault();

  const nombre = $("#nombre").value.trim();
  const producto = $("#producto").value.trim();
  const cantidad = Number($("#cantidad").value);

  // Control de flujo: validación
  if (!nombre || !producto || !Number.isFinite(cantidad) || cantidad < 1) {
    $("#estado").textContent = "Revisa los campos. No se guardó nada.";
    return;
  }

  const registros = leerRegistros();

  const nuevo = {
    id: crypto.randomUUID(),
    nombre,
    producto,
    cantidad,
    fecha: new Date().toISOString()
  };

  registros.push(nuevo);
  guardarRegistros(registros);

  $("#estado").textContent = "Registro guardado en localStorage ✅";
  $("#formRegistro").reset();
  $("#cantidad").value = 1;

  mostrarLocalStorage();
}

// ====== Sembrar 3 registros (requisito) ======
function sembrarTres() {
  const registros = leerRegistros();

  const base = [
    { nombre: "Aileen", producto: "Ramo Rosado", cantidad: 1 },
    { nombre: "Jonathan", producto: "Caja Boutique", cantidad: 2 },
    { nombre: "Zuri", producto: "Edición Minimal", cantidad: 1 }
  ];

  // Control de flujo: loop para crear 3 registros
  for (const item of base) {
    registros.push({
      id: crypto.randomUUID(),
      ...item,
      fecha: new Date().toISOString()
    });
  }

  guardarRegistros(registros);
  $("#estado").textContent = "Se crearon 3 registros automáticamente ✅";
  mostrarLocalStorage();
}

function borrarLS() {
  localStorage.removeItem(LS_KEY);
  $("#estado").textContent = "localStorage borrado.";
  $("#salida").textContent = "";
}

// ====== Filtros del catálogo ======
function soloDestacados() {
  renderProductos(productos.filter(p => p.destacado === true));
}
function mostrarTodo() {
  renderProductos(productos);
}

// ====== Init ======
document.addEventListener("DOMContentLoaded", () => {
  renderProductos(productos);

  $("#formRegistro").addEventListener("submit", onSubmitRegistro);
  $("#btnSembrar3").addEventListener("click", sembrarTres);
  $("#btnBorrar").addEventListener("click", borrarLS);
  $("#btnMostrarLS").addEventListener("click", mostrarLocalStorage);

  $("#btnSoloDestacados").addEventListener("click", soloDestacados);
  $("#btnMostrarTodo").addEventListener("click", mostrarTodo);
});
