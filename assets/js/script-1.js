// función para colocar borde rojo
function colocarBordeRojo(){
    const imagen = document.querySelector('#img-2');
    if (!imagen) return;
    imagen.classList.toggle('borde-roja');
}

window.addEventListener('DOMContentLoaded', function() {
    const imagen = document.querySelector('#img-2');
    if (imagen) {
        imagen.addEventListener('click', colocarBordeRojo);
    }
});

// funcion para calcular la cantidad de stikeres
function comprarStikers() {
    const inputs = document.querySelectorAll('.img-input');
    let cantidadStikers = 0;

    inputs.forEach(input => {
        const valor = Number(input.value) || 0;
        cantidadStikers += valor;
    });

    const resultado = document.querySelector('#secret-result');
    if (cantidadStikers <= 10) {
        resultado.innerHTML = 'Llevas' + ' ' + cantidadStikers + ' ' + 'stikeres';
    } else if (cantidadStikers > 10) {
        resultado.innerHTML = 'Llevas demasiados stikeres';
    } else {
        resultado.innerHTML = '';
    }
}

window.comprarStikers = comprarStikers;

// Función para verificar el password
function verificarPassword() {
    const inputs = document.querySelectorAll('.cardDesk-input');
    let password = '';
    inputs.forEach(input => {
        password += input.value;
    });
    // Verificar el password
    if (password === '911') {
        document.querySelector('#secret-result2').innerHTML = '<p>password 1 correcto</p>';
    } else if (password === '714') {
        document.querySelector('#secret-result2').innerHTML = '<p>password 2 correcto</p>';
    } else {
        document.querySelector('#secret-result2').innerHTML = '<p>password incorrecto</p>';
    }
}

window.verificarPassword = verificarPassword;
