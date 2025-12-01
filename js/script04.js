const matrizA = [];
const matrizB = [];
const matrizSoma = [];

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

// Calcula a soma das duas matrizes
for (var i = 0; i < 2; i++) {
    matrizSoma[i] = [];
    for (var j = 0; j < 2; j++) {
        matrizSoma[i][j] = matrizA[i][j] + matrizB[i][j];
    }
}

// Exibe a matriz soma
console.log("Matriz resultante da soma:");
for (var i = 0; i < 2; i++) {
    alert(matrizSoma[i].join(" "));
}
