const songs = ["songs/song1.mp3", "songs/song2.mp3", "songs/song3.mp3",];
const titles = ["Song 1", "Song 2", "Song 3"];

let currentSong = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const playlist = document.getElementById("playlist");


// Load a song
function loadSong(index) {
  audio.src = songs[index];
  title.textContent = titles[index];
  updateActiveSong(index);
}

// Play a song
function playSong() {
  audio.play();
  playBtn.textContent = "⏸ Pause";
}

// Pause a song
function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶ Play";
}

// Toggle Play/Pause
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

// Next/Prev
nextBtn.addEventListener("click", () => {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  playSong();
});

prevBtn.addEventListener("click", () => {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  playSong();
});

function generatePlaylist() {
  playlist.innerHTML = ""; // 🟢 clears old list first

  titles.forEach((song, index) => {
    let li = document.createElement("li");
    li.textContent = song;
    li.addEventListener("click", () => {
      currentSong = index;
      loadSong(currentSong);
      playSong();
    });
    playlist.appendChild(li);
  });
}



// 🔹 Progress Bar Update
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;

    // Format time
    let current = formatTime(audio.currentTime);
    let total = formatTime(audio.duration);
    time.textContent = `${current} / ${total}`;
  }
});

// 🔹 Seek when user moves progress bar
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value * audio.duration) / 100;
});

// Helper to format time mm:ss
function formatTime(seconds) {
  let mins = Math.floor(seconds / 60);
  let secs = Math.floor(seconds % 60);
  if (secs < 10) secs = "0" + secs;
  return `${mins}:${secs}`;
}

// 🔹 Playlist Generation
titles.forEach((song, index) => {
  let li = document.createElement("li");
  li.textContent = song;
  li.addEventListener("click", () => {
    currentSong = index;
    loadSong(currentSong);
    playSong();
  });
  playlist.appendChild(li);
});




// 🔹 Highlight the active song
function updateActiveSong(index) {
  const items = playlist.querySelectorAll("li");
  items.forEach((li, i) => {
    li.classList.toggle("active", i === index);
  });
}

// Load first song
loadSong(currentSong);

// Generate playlist once
generatePlaylist();