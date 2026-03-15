const txt = document.getElementById("txt");
const agregar = document.getElementById("agregar");
const lista = document.getElementById("lista");
const siguiente = document.getElementById("btnSiguiente");

agregar.addEventListener("click", function() {
    const tarea = txt.value.trim();
    if (tarea == "") {
        alert("ingresa algo para agregar a la lista");
        return;
    }
    
    const li = document.createElement("li");
    
    const textoTarea = document.createElement("span");
    textoTarea.textContent = tarea;
    
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.style.marginLeft = "10px";
    
    btnEliminar.addEventListener("click", function() {
        li.remove();
        // Verificar si la lista está vacía después de eliminar
        if (lista.children.length === 0) {
            siguiente.style.display = "none";
        }
    });
    
    li.appendChild(textoTarea);
    li.appendChild(btnEliminar);
    
    lista.appendChild(li);
    
    txt.value = '';
    
    // Mostrar el botón para continuar al siguiente ejercicio
    siguiente.style.display = "inline-block";
});
siguiente.addEventListener("click", () => irAlSiguienteEjercicio(9));