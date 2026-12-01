let soma = 0;
let numero = Number(prompt("Digite um número (0 para sair)"));
while (numero !== 0) {
    soma = soma + numero;
    numero = Number(prompt("Digite um número (0 para sair)"));
}
alert("A soma dos números digitados é: " + soma);