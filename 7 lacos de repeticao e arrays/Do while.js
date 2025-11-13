const readline = require('readline-sync');

let somaPositivos = 0;
let numero;

do {
  numero = readline.questionInt("Digite um número: ");

  if (numero > 0) {
    somaPositivos += numero;
  }

} while (numero !== 0);

// Saída
console.log(`A soma dos números positivos é: ${somaPositivos}`);