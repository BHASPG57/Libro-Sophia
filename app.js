import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// Tus credenciales reales de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA9sPVbkMGd3yd6m_bKj_mwXpaH-0yMPo8",
  authDomain: "sophiapp-19721.firebaseapp.com",
  databaseURL: "https://sophiapp-19721-default-rtdb.firebaseio.com",
  projectId: "sophiapp-19721",
  storageBucket: "sophiapp-19721.firebasestorage.app",
  messagingSenderId: "423014062370",
  appId: "1:423014062370:web:9aa896b383e13d28c7ed7b"
};

// Inicializar Firebase y Realtime Database
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Tus poemas
const poemasData = {
  poema1: {
    titulo: "Olivo de sentir",
    texto: `Algo oxidado y sin lirica para hacer un poema 
Pero hay alguien que esta haciendo una hermosa puesta en escena
Quizás estoy confundido, intentaré poner todo en estos estribillos
Lo que siento desde entonces parece ficticio 
Era obvio que el amor no estaba dentro de mis oficios 
Pero nerviosos y misteriosos empezamos a ser amigos
Y poco a poco alegrando mis días y sonrrojando mis mejillas te sentí cerca mía.

Me llenas de nervios aunque parezca discreto
Y poco a poco me curas el bajo ritmo cardiaco que tengo
Por que cuando estás cerca sudo y tiemblo 
Quizás me estoy confundiendo pero me da esperanza tener este Sentimiento 
Quizás quedemos como amigos y ese abrazo sea por solo un momento 
O quizás me des una pequeña oportunidad para colgar mi armadura en tu portal
Y así ser tuyo en esta y mil vidas más
Y podría decirte que no te voy a dejar
Pero mi corta edad cree en el amor de verdad
Como si bailar en una película de Disney fuera factible 
Como si cantarte al odio fuera mi acto más cobarde
Por que te bajaría la luna si se pusiera,
por qué te escribiria poemas hasta el dia muera
Quizás con tu mano me sienta invencible, quizás por qué vivo en un mar de incertidumbre, por qué esta historia es diferente a las demás
Y a pesar de que se repitan palabras sin más
Haré lo posible por dar ese momento Disney que todos anhelan
En días de incertidumbre como estos, no se sabe quién es quién y evoca un miedo a perder y no probar, y como no hacerlo? Si nadie te mereció, yo.... Solo espero estar a la altura para ser el dueño de tu corazón.

Y si sales de mi cabeza? Tu ojos cafés aparecen en mis días incluso más nublados, y tu sonrisa me genera ese sentimiento llamado "amor"
Tu presencia está en cada canción que escucho, tus ojos están en las canciones que te dedico sin que lo sepas, tu pelo está en el aire que respiro, tu nariz está con la mía dándose cariño, tus manos sostenidas por las mías construyendo un futuro juntos y mi corazón con mucho miedo está en tus manos ya que quizás me estoy equivocado, pero no me iré sin intentarlo ❤️`
  },

  poema2: {
    titulo: "Título del Poema 2",
    texto: `Este es el segundo poema,
    con otro verso especial.`

  },
  poema3: {
    titulo: "Título del Poema 3",
    texto: `Tercer poema guardado
    en este rincón morado.`
  }
};

// Navegación entre vistas
window.cambiarVista = function(idVista) {
  document.querySelectorAll('.vista').forEach(vista => {
    vista.classList.remove('activa');
  });
  document.getElementById(idVista).classList.add('activa');
};

window.abrirPoema = function(id) {
  const cajaTexto = document.getElementById('caja-texto-poema');
  const poema = poemasData[id];

  cajaTexto.innerHTML = `
    <h2>${poema.titulo}</h2>
    <p>${poema.texto}</p>
  `;

  window.cambiarVista('lector-vista');
};

window.abrirBuzon = function() {
  window.cambiarVista('buzon-vista');
};

// Enviar mensaje al Buzón de Realtime Database
const btnEnviar = document.getElementById('btnEnviarMensaje');
const mensajeInput = document.getElementById('mensajeInput');
const estadoEnvio = document.getElementById('estadoEnvio');

if (btnEnviar) {
  btnEnviar.addEventListener('click', async () => {
    const texto = mensajeInput.value.trim();
    if (!texto) {
      estadoEnvio.textContent = "Escribe algo antes de enviarlo 💜";
      return;
    }

    try {
      btnEnviar.disabled = true;
      estadoEnvio.textContent = "Enviando tu nota secreta...";

      const mensajesRef = ref(db, 'mensajes_ella');
      const nuevoMensajeRef = push(mensajesRef);

      await set(nuevoMensajeRef, {
        mensaje: texto,
        fecha: new Date().toLocaleString()
      });

      estadoEnvio.textContent = "¡Guardado! Ya me llegó tu nota ✨";
      mensajeInput.value = "";
    } catch (error) {
      console.error(error);
      estadoEnvio.textContent = "Ups, hubo un error al enviar.";
    } finally {
      btnEnviar.disabled = false;
    }
  });
}

// Easter Egg: 3 toques en la coronita
let toquesCorona = 0;
let temporizadorCorona;

window.contarToquesCorona = function() {
  toquesCorona++;
  
  // Reinicia la cuenta si pasan más de 1.5 segundos sin tocar
  clearTimeout(temporizadorCorona);
  temporizadorCorona = setTimeout(() => {
    toquesCorona = 0;
  }, 1500);

  if (toquesCorona === 3) {
    document.getElementById('modalSecreto').style.display = 'flex';
    toquesCorona = 0; // Reinicia para la próxima vez
  }
};

window.cerrarEasterEgg = function() {
  document.getElementById('modalSecreto').style.display = 'none';
};