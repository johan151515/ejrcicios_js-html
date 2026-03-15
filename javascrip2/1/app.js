class Cuenta{

constructor(nombre,saldo){

this.nombre = nombre;
this.saldo = saldo;

}

depositar(monto){

this.saldo += monto;

}

retirar(monto){

if(monto > this.saldo){

alert("No tiene saldo suficiente");
return false;

}

this.saldo -= monto;
return true;

}

}

let cuentas = [];

const tabla = document.getElementById("tablaCuentas");
const select = document.getElementById("cuentas");

document.getElementById("btnCrear").addEventListener("click", crearCuenta);
document.getElementById("btnDepositar").addEventListener("click", depositar);
document.getElementById("btnRetirar").addEventListener("click", retirar);
document.getElementById("btnSaldo").addEventListener("click", verSaldo);


function crearCuenta(){

const nombre = document.getElementById("nombre").value;
const saldoInicial = Number(document.getElementById("saldoInicial").value);

if(nombre === "" || saldoInicial < 0){

alert("Ingrese datos válidos");
return;

}

const cuenta = new Cuenta(nombre,saldoInicial);

cuentas.push(cuenta);

actualizarVista();

document.getElementById("nombre").value="";
document.getElementById("saldoInicial").value="";

}

function depositar(){

const monto = Number(document.getElementById("monto").value);
const index = select.value;

if(monto <= 0){

alert("Monto inválido");
return;

}

cuentas[index].depositar(monto);

actualizarVista();

}

function retirar(){

const monto = Number(document.getElementById("monto").value);
const index = select.value;

cuentas[index].retirar(monto);

actualizarVista();

}

function verSaldo(){

const index = select.value;

alert("Saldo actual: $" + cuentas[index].saldo);

}

function actualizarVista(){

tabla.innerHTML="";
select.innerHTML="";

cuentas.forEach((cuenta,i)=>{

const fila = document.createElement("tr");

fila.innerHTML = `
<td>${cuenta.nombre}</td>
<td>$${cuenta.saldo}</td>
`;

tabla.appendChild(fila);

const option = document.createElement("option");

option.value = i;
option.textContent = cuenta.nombre;

select.appendChild(option);

});

}