const matriz = [];
const tamanho = 3;
var produtoDiagonalSecundaria = 1;

// Lê os valores da matriz 3x3
for (var i = 0; i < tamanho; i++) {
    matriz[i] = [];
    for (var j = 0; j < tamanho; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
    }
}

// Calcula o produto da diagonal secundária
for (var i = 0; i < tamanho; i++) {
    produtoDiagonalSecundaria *= matriz[i][tamanho - 1 - i];
}

// Exibe a matriz
alert("Matriz 3x3:");
for (var i = 0; i < tamanho; i++) {
    alert(matriz[i].join(" "));
}

alert("Produto dos elementos da diagonal secundária: " + produtoDiagonalSecundaria);
