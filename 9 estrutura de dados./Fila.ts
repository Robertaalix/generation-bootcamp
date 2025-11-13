import { Queue } from "./Queue";
import * as readline from 'readline-sync';
// Criando a Fila
let fila: string[] = [];

let opcao: number;

do {
  console.log("\nMenu:");
  console.log("1 - Adicionar um novo Cliente na fila");
  console.log("2 - Listar todos os Clientes na fila");
  console.log("3 - Chamar (retirar) um Cliente da fila");
  console.log("0 - Finalizar programa");

  opcao = readline.questionInt("Digite uma opção: ");

  switch (opcao) {
    case 1:
      const nome: string = readline.question("Digite o nome do Cliente: ");
      fila.push(nome);
      console.log("Cliente adicionado!");
      break;

    case 2:
      if (fila.length === 0) {
        console.log("A fila está vazia!");
      } else {
        console.log("Fila de Clientes:");
        for (const cliente of fila) {
          console.log(cliente);
        }
      }
      break;

    case 3:
      if (fila.length === 0) {
        console.log("A fila ta vazia!");
      } else {
        const chamado: string = fila.shift()!; // remove o primeiro da fila
        console.log(`${chamado} foi chamado e retirado da fila.`);
      }
      break;

    case 0:
      console.log("Programa finalizado!");
      break;

    default:
      console.log("Opção inválida! Digite 0, 1, 2 ou 3.");
  }

} while (opcao !== 0);