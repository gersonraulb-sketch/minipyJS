function contarletra(palabra, letra){
    let veces = 0
    for(let i = 0; i < palabra.length; i++){
        if (palabra[i] === letra){
            veces++;
        }
    }
    return "En " + palabra + " la letra " + letra + " esta " + veces;
}

console.log(contarletra("escapatoria","a"))