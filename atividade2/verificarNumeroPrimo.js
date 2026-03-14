function verificarNumeroPrimo(n) {
    if (n <= 1) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }

    return true;
}

console.log(verificarNumeroPrimo(4));        // false
console.log(verificarNumeroPrimo(17));       // true
console.log(verificarNumeroPrimo(29));       // true
console.log(verificarNumeroPrimo(50));       // false
console.log(verificarNumeroPrimo(97));       // true
console.log(verificarNumeroPrimo(123));      // false
console.log(verificarNumeroPrimo(509));      // true
console.log(verificarNumeroPrimo(1024));     // false
console.log(verificarNumeroPrimo(7919));     // true
console.log(verificarNumeroPrimo(104730));   // false