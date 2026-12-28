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
    document.title = "<3"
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
statusLabel.textContent = "Kto i w jaki sposob umrze podczas najblijszego grania w minecraft razem <3 \n (to bedzie pokazane wiadomoscia z czatu)"
let DeathMsg = ["[thelenmem] został zabity przez [Renin]","[thelenmem] został zabity przez [zombie]","[thelenmem] został zastrzelony przez [BOSpro100]","[thelenmem] utonął","[thelenmem] został zastrzelony przez [BOSpro100] podczas ucieczki przed [Renin]","[Renin] próbował pływać w lawie podczas ucieczki przed [Warden]","[Renin] został zmieciony przez dźwiękowy grom Wardena","[Renin] zginął, próbując zranić [thelenmem]", "[Renin] zginął, próbując zranić [BOSpro100]"
    ,"[Renin] został zastrzelony przez [BOSpro100] podczas ucieczki przed [thelenmem]","[thelenmem] nadział się na stalagmit","[thelenmem] został wysadzony przez [Renin]\n[BOSpro100] został wysadzony przez [Renin]"
    ,"[thelenmem] umarł z głodu\n[Renin] umarł z głodu\n[BOSpro100] umarł z głodu", "[BOSpro100] został rażony piorunem","[Renin] spadł z wysokiego miejsca podczas ucieczki przed [thelenmem]"
]
let image = document.getElementById("btn")
image.addEventListener("click",function() {
    let random = DeathMsg[Math.floor(Math.random() * DeathMsg.length)];
    statusLabel.textContent = random
})