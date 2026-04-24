let palavra = "papagaio"
let contador = 0
for(i = 0;i < palavra.length; i++){
    if(palavra[i] === "a" || palavra[i] === "e" || palavra[i] === "i"|| palavra[i] === "o" || palavra[i] ===  "u"){
        contador++
    }
}
console.log("seu numero de vogais é:", contador)