const enterScreen = document.getElementById("enter-screen");
const enterBtn = document.getElementById("enter-btn");
const views = document.getElementById("views");
const year = document.getElementById("year");

// Background music
const music = new Audio("music.mp3");
music.loop = true;
music.volume = 0.35;

// Year
year.textContent = new Date().getFullYear();

// View counter
let count = Number(localStorage.getItem("stk_cxrwn_views") || 0);
count += 1;
localStorage.setItem("stk_cxrwn_views", count);
views.textContent = count.toLocaleString();

// Click to enter + start music
enterBtn.addEventListener("click", async () => {
    enterScreen.classList.add("hidden");

    try {
        await music.play();
    } catch (error) {
        console.log("Music could not start:", error);
    }
});