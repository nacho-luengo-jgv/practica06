const stringNombres= [
    "Jesus",
    "Carlos",
    "Nacho"
]

stringNombres.push("Virginia")

for(let i=0;i<stringNombres.length;i++){
    console.log(stringNombres[i])
}

function agrego(string){
    stringNombres.push(string)
}

function mostrar(){
    for(let i=0;i<stringNombres.length;i++){
    console.log(stringNombres[i])
}
}
function mostrarE(){
    for(let i=0;i<stringEliminados.length;i++){
    console.log(stringEliminados[i])
}
}
console.log("agrego uno")
agrego("Dani")
console.log("muestro denuevo")
mostrar()
stringEliminados=[]
function eliminarUltimo(){
    let elimino=stringNombres.pop()
    stringEliminados.push(elimino)
}
eliminarUltimo()
mostrar()
console.log("Muestro eliminados")
mostrarE()
console.log(stringNombres.join('-'))
stringNombres.unshift("Antonio")
console.log("Muestro el primero")
mostrar()   
console.log("Elimino el primero")
stringNombres.shift()
mostrar()



