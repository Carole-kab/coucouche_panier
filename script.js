// fonction qui calcule le nombre de carton à commander

function calculDeCarton (nbrePatient, protecParCarton) {
    let nbreProtec = nbrePatient*(5 * 7) // 5 protections * 7 jours
    let total = nbreProtec/protecParCarton
    let result = Math.ceil(total)
    return result
}

// Récupération et calcul de tous les input
addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    btn.click()
  }})

let btn = document.getElementById("btn")
btn.addEventListener("click", () => {


    let nbreFS = Number(document.getElementById("flexS").value)
    let resultFS = calculDeCarton(nbreFS, 10)

    let nbreFM = Number(document.getElementById("flexM").value)
    let resultFM = calculDeCarton(nbreFM, 10)

    let nbreFL = Number(document.getElementById("flexL").value)
    let resultFL = calculDeCarton(nbreFL, 10)

    let nbreFXL = Number(document.getElementById("flexXL").value)
    let resultFXL = calculDeCarton(nbreFXL, 10)

    let nbrePS = Number(document.getElementById("pantsS").value)
    let resultPS = calculDeCarton(nbrePS, 16)

    let nbrePM = Number(document.getElementById("pantsM").value)
    let resultPM = calculDeCarton(nbrePM, 15)

    let nbrePL = Number(document.getElementById("pantsL").value)
    let resultPL = calculDeCarton(nbrePL, 15)


    // envoie le message sur le popup de commande
    let msgCommand = document.getElementById("command-msg")
    let message = `
        <p> Il faut commander : </p>
        <p> ${resultFS} paquet(s) de <span>Flex S</span> </p>
        <p> ${resultFM} paquet(s) de <span>Flex M</span> </p>
        <p> ${resultFL} paquet(s) de <span>Flex L</span> </p>
        <p> ${resultFXL} paquet(s) de <span>Flex XL</span> </p>
        <p> ${resultPS} paquet(s) de <span>Pants S</span> </p>
        <p> ${resultPM} paquet(s) de <span>Pants M</span></p>
        <p> ${resultPL} paquet(s) de <span>Pants L</span> </p>
        <p> Pensez à déduire le stock déjà présent 😉 </p>
    `
    msgCommand.innerHTML = message

    // Affiche popup commande
     let popupCommand = document.getElementById("popup-command")
     popupCommand.classList.remove("hidden")

    // ferme popup commande
   
     let modify = document.getElementById("close-command")
     modify.addEventListener("click", () => {
        popupCommand.classList.add("hidden")
     })
})


// ajouter l'animation si la case n'est pas remplie

    
    
    
    



