const { createElement } = require("react");

console.log("Java esta activado");

const inputNombre = document.getElementById("inputNombre");

const listaTareas = [];

function crearTarea() {
  const tarea = {
    texto: inputNombre.value,
    completado: false,
  };

  const label = document.createElement("label");
  label.className = "check-tarea";

  const input = document.createElement("input");
  const p = document.createElement("p");

  label.appendChild(input);
  label.appendChild(p);

  listaTareas.push(inputNombre.value);
  inputNombre.value = "";
  console.log(listaTareas);
}
