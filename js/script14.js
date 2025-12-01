const matriz = [];
const tamanho = 3;
var identidade = true;

// Lê os valores da matriz 3x3
for (var i = 0; i < tamanho; i++) {
    matriz[i] = [];
    for (var j = 0; j < tamanho; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
    }
}

// Verifica se a matriz é identidade
for (var i = 0; i < tamanho; i++) {
    for (var j = 0; j < tamanho; j++) {
        if ((i === j && matriz[i][j] !== 1) || (i !== j && matriz[i][j] !== 0)) {
            identidade = false;
            break;
        }
    }
    if (!identidade) break;
}

// Exibe a matriz
alert("Matriz 3x3:");
for (var i = 0; i < tamanho; i++) {
    alert(matriz[i].join(" "));
}

// Exibe o resultado
if (identidade) {
    alert("A matriz é uma matriz identidade.");
} else {
    alert("A matriz não é uma matriz identidade.");
}
