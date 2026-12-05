let confirmarJuego = confirm(`¡Hola, bienvenido! ¿Quieres empezar la Trivia?`);
let nombre = '';
const pregunta1 = `Pregunta 1: ¿Cuál es la capital de Francia?`;
const pregunta2 = `Pregunta 2: ¿Cuál es el océano más grande del mundo?`;
const pregunta3 = `Pregunta 3: ¿Qué gas liberan las plantas luego de la fotosíntesis?`;
const pregunta4 = `Pregunta 4: ¿Cuánto es 9 X 8?`;
const pregunta5 = `Pregunta 5: ¿Cuántos lados tiene un hexágono?`;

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
                let respuesta1 = prompt(pregunta1).toLowerCase();
                if(respuesta1 === "paris") {
                    puntaje++;
                }
            } 
            if (i == 2){
                let respuesta2 = prompt(pregunta2).toLowerCase();
                if(respuesta2.includes("pacifico")) {
                    puntaje++;
                }
            }
            if (i == 3){
                let respuesta3 = prompt(pregunta3).toLowerCase();
                if(respuesta3 === "oxigeno") {
                    puntaje++;
                }
            }
            if (i == 4){
                let respuesta4 = parseInt(prompt(pregunta4));
                if(respuesta4 === 72) {
                    puntaje++;
                }
            }
            if (i == 5){
                let respuesta5 = prompt(pregunta5).toLowerCase();
                if(respuesta5 === "6") {
                    puntaje++;
                }
            }
        }   
        if(puntaje === preguntas) {
            alert(`¡Excelente, ${nombre.trim()}! Has acertado todas las preguntas.`);
        } else {
            alert(`Tu puntaje final es: ${puntaje} de ${preguntas}`);
        }
        confirmarJuego = confirm(`¿Quieres volver a jugar, ${nombre.trim()}?`);
    }
}
alert("¡Hasta la próxima!");