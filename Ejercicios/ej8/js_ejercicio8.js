const parrafo = document.getElementById('parrafo');
const palabras = document.getElementById('palabras');
const letras = document.getElementById('letras');

function getPalabras (i) {
    let array = i.split(' ');
    return array.length
}

function getLetras (i) {
    let caracteres = i.split(' ').join('');
    return caracteres.length
}

parrafo.addEventListener('input', (e) => {
    if (e.data !== ' ') {
        palabras.textContent = getPalabras(parrafo.value);
        letras.textContent = getLetras(parrafo.value);
        } else {};
})