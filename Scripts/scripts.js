let confirmarJuego = confirm(`¡Hola, bienvenido! ¿Quieres empezar la Trivia?`);
let nombre = '';
const pregunta1 = `Pregunta 1: ¿Cuál es la capital de Francia?`;
const pregunta2 = `Pregunta 2: ¿Cuál es el océano más grande del mundo?`;
const pregunta3 = `Pregunta 3: ¿Qué gas liberan las plantas luego de la fotosíntesis?`;
const pregunta4 = `Pregunta 4: ¿Cuánto es 9 X 8?`;
const pregunta5 = `Pregunta 5: ¿Cuántos lados tiene un hexágono?`;

const normalizarRespuesta = (respuesta) => {
    if (respuesta === null || respuesta === undefined) {
        return "";
    }
    return String(respuesta).trim().toLowerCase();
};

function mensajeFinal(nombre, puntaje, preguntas) {
    if(puntaje === preguntas) {
        alert(`¡Excelente, ${nombre.trim()}! Has acertado todas las preguntas.`);
    } else {
        alert(`Tu puntaje final es: ${puntaje} de ${preguntas}`);
    }
}

function validarRespuesta(respuesta, pregunta) {
    const respuestaNormalizada = normalizarRespuesta(respuesta);
    const preguntaNormalizada = normalizarRespuesta(pregunta);

    if(respuestaNormalizada === "") {
        alert("No ingresaste una respuesta. Contará como 0 puntos.");
        console.log("No ingresaste una respuesta. Contará como 0 puntos.");
        return 0;
    } else {
        console.log('pregunta:', pregunta);
        console.log('respuesta:', respuesta);
        if(respuestaNormalizada === preguntaNormalizada) {
            return 1;
        } else {
            return 0;
        }
    }
}

while(confirmarJuego) {
    if(nombre == ''){
        nombre = prompt("Genial! indicame primero, ¿Cómo te llamas?");
    }

    if (nombre === null || nombre.trim() === "") {
        alert("No ingresaste un nombre.");
        confirmarJuego = false;
    } else {
        let puntaje = 0;
        let preguntas = 5;
        alert(`¡Hola, ${nombre.trim()}! ¡Bienvenido a la Trivia! vamos a hacerte 5 preguntas, cada respuesta correcta te dará 1 punto. ¡Suerte!`);
        for(let i = 1; i <= preguntas; i++) {
            if(i == 1){
                let respuesta1 = prompt(pregunta1);
                puntaje += validarRespuesta(respuesta1, "paris");
            } 
            if (i == 2){
                let respuesta2 = prompt(pregunta2);
                puntaje += validarRespuesta(respuesta2, "oceano pacifico");
            }
            if (i == 3){
                let respuesta3 = prompt(pregunta3);
                puntaje += validarRespuesta(respuesta3, "oxigeno");
            }
            if (i == 4){
                let respuesta4 = parseInt(prompt(pregunta4));
                puntaje += validarRespuesta(respuesta4, 72);
            }
            if (i == 5){
                let respuesta5 = prompt(pregunta5);
                puntaje += validarRespuesta(respuesta5, "6");
            }
        }   
        mensajeFinal(nombre, puntaje, preguntas);
        confirmarJuego = confirm(`¿Quieres volver a jugar, ${nombre.trim()}?`);
    }
}
alert("¡Hasta la próxima!");