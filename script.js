let listaTareas = [];

const localTaskList = localStorage.getItem("tasklist");
if (localTaskList && localTaskList !== "") {
  listaTareas = JSON.parse(localTaskList);
  actualizarlistado();
}

const inputNombre = document.getElementById("inputNombre");

function crearTarea() {
  if (inputNombre.value == "") {
    alert("Escribe una tarea");
    return;
  }

  const tarea = {
    texto: inputNombre.value,
    completado: false,
  };

  listaTareas.push(tarea);

  inputNombre.value = "";
  inputNombre.focus();

  actualizarlistado();
}

function marcarCasilla(evento, index) {
  listaTareas[index].completado = evento.target.checked;
  actualizarlistado();
}

function actualizarlistado() {
  document.getElementById("lista-tarea").innerHTML = "";
  for (let index = 0; index < listaTareas.length; index++) {
    const element = listaTareas[index];

    const label = document.createElement("label");
    label.className = "check-tarea";

    if (element.completado) {
      label.classList.add("completado");
    } else {
      label.classList.remove("completao");
    }

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = element.completado;

    input.onchange = function (evento) {
      marcarCasilla(evento, index);
    };

    const p = document.createElement("p");
    p.className = "nombre-tarea";
    p.innerHTML = element.texto;

    const button = document.createElement("button");
    button.className = "boton-x";
    button.innerHTML = "x";
    button.onclick = function () {
      listaTareas.splice(index, 1);
      actualizarlistado();
    };

    label.appendChild(input);
    label.appendChild(p);
    label.appendChild(button);
    document.getElementById("lista-tarea").appendChild(label);
  }
  localStorage.setItem("tasklist", JSON.stringify(listaTareas));
}
