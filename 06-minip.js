function paroimpar(n){
    if (n % 2 === 0){
        return n + " Es par";
    } else {
        return n + " Es impar";
    }
}

console.log(paroimpar(8))
console.log(paroimpar(7))