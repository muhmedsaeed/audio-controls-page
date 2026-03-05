

const audio = document.querySelector("#main-audio");
const playBtn = document.querySelector("#playBtn");
const stopBtn = document.querySelector("#stopBtn");
const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
const progressContainer = document.querySelector(".progress-container");
const progress = document.querySelector(".progress");
const startTime = document.querySelector(".start-time");
const endTime = document.querySelector(".end-time");
const volumeSlider = document.querySelector("#volume");

// 1. Play / Pause Functionality
function togglePlay() {
    if (audio.paused) {
        audio.play();
        playBtn.classList.replace("fa-play", "fa-pause");
    } else {
        audio.pause();
        playBtn.classList.replace("fa-pause", "fa-play");
    }
}

// 2. Stop Functionality
function stopAudio() {
    audio.pause();
    audio.currentTime = 0;
    playBtn.classList.replace("fa-pause", "fa-play");
}

// 3. Helper Function: Format Time (converts seconds to MM:SS)
function formatTime(time) {
    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);
    if (seconds < 10) seconds = "0" + seconds;
    return `${minutes}:${seconds}`;
}

// Event Listeners
playBtn.addEventListener("click", togglePlay);
stopBtn.addEventListener("click", stopAudio);

// 4. Update Progress Bar & Current Time
audio.addEventListener("timeupdate", () => {
    const { currentTime, duration } = audio;

    // Update Progress Bar Width
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    // Update Start Time Text
    startTime.textContent = formatTime(currentTime);
});

// 5. Set Total Duration when metadata loads
audio.addEventListener("loadedmetadata", () => {
    endTime.textContent = formatTime(audio.duration);
    // Set initial volume based on slider
    audio.volume = volumeSlider.value / 100;
});

// 6. Click on Progress Bar to Seek
progressContainer.addEventListener("click", (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    audio.currentTime = (clickX / width) * duration;
});

// 7. Reset when audio ends
audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    playBtn.classList.replace("fa-pause", "fa-play");
    progress.style.width = "0%";
});

// 8. Volume Control
volumeSlider.addEventListener("input", (e) => {
    // audio.volume accepts values between 0 and 1
    audio.volume = e.target.value / 100;
});

// 9. Next / Previous Buttons (Skip +/- 10 Seconds)
// Since there is only one song, these buttons will act as Skip/Rewind
var index = 1;
nextBtn.addEventListener("click", () => {
    index++;
    if (index == 4) {
        index = 1;
    }
    audio.src = "./media/" + index + ".mp3";
    // audio.src = "./media/2.mp3";
    audio.play();
});

prevBtn.addEventListener("click", () => {
    index--;
    if (index == 0) {
        index = 3;
    }
    audio.src = "./media/" + index + ".mp3";
    audio.play();
});

