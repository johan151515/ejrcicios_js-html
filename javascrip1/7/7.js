const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const btnSumar = document.getElementById("btnSumar");
const btnRestar = document.getElementById("btnRestar");
const btnMultiplicar = document.getElementById("btnMultiplicar");
const btnDividir = document.getElementById("btnDividir");
const resultado = document.getElementById("resultado");
const siguiente = document.getElementById("btnSiguiente");

btnSumar.addEventListener("click", () =>{
    const numero1 = parseFloat(num1.value);
    const numero2 = parseFloat(num2.value);
    const suma = numero1 + numero2;
    resultado.textContent = "la suma es: " + suma;
     siguiente.style.display = "inline-block";
});
btnRestar.addEventListener("click", () =>{
    const numero1 = parseFloat(num1.value);
    const numero2 = parseFloat(num2.value);
    const resta = numero1 - numero2;
    resultado.textContent = "la resta es: " + resta;
 siguiente.style.display = "inline-block";
});
btnMultiplicar.addEventListener("click", () =>{
    const numero1 = parseFloat(num1.value);
    const numero2 = parseFloat(num2.value);
    const multiplicacion = numero1 * numero2;
    resultado.textContent = "la multiplicacion es: " + multiplicacion;
 siguiente.style.display = "inline-block";
});
btnDividir.addEventListener("click", () =>{
    const numero1 = parseFloat(num1.value);
    const numero2 = parseFloat(num2.value);
    const division = numero1 / numero2;
    resultado.textContent = "la division es: " + division;
     siguiente.style.display = "inline-block";
});
siguiente.addEventListener("click", () => irAlSiguienteEjercicio(8));