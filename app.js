import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// credenciales reales de Firebase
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

// poemas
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
En días de incertidumbre como estos, no se sabe quién es quién y evoca un miedo a perder y no probar, y como no hacerlo? Si nadie
 te mereció, yo.... Solo espero estar a la altura para ser el dueño de tu corazón.

Y si sales de mi cabeza? Tu ojos cafés aparecen en mis días incluso más nublados, y tu sonrisa me genera ese sentimiento llamado "amor"
Tu presencia está en cada canción que escucho, tus ojos están en las canciones que te dedico sin que lo sepas, tu pelo está en el
 aire que respiro, tu nariz está con la mía dándose cariño, tus manos sostenidas por las mías construyendo un futuro juntos y mi
 corazón con mucho miedo está en tus manos ya que quizás me estoy equivocado, pero no me iré sin intentarlo ❤️.`
  },

  poema2: {
    titulo: "Primer amor de nuevo",
    texto: `Siento que es mi primer amor de nuevo 
Tengo una emoción loca y no puedo respirar 
Parece que no ha pasado mucho tiempo 
Pero ya te tengo dependencia emocional
No se si esta bien, pero mi mundo no funciona si no estas, estoy loco? Tal vez… solo déjame en mi locura y no te asustes, solo quiero
 saber todo lo que quieres que yo sea para serlo y que jamás me dejes
Hace años no amaba asi y solo quiero que salga bien
No importa si tengo experiencia, tu ser reinicia mi vida por que cuando te veo me congelo y siento mil mariposas, ya se que esto no es
 poema por que no tiene lírica, pero es una buena forma de decir un pequeño porcentaje de lo que siento 
El hecho de arrodillarme y sentirte
Llorar pero también reírme
Mi pequeño corazón latente 
Y mi voz herida buscan algún remitente 
Para cantarte todas las canciones de amor que conozco
Enviado mensajes largos quedando morosos de representaciones de amor mutuas
No algo monótono y triste, aunque estar triste también sea una emoción vivida en una relación fuerte 
Fuertes tormentas se pueden acerca pero vamos a luchar 
Asi alteró tus sentidos y quizás algún día me esperes vestida de blanca.`

  },
  poema3: {
    titulo: "Quizás eres mi vendaval",
    texto: `Jmmm…. Los mensajes largos, como me gusta eso, donde las palabras no le dan sentido e importancia a lo que sientes
     y por ende un mensaje se convierte en una exasperante forma de expresar lo que sentimos, novia mía? Amor mío? Alguna vez te
      hice poemas y creo que el hecho de estar tan ocupado con mi libro no me ha hecho hacer más, además como te dije algún día,
       debo sentir bastante para escribir lo que yo llamo poemas, sabes? no es que tu no me lo des todo, quizas este el Todo
         no esta solo en ti, No me estoy haciendo menos, pero quizas no siempre soy la mejor persona para el amor que se debería
          tener por completo, nuestra historia aún es una incógnita, no sé si deberíamos hablar de eso, no sé qué opines de mí, sabes
           cariño?, te me haces muy intrigante o tal vez la sencillez de tu mirada me compleja, no tengo así muy claro a qué quisiera
            llegar con este texto, quizás unirnos más, quizás buscar más de un pretexto para hablar, algo más allá de que comiste hoy?
             En el sueño de mis pensamientos te imagino como quiero, como quiero, para que estés al lado mío, en la melancolia de mi
              habitual personalidad encontraras el resto de mi, tambien en mis canciones favoritas encontraras otro poco de
               mi personalidad, en fin, aveces el vacio del momento me hace dudar, pero con tu bella forma de amar, no pienso
                en eso mas, y todos los dias me pregunto cual sera "la verdadera" forma de amar, quizas con el paso de los años
                 he cambiado mucho y me limito a solo a ser lo que queda de mi, quizas la falta de presupuesto hace que
                  la creatividad emane y amablemente en tus brazos descanse, a veces pienso que muy pocas veces hemos hablado
                   desde el corazon, y desde el tiempo 5 meses pasan muy rapido tanto que no parece, TANTO, que parece que
                    depende mas de mi que de ti que esta relacion dure, por que con tus manos siento que no te quieres ir jamas,
                     incluso si me equivoco, incluso si soy cortante, incluso si soy vengativo, incluso si soy celoso.
                      Contigo he logrado ser lo que no pude ser con otras personas, que es ser basicamente yo y decir u hacer
                       lo que siento sin medo a perder,  pero a si mismo siento que al yo querer hacer mas y no recibir lo que espero,
                        me vuelvo laconico a tu ser, sin querer ya que por confianza expreso abiertamente lo que siento y
                         me pregunto si esto es lo que quiero, pero si quiero seguir intentando, quizas genuinamente estoy
                          hecho para nunca irme, y quizas me falta escuchar mas canciones de amor? no lo se *"quizas"*
                           espero hablar contigo de todo y que tengas la respuesta, "Can i fall in love again?, maybe youre the one
                            i needed to take it all away, this pain, and all of bad whit me" si, quizas nunca te he dicho que seas
                             las diseñadora de mi futuro contigo, tal vez no me debo preocupar de nuestra casa por que eres la mejor
                              haciendo castillos de arena, puede que me des un beso menos para darme un abrazo mas, puede que seas
                               la nocion buena de mi vida, puede que "en las noches" me abraces o siemplemente pueda llamarte esta noche,
                                puede que seamos el destino del otro y al final puedas entenderme, simplemente algo me dice que eres ese
                                 vendaval que tanto estaba buscando a mirarme con tus ojitos de abejita 🐝.`
  },

  poema4: {
    titulo: "Tu centro",
    texto: `Cuando estoy enamorado 
