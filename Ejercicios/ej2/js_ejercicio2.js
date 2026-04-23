let button = document.getElementById('button');
let spam = document.querySelector('spam');
let contador = 0;

button.addEventListener('click', () => {
    contador += 1;
    spam.textContent = contador;
})