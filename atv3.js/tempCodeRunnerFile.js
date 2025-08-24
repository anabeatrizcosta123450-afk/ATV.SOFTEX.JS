console.log('entrou:');
const prompt = require('prompt-sync')();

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