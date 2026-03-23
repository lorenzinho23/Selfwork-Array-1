let array = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4, 12, 25];

// Ordine crescente
let array_crescente = array.sort((a, b) => a - b);

console.log(array_crescente);

// Ordine decrescente
let array_decrescente = array.sort((a, b) => b - a);

console.log(array_decrescente);
