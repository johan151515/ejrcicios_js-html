class Libro{

constructor(titulo,autor){

this.titulo = titulo;
this.autor = autor;
this.disponible = true;

}

prestar(){

if(this.disponible){

this.disponible = false;

}

}

devolver(){

this.disponible = true;

}

estado(){

return this.disponible ? "Disponible" : "Prestado";

}

}

let libros = [];

const tabla = document.getElementById("tablaLibros");


function agregarLibro(){

const titulo = document.getElementById("titulo").value;
const autor = document.getElementById("autor").value;

if(titulo === "" || autor === ""){

alert("Ingrese título y autor");
return;

}

const libro = new Libro(titulo,autor);

libros.push(libro);

actualizarTabla();

document.getElementById("titulo").value="";
document.getElementById("autor").value="";

}


function actualizarTabla(){

tabla.innerHTML="";

libros.forEach((libro,i)=>{

const estadoClase = libro.disponible ? "disponible" : "prestado";

const accion = libro.disponible
? `<button onclick="prestarLibro(${i})">Prestar</button>`
: `<button onclick="devolverLibro(${i})">Devolver</button>`;

const fila = document.createElement("tr");

fila.innerHTML = `
<td>${libro.titulo}</td>
<td>${libro.autor}</td>
<td class="${estadoClase}">${libro.estado()}</td>
<td>${accion}</td>
`;

tabla.appendChild(fila);

});

}


function prestarLibro(indice){

libros[indice].prestar();

actualizarTabla();

}


function devolverLibro(indice){

libros[indice].devolver();

actualizarTabla();

}