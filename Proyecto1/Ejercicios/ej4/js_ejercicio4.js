let input = document.querySelector('input');
let lista = document.querySelectorAll('#listaanimales > li');

input.addEventListener('input', () => {
    let filtro = input.value;
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].textContent.startsWith(filtro) == false) {
            lista[i].style.display = 'none';
        } else {lista[i].style.display = ''}
    }
})