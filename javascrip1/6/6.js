const miformulario = document.getElementById("miformulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const edad = document.getElementById("edad");
const siguiente = document.getElementById("btnSiguiente");

miformulario.addEventListener("submit", function(event) {
    event.preventDefault();
    const valido = validarFormulario();
    
    if (valido) {
        siguiente.style.display = "inline-block";
    } else {
        siguiente.style.display = "none";
    }
});

function validarFormulario() {
    if (nombre.value.trim() === "" || correo.value.trim() === "" || edad.value.trim() === "") {
        alert("Debe completar todos los campos");
        return false;
    }

    alert("Formulario enviado correctamente");
    return true;
}

if (siguiente) {
    siguiente.addEventListener("click", () => irAlSiguienteEjercicio(7));
}