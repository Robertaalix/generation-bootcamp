const readline = require('readline-sync');

// Criando a Collection Set com 10 números inteiros
let numeros = new Set([2, 5, 1, 3, 4, 9, 7, 8, 10, 6]);

// Entrada: solicitar ao usuário um número
let numero = readline.questionInt("Digite o número que você deseja encontrar: ");

// Verificação
if (numeros.has(numero)) {
  console.log(`O número ${numero} foi encontrado!`);
} else {
  console.log(`O número ${numero} não foi encontrado!`);
}