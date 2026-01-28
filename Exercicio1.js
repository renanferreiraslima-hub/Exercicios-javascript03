const leia = require("readline-sync");

let numero1 = leia.questionFloat("Digite o numero A: ");
let numero2 = leia.questionFloat("Digite o numero B: ");
let numero3 = leia.questionFloat("Digite o numero C: ");

let soma = numero1 + numero2
console.log("soma", soma);

if (soma > numero3){
    console.log("A soma de A + B e maior do que C")
} 

if (soma < numero3){
    console.log("A soma de A + B e menor do que C")
}

if (soma === numero3){
    console.log("A soma de A + B e igual C")
}