//Atividade 1 - Tabuada do 9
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

//Atividade 2 - Verificar maioridade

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

    
//Atividade 3 - FizzBuzz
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

    verificarmultiplo();

//Atividade 4 - Calculadora Simples
const prompt = require('prompt-sync')();

// A função 'calculadora' recebe três argumentos:
// a e b (os números), e a 'operacao'
function calculadora(a, b, operacao) {
  switch (operacao) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      // Tratando a divisão por zero, como o enunciado pediu
      if (b === 0) {
        return 'Erro: divisão por zero!';
      } else {
        return a / b;
      }
    default:
      return 'Operação inválida!';
  }
}

// Exemplos de como chamar a função para testar:
console.log('Resultado da soma:', calculadora(10, 5, '+')); // Deve retornar 15
console.log('Resultado da subtração:', calculadora(10, 5, '-')); // Deve retornar 5
console.log('Resultado da multiplicação:', calculadora(10, 5, '*')); // Deve retornar 50
console.log('Resultado da divisão:', calculadora(10, 5, '/')); // Deve retornar 2
console.log('Resultado com divisão por zero:', calculadora(10, 0, '/')); // Deve retornar "Erro: divisão por zero!"



//Atividade 5 - Conversor de Temperatura

function converterTemperaturas(valor, tipo) {
    if (tipo === 'CtoF') {
        // Celsius para Fahrenheit
        return valor * 1.8 + 32;
    } else if (tipo === 'FtoC') {
        // Fahrenheit para Celsius
        return (valor - 32) / 1.8;
    } else {
        return 'Tipo de conversão inválido!';
    }
}
console.log(converterTemperaturas(30, 'CtoF')); // Deve imprimir 86

