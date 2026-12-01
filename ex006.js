let nomes = [];
let continuar = "sim";

while (continuar === "sim") {
    let nome = prompt("Digite um nome:");

    nomes.push(nome);
    continuar = prompt("Deseja continuar? (sim/não)");
}

alert("Nomes cadastrados: \n" + nomes.join("\n"));