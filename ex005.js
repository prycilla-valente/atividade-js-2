let soma = 0;
let quantidade = 0;
let nota = Number(prompt("Digite uma nota: (-1 para finalizar):"));

while (nota !== -1) {
    soma += nota;
    quantidade++;
    nota = Number(prompt("Digite outra nota: (-1 para finalizar):"));
}

if (quantidade > 0) {
    let media = soma / quantidade;
    alert("A média das notas é " + media.toFixed(2)); // toFixed(2) limita a 2 casas decimais
} else {
    alert("Nenhuma nota foi digitada.");
}