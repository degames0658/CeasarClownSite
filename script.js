let smile = document.querySelectorAll(".melkie img")
let bigsmile = document.querySelector(".kartinka1")
let fotoes = document.querySelector(".ostrova")
let pravo = document.getElementById("pravo")
let levo = document.getElementById("levo")
let pravoo = document.getElementById("pravoo")
let levoo = document.getElementById("levoo")
let ceasarFotoes = document.querySelector(".ceasarImgs")

for (let image of smile){
    image.addEventListener("click", function () {
        bigsmile.src=image.src
    })
}

let shet = 0
pravo.addEventListener("click", function () {
    shet+=1

    if(shet > 2){
        shet=0
    }
    fotoes.style.transition = `transform 0.3s ease-in-out`
    fotoes.style.transform = `translate(${-36*shet}vw, 0%)`
    
})

levo.addEventListener("click", function () {
    shet-=1
    if(shet < 0){
        shet=2
    }
    fotoes.style.transition = `transform 0.3s ease-in-out`
    fotoes.style.transform = `translate(${-36*shet}vw, 0%)`
})

let shet1 = 0
pravoo.addEventListener("click", function () {
    shet1+=1

    if(shet1 > 2){
        shet1=0
    }
    ceasarFotoes.style.transition = `transform 0.3s ease-in-out`
    ceasarFotoes.style.transform = `translate(${-43*shet1}vw, 0%)`
    
})

levoo.addEventListener("click", function () {
    shet1-=1
    if(shet1 < 0){
        shet1=2
    }
    ceasarFotoes.style.transition = `transform 0.3s ease-in-out`
    ceasarFotoes.style.transform = `translate(${-43*shet1}vw, 0%)`
})