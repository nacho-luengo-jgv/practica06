const proverbios = [
    "Hola jesus",
    "Hola nacho",
    "Hola carlos",
    "Hola howard",
    "Hola pablo",
    "Hola lorenzo"
];

for(let i = 0; i < proverbios.length; i++){
    console.log(proverbios[i]);
}

const fortune = document.createElement("button");
fortune.innerHTML = "Mostrar";
fortune.addEventListener("click", muestroAleatorio);
document.getElementById("idDiv").appendChild(fortune);
function muestroAleatorio(){
    let random = Math.floor(Math.random() * proverbios.length);
    for(let i = 0; i < proverbios.length; i++){
        console.log("ENTRE FOR");
        if(random == i){
            console.log(proverbios[i]);
            console.log("ENTRE IF");
        }
    }
}