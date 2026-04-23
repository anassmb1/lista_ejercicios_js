let tarea = document.getElementById('tarea');
let agregar = document.getElementById('agregar');
let lista = document.getElementById('lista');
let limpiar = document.getElementById('limpiar');

function crearLi(a) {
    let li = document.createElement('li');
    let span = document.createElement('span');
    span.textContent = a;
    span.className = 'tarea-texto'; 
    li.appendChild(span);
    return li;
}

function crearCheckbox () {
    let input = document.createElement('input');
    input.type = 'checkbox';
    input.className = 'checkbox';
    input.addEventListener('click', guardarStorage);
    return input;
}

function crearTarea (a,b) {
   return a.appendChild(b);
}

function guardarStorage() {
    let tareasParaGuardar = [];
    let todosLosLi = document.querySelectorAll('#lista li');
    todosLosLi.forEach(li => {
       let nombreTarea = li.querySelector('span').textContent;
       let completado = li.querySelector('.checkbox').checked;
        tareasParaGuardar.push(
            {texto: nombreTarea, 
            completado:completado})
    });

    localStorage.setItem('misTareas', JSON.stringify(tareasParaGuardar))
};

function cargarStorage() {
    let datosStorage = localStorage.getItem('misTareas');
    if (datosStorage) {
        let tareas = JSON.parse(datosStorage);
        tareas.forEach(tarea => {
            let newLi = crearLi(tarea.texto);
            let newCheckbox = crearCheckbox();
            newCheckbox.checked = tarea.completado;
            crearTarea(newLi,newCheckbox);
            lista.appendChild(newLi);
        })
    }
}

cargarStorage()

agregar.addEventListener('click', () => {
    if (tarea.value === '') {
    } else {
        let newLi = crearLi(tarea.value);
        let newCheckbox = crearCheckbox ();
        crearTarea(newLi,newCheckbox);
        lista.appendChild(newLi);
    }
    tarea.value = '';
    guardarStorage();
});

limpiar.addEventListener('click', () => {
    let conjuntoLis = document.querySelectorAll('.checkbox');
    for (let i = 0; i < conjuntoLis.length; i++) {
        if (conjuntoLis[i].checked) {
            conjuntoLis[i].parentElement.remove();
        };
    }
    guardarStorage();
});


