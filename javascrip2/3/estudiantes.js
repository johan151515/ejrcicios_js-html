class Estudiante{

constructor(nombre,programa,nota){

this.nombre = nombre;
this.programa = programa;
this.nota = nota;

}

resultado(){

if(this.nota >= 3){
return "Aprobó";
}else{
return "Reprobó";
}

}

}

let estudiantes = [];

const tabla = document.getElementById("tablaEstudiantes");

document
.getElementById("btnRegistrar")
.addEventListener("click", registrarEstudiante);


function registrarEstudiante(){

const nombre = document.getElementById("nombre").value;
const programa = document.getElementById("programa").value;
const nota = Number(document.getElementById("nota").value);

if(nombre === "" || programa === "" || nota < 0 || nota > 5){

alert("Ingrese datos válidos");
return;

}

const estudiante = new Estudiante(nombre,programa,nota);

estudiantes.push(estudiante);

actualizarVista();

document.getElementById("nombre").value="";
document.getElementById("programa").value="";
document.getElementById("nota").value="";

}


function actualizarVista(){

tabla.innerHTML="";

estudiantes.forEach(estudiante => {

const fila = document.createElement("tr");

fila.innerHTML = `
<td>${estudiante.nombre}</td>
<td>${estudiante.programa}</td>
<td>${estudiante.nota}</td>
<td>${estudiante.resultado()}</td>
`;

tabla.appendChild(fila);

});

}