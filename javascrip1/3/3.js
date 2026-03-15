const btnRojo = document.getElementById("btnRojo");
const btnAzul = document.getElementById("btnAzul");
const btnVerde = document.getElementById("btnVerde");
const siguiente = document.getElementById("btnSiguiente");

btnRojo.addEventListener("click", () => {
    document.body.style.backgroundColor = "red";
     siguiente.style.display = "inline-block";
});

btnAzul.addEventListener("click", () => {
    document.body.style.backgroundColor = "blue";
     siguiente.style.display = "inline-block";
});

btnVerde.addEventListener("click", () => {
    document.body.style.backgroundColor = "green";
     siguiente.style.display = "inline-block";
});

siguiente.addEventListener("click", () => irAlSiguienteEjercicio(4));
