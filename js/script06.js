const matriz = [];
var soma = 0;
const linhas = 4;
const colunas = 4;

// Lê os valores da matriz 4x4
for (var i = 0; i < linhas; i++) {
    matriz[i] = [];
    for (var j = 0; j < colunas; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
        soma += matriz[i][j];
    }
}

// Calcula a média aritmética
const media = soma / (linhas * colunas);

// Exibe a matriz
console.log("Matriz 4x4:");
for (var i = 0; i < linhas; i++) {
    alert(matriz[i].join(" "));
}

alert("Média aritmética dos elementos: " + media);
