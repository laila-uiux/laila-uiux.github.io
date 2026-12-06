(function () {
    const flowers = {
        "babys-breath": { name: "Baby's Breath", img: "images/babys-breath.png", words: "Purity, Innocence", sentence: "Youth, birth, and the creation of life - baby's breath influences this message by bringing forward emotions of awe, childlike curiosity, and the calm and peace long after a storm.", scale: 1, lift: 0 },
        "cattail": { name: "Cattail", img: "images/cattail.png", words: "Peace", sentence: "Surrounded by a muggy bog and friend to the dragonflies, cattail reflects the crickets chirping softly at twilight as a witness to the still water and warm air.", scale: 2.5, lift: 0 },
        "chamomile": { name: "Chamomile", img: "images/chamomile.png", words: "Energy", sentence: "A plant which evokes energy in a soft way - add it to your tea or your message to emphasize the high energy feeling that comes with what you're trying to say - almost like an exclamation point.", scale: 0.65, lift: 0 },
        "daffodil": { name: "Daffodil", img: "images/daffodil.png", words: "Longing, Love Unrequited", sentence: "Similar to the daisy in its youth, a daffodil enfolds the emotions of a first love, playing the strings of longing, and a love forlorn and long gone.", scale: 1.75, lift: 0 },
        "daisy": { name: "Daisy", img: "images/daisy.png", words: "Innocence, Purity", sentence: "Unburdened, optimistic, and boundless is this flower in the language of flowers, and including it reflects that who receives it.", scale: 1.4, lift: 0 },
        "dandelion": { name: "Dandelion", img: "images/dandelion.png", words: "Divinity", sentence: "The dandelion's life ends by being wished upon, where the wish flutters away to eventually become even more wishes - that endless, elegant, and divine cycle raises this message to a magical place.", scale: 1.4, lift: 6 },
        "forget-me-not": { name: "Forget me not", img: "images/forget-me-not.png", words: "Don't forget me", sentence: "A rare flower named after its meaning, forget-me-nots bring you forward into someone's mind as a way of remembering memories associated with one another.", scale: 1.8, lift: 6 },
        "hyacinth": { name: "Hyacinth", img: "images/hyacinth.png", words: "Forgive me", sentence: "A call for forgiveness, whether it's for a small mistake or a delayed reaction to a grave grievance - hyacinth is a beautiful flower which communicates a plea.", scale: 2.3, lift: 0 },
        "rose": { name: "Rose", img: "images/rose.png", words: "Love", sentence: "A symbol for love as old as time, a single rose in a glass case says enough to anyone of most any culture to understand the wanting and craving of love.", scale: 2, lift: 4 },
        "snapdragon": { name: "Snapdragon", img: "images/snapdragon.png", words: "Presumption", sentence: "Snappy in its name results in it meaning a snap in real life - including it confesses that a rash action or comment has been made and leads up to an apology or accusation.", scale: 1, lift: 0 },
        "violet": { name: "Violet", img: "images/violet.png", words: "Modesty", sentence: "A common flower that grows in clumps and low to the ground, violet hugs the earth and encourages the same - whether it's for shame or protection is up to the rest of the message to decide.", scale: 0.65, lift: 0 }
    };

    const maxFlowers = 3;
    const blank = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    let selected = [];

    const picks = document.querySelectorAll(".pick");
    const slotCards = document.querySelectorAll(".slot");
    const bouquetImgs = document.querySelectorAll(".bouquet-flower");
    const comboFlowers = document.getElementById("combo-flowers");
    const comboMessage = document.getElementById("combo-message");
    const strip = document.getElementById("picker-strip");

    const fanAngles = {
        1: [0],
        2: [-12, 12],
        3: [-22, 0, 22]
    };

    function render() {
        slotCards.forEach((slot, i) => {
            const img = slot.querySelector("img");
            const empty = slot.querySelector(".slot-empty");
            const name = slot.querySelector(".slot-name");
            const words = slot.querySelector(".slot-words");
            const key = selected[i];

            if (key) {
                img.src = flowers[key].img;
                img.alt = flowers[key].name;
                img.hidden = false;
                empty.hidden = true;
                name.textContent = flowers[key].name;
                words.textContent = flowers[key].words;
                slot.classList.add("filled");
            } else {
                img.src = blank;
                img.hidden = true;
                empty.hidden = false;
                name.textContent = i === 2 ? "Optional" : "Pick a flower";
                words.textContent = "";
                slot.classList.remove("filled");
            }
        });

        bouquetImgs.forEach((img) => {
            img.hidden = true;
            img.classList.remove("pop");
        });

        const angles = fanAngles[selected.length] || [];

        selected.forEach((key, i) => {
            const img = bouquetImgs[i];
            if (!img) {
                return;
            }
            img.src = flowers[key].img;
            img.alt = flowers[key].name;
            img.style.rotate = angles[i] + "deg";
            img.style.scale = flowers[key].scale || 1;
            img.style.bottom = (30 + (flowers[key].lift || 0)) + "%";
            img.hidden = false;
            img.classList.add("pop");
        });

        picks.forEach((pick) => {
            pick.classList.toggle("selected", selected.includes(pick.dataset.flower));
        });

        if (selected.length === 0) {
            comboFlowers.textContent = "Pick 2 or 3 flowers above.";
            comboMessage.textContent = "";
        } else if (selected.length === 1) {
            comboFlowers.textContent = flowers[selected[0]].name;
            comboMessage.textContent = "Add one or two more flowers to make a combo.";
        } else {
            comboFlowers.textContent = selected.map((key) => flowers[key].name).join(" + ");
            comboMessage.textContent = "";
            selected.forEach((key) => {
                const part = document.createElement("span");
                part.className = "combo-part";

                const label = document.createElement("span");
                label.className = "combo-name";
                label.textContent = flowers[key].name;

                part.appendChild(label);
                part.appendChild(document.createTextNode(flowers[key].sentence));
                comboMessage.appendChild(part);
            });
        }
    }

    function removeFlower(index) {
        if (selected[index]) {
            selected.splice(index, 1);
            render();
        }
    }

    picks.forEach((pick) => {
        pick.addEventListener("click", () => {
            const key = pick.dataset.flower;
            const index = selected.indexOf(key);

            if (index !== -1) {
                selected.splice(index, 1);
            } else if (selected.length < maxFlowers) {
                selected.push(key);
            } else {
                comboMessage.textContent = "Your bouquet is full! Click a flower in a slot to remove it.";
                return;
            }

            render();
        });
    });

    slotCards.forEach((slot, i) => {
        slot.addEventListener("click", () => removeFlower(i));
        slot.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                removeFlower(i);
            }
        });
    });

    document.getElementById("clear-bouquet").addEventListener("click", () => {
        selected = [];
        render();
    });

    document.getElementById("picker-prev").addEventListener("click", () => {
        strip.scrollBy({ left: -250, behavior: "smooth" });
    });

    document.getElementById("picker-next").addEventListener("click", () => {
        strip.scrollBy({ left: 250, behavior: "smooth" });
    });

    render();
})();