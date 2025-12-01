const matriz = [];

// Lê os valores da matriz 3x3
for (var i = 0; i < 3; i++) {
    matriz[i] = []; // cria a linha i
    for (var j = 0; j < 3; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
    }
}

// Exibe a matriz
console.log("Matriz 3x3:");
for (var i = 0; i < 3; i++) {
    alert(matriz[i].join(" ")); // exibe cada linha da matriz
}
