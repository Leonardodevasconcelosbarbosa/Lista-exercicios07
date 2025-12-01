const matriz = [];
const tamanho = 3;
var simetrica = true;

// Lê os valores da matriz 3x3
for (var i = 0; i < tamanho; i++) {
    matriz[i] = [];
    for (var j = 0; j < tamanho; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
    }
}

// Verifica se a matriz é simétrica
for (var i = 0; i < tamanho; i++) {
    for (var j = 0; j < tamanho; j++) {
        if (matriz[i][j] !== matriz[j][i]) {
            simetrica = false;
            break;
        }
    }
    if (!simetrica) break;
}

// Exibe a matriz
alert("Matriz 3x3:");
for (var i = 0; i < tamanho; i++) {
    alert(matriz[i].join(" "));
}

// Exibe o resultado
if (simetrica) {
    alert("A matriz é simétrica.");
} else {
    alert("A matriz não é simétrica.");
}
