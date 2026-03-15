class Vehiculo{

constructor(nombre){

this.nombre = nombre;
this.velocidad = 0;
this.velocidadMaxima = 120;

}

acelerar(){

if(this.velocidad < this.velocidadMaxima){

this.velocidad += 10;

if(this.velocidad > this.velocidadMaxima){

this.velocidad = this.velocidadMaxima;

}

}else{

alert("El vehículo alcanzó la velocidad máxima");

}

}

frenar(){

if(this.velocidad > 0){

this.velocidad -= 10;

}

}

estado(){

if(this.velocidad === 0){

return "Detenido";

}else{

return "En movimiento";

}

}

}

let vehiculos = [];

const tabla = document.getElementById("tablaVehiculos");


function crearVehiculo(){

const nombre = document.getElementById("nombreVehiculo").value;

if(nombre === ""){

alert("Ingrese un nombre de vehículo");
return;

}

const vehiculo = new Vehiculo(nombre);

vehiculos.push(vehiculo);

actualizarTabla();

document.getElementById("nombreVehiculo").value="";

}


function actualizarTabla(){

tabla.innerHTML = "";

vehiculos.forEach((vehiculo,i)=>{

let claseEstado = vehiculo.velocidad === 0 ? "detenido" : "movimiento";

let claseVelocidad = "";

if(vehiculo.velocidad >= 100){

claseVelocidad = "velocidadMax";

}else if(vehiculo.velocidad >= 60){

claseVelocidad = "velocidadAlta";

}

const fila = document.createElement("tr");

fila.innerHTML = `
<td>${vehiculo.nombre}</td>
<td class="${claseVelocidad}">${vehiculo.velocidad} km/h</td>
<td class="${claseEstado}">${vehiculo.estado()}</td>
<td>
<button onclick="acelerarVehiculo(${i})">Acelerar</button>
</td>
<td>
<button onclick="frenarVehiculo(${i})">Frenar</button>
</td>
`;

tabla.appendChild(fila);

});

}


function acelerarVehiculo(indice){

vehiculos[indice].acelerar();

actualizarTabla();

}


function frenarVehiculo(indice){

vehiculos[indice].frenar();

actualizarTabla();

}