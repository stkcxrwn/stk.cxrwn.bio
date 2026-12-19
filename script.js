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

/* ============================================================
   LIVE DISCORD SYNC — Lanyard
   ============================================================ */
const DISCORD_ID = '1161392021513191555';

async function syncDiscord() {
  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`);
    const json = await res.json();
    if (!json.success) return;

    const d = json.data;

    // 1. Online status dot
    const dot = document.querySelector('.online-dot');
    if (dot) {
      dot.classList.remove('online', 'idle', 'dnd', 'offline');
      dot.classList.add(d.discord_status); // "dnd" / "online" / "idle" / "offline"
    }

    // 2. Custom status text (activity type 4)
    const statusEl = document.querySelector('.status span:last-child');
    const custom = d.activities.find(a => a.type === 4);
    if (statusEl) {
      statusEl.textContent = custom?.state || 'No status set';
    }

    // 3. Optional: show game activity (type 0) if playing
    const game = d.activities.find(a => a.type === 0);
    // Example: update subtitle or a dedicated element if you want
    // console.log('Playing:', game?.name);

  } catch (err) {
    console.error('Lanyard sync failed:', err);
  }
}

syncDiscord();
setInterval(syncDiscord, 30000); // refresh every 30s
