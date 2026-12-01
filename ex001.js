let opcao = prompt("Escolha uma opção:\n1 - Ver hora atual\n2 - Dizer Olá\n3 - Sair");

switch (opcao) {
    case "1":
    alert("Hora atual: " + new Date().toLocaleTimeString());
    break;

    case "2":
    alert("Olá! Seja bem-vindo (a)!");
    break;

    case "3":
    alert("Saindo do programa...");
    break;

    default:
    alert("Opção inválida.");
    
}