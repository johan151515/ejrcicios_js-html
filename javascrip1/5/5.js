const txt = document.getElementById("txt");
const agregar = document.getElementById("agregar");
const lista = document.getElementById("lista");
const siguiente = document.getElementById("btnSiguiente");

agregar.addEventListener("click", function() {
    const tarea = txt.value.trim();
     siguiente.style.display = "inline-block";
    if (tarea == "") {
        alert("ingresa algo para agregar a la lista");
    }
    const li = document.createElement("li");
    li.textContent = tarea;
    lista.appendChild(li);
    txt.value = '';
});
siguiente.addEventListener("click", () => irAlSiguienteEjercicio(6));