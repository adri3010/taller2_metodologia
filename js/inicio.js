// =============================
// LISTA DE CANCIONES
// =============================
const canciones = [
    {
        id: 1,
        img: "/img/images.jfif",
        title: "Sweet Dreams",
        artist: "Marilyn Manson",
        audio: "/musica/thunder_road.mp3"
    },
    {
        id: 2,
        img: "/img/blackinblack.jpg",
        title: "Back in Black",
        artist: "AC/DC",
        audio: "/musica/back_in_black.mp3"
    },
    {
        id: 3,
        img: "/img/gunsn´roses.jfif",
        title: "Sweet Child O' Mine",
        artist: "Guns N' Roses",
        audio: "/musica/sweet_child_o_mine.mp3"
    },
    {
        id: 4,
        img: "/img/Enter Sandman.jfif",
        title: "Enter Sandman",
        artist: "Metallica",
        audio: "/musica/enter_sandman.mp3"
    },
    {
        id: 5,
        img: "/img/nirvana.webp",
        title: "Smells Like Teen Spirit",
        artist: "Nirvana",
        audio: "/musica/smells_like_teen_spirit.mp3"
    }
];

// =============================
// REFERENCIAS
// =============================
const audioPlayer = document.getElementById("audioPlayer");
const playerCover = document.getElementById("playerCover");
const currentSongEl = document.getElementById("currentSong");
const currentArtistEl = document.getElementById("currentArtist");
const playBtn = document.getElementById("playBtn");

// =============================
// CARGAR LISTA
// =============================
function generarLista() {
    const songList = document.getElementById("songList");
    songList.innerHTML = "";

    canciones.forEach((song, index) => {
        const songDiv = document.createElement("div");
        songDiv.classList.add("song-item");

        songDiv.innerHTML = `
            <img src="${song.img}" class="song-cover-mini" />
            <div class="song-info">
                <p class="song-title">${song.title}</p>
                <p class="song-artist">${song.artist}</p>
            </div>
            <button class="like-btn" data-index="${index}">♡</button>
        `;

        songDiv.addEventListener("click", () => loadSong(song));

        const likeBtn = songDiv.querySelector(".like-btn");
        likeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const liked = likeBtn.classList.toggle("liked");
            likeBtn.textContent = liked ? "❤️" : "♡";

            if (liked) {
                addToLikes(song);
            } else {
                removeFromLikes(song.id);
            }
        });

        songList.appendChild(songDiv);
    });
}
generarLista();

// =============================
// GUARDAR EN ME GUSTA
// =============================
function addToLikes(song) {
    let liked = JSON.parse(localStorage.getItem("likedSongs")) || [];

    if (!liked.some(s => s.id === song.id)) {
        liked.push({
            id: song.id,
            title: song.title,
            artist: song.artist,
            audio: song.audio,
            cover: song.img
        });
        localStorage.setItem("likedSongs", JSON.stringify(liked));
    }
}

function removeFromLikes(id) {
    let liked = JSON.parse(localStorage.getItem("likedSongs")) || [];
    liked = liked.filter(song => song.id !== id);
    localStorage.setItem("likedSongs", JSON.stringify(liked));
}

// =============================
// REPRODUCTOR
// =============================
function loadSong(song) {
    audioPlayer.src = song.audio;
    playerCover.src = song.img;
    currentSongEl.textContent = song.title;
    currentArtistEl.textContent = song.artist;
    audioPlayer.play();
    playBtn.textContent = "⏸";
}

playBtn.addEventListener("click", () => {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playBtn.textContent = "⏸";
    } else {
        audioPlayer.pause();
        playBtn.textContent = "▶";
    }
});

// =============================
// 🎡 NUEVO CARRUSEL 1x1
// =============================
const slides = document.querySelectorAll(".carousel img");
let index = 0;

function mostrarSlide() {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");

    index++;
    if (index >= slides.length) {
        index = 0;
    }
}

mostrarSlide();
setInterval(mostrarSlide, 4000);
