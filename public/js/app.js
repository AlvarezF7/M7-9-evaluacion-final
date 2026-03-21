
function cargar() {
  const limit = document.getElementById("limit").value;
  fetch(`/api/paises?limit=${limit}`)
    .then(res => res.json())
    .then(data => mostrarPaises(data))
    .catch(err => alert(err.message));
}

function mostrarPaises(paises) {
  const contenedor = document.getElementById("resultado");
  contenedor.innerHTML = ""; // limpiar contenido anterior

  paises.forEach(pais => {
    const item = document.createElement("div");
    item.innerHTML = `
      <strong>${pais.nombre}</strong><br>
      Continente: ${pais.continente}<br>
      Población: ${pais.poblacion}<br>
      PIB 2019: ${pais.pib_2019}<br>
      PIB 2020: ${pais.pib_2020}
      <hr>
    `;
    contenedor.appendChild(item);
  });
}

function eliminar() {
  const nombre = document.getElementById("nombreEliminar").value;
  fetch(`/api/paises/${nombre}`, { method: "DELETE" })
    .then(res => res.json())
    .then(data => {
      alert(data.message || data.error);
      cargar();  
      document.getElementById("nombreEliminar").value = ""; // limpia input eliminar
    })
    .catch(err => alert(err.message));
}

/* ----------- EVENT LISTENERS ----------- */
document.getElementById("btnCarga").addEventListener("click", cargar);
document.getElementById("btnElimina").addEventListener("click", eliminar);

document.getElementById("formAgregar").addEventListener("submit", (e) => {
  e.preventDefault(); // evitar recarga
  const data = {
    nombre: document.getElementById("nombre").value,
    continente: document.getElementById("continente").value,
    poblacion: Number(document.getElementById("poblacion").value),
    pib_2019: Number(document.getElementById("pib1").value),
    pib_2020: Number(document.getElementById("pib2").value)
  };

  fetch("/api/paises", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message || data.error);
      document.getElementById("formAgregar").reset(); // limpia inputs de agregar
      cargar(); // recarga lista de países
    })
    .catch(err => alert(err.message));
});