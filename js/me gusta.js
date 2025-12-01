const likedList = document.getElementById("likedList");

function loadLikedSongs() {
    let liked = JSON.parse(localStorage.getItem("likedSongs")) || [];

    if (liked.length === 0) {
        likedList.innerHTML = `
            <p class="empty">Aún no agregas canciones a 💛 Me Gusta</p>
        `;
        return;
    }

    likedList.innerHTML = liked.map(song => `
        <div class="song-card">
            <img src="${song.cover || '/img/default.png'}" class="song-img">
            <div class="song-info">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>
            <button class="remove-btn" onclick="removeFromLikes(${song.id})">❌</button>
        </div>
    `).join("");
}

function removeFromLikes(id) {
    let liked = JSON.parse(localStorage.getItem("likedSongs")) || [];
    liked = liked.filter(song => song.id !== id);
    localStorage.setItem("likedSongs", JSON.stringify(liked));
    loadLikedSongs();
}

loadLikedSongs();
