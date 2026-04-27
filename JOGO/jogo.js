let pontosJogador = 0
let pontosComputador = 0
let escolhaJogador = ""

const pedra = document.getElementById("pedraJG")
const papel = document.getElementById("papelJG")
const tesoura = document.getElementById("tesouraJG")
const resultado = document.getElementById("resultado")
const btnReiniciar = document.getElementById("reiniciar")


const opcoes = ["Pedra", "Papel", "Tesoura"]


btnReiniciar.addEventListener("click", reiniciar)
pedra.addEventListener("click", () => { escolhaJogador = "Pedra"; jogar() })
papel.addEventListener("click", () => { escolhaJogador = "Papel"; jogar() })
tesoura.addEventListener("click", () => { escolhaJogador = "Tesoura"; jogar() })
function jogar() {


    const escolhaComputador = opcoes[Math.floor(Math.random() * opcoes.length)]

    if (escolhaJogador === escolhaComputador) {
        resultado.textContent = "Empate!"

    } else if ((escolhaJogador === "Pedra" && escolhaComputador === "Tesoura") ||
        (escolhaJogador === "Papel" && escolhaComputador === "Pedra") ||
        (escolhaJogador === "Tesoura" && escolhaComputador === "Papel")) {

        resultado.textContent = "Jogador venceu!"
        pontosJogador++


    } else {
        resultado.textContent = "Computador venceu!"
        pontosComputador++
    }

}

function reiniciar() {
    resultado.textContent = "Reiniciando..."

    setTimeout(() => {
        pontosJogador = 0
        pontosComputador = 0
        escolhaJogador = ""
        resultado.textContent = ""
    }, 1500)
}


