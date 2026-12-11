// ELEMENTS
const intro = document.getElementById("intro");
const website = document.getElementById("website");
const openingVideo = document.getElementById("openingVideo");
const openButton = document.getElementById("openButton");
const videoMessage = document.getElementById("videoMessage");


// VIDEO STATUS
openingVideo.addEventListener("loadeddata", () => {
    videoMessage.textContent = "Your magical surprise is ready! ♡";
});

openingVideo.addEventListener("ended", () => {
    videoMessage.textContent = "Now open your magical world! ✨";
});

openingVideo.addEventListener("error", () => {
    videoMessage.textContent =
        "Video could not load. Check the video file name.";
});


// OPEN WEBSITE
openButton.addEventListener("click", () => {

    intro.classList.add("hidden");
    website.classList.remove("hidden");

    openingVideo.pause();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createHeartBurst();
});


// LETTER
const letterButton = document.getElementById("letterButton");
const letterContent = document.getElementById("letterContent");
const closeLetter = document.getElementById("closeLetter");

letterButton.addEventListener("click", () => {
    letterContent.classList.remove("hidden");
});

closeLetter.addEventListener("click", () => {
    letterContent.classList.add("hidden");
});


// FLOATING HEARTS
const heartContainer = document.getElementById("floatingHearts");

const heartSymbols = ["♡", "♥", "💕", "✧", "💗", "✦"];

function createFloatingHeart() {

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent =
        heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (12 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 9) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 15000);
}

setInterval(createFloatingHeart, 350);


// SPARKLE CANVAS
const canvas = document.getElementById("magicCanvas");
const ctx = canvas.getContext("2d");

let sparkles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


class Sparkle {

    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 2.5 + 0.5;

        this.speed = Math.random() * 0.5 + 0.1;

        this.alpha = Math.random();

        this.twinkle = Math.random() * 0.04 + 0.01;
    }

    update() {

        this.y -= this.speed;

        this.alpha += this.twinkle;

        if (this.alpha >= 1 || this.alpha <= 0) {
            this.twinkle *= -1;
        }

        if (this.y < 0) {
            this.y = canvas.height;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {

        ctx.save();

        ctx.globalAlpha = Math.max(0, this.alpha);

        ctx.fillStyle = "#ffffff";

        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ff9ecb";

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }
}


// CREATE MANY SPARKLES
for (let i = 0; i < 180; i++) {
    sparkles.push(new Sparkle());
}


// ANIMATE SPARKLES
function animateSparkles() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    sparkles.forEach(sparkle => {
        sparkle.update();
        sparkle.draw();
    });

    requestAnimationFrame(animateSparkles);
}

animateSparkles();


// HEART BURST
function createHeartBurst() {

    const symbols = ["♡", "♥", "💗", "✨"];

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("div");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";
        heart.style.fontSize = (15 + Math.random() * 30) + "px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "20";
        heart.style.color = "#ffb5d2";
        heart.style.textShadow = "0 0 15px #ff4f9b";

        document.body.appendChild(heart);

        heart.animate(
            [
                {
                    transform: "scale(0) translateY(0)",
                    opacity: 1
                },
                {
                    transform: "scale(1.8) translateY(-100px)",
                    opacity: 0
                }
            ],
            {
                duration: 1800,
                easing: "ease-out"
            }
        );

        setTimeout(() => heart.remove(), 1900);
    }
}
// VIDEO FALLBACK
const video = document.getElementById("openingVideo");
const fallback = document.getElementById("butterflyFallback");

video.addEventListener("error", () => {
    video.style.display = "none";
    fallback.style.display = "block";
});

video.addEventListener("loadeddata", () => {
    video.style.display = "block";
    fallback.style.display = "none";
});

// FLOATING BUTTERFLIES
function createButterfly() {
    const butterfly = document.createElement("div");

    butterfly.className = "floating-butterfly";
    butterfly.textContent = Math.random() > 0.5 ? "🦋" : "✨";

    butterfly.style.left = Math.random() * 95 + "vw";
    butterfly.style.animationDuration = (7 + Math.random() * 7) + "s";

    document.body.appendChild(butterfly);

    setTimeout(() => butterfly.remove(), 15000);
}

setInterval(createButterfly, 650);
