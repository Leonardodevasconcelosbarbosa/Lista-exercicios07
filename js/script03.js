const matriz = [];
var somaDiagonal = 0;

// Lê os valores da matriz 3x3
for (var i = 0; i < 3; i++) {
    matriz[i] = [];
    for (var j = 0; j < 3; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
    }
}

// Calcula a soma da diagonal principal
for (var i = 0; i < 3; i++) {
    somaDiagonal += matriz[i][i];
}

console.log("Matriz 3x3:");
for (var i = 0; i < 3; i++) {
    alert(matriz[i].join(" "));
}

alert("Soma dos elementos da diagonal principal: " + somaDiagonal);
