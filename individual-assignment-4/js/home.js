const container = document.getElementById("falling-flowers");
const names = ["rose", "daisy", "forget-me-not", "hyacinth", "violet", "dandelion", "daffodil", "snapdragon"];
const isPhone = window.innerWidth < 700;
const total = isPhone ? 6 : 12;
const baseSize = isPhone ? 45 : 70;

for (let i = 0; i < total; i++) {
    const img = document.createElement("img");
    img.src = "images/" + names[i % names.length] + ".png";
    img.alt = "";
    img.className = "falling";
    img.style.left = Math.random() * 100 + "vw";
    img.style.width = baseSize + Math.random() * baseSize + "px";

    const fallTime = 14 + Math.random() * 14;
    const swayTime = 3 + Math.random() * 3;
    img.style.animationDuration = fallTime + "s, " + swayTime + "s";
    img.style.animationDelay = -Math.random() * 20 + "s, 0s";

    if (i % 3 === 0) {
        img.style.filter = "blur(1.5px)";
    }

    container.appendChild(img);
}