No soy de escribir cosas tristes
Pero cada día que pasa me da más miedo perderte 
Escucho música melancólica pensando en pasar mi vida entera junto a ti
De niño soñaba con tomar un tren con el amor de mi vida, en el tiempo y momento justo
Posterior a quedarse quieto en su parada final
Encontrarte en un campo de flores bellas esperándome en un banco mirando el atardecer de viejos
Quizás es muy pronto pero quiero más de ti 
Quiero conocer más 
Quiero escucharte más
Sentirte más, quiero ser tu mundo entero
Quiero saber cómo funciona tu cabeza para ser tu mejor hombre, quiero ser todo tuyo y no necesariamente de una manera sexual,
 simplemente quiero entregar todo de mi aunque tenga miedo de ti, miedo del futuro, miedo de lo que pienses, miedo de mis acciones,
  miedo de mi lírica, yo quisiera ser en algún momento el centro de tu universo así como tu eres el centro del mío….`
  },
  poema5: {
    titulo: "Mi amor no hablado",
    texto: `No he encontrado el vestuario adecuado
Para la próxima vez que nos veamos
Y aquel tiempo es tan osado de llegar cuando no es indicado
Pero aún así te quiero a mi lado.

Tengo tantas preguntas sin respuestas
Cómo las ganas de verte que tropiezan en mi cabeza
Tengo tantas excusas a lo que hago
Cómo las ganas de cantarte hasta que mi voz no tenga reparo 

Tengo tantas ganas de hablar contigo
Pero no encuentro el motivo 
Y no quiero forzar nada por qué no tendría sentido

Pero me gustaría saber si 
Mis poemas te gustan tan solo un poquito 
Y tal vez esas canciones que te envío llegan a tener sentido.`
  },
  poema6: {
    titulo: "Impaciencia",
    texto: `Ay mi vida mi vida
Hace tiempo busco hacerte mía
Quien lo diría 
Pues tener el control es una verdadera agonia

Simplificando tu sonrisa 
y mirando la luna como brilla
 sé que esta noche estaré indeciso
 Entre ver las hojas caer  
 o estar con el retoño al crecer

Con su mirada me pone nervioso
Y aparecen mariposas en mi estómago
Su cabello que se mueve con el viento
Es mi deseo de respirar de nuevo

