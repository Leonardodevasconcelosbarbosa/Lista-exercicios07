const matrizA = [];
const matrizB = [];
var iguais = true;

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

// Verifica se as matrizes são iguais
for (var i = 0; i < 2; i++) {
    for (var j = 0; j < 2; j++) {
        if (matrizA[i][j] !== matrizB[i][j]) {
            iguais = false;
            break;
        }
    }
    if (!iguais) break;
}

// Exibe as matrizes
alert("Matriz A:");
for (var i = 0; i < 2; i++) {
    alert(matrizA[i].join(" "));
}

alert("Matriz B:");
for (var i = 0; i < 2; i++) {
    alert(matrizB[i].join(" "));
}

// Exibe o resultado
if (iguais) {
    alert("As matrizes são iguais.");
} else {
    alert("As matrizes não são iguais.");
}
