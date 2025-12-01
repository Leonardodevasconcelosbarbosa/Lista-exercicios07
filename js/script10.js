const matriz = [];
const tamanho = 4;
const somaColunas = [0, 0, 0, 0]; // array para armazenar a soma de cada coluna

// Lê os valores da matriz 4x4
for (var i = 0; i < tamanho; i++) {
    matriz[i] = [];
    for (var j = 0; j < tamanho; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
        somaColunas[j] += matriz[i][j]; // acumula a soma da coluna j
    }
}

// Exibe a matriz
alert("Matriz 4x4:");
for (var i = 0; i < tamanho; i++) {
    alert(matriz[i].join(" "));
}

// Exibe a soma de cada coluna
for (var j = 0; j < tamanho; j++) {
    alert(`Soma da coluna ${j}: ${somaColunas[j]}`);
}
