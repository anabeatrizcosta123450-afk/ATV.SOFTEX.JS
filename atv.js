
;const numero = 9;
console.log(`${9} x ${1} = ${numero * 1}`)
console.log(`${9} x ${2} = ${numero * 2}`)

console.log(`${9} x ${3} = ${numero * 3}`)
console.log(`${9} x ${4} = ${numero * 4}`)
console.log(`${9} x ${5} = ${numero* 5}`)
console.log(`${9} x ${6} = ${numero * 6}`)
console.log(`${9} x ${7} = ${numero * 7}`)
console.log(`${9} x ${8} = ${numero * 8}`)
console.log(`${9} x ${9} = ${numero * 9}`)
console.log(`${9} x ${10} = ${numero * 10}`)



function verificarIdade(nome, idade) {
    if (idade >= 18) {
        return nome + " é maior de idade.";
    } else {
        return nome + " é menor de idade.";
    }
}
       
console.log(verificarIdade( "João", 17 ) );
console.log(verificarIdade( "Ana", 15 ) );
console.log(verificarIdade( "Lucia", 26 ) );
console.log(verificarIdade( "José", 18 ) );
console.log(verificarIdade( "Rita", 16 ) );
console.log(verificarIdade( "Guilhermina", 23 ) );

    

function verificarmultiplo() {
   
    for (let i = 1; i <= 100; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
            } else {
                console.log(i);
            }
        }
    }



const operacao = prompt('calculadora(a, b, operação): +, -, *, ou /');


const numero1 = parseFloat(prompt( 'Digite o primeiro número: 10'));
const numero2 = parseFloat(prompt('Digite o segundo número: 5'));

let resultado; // Variável para armazenar o resultado do cálculo
if (operacao === '+') {
    resultado = numero1 + numero2;
} else if (operacao === '-') {
    resultado = numero1 - numero2;
} else if (operacao === '*') {
    resultado = numero1 * numero2;
} else if (operacao === '/') {
    if (numero2 === 0) {
        resultado = 'Erro: divisão por zero!';
    } else {
        resultado = numero1 / numero2;
    }
} else {
    resultado = 'Operação inválida!';
}

console.log('Resultado:', resultado);
    


