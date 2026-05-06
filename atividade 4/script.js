let primeiroNome = null;
let sobrenome = null;

// Primeiro nome
while (!primeiroNome || primeiroNome.trim() === "") {
    primeiroNome = prompt("Digite seu primeiro nome:");

    if (primeiroNome === null) {
    alert("Operação cancelada.");
    break;
    }
}

// Sobrenome
while (!sobrenome || sobrenome.trim() === "") {
    sobrenome = prompt("Digite seu sobrenome:");

    if (sobrenome === null) {
    alert("Operação cancelada.");
    break;
    }
}

// Mostrar resultado (só se os dois forem válidos)
if (primeiroNome && sobrenome) {
    alert("Nome completo: " + primeiroNome + " " + sobrenome);
}