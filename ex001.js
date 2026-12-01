let opcao = prompt("Escolha uma opção:\n1 - Ver hora atual\n2 - Dizer Olá\n3 - Sair");

switch (opcao) {
    case "1":
    console.log("Hora atual: " + new Date().toLocaleTimeString());
    break;

    case "2":
    console.log("Olá! Seja bem-vindo (a)!");
    break;

    case "3":
    console.log("Saindo do programa...");
    break;

    default:
    console.log("Opção inválida.");
    
}