let saldo = 1000

function mostrarMensagem() {
    console.log("Olá Javascript!")
}

function cumprimentar(a) {
    console.log("Olá,", a)
}

function apresentarAluno(a, b) {
    console.log("Meu nome é", a, "e eu tenho", b, "anos.")
}

function somar(a, b) {
    console.log(a + b)
}

function dobro(a) {
    console.log(a * 2)
}

function calcularMedia(a, b) {
    console.log((a + b) / 2)
    return a
}

function verificarNumero(a) {
    if(a > 0){
        console.log("Positivo")
    }
    if(a < 0){
        console.log("Negativo")
    }
    if(a == 0){
        console.log("Zero")
    }
}

function verificarAprovacao(a){
    if (a >= 6){
        console.log("Aprovado")
    }
    if (a < 6){
        console.log("Reprovado")
    }
}

function calculadora(a, b, c) {
    switch (b){
        case "+":
            return (a + c);

        case "-":
            return (a - c);

        case "*":
            return (a * c);

        case "/":
            return (a / c);
            
    }
}

function sacar(a) {
    if (saldo - a < 0){
        console.log("Saldo Insuficiente!")
    } else {
        saldo - a
        console.log("Saque Realizado, Saldo Restante:", saldo - a)
    }
}

function pedraPapelTesoura(a, b){
    if(a == "pedra" && b == "tesoura" || a == "papel" && b == "pedra" || a == "tesoura" && b == "papel"){
        console.log("Jogador 1 Venceu!")
    }
    if(b == "pedra" && a == "tesoura" || b == "papel" && a == "pedra" || b == "tesoura" && a == "papel"){
        console.log("Jogador 2 Venceu!")
    }
    if(b == a){
        console.log("Empate")
    }
}
mostrarMensagem()
cumprimentar("Maria.")
apresentarAluno("João", "16")
somar(5, 3)
dobro(7)
calcularMedia(8, 6)
verificarNumero(2)
verificarAprovacao(calcularMedia(8, 6))
console.log(calculadora(10, "*", 5))
sacar(300)
pedraPapelTesoura("pedra", "tesoura")