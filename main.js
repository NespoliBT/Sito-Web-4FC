const nomeStudente = document.querySelector("#nomeStudente")
const formStudente = document.querySelector("#formStudente")
const divisione = document.querySelector("#divisione")
const gruppi = document.querySelector("#gruppi")

let nomi = [];
let nomiGiaUsciti = []

formStudente.addEventListener("submit", (event) => {
    event.preventDefault();
    const nome = nomeStudente.value;

    nomi.push(nome);

    console.log(nomi);
})

divisione.addEventListener("click", () => {
    let numeroCasuale = Math.floor(
        ((Math.random()) * 100) % nomi.length
    );

    let studenteCasuale = nomi[numeroCasuale];
gruppi 
    while (
        nomiGiaUsciti.includes(studenteCasuale) &&
        nomi.length != nomiGiaUsciti.length
    ) {
        numeroCasuale = Math.floor(
            ((Math.random()) * 100) % nomi.length
        );
        studenteCasuale = nomi[numeroCasuale]
    }

    if(nomiGiaUsciti.length != nomi.lenght){
        nomiGiaUsciti.push(studenteCasuale);
        if(nomiGiaUsciti.length % 4 == 0)
            gruppi.innerHTML += " <br>----------- <br>"
        gruppi.innerHTML = gruppi.innerHTML + "<br>" + studenteCasuale
    }
})