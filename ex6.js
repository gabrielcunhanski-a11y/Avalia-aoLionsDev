let numeros = [1,2,3,4,5,6,7,8,9,10]
let pares = []
 let soma = 0
for(i = 0; i < numeros.length;i++){
    if(numeros[i] % 2 === 0){
        pares.push(numeros[i])
       
    }
}
console.log(pares)
for(p = 0; p < pares.length;p++){
 soma += parseInt(pares[p])
}
console.log("A soma de todos os pares é:", soma)