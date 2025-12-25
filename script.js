const songs = [
  { title: "Song One", artist: "Artist A", src: "nature-437475.mp3" },
  { title: "Song Two", artist: "Artist B", src: "nature.mp3" },
  { title: "Song Three", artist: "Artist C", src: "nature2.mp3" }
];

let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

loadSong(index);

function loadSong(i) {
  title.innerText = songs[i].title;
  artist.innerText = songs[i].artist;
  audio.src = songs[i].src;
}

function playPause() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

function nextSong() {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
}

function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
}

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});
