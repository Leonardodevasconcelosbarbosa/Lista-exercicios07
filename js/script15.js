const matrizA = [];
const matrizB = [];
const matrizSubtracao = [];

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
    for (var j = 0; j < 2; j++) {
        matrizB[i][j] = parseInt(prompt(`Digite o valor da Matriz B na posição [${i}][${j}]:`));
    }
}

// Calcula a subtração das duas matrizes
for (var i = 0; i < 2; i++) {
    matrizSubtracao[i] = [];
    for (var j = 0; j < 2; j++) {
        matrizSubtracao[i][j] = matrizA[i][j] - matrizB[i][j];
    }
}

// Exibe a matriz resultante
alert("Subtração das matrizes (A - B):");
for (let i = 0; i < 2; i++) {
    alert(matrizSubtracao[i].join(" "));
}
