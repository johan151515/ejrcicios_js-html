class Producto{

constructor(nombre,precio){

this.nombre = nombre;
this.precio = precio;

}

}

class Carrito{

constructor(){

this.productos = [];

}

agregarProducto(producto){

this.productos.push(producto);

}

eliminarProducto(indice){

this.productos.splice(indice,1);

}

calcularTotal(){

let total = 0;

this.productos.forEach(producto => {

total += producto.precio;

});

return total;

}

}

const carrito = new Carrito();


const productosDisponibles = [

new Producto("Mouse",20),
new Producto("Teclado",50),
new Producto("Monitor",200),
new Producto("Audifonos",40),
new Producto("Laptop",800)

];


const listaProductos = document.getElementById("listaProductos");
const tablaCarrito = document.getElementById("tablaCarrito");
const totalCompra = document.getElementById("totalCompra");


mostrarProductos();


function mostrarProductos(){

listaProductos.innerHTML = "";

productosDisponibles.forEach((producto,indice) => {

const fila = document.createElement("tr");

fila.innerHTML = `
<td>${producto.nombre}</td>
<td>$${producto.precio}</td>
<td>
<button onclick="agregarAlCarrito(${indice})">
Agregar
</button>
</td>
`;

listaProductos.appendChild(fila);

});

}


function agregarAlCarrito(indice){

const producto = productosDisponibles[indice];

carrito.agregarProducto(producto);

actualizarCarrito();

}


function actualizarCarrito(){

tablaCarrito.innerHTML = "";

carrito.productos.forEach((producto,indice) => {

const fila = document.createElement("tr");

fila.innerHTML = `
<td>${producto.nombre}</td>
<td>$${producto.precio}</td>
<td>
<button class="btnEliminar" onclick="eliminarProducto(${indice})">
Eliminar
</button>
</td>
`;

tablaCarrito.appendChild(fila);

});

totalCompra.textContent = "Total: $" + carrito.calcularTotal();

}


function eliminarProducto(indice){

carrito.eliminarProducto(indice);

actualizarCarrito();

}