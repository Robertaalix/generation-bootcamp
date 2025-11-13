const readline = require('readline-sync');

// Vetor 
let vetor = [2, 5, 1, 3, 4, 9, 7, 8, 10, 6];

// Entrada
let numero = readline.questionInt("Digite um número para pesquisar: ");

// Pesquisa no vetor
let posicao = -1; 

for (let i = 0; i < vetor.length; i++) {
  if (vetor[i] === numero) {
    posicao = i;
    break; // encerra o laço quando encontrar
  }
}

// Saída
if (posicao !== -1) {
  console.log(`O número ${numero} está na posição ${posicao} do vetor.`);
} else {
  console.log("Não foi encontrado!");
}