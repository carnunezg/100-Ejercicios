// Variables y Tipos de Datos (1–10)

// 1. Declara una variable nombre con tu nombre y muéstrala en consola.

// let nombre = 'Carlos';

// console.log(nombre);

// 2. Declara una constante PI con el valor 3.1416.

// const pi = 3.1516;

// console.log(pi);

// 3. Cambia el valor de una variable edad y muestra ambos valores.

// let edad = 37;
// console.log(edad);

// edad = 15;
// console.log(edad);

// 4. Declara variables de tipo string, number, boolean y muéstralas.

// let string = 'Hola';
// let number = 20;
// let booleano = true;

// console.log(string);
// console.log(number);
// console.log(booleano);


// 5. Usa typeof para mostrar el tipo de cada variable anterior.

// let string = 'Hola';
// let number = 20;
// let booleano = true;

// console.log(typeof string);
// console.log(typeof number);
// console.log(typeof booleano);

// 6. Declara un array con 3 colores y accede al segundo elemento.

// let array = ['azul', 'verde', 'blanco'];

// let segundoElemento = array[1];

// console.log(segundoElemento);


// 7. Declara un objeto persona con nombre, edad y ciudad.

// let persona = {
//     nombre: 'Carlos',
//     edad: 37,
//     ciudad: 'Concepción'
// };

// 8. Cambia la propiedad edad del objeto persona y muéstrala.

// persona.edad = 15;

// console.log(persona);

// 9. Declara una variable undefined y otra null y muestra sus tipos.

// let dato = undefined;
// let nulo = null;

// console.log(typeof dato); //undefined
// console.log(typeof nulo); // objet // esto es un error historico de JS. la mejor forma para saber si es null es nulo === null.

// 10. Crea una constante con un array de números y muéstralo en consola.

// const arrNum = [1,2,3,4,5,6];
// console.log(arrNum);






// Operadores Básicos (11–20)
// 11. Suma dos números y guarda el resultado en una variable.

// let num1 = 2;
// let num2 = 6;

// let resultado = num1 + num2;

// console.log(resultado);

// 12. Resta dos números y muéstralo en consola.

// let resta = 6 - 2;

// console.log(resta);

// 13. Multiplica dos variables y guarda el resultado.

// let num1 = 5;
// let num2 = 2;

// let multiplicar = num1 * num2;

// console.log(multiplicar);

// 14. Divide dos números y muestra el resultado.

// let num1 = 8;
// let num2 = 2;

// let dividir = num1 / num2;

// console.log(dividir);

// 15. Calcula el módulo de dos números.


// console.log(15 % 4); // (15 / 4 = 3 y sobra 3)
// console.log(15 % 3); // (15 / 3 = 5 y sobra 0)

// 16. Usa == y === para comparar 5 y '5'.

// console.log(5 == '5');
// console.log(5 === '5');

// 17. Usa != y !== para comparar dos valores distintos.

// console.log(2 != '5');
// console.log(2 !== '5');

// 18. Usa > para verificar si un número es mayor que otro.

// console.log(5 > 2);
// console.log(5 > 10);

// 19. Usa && para validar que dos condiciones sean verdaderas.


// console.log(5 === 5 && 5 > 3); // true
// console.log(5 === '5' && 7 > 3); // false

// 20. Usa || para verificar si una de dos condiciones es verdadera.

// console.log(2 === 5 || 5 > 3);// true
// console.log(5 === '5' || 2 > 13);// false




// Funciones (21–35)
// 21. Crea una función que sume dos números.

// function suma(num1, num2){
//     return num1 + num2;
// }

// console.log(suma(2, 5));

// 22. Crea una función que reciba un nombre y lo salude.

// function saludo(nombre){
//     return `Hola, ${nombre}.`;
// }

// console.log(saludo('Carlos'));

// 23. Crea una función que determine si un número es par.

// function esPar(num){
//     if(num % 2 == 0){
//         console.log('Es Par');
//     }else{
//         console.log('Es Impar');
//     }
// }

// esPar(8);
// esPar(5);

// 24. Crea una función que devuelva el cuadrado de un número.

// function cuadradoNumero(num){
//     return num ** 2;

// }

// console.log(cuadradoNumero(4));

// 25. Crea una función que reciba un número y devuelva true si es mayor a 10.

// function mayorAdiez(num){
//     return num > 10;
// }

// console.log(mayorAdiez(20));

// 26. Crea una función que use un operador ternario para verificar edad.

// function verificarEdad(edad){
//     return edad >= 18 ? 'Mayor de edad.' : 'Menor de edad.'; 
// }

