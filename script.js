// 1. Primero definimos la fecha objetivo
const targetDate = new Date("May 27, 2026 23:59:59").getTime(); 

function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff > 0) {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minsEl = document.getElementById("minutes");
        const secsEl = document.getElementById("seconds");

        if (daysEl) daysEl.innerText = d < 10 ? "0" + d : d;
        if (hoursEl) hoursEl.innerText = h < 10 ? "0" + h : h;
        if (minsEl) minsEl.innerText = m < 10 ? "0" + m : m;
        if (secsEl) secsEl.innerText = s < 10 ? "0" + s : s;
    }
}

updateCountdown(); 
setInterval(updateCountdown, 1000);

// --- 2. NUEVO SISTEMA DE MODALES (INFORMACIÓN) ---
const infoData = {
  "entradas": "Asegúrate de tener tu ticket digital o impreso. Las puertas abren a las 21:00hs. No se permite el ingreso con bebidas ajenas al evento. Evento +18 (DNI obligatorio).",
  "ubicacion": `
    <p>Nos encontramos en el <strong>Hipódromo de La Plata</strong> (Av. 44 y Calle 115).</p>
    <br>
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3271.859871780282!2d-57.94056262424641!3d-34.90998637284457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a2e6163359d997%3A0xc396181971775837!2sHip%C3%B3dromo%20de%20La%20Plata!5e0!3m2!1ses!2sar!4v1714881515286!5m2!1ses!2sar" width="100%" height="200" style="border:0; border-radius:15px;" allowfullscreen="" loading="lazy"></iframe>
    <br><br>
    <a href="https://maps.app.goo.gl/uP4V2w6nN7J7nB7v8" target="_blank" style="color: black; font-weight: bold; text-decoration: underline;">ABRIR EN GOOGLE MAPS</a>
  `,
  "hidratacion": "Contamos con estaciones de agua gratuita distribuidas en todo el predio. Localízalas por el icono azul en el mapa. ¡Mantenete hidratado!",
  "transporte": "Habrá shuttles exclusivos desde el centro cada 30 minutos. También puedes llegar con las líneas de bus 112 y 140 que pasan por la zona del Hipódromo."
};

function abrirModal(tipo) {
    const modal = document.getElementById('infoModal');
    const titulo = document.getElementById('modalTitle');
    const cuerpo = document.getElementById('modalBody');

    const titulosMapeados = {
        'entradas': 'Acceso y entradas',
        'ubicacion': 'Ubicación',
        'hidratacion': 'Puntos de hidratación',
        'transporte': 'Transporte'
    };

    if (modal && titulo && cuerpo) {
        titulo.innerText = titulosMapeados[tipo];
        cuerpo.innerHTML = infoData[tipo];
        modal.style.display = "flex";
    }
}

function cerrarModal() {
    const modal = document.getElementById('infoModal');
    if (modal) modal.style.display = "none";
}

// Cerrar al tocar afuera del contenido
window.onclick = (event) => {
    const modal = document.getElementById('infoModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

// --- 3. REGISTRO Y RESERVA ---
function enviarAFinal() {
    var nombreEscrito = document.getElementById('campoNombre').value;
    var emailEscrito = document.getElementById('campoEmail').value;
    var edadEscrita = document.getElementById('campoEdad').value;

    if (nombreEscrito.trim() !== "" && emailEscrito !== "" && edadEscrita !== "") {
        if (parseInt(edadEscrita) < 18) {
            alert("Debes ser mayor de 18 años para participar en la experiencia.");
            return;
        }
        window.location.href = "exito.html?nombre=" + encodeURIComponent(nombreEscrito);
    } else {
        alert("Por favor, completa todos los campos para reservar tu lugar.");
    }
}