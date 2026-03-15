class Producto{

constructor(nombre,precio,cantidad){

this.nombre = nombre;
this.precio = precio;
this.cantidad = cantidad;

}

valorTotal(){

return this.precio * this.cantidad;

}

}

let productos = [];

const tabla = document.getElementById("tablaProductos");
const valorInventario = document.getElementById("valorInventario");

document
.getElementById("btnAgregar")
.addEventListener("click", agregarProducto);


function agregarProducto(){

const nombre = document.getElementById("nombre").value;
const precio = Number(document.getElementById("precio").value);
const cantidad = Number(document.getElementById("cantidad").value);

if(nombre === "" || precio <= 0 || cantidad <= 0){

alert("Ingrese datos válidos");
return;

}

const producto = new Producto(nombre,precio,cantidad);

productos.push(producto);

actualizarVista();

document.getElementById("nombre").value="";
document.getElementById("precio").value="";
document.getElementById("cantidad").value="";

}


function actualizarVista(){

tabla.innerHTML="";

let totalInventario = 0;

productos.forEach(producto => {

const fila = document.createElement("tr");

fila.innerHTML = `
<td>${producto.nombre}</td>
<td>$${producto.precio}</td>
<td>${producto.cantidad}</td>
<td>$${producto.valorTotal()}</td>
`;

tabla.appendChild(fila);

totalInventario += producto.valorTotal();

});

valorInventario.textContent =
"Valor total del inventario: $" + totalInventario;

}