// console.log(verificarEdad(19));
// console.log(verificarEdad(15));

// 27. Crea una arrow function que multiplique dos números.

// const multiplicar = (num1, num2) => num1 * num2;

// console.log(multiplicar(2, 5));

// 28. Crea una función que reciba un array y devuelva su longitud.

// let array = [1, 'hola', true];

// function longitud(arr){
//     return arr.length;
// }

// console.log(longitud(array));//3

// 29. Crea una función que reciba un objeto y devuelva sus claves.

// let usuario = {
//     nombre: 'Carlos',
//     edad: 37,
//     activo: true
// };

// function claves(obj){
//     return Object.keys(obj);
// }

// console.log(claves(usuario));

// 30. Crea una función que use otra función como parámetro.

// function menorQue(func){
//     return func < 10;
// }

// const suma = (num1, num2) => num1 + num2;

// console.log(menorQue(suma(1, 6)));//true
// console.log(menorQue(suma(9, 6)));//false

// 31. Crea una función que devuelva el promedio de tres números.

// function promedio(num1, num2, num3){
//     return (num1 + num2 + num3) / 3;
// }

// console.log(promedio(10, 3, 2)); //5


// 32. Crea una función que convierta grados Celsius a Fahrenheit.

// function fahrenheit(cels){
//     return (cels * 9/5) + 32;
// }

// console.log(fahrenheit(0));// 32
// console.log(fahrenheit(39));// 102.2

// 33. Crea una función que reciba un nombre y un apellido y los combine.

// function combinar(nombre, apellido){
//     console.log(nombre + ' ' + apellido);
// }

// combinar('Carlos', 'Nuñez');

// 34. Crea una función que reciba un array de números y devuelva el mayor.

// function numeroMayor(arr){
//     let mayor = arr[0];
//     for(let i = 1; i < arr.length; i++){
//         if(arr[i] > mayor){
//             mayor = arr[i];
//         }
//     }
//     return mayor;
// }

// function numeroMayor(arr){
//     return Math.max(...arr); //El spread operator descompone un array en sus elementos individuales. eje: [1,22,3,6] = (1,22,3,6) 
// }


// console.log(numeroMayor([1,2,3,6]));

// 35. Crea una función que devuelva un objeto con nombre y edad.

// function objeto(){
//     return {
//         nombre: 'Carlos',
//         edad: 37
//     }
// }

// console.log(objeto());




// Estructuras de Control (36–50)
// 36. Usa un if para determinar si un número es positivo.

// let num = 2;
// if(num > 0){
//     console.log('El número es positivo');
// }else{
//      console.log('El número es negativo');
// }

// 37. Usa un if/else para saber si alguien puede votar.

// let edad = 18;

// if(edad >= 18){
//     console.log('Tiene edad para votar.');
// }else{
//     console.log('No tiene edad para votar.');
// }

// 38. Usa if/else if para clasificar una nota como A, B o C.

// let nota = 'A';

// if(nota.toUpperCase() === 'A'){
//     console.log('Excelente');
// }else if(nota.toUpperCase() === 'B'){
//     console.log('Bueno');
// }else if(nota.toUpperCase() === 'C'){
//     console.log('Regular');
// }else{
//     console.log('Reprobado');
// }

// 39. Usa un switch para mostrar un mensaje según el día de la semana.

// let dia = 'martes';

// switch (dia) {
//     case 'lunes':
//         console.log('Es Lunes.');    
//         break;
//     case 'martes':
//         console.log('Es Martes.');    
//         break;
//     case 'miercoles':
//         console.log('Es Miercoles.');    
//         break;
//     case 'jueves':
//         console.log('Es Jueves.');    
//         break;
//     case 'viernes':
//         console.log('Es Viernes.');    
//         break;
//     case 'sabado':
//         console.log('Es Sabado.');    
//         break;
//     case 'domingo':
//         console.log('Es Domingo.');    
//         break;
//     default:
//         console.log('No existe ese día.');
//         break;
// }

// 40. Usa un for para imprimir los números del 1 al 10.

// for(let i = 1; i <= 10; i++){
//     console.log(i);
// }

// 41. Usa un for para sumar los números del 1 al 100.

// let suma = 0;
// for(let i = 1; i <= 100; i++){
//     suma = suma + i;
// }

// console.log(`La suma total es: ${suma}`); //5050

// 42. Usa un while para imprimir los números pares hasta 20.

// let i = 1;
// while (i <= 20) {
//     if(i % 2 == 0){
//         console.log(i);
//     }
//     i++;
// }

// 43. Usa un do...while para imprimir números del 5 al 1.

