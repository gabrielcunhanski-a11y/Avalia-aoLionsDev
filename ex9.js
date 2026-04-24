let string = "ovo"
let novastring = []

for(i = string.length - 1;i >= 0; i--){
   novastring += string[i]
}
console.log(string)
console.log(novastring)

if(string === novastring){
    console.log("são palíndromos")
}else{
    console.log("não são palíndromos")
}