a veces creo que se me van las ideas
pero miro a la luna y en ella te reflejas
sabes que como un títere me manejas
y cuando llega la noche no paras de darme vueltas,
en mi cabeza tal vez? o en las estrellas que vemos del revés?
te imaginas los dos sentados en la cama y por jugar caer?
pero en vez de llorar liberamos estrés
dándonos a entender que la vida no es tan mala como la vez
y que poco a poco sabremos que el camino lo forman los pies
y tu mano tomando la mia dará como fin ver el anochecer
por que no importa si vemos el mundo arder
se que si estoy en tus brazos nada nos va a enloquecer.`
  },
  poema7: {
    titulo: "Cuando nuestras piernas se cruzan",
    texto: `Una cancion no dura lo suficiente
Para hacerte todo lo que no se hace consciente
Por que el hecho de estar contigo no es algo simple
Pues mi cuerpo lleno de complejos quiere cuidarte
Llevo tiempo sin ese sentimiento
Ya no recuerdo como procesar el hecho 
De quedarme débil y sin aliento
Pero aun así sigo caminando derecho 
Quizás para demostrar algo puntual?
Me agobia en algo no poderte hablar
Aunque fue poético el espacio
Que nos dimos en medio de hacer el amor sin terminar
Algo romántico, nada cínico 
Poco estruendoso, pero muy necesario
Entendí cosas que no entiendia
Y te conté las cosas que quería
Algo caótico querida mía
Por que esta vez fue diferente a las demás
Aunque no logro mís pensamientos vincular
Quizás solo me queda por disfrutar el momento y dejar de procastinar
Por que cuando nuestras piernas se cruzan
Mi mente en blanco ha de quedar
Algo básico para un poeta decir ser?
Pero imagínate el roce piel con piel
Deseosa de eso no es verdad?
Lujuria total cuando nos vemos
Caos por doquier, sangre ha de viajar
Mis dedos en tu pecho han de disfrutar 
Y nuestros labios jamás se han de separar
Aunque suba tu blusa y la solapa nos interrumpa.

Que quieres en realidad?
Eres un enigma que he de descifrar 
Sofia en mis poemas ha de estar?
Quieres ser la musa de este poeta 
Hasta los tiempos terminar? 
Tengo que confiar en ti
Me da miedo el siemple hecho de pensar 
Que después de darnos todo, te vallas a ir…`
  },
  poema8: {
    titulo: "Mi drama",
    texto: `las personas me olvidaran
el drama me acompañará
quizás toda la vida, o quizás en tu sonrisa
encuentre la respuesta para salir de esta pesadilla
ay mi bella sofia, hace tiempo que no controlo lo que siento,
y entra el pánico por que tengas que soportar
con tu carisma a este irracional animal,
solo cosas buenas deberías de esperar
quizas aun quede una vida por recorrer
mil promesas de  amor te he de hacer
los poemas de vez en cuando veras caer
pero en mi locura  y en mi cordura te amare
21 años con 100 vidas y mil experiencias
19 años con  una sinceridad completa
y al final del día siempre serás tu la que lleve las riendas
al "manicomio" me haz de llevar o simplemente en tus brazos he de estar?
quizás mi irracionalidad con un beso tuyo desaparecerá?
solo queda que te acerques para probar si es verdad
así es cuando me tomas de la mano  y las voces en mi cabeza se han de callar.

Quizás mi drama tiene razón, la responsable de entenderlo eres tu corazón
o quizás debería callarme y comerme lo que siento por vocación?
o el miedo de salir de tu corazón me haga cambiar de opinión, no lo se,
incluso me sigo preguntando como fue que de vidas tan separadas 
nos volvimos tan apegados, solo aprendimos a amarnos, o eso espero,
espero que aprendas a amarme, no solo sentir mariposas, pues el amor es un acto complejo que deja a mas de uno obsoleto,
 nosotros estamos en un momento donde solucionamos algunas cosas viéndonos desnudos al espejo y durmiendo sin ropa después
  de quedar sin aliento, las abejas me miran coquetas mientras yo soluciono mis problemas.

 Así mi drama y tu mi reina no tendrán que coexistir cuando abramos la puerta.`
  },

  poema9: {
    titulo: "Tu Regazo",
    texto: `que romántico repetir
