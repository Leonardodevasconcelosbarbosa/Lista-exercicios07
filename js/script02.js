const matriz = [];
var soma = 0;

// Lê os valores da matriz 2x2
for (var i = 0; i < 2; i++) {
    matriz[i] = [];
    for (var j = 0; j < 2; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor para a posição [${i}][${j}]:`));
        soma += matriz[i][j]; // acumula a soma
    }
}

console.log("Matriz 2x2:");
for (var i = 0; i < 2; i++) {
    alert(matriz[i].join(" "));
}

alert("Soma de todos os elementos da matriz: " + soma);
