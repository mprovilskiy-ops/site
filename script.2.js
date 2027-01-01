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
    document.title = "minecraft sniff sniff (v.2.1.flovers)"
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
    "1.png",
    "2.png",
    "3.png",
    "4.png",
    "5.png",
    "6.png",
    "7.png",
    "8.png",
    "9.png",
    "10.png",
    "11.png",
    "12.png",
    "13.png",
    "14.png",
    "15.png"
]
let image = document.getElementById("btn")
let imgPlace = document.getElementById("place")//for img
imgPlace.src = "first.png"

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