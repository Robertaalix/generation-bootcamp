const readline = require('readline-sync');

//as minhas variaveis 

let A = readline.questionInt("Digite o número A: ");
let B = readline.questionInt("Digite o número B: ");
let C = readline.questionInt("Digite o número C: ");

//declaracao da soma 
let soma = A + B;

console.log(`${A} + ${B} = ${soma}`);

if (soma > C) {
  console.log(`${soma} > ${C}`);
  console.log("A Soma de A + B é Maior do que C");
} else if (soma < C) {
  console.log(`${soma} < ${C}`);
  console.log("A Soma de A + B é Menor do que C");
} else {
  console.log(`${soma} = ${C}`);
  console.log("A Soma de A + B é Igual a C");
}