// let i = 5;
// do {
//     console.log(i);
//     i--;
    
// } while (i >= 1);

// 44. Usa un for para recorrer un array de frutas y mostrarlas.

// let frutas = ['mango', 'manzana', 'banana', 'pera', 'uvas'];

// for(let i = 0; i < frutas.length; i++){
//     console.log(frutas[i]);
// };

// 45. Usa un for...of para recorrer un array de nombres.

// let frutas = ['carlos', 'luis', 'amanda', 'karla'];

// for (let fruta of frutas) {
//     console.log(fruta);
// }

// 46. Usa un for...in para recorrer las propiedades de un objeto.

// let usuario = {
//     nombre: 'Carlos',
//     edad: 37,
//     activo: true
// };

// for (let key in usuario) {
//     console.log(`${key}: ${usuario[key]}`);

// }


// 47. Combina if y for para mostrar solo los números impares.

// for(let i = 0; i <= 20; i++){
//     if(i % 2 != 0){
//         console.log(i);
//     }
// }

// let numeros = [1,2,3,4,5,6];

// let impares = [];
// for(let i = 0; i < numeros.length; i++){
//     if(numeros[i] % 2 != 0){
//         impares.push(numeros[i]);
//     } 
// }

// console.log(impares);

// 48. Usa un for anidado para mostrar combinaciones de dos arrays.

// let array = [['manzana', 'pera', 'mango'], ['carlos', true, 34]];

// for(let i = 0; i < array[0].length; i++){
//     for(let j = 0; j < array[1].length; j++){
//     console.log(`${array[0][i]} - ${array[1][j]}`);
//    }
// }

// 49. Usa un bucle para invertir un string.

// let cadena = 'Hola Mundo';
// let invertida = '';

// for(let i = cadena.length - 1; i >= 0; i--){
//     invertida = invertida + cadena[i]
// }

// console.log(invertida);

// 50. Usa un bucle para contar cuántas vocales tiene una palabra.

// let palabra = 'iglesia';
// let contador = 0;
// let vocales = 'aeiou';

// for(let i = 0; i < palabra.length; i++){
//     if(vocales.includes(palabra[i])){
//         contador ++;
//     }
// }

// console.log(`La palabra: "${palabra}" tiene ${contador} vocales.`);




// Objetos (51–70)
// 51. Crea un objeto con propiedades nombre y edad.

let usuario = {
    nombre: 'carlos',
    edad: 37
}

// 52. Accede a una propiedad usando . y [].

// console.log(usuario.nombre);
// console.log(usuario['edad']);

// 53. Agrega una nueva propiedad a un objeto.

// usuario.cuidad = 'concepcion';

// console.log(usuario);

// 54. Elimina una propiedad de un objeto.

// delete usuario.nombre;

// console.log(usuario);

// 55. Usa Object.keys() para mostrar las claves.

// console.log(Object.keys(usuario));


// 56. Usa Object.values() para mostrar los valores.

// console.log(Object.values(usuario));

// 57. Usa Object.entries() para mostrar las entradas.

// console.log(Object.entries(usuario));

// 58. Usa el spread operator para copiar un objeto.

// let nuevoObej = {...usuario};

// console.log(nuevoObej);

// 59. Combina dos objetos con spread operator.

// let persona = {
//     nombre: 'karla',
//     edad: 32    
// }

// let conacto = {
//     telefono: '956545',
//     cuidad: 'concepcion'
// }

// let combinar = {...persona, ...conacto};

// console.log(combinar);


// 60. Usa optional chaining(?) para acceder a una propiedad anidada.

// let persona = {
//     nombre: 'karla',
//     edad: 32,
//     conacto: {telefono: '956545', cuidad: 'concepcion'}   
// }

// console.log(persona?.conacto?.telefono);

// 61. Crea un array de objetos y muéstralo.

// let personas = [
//     {nombre: 'karla', edad: 32},
//     {nombre: 'carlos', edad: 37},
//     {nombre: 'Amanda', edad: 15},
//     {telefono: '956545', cuidad: 'concepcion'}
// ];

// console.log(personas);

// 62. Filtra un array de objetos por una propiedad.

// let filtrar = personas.filter(valor => valor.edad);

// console.log(filtrar);

// 63. Usa map para obtener solo una propiedad de cada objeto.

// let personas = [
//     {nombre: 'karla', edad: 32},
//     {nombre: 'carlos', edad: 37},
//     {nombre: 'Amanda', edad: 15},
// ];

// let nombres = personas.map(persona => persona.nombre);

// console.log(nombres);


// 64. Ordena un array de objetos por edad.

