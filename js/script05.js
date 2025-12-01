const matriz = [];
var maior = Number.NEGATIVE_INFINITY; // inicia com o menor valor possível

// Lê os valores da matriz 3x3
for (var i = 0; i < 3; i++) {
    matriz[i] = [];
    for (var j = 0; j < 3; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
        if (matriz[i][j] > maior) {
            maior = matriz[i][j];
        }
    }
}

// Exibe a matriz
alert("Matriz 3x3:");
for (var i = 0; i < 3; i++) {
    console.log(matriz[i].join(" "));
}

alert("Maior valor da matriz: " + maior);
