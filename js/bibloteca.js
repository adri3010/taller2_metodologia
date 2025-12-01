function reproducir(idAudio) {
  let audios = document.querySelectorAll("audio");

  audios.forEach(audio => {
    if (audio.id !== idAudio) {
      audio.pause();
      audio.currentTime = 0;
    }
  });

  let audioSeleccionado = document.getElementById(idAudio);
  audioSeleccionado.paused ? audioSeleccionado.play() : audioSeleccionado.pause();
}