// let personas = [
//     {nombre: 'karla', edad: 32},
//     {nombre: 'carlos', edad: 37},
//     {nombre: 'Amanda', edad: 15},
// ];

// let ordenarPorEdad = personas.sort((a, b) => {
//     return a.edad - b.edad;
// });

// console.log(ordenarPorEdad);

// 65. Encuentra un objeto en un array según una condición.

// let personas = [
//     {nombre: 'karla', edad: 32},
//     {nombre: 'carlos', edad: 37},
//     {nombre: 'Amanda', edad: 15},
// ];

// let condicion = personas.filter(persona => persona.edad === 32);

// console.log(condicion);

// 66. Modifica un objeto dentro de un array usando map.

// let personas = [
//     {nombre: 'karla', edad: 32},
//     {nombre: 'carlos', edad: 37},
//     {nombre: 'Amanda', edad: 15},
// ];

// let modificar = personas.map(persona => {
//     if(persona.edad === 32){
//         return {...persona,
//         nombre: 'cristina'      
//     }
//     } 
//     return persona;
// });

// console.log(modificar);

// 67. Usa destructuring para extraer propiedades.

// let persona = {nombre: 'karla', edad: 32};

// const { nombre, ...objEdad } = persona;

// console.log(objEdad);


// 68. Usa destructuring con arrays.

// const frutas = ['manzana', 'uvas', 'pera', 'mango'];

// const [primera, ...resto] = frutas;

// console.log(primera);
// console.log(resto);


// 69. Crea un método dentro de un objeto y ejecútalo.

// let persona = {
//     nombre: 'karla', 
//     edad: 32,
//     saludo: function(){
//         console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
//     }
// };

// persona.saludo();

// 70. Usa un método de objeto para modificar una de sus propiedades.

// let persona = {
//     nombre: 'karla', 
//     edad: 32,
//     modificar: function(NuevaEdad){
//         this.edad = NuevaEdad;
//     }
// };

// console.log(persona); //{nombre: 'karla', edad: 32, modificar: ƒ}
// persona.modificar(35);
// console.log(persona); //{nombre: 'karla', edad: 35, modificar: ƒ}


// Arrays (71–100)
// 71. Crea un array con 5 números.

// let numeros = [2,6,12,4,7];

// 72. Accede al primer y último elemento.

// let acceder = [numeros[0], numeros[numeros.length - 1]];

// console.log(acceder);

// 73. Usa push para agregar un elemento.

// numeros.push(100);

// console.log(numeros);

// 74. Usa pop para quitar el último elemento.

// numeros.pop();

// console.log(numeros);

// 75. Usa shift para quitar el primero.

// numeros.shift();

// console.log(numeros);

// 76. Usa unshift para agregar al inicio.

// numeros.unshift(100);

// console.log(numeros);

// 77. Usa map para multiplicar todos por 3.

// let numeros = [2,6,12,4,7];

// let multiplicar = numeros.map(numero => numero * 3);

// console.log(multiplicar);

// 78. Usa filter para obtener los mayores que 10.

// let numeros = [2,6,12,4,24];

// let mayorAdiez = numeros.filter(numero => numero > 10);

// console.log(mayorAdiez);

// 79. Usa find para encontrar el número 5.

// let numeros = [2,6,12,5,24,5];

// let encontrarCinco = numeros.find(numero => numero === 5);

// console.log(encontrarCinco);

// 80. Usa some para saber si hay números negativos.

// let numeros = [2,6,12,5,24,5];

// let encontrarNegativos = numeros.some(numero => numero < 0);

// console.log(encontrarNegativos); // false

// 81. Usa every para saber si todos son positivos.

// let numeros = [2,6,12,5,24,5];

// let numerosPositivos = numeros.every(numero => numero > 0);

// console.log(numerosPositivos); // true

// 82. Usa reduce para sumar todos los números.

// let numeros = [2,6,12,5,24,5];

// let sumarTodo = numeros.reduce((acc, num) => {
//     return acc + num;
// }, 0);

// console.log(sumarTodo);

// 83. Usa reduce para obtener el mayor número.

// let numeros = [2,6,12,5,24,5];

// let mayornumero = numeros.reduce((acc, num) =>{
//     return num > acc ? num : acc;
// }, -Infinity);


// let mayornumero = numeros.reduce((acc, num) =>{
//     return Math.max(acc, num);
// }, -Infinity);

// console.log(mayornumero);

// 84. Ordena un array de menor a mayor. sort() tambien sirve para ordenar alfabético

// let numeros = [2,6,12,5,24,5];

