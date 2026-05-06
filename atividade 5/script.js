let saldo = 1000; // saldo inicial simulado
let saque = Number(prompt("Seu saldo é R$ " + saldo + 
" \nDigite o valor do saque:"));

while (saldo > 0) {

  if (isNaN(saque) || saque <= 0) {
    saque = Number(prompt("Valor inválido! Digite um saque válido:"));
  } 
  else if (saque > saldo) {
    saque = Number(prompt(
    "Saldo insuficiente! Seu saldo é R$ " + saldo +
    "\nDigite um valor menor ou igual ao saldo:"
    ));

    } else {
    saldo -= saque;
    alert("Saque realizado! Saldo atual: R$ " + saldo);

    if (saldo <= 0) {
    break;
    }

    saque = Number(prompt(
    "Seu saldo é R$ " + saldo +
    "\nDigite outro valor de saque:"
    ));
    }
}

alert("Conta encerrada. Saldo final: R$ " + saldo);