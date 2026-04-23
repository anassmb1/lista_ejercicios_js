let tiempoInicio;
let tiempoTranscurrido = 0;
let intervalo;
let crono = document.getElementById('crono');
let start = document.getElementById('start');
let stop = document.getElementById('stop');
let reset = document.getElementById('reset');

function iniciar() {
    if (!intervalo) {
        tiempoInicio = Date.now() - tiempoTranscurrido;
        intervalo = setInterval(actualizar,10);
    }
}

function pausar() {
    clearInterval(intervalo);
    intervalo = null;
}

function reiniciar() {
    pausar();
    tiempoTranscurrido = 0;
    crono.textContent = '00:00:00';
}

function actualizar() {
    tiempoTranscurrido = Date.now() - tiempoInicio;
    let horas = Math.floor((tiempoTranscurrido / (1000*60*60)) % 60);
    let minutos = Math.floor((tiempoTranscurrido / (1000*60)) % 60);
    let segundos = Math.floor((tiempoTranscurrido / 1000) % 60);
    horas = String(horas).padStart(2,'0')
    minutos = String(minutos).padStart(2,'0')
    segundos = String(segundos).padStart(2,'0')
    crono.textContent = `${horas}:${minutos}:${segundos}`
}

start.addEventListener('click', iniciar);
stop.addEventListener('click', pausar);
reset.addEventListener('click', reiniciar);