let numeroDNI = prompt("Introduce el número de tu DNI:");

while (numeroDNI.length !== 8 || isNaN(numeroDNI) || Number(numeroDNI) === 0) {
  console.log("Error: el número de DNI no es válido.");
  numeroDNI = prompt("El DNI introducido no es valido, por favor intentalo de nuevo:");  
}

let dniIntroducido = parseInt(numeroDNI);

let letra = prompt("Introduce la letra de tu DNI:").toUpperCase();

const letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];

while (!letras.includes(letra)) {
  letra = prompt("La letra introducida no es valida, por favor intentalo de nuevo:").toUpperCase();
}

const resto = dniIntroducido % 23;

const letraCalculada = letras[resto];


  console.log("DNI: " + numeroDNI + " Letra indicada: " + letra);

  console.log("Resto de la división: " + resto);

  console.log("Letra calculada: " + letraCalculada);


if (letraCalculada === letra) {

  console.log("El número y la letra del DNI son correctos.");


  } else {

  console.log("La letra del DNI no es correcta");
  
  }

/* Hola Jano, este seria el codigo original que pedias en el entregable2 (+ o -)
  pero hemos pensado que añadiendo unos prompts por posibles errores introducidos del usuario, 
  quedaria un poco mas frontend sin entrar en consola, 
  obligando a escribir correctamente DNI + LETRA

  AQUI EL CODIGO BASE:

  const numeroDNI = parseInt(prompt("Introduce el número de tu DNI:"));

const letra = prompt("Introduce la letra de tu DNI:").toUpperCase();


if (numeroDNI < 0 || numeroDNI > 99999999) {

  console.log("Error: el número de DNI no es válido.");

} else {

  const letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];

  const resto = numeroDNI % 23;

  const letraCalculada = letras[resto];


  console.log("DNI: " + numeroDNI + " · Letra indicada: " + letra);

  console.log("Resto de la división: " + resto);

  console.log("Letra calculada: " + letraCalculada);


  if (letraCalculada === letra) {

    console.log("El número y la letra del DNI son correctos.");

  } else {

    console.log("La letra del DNI no es correcta.");

  }

}
 */



