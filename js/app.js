/* app.js - controla biblioteca & player */

// ------------------ LISTA DE CANCIONES ------------------
// Cambia las rutas 'archivo' por los nombres exactos que tengas en /musica/audios/
const canciones = [
  {
    titulo: "Hola Beba",
    artista: "Farruko",
    cover: "/mnt/data/d0a458d7-9265-48ee-bbbb-9f9405a13ded.png",
    archivo: "musica/audios/hola_beba.mp3"
  },
  {
    titulo: "FDSR",
    artista: "Rayan Catro ft Maisak",
    cover: "/img/img1.png",
    archivo: "/musica/WhatsApp Audio 2025-11-23 at 2.09.32 PM.mpeg"
  },
  {
    titulo: "Despacito",
    artista: "Luis Fonsi",
    cover: "https://i.scdn.co/image/ab67616d0000b273e196ee83d3673d299c24c45f",
    archivo: "musica/audios/despacito.mp3"
  }
];

// ------------------ Función para abrir reproductor ------------------
function abrirReproductor(index) {
  // Guardamos el índice en localStorage para que player.html lo lea
  localStorage.setItem("tonecu_song_index", index);
  // Abrimos el reproductor en una nueva pestaña
  window.open("player.html", "_blank");
}

// Si estamos en player.html, inicializamos el reproductor
if (window.location.pathname.includes("player.html")) {
  initPlayer();
}

// ------------------ Reproductor ------------------
function initPlayer() {
  let idx = parseInt(localStorage.getItem("tonecu_song_index") || "0", 10);
  let shuffle = false;
  let repeatMode = 0; // 0 = none, 1 = all, 2 = one

  // Elementos del DOM
  const audioEl = document.getElementById("audioEl");
  const coverImg = document.getElementById("coverImg");
  const titleEl = document.getElementById("title");
  const artistEl = document.getElementById("artist");
  const playBtn = document.getElementById("playBtn");
  const progress = document.getElementById("progress");
  const currentTime = document.getElementById("currentTime");
  const durationEl = document.getElementById("duration");
  const shuffleBtn = document.getElementById("shuffleBtn");
  const repeatBtn = document.getElementById("repeatBtn");
  const playlistPanel = document.getElementById("playlistPanel");
  const playlistEl = document.getElementById("playlist");

  let isPlaying = false;
  let playOrder = [...Array(canciones.length).keys()]; // [0,1,2...]

  // Construir la lista en el panel
  function buildPlaylist() {
    playlistEl.innerHTML = "";
    canciones.forEach((s, i) => {
      const li = document.createElement("li");
      li.textContent = `${s.titulo} — ${s.artista}`;
      li.dataset.idx = i;
      li.addEventListener("click", () => {
        cargarCancion(i);
      });
      playlistEl.appendChild(li);
    });
    marcarActiva();
  }

  // Marcar canción activa en playlist
  function marcarActiva() {
    const items = playlistEl.querySelectorAll("li");
    items.forEach(it => it.classList.remove("active"));
    const activeIdx = idx;
    const node = Array.from(items).find(n => parseInt(n.dataset.idx,10) === activeIdx);
    if (node) node.classList.add("active");
  }

  // Cargar canción por índice
  function cargarCancion(i) {
    idx = i;
    const song = canciones[idx];
    audioEl.src = song.archivo;
    coverImg.src = song.cover;
    titleEl.textContent = song.titulo;
    artistEl.textContent = song.artista;
    audioEl.currentTime = 0;
    audioEl.play().catch(()=>{ /* autoplay puede bloquearse en algunos navegadores */ });
    isPlaying = true;
    document.body.classList.add("playing");
    marcarActiva();
    localStorage.setItem("tonecu_song_index", idx);
  }

  // Play/pause toggle
  window.togglePlay = function() {
    if (!audioEl.src) cargarCancion(idx);
    if (audioEl.paused) {
      audioEl.play();
      isPlaying = true;
      document.body.classList.add("playing");
    } else {
      audioEl.pause();
      isPlaying = false;
      document.body.classList.remove("playing");
    }
  };

  // Prev/Next
  window.nextTrack = function() {
    if (shuffle) {
      // pick random from playOrder
      idx = Math.floor(Math.random() * canciones.length);
    } else {
      idx = (idx + 1) % canciones.length;
    }
    cargarCancion(idx);
  };

  window.prevTrack = function() {
    if (audioEl.currentTime > 3) {
      audioEl.currentTime = 0;
    } else {
      idx = (idx - 1 + canciones.length) % canciones.length;
      cargarCancion(idx);
    }
  };

  // Shuffle toggle
  shuffleBtn.addEventListener("click", () => {
    shuffle = !shuffle;
    shuffleBtn.style.opacity = shuffle ? "1" : "0.6";
  });

  // Repeat modes cycle: none -> all -> one
  repeatBtn.addEventListener("click", () => {
    repeatMode = (repeatMode + 1) % 3;
    if (repeatMode === 0) {
      repeatBtn.textContent = "🔁";
      repeatBtn.title = "Repeat: none";
    } else if (repeatMode === 1) {
      repeatBtn.textContent = "🔁⤴";
      repeatBtn.title = "Repeat: all";
    } else {
      repeatBtn.textContent = "🔂";
      repeatBtn.title = "Repeat: one";
    }
  });

  // Manejo del tiempo y progreso
  audioEl.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatoTiempo(audioEl.duration);
  });

  audioEl.addEventListener("timeupdate", () => {
    if (!isNaN(audioEl.duration) && audioEl.duration > 0) {
      const pct = (audioEl.currentTime / audioEl.duration) * 100;
      progress.value = pct;
      currentTime.textContent = formatoTiempo(audioEl.currentTime);
    }
  });

  // Seek
  progress.addEventListener("input", (e) => {
    if (!isNaN(audioEl.duration) && audioEl.duration > 0) {
      const pct = parseFloat(e.target.value);
      audioEl.currentTime = (pct / 100) * audioEl.duration;
    }
  });

  // Cuando termina canción
  audioEl.addEventListener("ended", () => {
    if (repeatMode === 2) {
      // repeat one
      cargarCancion(idx);
    } else if (shuffle) {
      idx = Math.floor(Math.random() * canciones.length);
      cargarCancion(idx);
    } else {
      if (repeatMode === 1) {
        idx = (idx + 1) % canciones.length;
        cargarCancion(idx);
      } else {
        // no repeat: stop and reset play state
        isPlaying = false;
        document.body.classList.remove("playing");
      }
    }
  });

  // Formatea tiempo en mm:ss
  function formatoTiempo(sec) {
    if (!sec || isNaN(sec)) return "0:00";
    const s = Math.floor(sec % 60);
    const m = Math.floor(sec / 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  // Playlist panel toggle
  window.togglePlaylist = function() {
    playlistPanel.classList.toggle("hidden");
  };

  // Volver a biblioteca (cierra ventana)
  window.volverBiblioteca = function() {
    window.close();
  };

  // Inicializar
  buildPlaylist();
  cargarCancion(idx);
}
