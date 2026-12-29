let confirmarJuego = confirm(`¡Hola, bienvenido! ¿Quieres empezar la Trivia?`);
let nombre = '';
let otroJugador = false;
let tablaDeJugadores = [];
const preguntas = [
    {pregunta: "¿Cuál es la capital de Francia?", respuesta: "paris"},
    {pregunta: "¿Cuál es el océano más grande del mundo?", respuesta: "oceano pacifico"},
    {pregunta: "¿Qué gas liberan las plantas luego de la fotosíntesis?", respuesta: "oxigeno"},
    {pregunta: "¿Cuánto es 9 x 8?", respuesta: "72"},
    {pregunta: "¿Cuántos lados tiene un hexágono?", respuesta: "6"}
];

function armarTabla(nombreDeJugador, puntaje){
    let indicejugador = 0;
    let encontroJugador = false;
    if(tablaDeJugadores.length > 0) {
        for(let i = 0; i < tablaDeJugadores.length; i++) {
            if(tablaDeJugadores[i].nombre === nombreDeJugador) {
                encontroJugador = true;
                indicejugador = tablaDeJugadores.indexOf(tablaDeJugadores[i]);
                tablaDeJugadores.splice(indicejugador, 1, {nombre: nombreDeJugador, puntaje: puntaje});
                break;
            }
        }
    } 
    if(indicejugador != -1 && !encontroJugador) {
        if(puntaje == 5){
            tablaDeJugadores.unshift({nombre: nombreDeJugador, puntaje: puntaje});
        } else {
            tablaDeJugadores.push({nombre: nombreDeJugador, puntaje: puntaje});
        }
    }
    tablaDeJugadores.sort((jugadorA, jugadorB) => jugadorB.puntaje - jugadorA.puntaje);
} 

const normalizarRespuesta = (respuesta) => {
    if (respuesta === null || respuesta === undefined) {
        return "";
    }
    return String(respuesta).trim().toLowerCase();
};

function mensajeFinal(nombre, puntaje, preguntas) {
    armarTabla(nombre.trim(), puntaje);
    const posiciones = tablaDeJugadores
        .map((jugador, indice) => `${indice + 1}. ${jugador.nombre}: ${jugador.puntaje} puntos`)
        .join("\n");
    console.log("Tabla de posiciones:" + posiciones);
    if(puntaje === preguntas) {
        alert(`¡Excelente, ${nombre.trim()}! Has acertado todas las preguntas.\nLa tabla de posiciones es:\n\n${posiciones}`);
    } else {
        alert(`Tu puntaje final es: ${puntaje} de ${preguntas}\nLa tabla de posiciones es:\n\n${posiciones}`);
    }
}

function validarRespuesta(respuesta, pregunta, indice) {
    const respuestaNormalizada = normalizarRespuesta(respuesta);

    if(respuestaNormalizada === "") {
        alert("No ingresaste una respuesta. Contará como 0 puntos.");
        console.log("No ingresaste una respuesta. Contará como 0 puntos.");
        return 0;
    } else {
        console.log(`Pregunta ${indice + 1}:`, pregunta);
        console.log(`Respuesta ${indice + 1}:`, respuesta);
        if(preguntas[indice].respuesta === respuestaNormalizada) {
            return 1;
        } else {
            return 0;
        }
    }
}

while(confirmarJuego) {
    if(nombre == '' || !otroJugador) {
        nombre = prompt("Genial! indicame primero, ¿Cómo te llamas?");
    }

    if (nombre === null || nombre.trim() === "") {
        alert("No ingresaste un nombre.");
        confirmarJuego = false;
    } else {
        let puntaje = 0;
        let contador = 0;
        alert(`¡Hola, ${nombre.trim()}! ¡Bienvenido a la Trivia! vamos a hacerte 5 preguntas, cada respuesta correcta te dará 1 punto. ¡Suerte!`);
        for(const objetoPregunta of preguntas) {
            let respuestaUsuario = prompt(objetoPregunta.pregunta);
            puntaje += validarRespuesta(respuestaUsuario, objetoPregunta.respuesta, contador);
            contador++;
        }   
        mensajeFinal(nombre, puntaje, preguntas.length);
        confirmarJuego = confirm(`¿Quieres volver a jugar, ${nombre.trim()}?`);
        if(confirmarJuego) {
            otroJugador = confirm("¿Quieres que otra persona juegue?. Si ees asi, selecciona Cancelar y luego ingresa el nombre del nuevo jugador.");
        }
    }
}
alert("¡Hasta la próxima!");