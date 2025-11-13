const readline = require('readline-sync');

// Criando a Collection array
let cores = [];

// Entrada
for (let i = 0; i < 5; i++) {
  let cor = readline.question(`Digite a ${i + 1}ª cor: `);
  cores.push(cor);
}

//Saída
console.log("\nListar todas as cores:");
for (let cor of cores) {
  console.log(cor);
}

// Saída: listar cores ordenadas em ordem crescente
console.log("\nOrdenar as cores:");
let coresOrdenadas = [...cores].sort(); // cria cópia e ordena
for (let cor of coresOrdenadas) {
  console.log(cor);
}