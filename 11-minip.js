function mayores(edades){
    let mayores = [];
    for (let i = 0; i <= edades.length; i++)
        if (edades[i] > 18){
            mayores.push(edades[i]);
        }
    return mayores
}

console.log(mayores([15, 22, 17, 25, 30, 16]));