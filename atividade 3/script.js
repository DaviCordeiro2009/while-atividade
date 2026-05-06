let compra = Number(prompt("Digite o valor da compra (0 para finalizar): "));
let total = 0;


while (compra !== 0) {
    total +=compra;

    compra = Number(prompt("Digite o valor da compra (0 para finalizar): "));

}
alert("total da copra: " + total)