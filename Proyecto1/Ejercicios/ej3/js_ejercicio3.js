let button = document.getElementById('button');
let lista = document.getElementById('lista');


button.addEventListener('click', () => {
    let input = document.getElementById('input');
    if (input.value !== '') {
        let nuevoDiv = document.createElement('div');
        nuevoDiv.style = 'display: flex';
        let nuevoP = document.createElement('p');
        nuevoP.textContent = input.value;
        nuevoDiv.appendChild(nuevoP);
        let nuevoButton = document.createElement('button');
        nuevoButton.textContent = 'Eliminar';
        nuevoButton.addEventListener('click', () => {
            nuevoDiv.remove();    
        });
        nuevoDiv.appendChild(nuevoButton);
        lista.appendChild(nuevoDiv);
        input.value = '';
    } else {};
});