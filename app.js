const readline = require('readline')
const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Digite qual número você quer calcular o fatorial: ', function (fatorial) {
    let numeroFatorial = fatorial

    let calculos = require('./model/calculo')

    let validacao = calculos.validarDados(numeroFatorial)
    if(validacao){
        calculos.calcularFatorial(numeroFatorial)

    }else{
        console.log('ERRO: Dados não digitados corretamente')
        entradaDeDados.close(numeroFatorial)
    }

})