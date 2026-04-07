// 1. Manipulação de Strings
const frase = "Node.js é uma plataforma poderosa";
console.log("--- Exercício 1 ---");
console.log("Comprimento:", frase.length);
console.log("Maiúsculas:", frase.toUpperCase());

// 2. Variáveis Nulas e Indefinidas
let vNula = null;
let vIndefinida;
console.log("\n--- Exercício 2 ---");
console.log("Valor Nulo:", vNula);
console.log("Valor Indefinida:", vIndefinida);

// 3. Template Strings
const numero = 2026;
const texto = "Ano atual";
const booleano = true;
const fraseCombinada = `O ${texto} é ${numero}? Resposta: ${booleano}`;
console.log("\n--- Exercício 3 ---");
console.log(fraseCombinada);

// 4. Conversão de Tipos
let numOriginal = 100;
let strOriginal = "50.5";

let numParaStr = String(numOriginal);
let strParaNum = Number(strOriginal);

console.log("\n--- Exercício 4 ---");
console.log(`Tipo de numParaStr: ${typeof numParaStr}`);
console.log(`Tipo de strParaNum: ${typeof strParaNum}`);

// 5. Métodos de String
const original = "APRENDENDO JAVASCRIPT";
const modificada = original.toLowerCase().slice(0, 10); 
console.log("\n--- Exercício 5 ---");
console.log("Original:", original);
console.log("Modificada:", modificada);

// 6. Tabuada com Input (Interativo no Terminal)
console.log("\n--- Exercício 6 ---");

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Digite um número para ver a tabuada: ', (input) => {
  const n = Number(input);
  
  if (isNaN(n)) {
    console.log("Por favor, digite um número válido.");
  } else {
    console.log(`Tabuada do ${n}:`);
    for (let i = 1; i <= 10; i++) {
      console.log(`${n} x ${i} = ${n * i}`);
    }
  }
  
  readline.close();
});
