const btnMensaje = document.getElementById("btnMensaje");
const resultado = document.getElementById("resultado");
const siguiente = document.getElementById("btnSiguiente");

btnMensaje.addEventListener("click", () => {
    const mensaje = "Hola mundo desde js.";
    resultado.textContent = mensaje;
    // Mostrar el botón para continuar al siguiente ejercicio
    siguiente.style.display = "inline-block";
});

siguiente.addEventListener("click", () => irAlSiguienteEjercicio(2));

