const contador = document.getElementById('contador');
const btnIniciar = document.getElementById('btnIniciar');
const btnDetener = document.getElementById('btnDetener');
const btnReiniciar = document.getElementById('btnReiniciar');

let segundos = 0;
let intervalo = null;

function actualizarContador() {
    segundos++;
    contador.textContent = segundos;
}

btnIniciar.addEventListener('click', function() {
    if (intervalo === null) {
        intervalo = setInterval(actualizarContador, 1000);
    }
});

btnDetener.addEventListener('click', function() {
    if (intervalo !== null) {
        clearInterval(intervalo);
        intervalo = null;
    }
});

btnReiniciar.addEventListener('click', function() {
    if (intervalo !== null) {
        clearInterval(intervalo);
        intervalo = null;
    }
    segundos = 0;
    contador.textContent = segundos;
});
