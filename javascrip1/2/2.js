const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const btnSumar = document.getElementById("btnSumar");
const resultado = document.getElementById("resultado");
const btnSiguiente = document.getElementById("btnSiguiente");

btnSumar.addEventListener("click", () =>{
    const numero1 = parseFloat(num1.value);
    const numero2 = parseFloat(num2.value);
    const suma = numero1 + numero2;
    resultado.textContent = "la suma es: " + suma;
    // Mostrar el botón para continuar al siguiente ejercicio
    btnSiguiente.style.display = "inline-block";
});

btnSiguiente.addEventListener("click", () => irAlSiguienteEjercicio(3));