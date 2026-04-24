let numeros = [1,2,3,4,5];
let soma = 0
let media = 0 
for( i=0 ; i < numeros.length;i++){
    soma+= numeros[i]
}

media = soma/ numeros.length
console.log("a media dos numeros é igual a ",media)