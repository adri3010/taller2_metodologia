// Usuarios "quemados" (puedes agregar más)
const usuarios = [
    {
        email: "afaz@itsqmet.edu.ec",
        password: "123456"
    }
];

function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("error-msg");

    // Buscar usuario
    const userFound = usuarios.find(u => u.email === email);

    // Validar correo
    if (!userFound) {
        errorMsg.textContent = "Correo inválido";
        return;
    }

    // Validar contraseña
    if (userFound.password !== password) {
        errorMsg.textContent = "Contraseña incorrecta";
        return;
    }

    // Login correcto
    errorMsg.textContent = "";
    window.location.href = "/pages/inicio.html";
}

// Lluvia de emojis 🎵✨
const emojis = ["🎵", "🎶", "🎧", "✨", "🎼"];

function crearEmoji() {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.body.appendChild(emoji);

    setTimeout(() => emoji.remove(), 6000);
}

setInterval(crearEmoji, 300);
