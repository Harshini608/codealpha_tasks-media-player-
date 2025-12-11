let songs = [
    {
        title: "Manwa Laage",
        artist: "Shreya Ghoshal",
        src: "song1.mp3"
    },
    {
        title: "Inthena Inthena",
        artist: "Sid Sriram",
        src: "song2.mp3"
    }
];

let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const current = document.getElementById("current");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");
const playBtn = document.getElementById("play");

function loadSong(i) {
    audio.src = songs[i].src;
    title.textContent = songs[i].title;
    artist.textContent = songs[i].artist;
    audio.load();
}
loadSong(index);

playBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
});

document.getElementById("next").addEventListener("click", () => {
    index = (index + 1) % songs.length;
    loadSong(index);
    audio.play();
    playBtn.textContent = "⏸";
});

document.getElementById("prev").addEventListener("click", () => {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    audio.play();
    playBtn.textContent = "⏸";
});

// Update progress bar
audio.addEventListener("timeupdate", () => {
    let p = (audio.currentTime / audio.duration) * 100;
    progress.value = p;

    current.textContent = formatTime(audio.currentTime);
    duration.textContent = formatTime(audio.duration);
});

// Seek
progress.addEventListener("input", () => {
    audio.currentTime = (progress.value * audio.duration) / 100;
});

// Volume
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

function formatTime(sec) {
    if (isNaN(sec)) return "00:00";
    let m = Math.floor(sec / 60);
    let s = Math.floor(sec % 60);
    if (s < 10) s = "0" + s;
    return `${m}:${s}`;
}



