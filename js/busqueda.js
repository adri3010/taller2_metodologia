const buscarMusica = (event) => {
  event.preventDefault();

  const input = document.getElementById('busqueda').value.trim().toLowerCase();
  const musicas = document.querySelectorAll('.musica');

  let encontrado = false;

  musicas.forEach(musica => {
    musica.classList.remove('resaltado');

    const nombre = musica.querySelector('h2').textContent.toLowerCase();
    const nombreData = musica.dataset.nombre.toLowerCase();

    if (nombre.includes(input) || nombreData.includes(input)) {
      musica.scrollIntoView({ behavior: 'smooth', block: 'center' });
      musica.classList.add('resaltado');
      encontrado = true;
    }
  });

  if (!encontrado) alert('Música no encontrada.');
};
