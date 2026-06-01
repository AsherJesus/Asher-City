/* =========================
CLOCK
========================= */

function updateClock() {
const now = new Date();

const h = now.getHours();
const period = h >= 12 ? "PM" : "AM";

const hh = String(h > 12 ? h - 12 : (h || 12)).padStart(2, "0");
const mm = String(now.getMinutes()).padStart(2, "0");
const ss = String(now.getSeconds()).padStart(2, "0");

const clock = document.getElementById("clock-time");
const heroTime = document.getElementById("hero-time");
const heroDate = document.getElementById("hero-date");

if (clock) clock.textContent = `${period} ${hh}:${mm}:${ss}`;
if (heroTime) heroTime.textContent = `${period} ${hh}:${mm}`;

const months = [
"JAN","FEB","MAR","APR","MAY","JUN",
"JUL","AUG","SEP","OCT","NOV","DEC"
];

if (heroDate) {
heroDate.textContent =
`${months[now.getMonth()]}. ${now.getDate()} ${now.getFullYear()}`;
}
}

updateClock();
setInterval(updateClock, 1000);

/* =========================
VISITOR COUNTER
========================= */

const vc = document.getElementById("vc-digits");

if (vc) {
"0015784".split("").forEach(num => {
const digit = document.createElement("span");
digit.className = "vc-digit";
digit.textContent = num;
vc.appendChild(digit);
});
}

/* =========================
AUDIO PLAYER
========================= */

const audio = new Audio("./audio/sodacity-funk.mp3");

const playIcon = document.getElementById("play-icon");
const currentTimeText = document.getElementById("current-time");
const durationText = document.getElementById("duration");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.getElementById("progress-track");

function formatTime(seconds) {
if (!seconds || isNaN(seconds)) return "00:00";

const mins = Math.floor(seconds / 60);
const secs = Math.floor(seconds % 60)
.toString()
.padStart(2, "0");

return `${mins}:${secs}`;
}

audio.addEventListener("loadedmetadata", () => {
if (durationText) {
durationText.textContent =
formatTime(audio.duration);
}

if (currentTimeText) {
currentTimeText.textContent = "00:00";
}

if (progressFill) {
progressFill.style.width = "0%";
}
});

function setPlayIcon() {
if (!playIcon) return;

playIcon.innerHTML =
'<polygon points="5 3 19 12 5 21 5 3"/>';
}

function setPauseIcon() {
if (!playIcon) return;

playIcon.innerHTML =
'<rect x="6" y="4" width="4" height="16"/>' +
'<rect x="14" y="4" width="4" height="16"/>';
}

function togglePlay() {
if (audio.paused) {
audio.play();
setPauseIcon();
} else {
audio.pause();
setPlayIcon();
}
}

audio.addEventListener("timeupdate", () => {
if (currentTimeText) {
currentTimeText.textContent =
formatTime(audio.currentTime);
}

if (progressFill && audio.duration) {
progressFill.style.width =
(audio.currentTime / audio.duration) * 100 + "%";
}
});

audio.addEventListener("ended", () => {
audio.currentTime = 0;

if (currentTimeText) {
currentTimeText.textContent = "00:00";
}

if (progressFill) {
progressFill.style.width = "0%";
}

setPlayIcon();
});

if (progressTrack) {
progressTrack.addEventListener("click", e => {

```
if (!audio.duration) return;

const rect =
  progressTrack.getBoundingClientRect();

const clickX = e.clientX - rect.left;

audio.currentTime =
  (clickX / rect.width) * audio.duration;
```

});
}

function prevTrack() {
audio.currentTime =
Math.max(0, audio.currentTime - 10);
}

function nextTrack() {
audio.currentTime =
Math.min(audio.duration, audio.currentTime + 10);
}

/* =========================
EQ BARS
========================= */

const eq = document.getElementById("eq-bars");

if (eq) {

for (let i = 0; i < 20; i++) {

```
const bar = document.createElement("div");

bar.className = "eq-bar";
bar.style.height = "20%";

eq.appendChild(bar);
```

}

setInterval(() => {

```
document
  .querySelectorAll(".eq-bar")
  .forEach(bar => {

    bar.style.height =
      (Math.random() * 85 + 10) + "%";

  });
```

}, 120);
}
