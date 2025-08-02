const escolhas = ["Pedra", "Papel", "Tesoura"];
const displayJogador = document.getElementById("displayJogador");
const displayComputador = document.getElementById("displayComputador");
const displayResultado = document.getElementById("displayResultado");

function play(escolhaJogador) {
    const escolhaComputador = escolhas[Math.floor(Math.random() * escolhas.length)];

    displayJogador.textContent = `Você: ${escolhaJogador}`;
    displayComputador.textContent = `Computador: ${escolhaComputador}`;

    let resultado = "";
    if (escolhaJogador === escolhaComputador) {
        resultado = "Empate!";
    } else if (
        (escolhaJogador === "Pedra" && escolhaComputador === "Tesoura") ||
        (escolhaJogador === "Papel" && escolhaComputador === "Pedra") ||
        (escolhaJogador === "Tesoura" && escolhaComputador === "Papel")
    ) {
        resultado = "Você ganhou!";
    } else {
        resultado = "Você perdeu!";
    }

    displayResultado.textContent = resultado;
}
