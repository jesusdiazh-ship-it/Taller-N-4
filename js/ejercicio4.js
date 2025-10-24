
var estudiantes = [];

function agregarEstudiante() {
    var nombre = document.getElementById("nombre").value;
    var edad = document.getElementById("edad").value;
    var id = document.getElementById("id").value;
    var salida = document.getElementById("salida");

    if (nombre == "" || edad == "" || id == "") {
        salida.innerText = " Por favor, complete todos los campos.";
        return;
    }

    estudiantes.push({ nombre: nombre, edad: parseInt(edad), id: id });
    salida.innerText = " Estudiante agregado correctamente.";
    
    
    document.getElementById("nombre").value = "";
    document.getElementById("edad").value = "";
    document.getElementById("id").value = "";
}

function buscarEstudiante() {
    var buscarId = document.getElementById("buscarId").value;
    var salida = document.getElementById("salida");

    var encontrado = estudiantes.find(est => est.id === buscarId);

    if (encontrado) {
        salida.innerText = `📘 Nombre: ${encontrado.nombre}, Edad: ${encontrado.edad}, ID: ${encontrado.id}`;
    } else {
        salida.innerText = "❌ Estudiante no encontrado.";
    }
}
