let intentos = 1;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroSecreto = generaNumeroSecreto();

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    // Pasar de string a number el dato solicitado al usuario
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(numeroSecreto);
    console.log(intentos);

    if (numeroUsuario === numeroSecreto) {
        //En caso de acertar
        asignarTextoElemento('p',`¡¡Acertaste el número con ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'} !!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        // En el caso de no acertar 
        if (numeroUsuario > numeroSecreto){
            asignarTextoElemento('p','El número secreto es menor')
        } else {
            asignarTextoElemento('p','El número secreto es mayor')
        }
        intentos++;
        limpiarCaja()
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
    
}

function generaNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    //Si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else { 
        //Si el numero generado esta incluido en la lista

        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generaNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }    
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo} `);
    numeroSecreto = generaNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //Limpiar caja y reiniciar el juego
    limpiarCaja();
    //Indicar mensaje de intervalo de numeros
    //Generar el número aleatorio
    //Inicializar el número de intentos
    condicionesIniciales();    
    //Desabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');

}




condicionesIniciales();

