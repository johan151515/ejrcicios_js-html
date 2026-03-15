let contador = document.getElementById("contador").textContent;
const boton = document.getElementById("aumentar");
const boton2 = document.getElementById("restar");
const siguiente = document.getElementById("btnSiguiente");

function aumentar() {
  document.getElementById("contador").textContent = contador;
}
boton.addEventListener("click", function() {
  contador++;
   siguiente.style.display = "inline-block";
aumentar()
});   
boton2.addEventListener("click", function() {
  contador--;
   siguiente.style.display = "inline-block";
aumentar()
});
siguiente.addEventListener("click", () => irAlSiguienteEjercicio(5));