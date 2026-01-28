const leia = require("readline-sync");

let numero1 = leia.questionFloat("Digite um numero: ");
let numero2 = 2
let soma = numero1 % numero2
let sinal;


if (soma === 0)
    {soma = "par"} 

else {soma = "impar"}

if (numero1 > 0) {sinal = "Positivo"}
if (numero1 < 0) {sinal = "Negativo"}

console.log(`O numero ${numero1} é ${soma} e é ${sinal}`);