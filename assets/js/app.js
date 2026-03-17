let btnPedirCarta = document.getElementById('btnPedirCarta')
let btnDetener = document.querySelector('#btnDetener')
let cartas = document.querySelectorAll('.cartas')
let botonesDiv = document.querySelector('#botones')
let btnNuevoJuego = document.createElement('button')
btnNuevoJuego.classList.add('btn', 'btn-danger', 'w-100', 'flex-fill')
btnNuevoJuego.textContent = 'Nuevo Juego'

let deck = []
//const _ = require('underscore');

let jugador = { cartas: [], score: 0 }

let maquina = { cartas: [], score: 0 }


const inicializarDeck = () => {
    deck = []

    let tipos = ['C', 'H', 'S', 'D'];

    for (let t of tipos) {

        for (let i = 2; i <= 10; i++) {
            deck.push(i + t);
        }

        deck.push('A' + t);
        deck.push('J' + t);
        deck.push('Q' + t);
        deck.push('K' + t);
    }

    deck = _.shuffle(deck)
    console.log(deck)
}

inicializarDeck()

const darCarta = () => {
    return deck.pop()
}

const recibirCarta = (carta, player) => {
    carta = carta.substring(0, carta.length - 1)
    if (carta == 'A') {
        player.cartas.push(carta);
    } else {
        carta = parseInt(carta);
        player.cartas.push((isNaN(carta)) ? 10 : carta);
    }
}

const calcularPuntaje = (player) => {
    console.log(deck)
    let arrayNumeros = []
    let arrayAses = []
    let total = 0
    //separamos el array original en dos
    for (let elemento of player.cartas) {
        if (elemento === 'A') {
            arrayAses.push(elemento)
        } else {
            arrayNumeros.push(elemento)
        }
    }

    //sumamos la parte de los numeros
    for (let num of arrayNumeros) { total += num }

    //ponemos todos lo ases como 11
    for (let as of arrayAses) { total += 11 }

    //Si nos hemos pasado de 21, trataremos de convertir algun as en 1
    if (total > 21) {
        //lo intentaremos tantas veces como ases tenga
        for (as of arrayAses) {
            total -= 10 //convertimos el as en 1
            if (total < 21) player.score = total //si es menos de 21 lo devolvemos, si no, seguimos intentando
        }
    }
    console.log({ arrayAses })
    console.log({ arrayNumeros })
    console.log({ total })
    player.score = total
    return total
}

const perder = () => {
    document.getElementById('titulo').innerHTML = 'perdiste bobi'
    botonesDiv.innerHTML = ''
    botonesDiv.appendChild(btnNuevoJuego)
    // btnDetener.disabled = true
    // btnPedirCarta.disabled = true
}

const ganar = () => {
    document.getElementById('titulo').innerHTML = 'ganaste crack'
    botonesDiv.innerHTML = ''
    botonesDiv.appendChild(btnNuevoJuego)
    // btnDetener.disabled = true
    // btnPedirCarta.disabled = true
}

const reiniciar = () => {
    inicializarDeck()
    jugador = { cartas: [], score: 0 }
    maquina = { cartas: [], score: 0 }
    document.getElementById('titulo').innerHTML = 'Black Jack'
    for (let i of cartas) { i.innerHTML = '' }
    document.getElementById('puntuacionJugador').innerHTML = jugador.score
    document.getElementById('puntuacionMaquina').innerHTML = maquina.score
    botonesDiv.appendChild(btnDetener)
    botonesDiv.appendChild(btnPedirCarta)
    btnDetener.disabled = false
    btnPedirCarta.disabled = false
}


btnPedirCarta.addEventListener('click', () => {
    //sacar carta
    let carta = darCarta()
    //recibir la carta
    recibirCarta(carta, jugador)
    //mostrar carta
    cartas[0].innerHTML += `<img class="carta" src="assets/cartas/${carta}.png">`
    //calcular puntaje
    calcularPuntaje(jugador)
    //mostrar puntaje
    document.getElementById('puntuacionJugador').innerHTML = jugador.score
    //casos especieales
    if (jugador.score > 21) perder()
    if (jugador.score == 21) ganar()
})

btnNuevoJuego.addEventListener('click', reiniciar)

let juegaMaquina = () => {
    while (maquina.score < jugador.score && maquina.score < 21) {
        //sacar carta
        let carta = darCarta()
        //recibir la carta
        recibirCarta(carta, maquina)
        //mostrar carta
        cartas[1].innerHTML += `<img class="carta" src="assets/cartas/${carta}.png">`
        //calcular puntaje
        calcularPuntaje(maquina)
        //mostrar puntaje
        document.getElementById('puntuacionMaquina').innerHTML = maquina.score
    }
    console.log({})
    //casos especieales
    if (maquina.score > 21) { ganar() }
    else { perder() }
}
btnDetener.addEventListener('click', juegaMaquina)
