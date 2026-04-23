const mult = document.getElementById('mult')
const div = document.getElementById('div')
const firstInput = document.getElementById('numero1')
const secondInput = document.getElementById('numero2')
const newResult = document.getElementById('resultado');


function multiply(a,b) {
    return a*b
};

function divide(a,b) {
    return a/b
};

function answer(result) {
    newResult.textContent = result;
};

function eraseInput(a,b) {
    a.value = '';
    b.value = '';
}

mult.addEventListener('click', () => {
    let num1 = firstInput.value;
    let num2 = secondInput.value;
    if (num1 && num2) {
        answer(multiply(num1,num2))
        eraseInput(firstInput,secondInput);
    } else {alert('Rellene los 2 campos')};       
});

div.addEventListener('click', () => {
    let num1 = firstInput.value;
    let num2 = secondInput.value;
    if (num1 && num2) {
        if (num2 != 0) {
        answer(divide(num1,num2))
        eraseInput(firstInput,secondInput);
        } else {alert('Un número no se puede dividir entre 0')}
    } else {alert('Rellene los 2 campos')};
});





