let userName = "";

/* PAGE NAVIGATION */
function go(n) {

    // save name on first transition
    if (n === 2) {
        userName = document.getElementById("nameInput").value || "Friend";
    }

    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById("p" + n).classList.add("active");

    if (n === 5) {
        document.getElementById("finalTitle").innerText =
            `🎉 Happy Birthday ${userName} 🎉`;

        startBalloons();
    }
}

/* CARD FLIP */
function flip(card) {
    card.classList.toggle("flipped");
}

/* BALLOONS */
const colors = ["red","blue","green","yellow","purple","orange"];

function createBalloon() {
    const b = document.createElement("div");
    b.className = "balloon";

    b.style.background = colors[Math.floor(Math.random() * colors.length)];
    b.style.left = Math.random() * 100 + "vw";
    b.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.getElementById("balloons").appendChild(b);

    setTimeout(() => b.remove(), 10000);
}

let started = false;

function startBalloons() {
    if (started) return;
    started = true;

    setInterval(createBalloon, 300);
}