let statusLabel = document.getElementById("status-label");

let energy = 80;
energy += 40;
energy = Math.min(100,energy)
console.log(energy)
let weapon = ["katana"]
if (weapon.includes("katana")) {
    weapon.push("armor")
}
console.log(weapon)

setTimeout(function() {
    document.title = "minecraft sniff sniff"
},2000)

let ninjas = document.querySelectorAll('.ninja')
ninjas.forEach(function(ninja) { //ninjas.forEach(function())... все кнопки или 'P' сделают/поменяют тоже самое
    ninja.textContent = "Mастер "+ ninja.textContent //добавляет новый текст к старому
})

let advancements = document.getElementById("advancements")
document.addEventListener("keydown", function(event) {
    if (event.code === "KeyL") {
        let advancement = document.createElement("p")

        advancement.textContent = "Advancement Complete! find key L"
    
        advancements.append(advancement)
    }
})
let DeathMsgs = [
    "images/1.png",
    "images/2.png",
    "images/3.png",
    "images/4.png",
    "images/5.png",
    "images/6.png",
    "images/7.png",
    "images/8.png",
    "images/9.png",
    "images/10.png",
    "images/11.png",
    "images/12.png",
    "images/13.png",
    "images/14.png",
    "images/15.png"
]
let image = document.getElementById("btn")
let imgPlace = document.getElementById("place")//for img
imgPlace.src = "images/first.png"

image.addEventListener("mouseenter",function() {
    image.style.transform = "scale(1.03)"
})
image.addEventListener("mouseleave",function() {
    image.style.transform = "scale(1)"
})
image.addEventListener("click",function() {
    let random = DeathMsgs[Math.floor(Math.random() * DeathMsgs.length)];
    imgPlace.src = random
})