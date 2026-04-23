let input = document.getElementById('longitud');
let generador = document.getElementById('generador');
let output = document.getElementById('contraseña')

function obtenerCaracter() {    
    const listaCaracteres = 'abcdefghijklmnopqrstuvwxyz0123456789';
    const indice = Math.floor(Math.random() * listaCaracteres.length);
    const caracter = listaCaracteres[indice];
    return caracter
}

generador.addEventListener('click', () => {
    if (input.value != '') {let password = '';
    for (let i = 0; i < input.value; i++) {
        password = password + obtenerCaracter(); 
    };
    output.textContent = password;
}   else {alert('Rellena el campo')};
})

