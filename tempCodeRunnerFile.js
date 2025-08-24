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