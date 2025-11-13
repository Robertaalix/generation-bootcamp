import * as readlineSync from "readline-sync";
import { Stack } from "./Stack"; // importa da sua classe Stack.ts

const pilha = new Stack<string>();
let opcao: number;

do {
  console.log("\nDigite uma opção:");
  console.log("1 - Adicionar Livro");
  console.log("2 - Listar Livros");
  console.log("3 - Retirar Livro");
  console.log("0 - Finalizar Programa");

  opcao = Number(readlineSync.question("Opção: "));

  switch (opcao) {
    case 1: {
      const nome = readlineSync.question("Digite o nome do Livro: ");
      pilha.push(nome);
      console.log("\nLivro adicionado!");
      break;
    }

    case 2: {
      if (pilha.isEmpty()) {
        console.log("A Pilha está vazia!");
      } else {
        console.log("\nPilha:");
        pilha.printStack(); // usa o método da sua classe
      }
      break;
    }

    case 3: {
      if (pilha.isEmpty()) {
        console.log("A Pilha está vazia!");
      } else {
        const retirado = pilha.pop();
        console.log(`${retirado} foi retirado da pilha!`);
      }
      break;
    }

    case 0:
      console.log("Programa finalizado.");
      break;

    default:
      console.log("Opção inválida. Tente novamente.");
  }
} while (opcao !== 0);