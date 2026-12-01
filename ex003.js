let senhaCorreta = "1234";
let tentativas = 0;
let senha;

while (tentativas < 3) {
    senha = prompt("Digite sua senha:");

    if (senha === senhaCorreta) {
        alert("Acesso liberado");
        break;
    } else {
        tentativas++;
        alert("Senha incorreta. Tentativas restantes: " + (3 - tentativas));
    }
    
}

if (tentativas === 3 && senha !== senhaCorreta) {
    alert("Conta bloqueada");

}