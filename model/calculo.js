const validarDados = function(numeroFatorial){
    let fatorial = numeroFatorial
    if((fatorial === '') || fatorial.trim() === ""){
        console.log('2')
        return false
    }else if(isNaN(fatorial)){
        console.log('1')
        return false
    }
    else if (fatorial === '0'){
        console.log('Não existe fatorial de 0')
        return false

    }else if(fatorial === '1'){
        console.log('Não é possível calcular o fatorial, digite um número maior do que 1')
        return false
    }else {
        return true

    }
}

const calcularFatorial = function(numeroFatorial){
    let numerador = Number(numeroFatorial)
    let resultado = 1
    let conta = "" 
    

    while(numerador >= 1){
        
        resultado = resultado * numerador
        conta = conta + numerador

        if(numerador > 1){                   
            conta = conta + "x"              
        }

        numerador = numerador - 1

    }

    console.log("Fatorial de " + numeroFatorial + " é " + conta + " = " + resultado)
    

}


module.exports = {
    validarDados,
    calcularFatorial
}