let soma = 0;
let quantidade = 0;

let entrada = prompt("Digite uma nota (0 a 10) ou negativo para sair:");
let nota = Number(entrada);

while (entrada !== null && nota >= 0) {

    if (isNaN(nota)) {
    alert("Digite um número válido!");
    } else if (nota > 10) {
    alert("Nota inválida! Digite entre 0 e 10.");
    } else {
    soma += nota;
    quantidade++;
    }

    entrada = prompt("Digite uma nota (0 a 10) ou negativo para sair:");
    nota = Number(entrada);
}

if (quantidade === 0) {
    alert("Nenhuma nota foi digitada.");
} else {
    let media = soma / quantidade;
    alert("Média das notas: " + media.toFixed(2));
}