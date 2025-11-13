const readline = require('readline-sync');

// Entrada
let numero1 = readline.questionFloat("Digite o 1º número: ");
let numero2 = readline.questionFloat("Digite o 2º número: ");
let operacao = readline.questionInt("Operação (1-Soma, 2-Subtração, 3-Multiplicação, 4-Divisão): ");

let resultado;

switch (operacao) {
  case 1: // Soma
    resultado = numero1 + numero2;
    console.log(`${numero1} + ${numero2} = ${resultado}`);
    break;

  case 2: // Subtração
    resultado = numero1 - numero2;
    console.log(`${numero1} - ${numero2} = ${resultado}`);
    break;

  case 3: // Multiplicação
    resultado = numero1 * numero2;
    console.log(`${numero1} * ${numero2} = ${resultado}`);
    break;

  case 4: // Divisão
    if (numero2 === 0) {
      console.log("Erro: divisão por zero não permitida!");
    } else {
      resultado = numero1 / numero2;
      console.log(`${numero1} / ${numero2} = ${resultado}`);
    }
    break;

  default:
    console.log("Operação Inválida!");
}