const button = document.getElementById('button');
const body = document.querySelector('body');

button.addEventListener('click', (event) => {
    event.preventDefault();
    let color1 = Math.floor(Math.random() * 256);
    let color2 = Math.floor(Math.random() * 256);
    let color3 = Math.floor(Math.random() * 256);
    body.setAttribute('style', `background-color: rgb(${color1},${color2},${color3})`)
})