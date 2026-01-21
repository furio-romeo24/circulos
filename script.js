const contenedor = document.getElementById("contenedor");

// Traemos del localStorage o creamos un array vacío
let seleccionados = JSON.parse(localStorage.getItem("circulos")) || [];

// Crear 200 círculos
for (let i = 1; i <= 200; i++) {
  const div = document.createElement("div");
  div.classList.add("circulo");
  div.textContent = i;

  // Si estaba guardado, lo pintamos de verde
  if (seleccionados.includes(i)) {
    div.classList.add("activo");
  }

  div.addEventListener("click", () => {
    div.classList.toggle("activo");

    if (div.classList.contains("activo")) {
      seleccionados.push(i);
    } else {
      seleccionados = seleccionados.filter(num => num !== i);
    }

    localStorage.setItem("circulos", JSON.stringify(seleccionados));
  });

  contenedor.appendChild(div);
}