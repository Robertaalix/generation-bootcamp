const readline = require('readline-sync');

// Entrada
let numero = readline.questionInt("Digite um número: ");

//minhas variaveis 
let tipo;
if (numero % 2 === 0) {
  tipo = "par";
} else {
  tipo = "ímpar";
}

// negativo ou positivo
let sinal;
if (numero >= 0) {
  sinal = "positivo";
} else {
  sinal = "negativo";
}

// Saída
console.log(`O Número ${numero} é ${tipo} e ${sinal}!`);