// let ordenarMenorAMenor = numeros.sort((a, b) => a - b);

// console.log(ordenarMenorAMenor);

// 85. Invierte un array.

// let numeros = [2,6,12,5,24,5];

// let invertir = numeros.reverse();

// console.log(invertir);

// 86. Combina dos arrays con spread operator.

// let arr1 = [2,6,12,5,24,5];
// let arr2 = ['hola', true, 23];

// let combinar = [...arr1, ...arr2];

// console.log(combinar);

// 87. Elimina elementos repetidos usando filter y indexOf.

// let numeros = [2,6,12,5,24,5];

// //filter
// let eliminarConFilter = numeros.filter(num => num !== 5);

// console.log(eliminarConFilter);

// 88. Convierte un array de strings en un solo string con join.

// let arrStrings = ['hola,', 'como', 'estas?'];


// console.log(arrStrings.join(' '));

// 89. Divide un string en un array con split.

// let palabra = 'concepción';

// console.log(palabra.split(''));

// 90. Usa slice para obtener una parte de un array. devuelve nNuevo array con la porción

// let datos = ['hola', true, 23, false, 'carlos', 45];

// console.log(datos.slice(1, 5)); // [true, 23, false, 'carlos']

// 91. Usa splice para eliminar elementos de un array. Modifica el arreglo original.

// let datos = ['hola', true, 23, false, 'carlos', 45];

// console.log(datos.splice(1, 4)); // [true, 23, false, 'carlos'] 
// console.log(datos); // ['hola', 45]  arreglo modificado 

// 92. Usa splice para reemplazar elementos en un array.

// let datos = ['hola', 23, false, 'carlos', 45];

// console.log(datos.splice(1, 1, 1000));
// console.log(datos); //[1000, 23, false, 'carlos', 45] arreglo modificado 

// 93. Crea una copia de un array usando spread operator.

// let datos = ['hola', 23, false, 'carlos', 45];

// let copiaArr = [...datos];

// console.log(copiaArr);

// 94. Encuentra el índice de un elemento.

// let datos = ['hola', 23, false, 'carlos', 45];

// console.log(datos.length);

// 95. Reemplaza un elemento según su índice.

// let datos = ['hola', 23, false, 'carlos', 45];

// datos[1] = 1000;

// console.log(datos); //['hola', 1000, false, 'carlos', 45];

// 96. Crea un array de arrays y accede a un elemento interno.

// let datos = [[1,3,4], ['hola', true, 23]];

// console.log(datos[1][0]);//hola

// 97. Usa flat para aplanar un array.

// let datos = [[1,3,4], ['hola', true, 23]];
// let datos1 = [[1,3,4], ['hola', true, [4,1,3]]];
// let datos2 = [[1,3,4], ['hola', true, [4,1,3,['hola',[true,[1,2,3]]]]]];

// console.log(datos.flat());//[1, 3, 4, 'hola', true, 23]
// console.log(datos1.flat(2));//[1, 3, 4, 'hola', true, 4, 1, 3]
// console.log(datos2.flat(Infinity));//[1, 3, 4, 'hola', true, 4, 1, 3, 'hola', true, 1, 2, 3]

// 98. Usa map y filter combinados.

// const  usuarios = [
//     {nombre: 'carlos', edad: 37},
//     {nombre: 'karla', edad: 32},
//     {nombre: 'luis', edad: 23},
//     {nombre: 'amanda', edad: 3}
// ];

// const mayoresDeEdad = usuarios.filter(usuario => usuario.edad >= 18).map(usuario => usuario.nombre);

// console.log(mayoresDeEdad);

// 99. Usa reduce para contar elementos que cumplan una condición.

// const  usuarios = [
//     {nombre: 'carlos', edad: 37},
//     {nombre: 'karla', edad: 32},
//     {nombre: 'luis', edad: 23},
//     {nombre: 'amanda', edad: 3}
// ];

// const mayoresDeEdad = usuarios.reduce((acc, usuario) => {
//     return usuario.edad >= 18 ? acc + 1 : acc;
// }, 0);

// console.log(mayoresDeEdad); //3

// 100. Usa todos los métodos aprendidos para transformar un array de objetos en un array de nombres de mayores de edad ordenados alfabéticamente.

const usuarios = [
  {nombre: 'luis', edad: 23},
  {nombre: 'karla', edad: 32},
  {nombre: 'carlos', edad: 37},
  {nombre: 'amanda', edad: 3}
];

const oredenarNombresMayores = usuarios.filter(usuario => usuario.edad >= 18).map(usuario => usuario.nombre).sort();

console.log(oredenarNombresMayores);