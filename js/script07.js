const matrizA = [];
const matrizB = [];
const matrizProduto = [];

// Lê os valores da matriz A
for (var i = 0; i < 2; i++) {
    matrizA[i] = [];
    for (var j = 0; j < 2; j++) {
        matrizA[i][j] = parseInt(prompt(`Digite o valor da Matriz A na posição [${i}][${j}]:`));
    }
}

// Lê os valores da matriz B
for (var i = 0; i < 2; i++) {
    matrizB[i] = [];
    for (let j = 0; j < 2; j++) {
        matrizB[i][j] = parseInt(prompt(`Digite o valor da Matriz B na posição [${i}][${j}]:`));
    }
}

// Inicializa a matriz do produto
for (var i = 0; i < 2; i++) {
    matrizProduto[i] = [];
    for (var j = 0; j < 2; j++) {
        matrizProduto[i][j] = 0;
        for (var k = 0; k < 2; k++) {
            matrizProduto[i][j] += matrizA[i][k] * matrizB[k][j];
        }
    }
}

// Exibe a matriz resultante
alert("Produto das matrizes 2x2:");
for (var i = 0; i < 2; i++) {
    alert(matrizProduto[i].join(" "));
}
