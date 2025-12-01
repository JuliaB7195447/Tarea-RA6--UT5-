// Crea utilizando javascript y métodos del DOM, dos campos de entrada de texto y dos botones con la siguiente funcionalidad:

// Se escribe un mensaje de error la página (no un alert), si pulsan añadir y eliminar y no se han rellenado ambos campos.
// Si pulsan añadir se crea una nueva línea en el listado en forma de tabla.
// Si pulsan añadir y la persona ya está en la tabla, escribimos un mensaje de error en la página.
// Si pulsan eliminar, eliminamos la persona de la tabla, o avisamos en caso de que no exista.
// Si pulsan eliminar y la persona no existe en la tabla, escribimos un mensaje de error.

// ============================================
// CREAR ELEMENTOS
// ============================================

// inputs
let nombre = document.createElement("input");
nombre.placeholder = "Nombre";

let apellido = document.createElement("input");
apellido.placeholder = "Apellido";

document.body.append(nombre, apellido);

// botones
let anyadir = document.createElement("button");
anyadir.innerText = "Añadir";

let eliminar = document.createElement("button");
eliminar.innerText = "Eliminar";

document.body.append(anyadir, eliminar);

// Mensaje error
let error = document.createElement("p");
error.style.color = "red";
document.body.append(error);

// tabla
let tabla = document.createElement("table");
tabla.border = "1";
document.body.append(tabla);

// cabecera
let cabecera = document.createElement("tr");
cabecera.innerHTML = "<th>Nombre</th><th>Apellidos</th>";
tabla.append(cabecera);


// ============================================
// BOTÓN AÑADIR
// ============================================
anyadir.addEventListener("click", function () {

    if (nombre.value === "" || apellido.value === "") {
        error.innerText = "Rellena ambos campos.";
        return;
    }

    // Comprobar si existe ya
    for (let fila of tabla.children) {      //tabla.children devuelve todas las filas (tr)
        if (fila.children[0] &&         // Nos aseguramos de no comparar la cabecera y que la fila tenga tr, aunque sin esto no da error. es más bien por buenas prácticas
            fila.children[0].innerText === nombre.value &&
            fila.children[1].innerText === apellido.value) {

            error.innerText = "Esa persona ya existe en la tabla.";
            return;
        }
    }

    // Crear fila
    let fila = document.createElement("tr");
    fila.innerHTML = `<td>${nombre.value}</td><td>${apellido.value}</td>`;
    tabla.append(fila);

    error.innerText = "";
});


// ============================================
// BOTÓN ELIMINAR
// ============================================
eliminar.addEventListener("click", function () {

    if (nombre.value === "" || apellido.value === "") {
        error.innerText = "Rellena ambos campos para eliminar.";
        return;
    }

    let eliminado = false;      // variable para saber si se ha encontrado la persona

    for (let fila of tabla.children) {
        if (fila.children[0] &&
            fila.children[0].innerText === nombre.value &&
            fila.children[1].innerText === apellido.value) {

            fila.remove();
            eliminado = true;
            error.innerText = "";
            break;
        }
    }

    if (!eliminado) {
        error.innerText = "Esa persona no existe.";
    }
});
