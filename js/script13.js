const matriz = [];
const tamanho = 4;

// Lê os valores da matriz 4x4
for (var i = 0; i < tamanho; i++) {
    matriz[i] = [];
    for (var j = 0; j < tamanho; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
    }
}

// Exibe a matriz
alert("Matriz 4x4:");
for (var i = 0; i < tamanho; i++) {
    alert(matriz[i].join(" "));
}

// Encontra e exibe o maior valor de cada linha
for (var i = 0; i < tamanho; i++) {
    var maiorLinha = matriz[i][0];
    for (var j = 1; j < tamanho; j++) {
        if (matriz[i][j] > maiorLinha) {
            maiorLinha = matriz[i][j];
        }
    }
    alert(`Maior valor da linha ${i}: ${maiorLinha}`);
}
