const readline = require('readline-sync');

// Entrada
let codigo = readline.questionInt("Digite o código do produto (1 a 6): ");
let quantidade = readline.questionInt("Digite a quantidade comprada: ");

let produto;
let precoUnitario;
let total;

// Switch
switch (codigo) {
  case 1:
    produto = "Cachorro Quente";
    precoUnitario = 10.00;
    break;
  case 2:
    produto = "X-Salada";
    precoUnitario = 15.00;
    break;
  case 3:
    produto = "X-Bacon";
    precoUnitario = 18.00;
    break;
  case 4:
    produto = "Bauru";
    precoUnitario = 12.00;
    break;
  case 5:
    produto = "Refrigerante";
    precoUnitario = 8.00;
    break;
  case 6:
    produto = "Suco de Laranja";
    precoUnitario = 13.00;
    break;
  default:
    console.log("Código inválido! Digite um número entre 1 e 6.");
    process.exit(); // encerra o programa
}


total = quantidade * precoUnitario;

// Saída do codigo
console.log(`Produto: ${produto}`);
console.log(`Quantidade: ${quantidade}`);
console.log(`Preço Unitário: R$ ${precoUnitario.toFixed(2)}`);
console.log(`Valor Total: R$ ${total.toFixed(2)}`);