"Mujer, eres la dueña de mi corazon"
o que te pienso una gran parte del tiempo 
pues es verdad que ocupas mis pensamientos 
y mas de una noche la luna se desvela
para ver el caos de 2 enamorados
que compiten con fervor
para ver quien puede dar mas amor
aunque las paredes siempre tiemblen 
cuando al fin nos podamos ver,
somos caballeros enfrentando al 
a ese malvado reloj ingrato
Que nos deja a la mitad de un momento romántico
Pero paciente esperamos volver
y entrelazando nuestros cuerpos sentirnos otra vez,
mientras niños escuchan esta historia
tu yo hacemos que no pase de moda
 por que si me tengo que despedir será diciendo
 colorín colorado estoy con el amor que siempre he deseado.`
},

  poema10: {
    titulo: "Pensamientos equívocos",
    texto: `Parece que encontré a alguien me entiende
Quizás no escucha la misma música que yo
Pero poco a poco quiero hacer más poemas
Quiero que poco a poco sus labios se acerquen a los míos
Quiero poco a poco saber todos sus secretos 
Sueño que poco a poco se cambie de habitación a dormir junto a mi
Paso a páso, sin que alguien escuche 
Lento lento se reúne a mis brazos 
Y se duerma en mi regazo
Como acostumbramos
Mientras viajamos

Quizás me martiriza el hecho de quedarnos solos
La amo y es hermosa pero me da miedo ese momento
No quiero arruinarlo con preguntas e inseguridades estúpidas
Estúpido el hecho de pensar en un pasado que ya fue y que tambien viví 
Hermoso el hecho de saber que somos nuestros 
Patético el hecho juzgamos 
Amoroso lo que vamos a vivir al fin y en el proceso 
Tambien estoy eufórico de contarle todo,
Es la chica que siempre quise
Y que por diversos motivos
En mi vida tuve que ser alguien que no fui para caer bien
Pero con ella empiezo a ser yo de nuevo, aunque tengo miedo que eso sea malo, no quiero perderla en ningún circunstancia
Y quiero que me quiera como yo la quiero a ella
El tiempo pasa, mi amor por ti no cambia
Pero si vamos a cambiar nosotros 
Frente al tiempo que pase entre los 2
Nos llenaremos de dicha y costumbre 
nos olvidaremos de la primavera
Aunque la recordaremos cada que movamos nuestras muñecas.`
  },

  poema11: {
    titulo: "Deja Vu",
    texto: `Soñé que tus manos acariciaba mi cabello
En esta distancia tan abrumadora
 vivir a 14 kilometros es una verdadera locura 
cuando deberías estar en mis brazos en esta noche oscura
o puede que hablar hasta quedarnos sin ropa
sin embargo por el momento  me conformo con el peluche que hiciste 
pero este inconformismo no me detiene 
cada dia que no nos vemos, es clave 
es la oportunidad de lograr que pronto despierte frente a ti
y olvidare esta sobriedad para marearme con tu amor.

se que no será tarde cuando pase 
pero mientras me quedo en tu casa 
mi sueño mas profundo será que me despiertes con un beso
de tus suaves labios húmedos, 
quedarme al lado tuyo hasta que tu mama nos mire mal,
o no hacer tanto ruido cuando las hormonas no se han de controlar.
 
quizás algún día llegando nuestra casa nos reiremos 
mientras recordamos el dia de hoy
este dia que no dormimos juntos
este dia que una pantalla no es acertiva 
este dia que tube el dejavu de preguntar que mas le hace falta a nuestra alacena  

Y si te dijera que te necesito 
Que harías para verme? 
Mi experiencia no me dice que hacer siempre
pues a veces parece que no tengo 20
poco a poco me muestro mas como soy realmente
sigo siendo impaciente y no mido mi remitente
sensillamente soy un niño pequeño
 jugando a ser tu novio de cuento.`
  },

  poema12: {
    titulo: "",
    texto: ``
  },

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