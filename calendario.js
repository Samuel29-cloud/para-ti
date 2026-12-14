// MANTÉN ESTO EN "false" PARA QUE SE BLOQUEEN LOS DÍAS FUTUROS
const MODO_PRUEBA = false; 

const sorpresas = [
    { 
        dia: 18, mes: 12, anio: 2026, 
        titulo: "💌 Poema III: Lo que veo cuando te miro", 
        mensaje: `Tú a veces al espejo te contemplas
y solo ves cansancio o algún fallo.
Ojalá que al mirarte no te temas
y veas lo que yo en tus ojos hallo.
Yo veo lo valiente que tú eres
cuando enfrentas tus miedos cada día.
Veo cómo proteges a los seres
que llenan tu camino de alegría.
Me enamoro de ti en cada detalle:
cuando duermes tranquila en mi costado,
cuando ríes sin miedo en cualquier calle,
o me miras en calma y callado.
No hace falta que busques ser perfecta
para ser lo mejor que me ha pasado.
Eres tú la persona más correcta
para quedarte siempre aquí a mi lado.` 
    },
    { 
        dia: 11, mes: 12, anio: 2026, 
        titulo: "Chiquito recordatorio", 
        mensaje: `Hoy solo quería recordarte lo orgulloso que estoy de ti y de cómo llevamos lo nuestro.
Contigo la distancia no pesa porque cada segundo de espera merece la pena.

Tú pones la hora y yo pongo las ganas.` 
    },
    { 
        dia: 25, mes: 12, anio: 2026, 
        titulo: "🎅 ¡Feliz Navidad, mi vida!", 
        mensaje: `Feliz Navidad a la persona más bonita del mundo.
Mi mejor regalo este año no cabe debajo de ningún árbol porque eres tú y todo lo que compartimos. Disfruta muchísimo del día de hoy con los tuyos.
¡Y recuerda que ya solo quedan 2 días para que nos abracemos de verdad!` 
    },
    { 
        dia: 14, mes: 12, anio: 2026, 
        titulo: "⏳ ¡Solo 13 días para vernos!", 
        mensaje: `Hoy por fin te doy este pequeño rincón hecho solo para ti.
Aunque hoy estemos a distancia, he querido preparar una cuenta atrás de 24 días para acompañarte hasta despedir el año y empezar el siguiente juntos.
Ya tienes los primeros días desbloqueados para empezar, y a partir de mañana se abrirá una sorpresa nueva cada día. ¡Te quiero muchísimo!` 
    },
    { 
        dia: 9, mes: 12, anio: 2026, 
        titulo: "✨ Empieza nuestra cuenta atrás", 
        mensaje: `Aquí empieza nuestra cuenta atrás de 24 días para despedir este año y empezar el siguiente juntos.
Cada puerta tiene un trocito de mí para acompañarte aunque hoy nos separen kilómetros. ¡Te quiero muchísimo!` 
    },
    { 
        dia: 22, mes: 12, anio: 2026, 
        titulo: "💌 Poema IIII: Cuando pasen los años", 
        mensaje: `A veces cierro un poco la mirada
y sueño con la vida que tendremos:
una casa tranquila y ordenada
donde juntos, mi amor, envejeceremos.
Quiero estar cuando el tiempo nos alcance
y nos pinte de blanco los cabellos,
cuando la juventud ya no nos baste
y vivamos de todos nuestros sueños.
Quiero verte lograr lo que deseas,
celebrar cada paso que tú des.
Que en los momentos malos siempre veas
que jamás dejaré que sola estés.
Y cuando ya seamos muy mayores,
sabrás que cada día fue un regalo.
Volvería a vivir nuestros amores
sin cambiar ni lo bueno ni lo malo.` 
    },
    { 
        dia: 16, mes: 12, anio: 2026, 
        titulo: "💌 Poema II: Mi lugar favorito", 
        mensaje: `Antes de conocerte iba con prisa,
pensando que querer era difícil.
Llegaste tú con esa gran sonrisa,
volviendo cada día menos gris.
Desde que estás aquí todo es más leve,
ya no me pesa nada del pasado.
Ni el viento frío ni la lluvia breve
me asustan si camino a tu lado.
No te quiero tan solo por hermosa,
ni por el brillo dulce de tus ojos.
Te quiero por ser buena y cariñosa,
por calmar con tus manos mis enojos.
Si alguna vez te sientes sin salida
y notas que te fallan ya las fuerzas,
recuerda que te doy toda mi vida,
y siempre abriré todas tus puertas.` 
    },
    { 
        dia: 28, mes: 12, anio: 2026, 
        titulo: "🎟️ Cupón #2: Tarde de Cita y Mimos", 
        mensaje: `VÁLIDO DURANTE NUESTRA VISITA (27, 28 O 30 DIC):

Este cupón incluye:
1. Un plan de cita elegido 100% por ti (cine, paseo, cena o tarde de manta y peli).
2. Un masaje relajante de 30 minutos sin prisas.

¡Mañana es nuestro gran día! ❤️` 
    },
    { 
        dia: 12, mes: 12, anio: 2026, 
        titulo: "📸 RETO DEL DÍA:", 
        mensaje: `Mándame ahora mismo una foto tuya haciendo una mueca o una sonrisa que me alegre el día.
Recompensa: Un beso extra en cuanto llegue a verte el día 27.` 
    },
{ 
        dia: 20, mes: 12, anio: 2026, 
        titulo: "⏳ ¡Solo 1 semana para vernos!", 
        mensaje: `¡En exactamente 7 días estoy allí contigo!

Ve haciendo hueco en tu agenda para todos los abrazos, besos y planes que tengo guardados para ti.` 
    },
    { 
        dia: 10, mes: 12, anio: 2026, 
        titulo: "🎟️ CUPÓN ANTICIPADO:", 
        mensaje: `
Vale por elegir desde hoy mismo cuál será el primer sitio al que iremos a merendar o cenar en cuanto baje a verte el día 27. Tú mandas.` 
    },
   { 
        dia: 27, mes: 12, anio: 2026, 
        titulo: "🫂 ¡POR FIN JUNTOS! + Cupón", 
        foto: "foto1.jpeg",
        mensaje: `¡LLEGÓ EL DÍA 27! Por fin vuelvo a tener esta sonrisa delante de mí.

🎟️ CUPÓN DE BIENVENIDA (Válido hoy):
Canjeable al instante por el abrazo más largo del mundo y una cita hoy mismo para merendar o cenar donde tú elijas.` 
    },
    { 
        dia: 15, mes: 12, anio: 2026, 
        titulo: "Recordatorio de hoy:", 
        mensaje: `Hoy solo quería darte las gracias por hacer que la distancia sea mucho más fácil.
Me encanta cómo me haces reír incluso en días complicados y cómo siento tu cariño como si estuvieras aquí al lado.

Recompensa: Un beso extra en cuanto baje a verte el día 27.` 
    },
     { 
        dia: 23, mes: 12, anio: 2026, 
        titulo: "💐 Qué suerte la mía", 
        foto: "foto2.jpeg",
        mensaje: `Me encanta esta foto porque refleja exactamente cómo me siento cada vez que te miro.

Ya casi estamos en la recta final... en nada vuelvo a verte esa sonrisa en persona.` 
    },
    { 
        dia: 19, mes: 12, anio: 2026, 
        titulo: "📸 Uno de mis momentos favoritos", 
        foto: "foto3.jpeg",
        mensaje: `Estaba mirando esta foto nuestra y pensando en lo a gusto que estoy siempre a tu lado.

No hace falta ningún plan complicado cuando estoy contigo para que cualquier día normal se vuelva mi favorito.` 
    },
    { 
        dia: 13, mes: 12, anio: 2026, 
        titulo: "💌 Poema I: Gracias por cambiar mi vida", 
        mensaje: `Hay gente que se va sin dejar huella
y otra que como tú lo cambia todo.
Llegaste como luz de una estrella
para quererme así, a tu propio modo.
Contigo comprendí que ser valiente
no es esconder las ganas de llorar.
Me enseñaste a querer sinceramente
y a volver sin temor a confiar.
A veces pienso en qué habría pasado
si nunca te cruzaras en mi suerte.
Doy gracias por tenerte aquí a mi lado
y por poder cada mañana verte.
Si hoy siento el corazón tan encendido
y soy feliz con lo que tengo ahora,
es porque al fin contigo he comprendido
que eres tú quien mi vida enamora.` 
    },
    { 
    dia: 26, mes: 12, anio: 2026, 
    titulo: "🧳 ¡Mañana estoy allí! + Cupón Comodín", 
    mensaje: `Maleta lista y ganas al 100%. ¡Mañana por fin se acaba la distancia!

🃏 VALE COMODÍN (27-30 DIC):
Canjeable en cualquier momento de estos días por un capricho tuyo al instante o para librarte de algo que te dé pereza hacer.` 
},
   { 
        dia: 17, mes: 12, anio: 2026, 
        titulo: "🎶 Nuestra canción", 
        cancion: "https://open.spotify.com/intl-es/track/2Y1mTbQ9gFvZQpm7SyaGvj?si=8eab89ec946c40fe", 
        mensaje: `Ponte esta canción hoy y cierra los ojos un segundo.

En muy pocos días dejaremos de escucharla por separado para cantarla juntos de verdad, sin pantallas de por medio.` 
    },
    { 
        dia: 30, mes: 12, anio: 2026, 
        titulo: "💌 Poema V: Mi promesa para ti:", 
        mensaje: `No puedo prometerte que no llueva
ni que la vida sea siempre clara.
Pero te juro por la luna nueva
que nunca dejaré que nada te hiriera.
Seré tu compañero en la alegría
y tu refugio firme en la tristeza.
Te recordaré siempre cada día
tu enorme corazón y tu belleza.
Te quiero cuando ríes con locura
y también cuando guardas tus silencios.
Eres mi paz, mi calma y mi ternura,
el motivo de todos mis comienzos.
Quédate aquí conmigo para siempre,
porque no existe sitio en este suelo
donde quiera vivir eternamente
más que mirando el brillo de tu cielo.` 
    },
   { 
    dia: 21, mes: 12, anio: 2026, 
    titulo: "🎟️ Cupón: Sesión de Mimos VIP", 
    mensaje: `🌹 VALE CANJEABLE DURANTE MI VISITA (27-30 DIC):

Este cupón incluye:
1. Un masaje relajante de 30 minutos sin prisas.
2. Tarde de manta y película elegida por ti (sin quejas por mi parte) con tus chuches favoritas.` 
},
    { 
        dia: 24, mes: 12, anio: 2026, 
        titulo: "🎄 ¡MI CUMPLEAÑOS!", 
        mensaje: `Hoy es mi diaaa gusiluuuuu, cumplo 18 taquitos, ya me hago viejito, por suerte ya me has visto cumplir los años dos dias consecutivos jijiji, (ESTO TAMBIEN ES UN RECORDATORIO PARA Q ME FELICITEEEESSS)` 
    },

    // ==========================================
    // LOS 3 REGALOS ESPECIALES AL FINAL
    // ==========================================
    { 
        dia: 29, mes: 12, anio: 2026, 
        tipo: "aniversario",
        etiquetaCaja: "💖 NUESTRO ANIVERSARIO",
        titulo: "💖 ¡FELIZ ANIVERSARIO, MI AMOR! 💖", 
        mensaje: `Feliz 1 año y 5 meses, mi amor. A veces me paro a pensar en el tiempo que llevamos juntos y me cuesta creer todo lo que hemos construido en este año y cinco meses. No es solo un número en el calendario, es todo lo que hemos vivido, todo lo que hemos aprendido el uno del otro y, sobre todo, cómo hemos demostrado que lo nuestro es más fuerte que cualquier obstáculo.
Estar en una relación a distancia no siempre es fácil, y tú y yo lo sabemos mejor que nadie. Hay días en los que duele no tenerte cerca, en los que daría lo que fuera por poder darte un abrazo sin tener que mirar una pantalla o contar los días que faltan para volver a vernos. Pero si algo me ha quedado claro en este tiempo es que, aunque haya kilómetros de por medio, nunca me he sentido lejos de ti. Porque estás en mi cabeza desde que me despierto hasta que me duermo, y porque cada vez que nos vemos siento que el tiempo se detiene y que todo el esfuerzo merece la pena.
Gracias por estos 17 meses siendo mi compañera, mi apoyo y mi persona favorita. Gracias por elegirme cada día, por tener tanta paciencia y por hacer que cada reencuentro sea el mejor momento de mi vida. Ojalá sigamos sumando meses y años así de bonitos, superando la distancia y demostrándonos que cuando dos personas se quieren de verdad, no hay mapa que pueda separarlas. Te quiero muchísimo.` 
    },
    { 
        dia: 31, mes: 12, anio: 2026, 
        tipo: "findeano",
        etiquetaCaja: "🥂 DESPEDIDA DE AÑO",
        titulo: "🥂 GRACIAS POR ESTE AÑO CONTIGO 🥂", 
        mensaje: `Hoy termina un año más, y antes de que el reloj marque las doce, necesitaba pararme un momento para escribirte esto y decirte que, sin ninguna duda, lo mejor de estos doce meses has sido tú. Si echo la vista atrás y repaso todo lo que hemos vivido este año, me entra una mezcla de emoción, orgullo y una felicidad que no me cabe en el pecho. No ha sido siempre un camino fácil, porque llevar una relación a distancia tiene sus momentos muy duros. Hemos tenido días en los que echarse de menos dolía de verdad, noches en las que una llamada o una videollamada no bastaban para calmar las ganas de abrazarnos, y momentos en los que la distancia pesaba más de la cuenta. Pero lo más bonito de todo es que nunca nos rendimos. Siempre estuvimos ahí el uno para el otro, sosteniéndonos en los bajones, escuchándonos cuando el mundo se hacía cuesta arriba y demostrándonos que nuestro amor es muchísimo más grande que cualquier mapa.
Y luego están los momentos en los que por fin nos juntábamos, esos instantes en los que el tiempo parecía detenerse y todo cobraba sentido. Si cierro los ojos, se me vienen a la cabeza tantos recuerdos que me sacan una sonrisa imposible de borrar. Pienso en nuestros días por Ámsterdam, caminando sin rumbo fijo, perdiéndonos por sus calles, mirando los canales y sintiendo que estábamos en nuestra propia burbuja, lejos de todo y de todos. Nunca en mi vida se me va a olvidar aquel día en ese banco de Ámsterdam, cuando celebramos nuestro primer año juntos y te di ese anillo. Ver tu reacción, el brillo de tus ojos, tu sonrisa y la emoción de ese instante se me quedó grabado a fuego en el corazón. Fue mi forma de decirte que lo nuestro va en serio, que eres mi presente y mi futuro, y que no hay nadie más con quien quiera compartir mi vida.
Pero es que contigo no hacen falta grandes viajes para tocar el cielo, porque hasta los planes más sencillos se vuelven inolvidables. Me acuerdo de nuestras citas yendo a comer sushi, disfrutando como niños, hablando de nuestras cosas y riéndonos hasta que nos dolía la tripa. Y me acuerdo de esos paseos eternos de la manita, sin prisa por llegar a ningún sitio, simplemente disfrutando de tenerte cerca, de sentir tu calor y de saber que estabas ahí conmigo. En esos momentos es cuando entiendo que cada día de espera, cada despedida y cada kilómetro merecen la pena mil veces.
Gracias por haber sido mi hogar este año, por tu paciencia, por tu ternura y por quererme de una forma tan bonita y tan real. Despido este año con el corazón lleno, sabiendo que tengo a mi lado a la mujer más increíble del mundo. Gracias por este año inolvidable, mi amor.` 
    },
    { 
        dia: 1, mes: 1, anio: 2027, 
        tipo: "dorado",
        etiquetaCaja: "👑 GRAN REGALO AÑO NUEVO 👑",
        titulo: "✨ ¡FELIZ AÑO NUEVO, MI VIDA! ✨", 
        mensaje: `Feliz año nuevo, mi vida. Qué regalo más grande es poder abrir los ojos en este primer día del año sabiendo que estás en mi vida y que seguimos caminando juntos. Hoy empieza una etapa nueva, doce meses completamente nuevos por delante, y cuando pienso en todo lo que quiero para este año, mi único deseo es seguir compartiéndolo todo contigo.
Este año que empieza viene cargado de ilusiones, de proyectos y de unas ganas inmensas de seguir construyendo nuestra historia. Sé que todavía nos tocará seguir peleando contra la distancia durante un tiempo, y sé que habrá días en los que nos cueste un poco más estar separados. Pero empiezo este año con una certeza absoluta: cada día que pasa es un día menos para que esos kilómetros desaparezcan para siempre, un día menos para que ya no tengamos que mirar un calendario ni despedirnos con un nudo en la garganta. Mientras llega ese momento, te prometo con todo mi corazón que voy a seguir estando a tu lado en cada paso. Voy a ser tu apoyo incondicional en los días difíciles, el primero en celebrar cada uno de tus éxitos como si fueran míos y el lugar seguro al que siempre puedas acudir cuando necesites paz.
Quiero que este nuevo año esté lleno de muchísimos más recuerdos juntos. Quiero que sigamos sumando viajes nuevos, que volvamos a sentir esa magia que vivimos en Ámsterdam, que tengamos mil citas más comiendo sushi y que no nos falten nunca esos paseos tranquilos de la manita donde el resto del mundo desaparece. Quiero verte cumplir todos tus sueños, verte crecer, verte sonreír con esa luz que tienes y seguir descubriendo cada día nuevas razones para enamorarme aún más de ti.
Gracias por elegirme para empezar otro año más a tu lado, por hacerme mejor persona y por enseñarme lo que significa querer de verdad. No importa lo que traiga este nuevo año, ni los retos que nos ponga por delante, porque sé que mientras estemos juntos y sigamos cuidando lo nuestro como hasta ahora, podemos con absolutamente todo. Vamos a hacer que este sea el mejor año de nuestras vidas, mi amor. Te amo muchísimo, hoy y siempre.` 
    }
];

// ==========================================
// LÓGICA DEL CALENDARIO (NO HACE FALTA TOCAR)
// ==========================================
const contenedor = document.getElementById("calendario");
const modal = document.getElementById("modal");
const modalTarjeta = document.getElementById("modal-tarjeta");
const hoy = new Date();
const fechaHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());

let abiertas = JSON.parse(localStorage.getItem("puertasAbiertas24")) || [];

sorpresas.forEach((item) => {
    const puerta = document.createElement("div");
    let claseExtra = "";
    if (item.tipo === "aniversario") claseExtra = " regalo-aniversario";
    if (item.tipo === "findeano") claseExtra = " regalo-findeano";
    if (item.tipo === "dorado") claseExtra = " regalo-dorado";

    puerta.className = "puerta-contenedor" + claseExtra;

    const idUnico = `${item.dia}-${item.mes}`;
    if (abiertas.includes(idUnico)) {
        puerta.classList.add("abierta");
    }

    const hoyNumero = hoy.getFullYear() * 10000 + (hoy.getMonth() + 1) * 100 + hoy.getDate();
    const puertaNumero = item.anio * 10000 + item.mes * 100 + item.dia;
    const disponible = MODO_PRUEBA || (hoyNumero >= puertaNumero);
    const nombreMes = item.mes === 12 ? "Diciembre" : "Enero";

    if (item.tipo) {
        puerta.innerHTML = `
            <div class="puerta-interior">
                <strong>✨ ¡Regalo abierto! ✨</strong>
                <span>Pulsa para volver a leerlo</span>
            </div>
            <div class="puerta-tapa">
                <div class="etiqueta-especial">
                    <div class="numero-dia">${item.dia} ${item.mes === 12 ? "DIC" : "ENE"}</div>
                    <div class="mes-texto"><strong>${item.etiquetaCaja}</strong> ${disponible ? "🔓" : "🔒"}</div>
                </div>
            </div>
        `;
    } else {
        puerta.innerHTML = `
            <div class="puerta-interior">
                <strong>${item.titulo}</strong>
                <span>Pulsa para leer</span>
            </div>
            <div class="puerta-tapa">
                <div class="numero-dia">${item.dia}</div>
                <div class="mes-texto">${nombreMes}</div>
                <div class="candado">${disponible ? "🔓" : "🔒"}</div>
            </div>
        `;
    }

    puerta.addEventListener("click", () => {
        if (!disponible) {
            puerta.classList.add("vibrar");
            mostrarToast(`🔒 ¡Aún es pronto! Se abre el ${item.dia} de ${nombreMes.toLowerCase()} ❤️`);
            setTimeout(() => puerta.classList.remove("vibrar"), 350);
            return;
        }

        puerta.classList.add("abierta");

        if (!abiertas.includes(idUnico)) {
            abiertas.push(idUnico);
            localStorage.setItem("puertasAbiertas24", JSON.stringify(abiertas));
        }

        lanzarConfeti(item.tipo);

        setTimeout(() => {
            abrirModal(item, nombreMes);
        }, 400);
    });

    contenedor.appendChild(puerta);
});

function abrirModal(item, nombreMes) {
    const tituloEl = document.getElementById("modal-titulo");
    const diaEl = document.getElementById("modal-dia");
    const mensajeEl = document.getElementById("modal-mensaje");

    if (diaEl) diaEl.innerText = `${item.dia} de ${nombreMes}`;
    if (tituloEl) tituloEl.innerText = item.titulo;

    if (mensajeEl) {
        mensajeEl.innerHTML = "";

        // 1. Si tiene FOTO
        if (item.foto) {
            const img = document.createElement("img");
            img.src = item.foto;
            img.className = "modal-foto";
            mensajeEl.appendChild(img);
        }

        // 2. Añade el TEXTO
        const textoDiv = document.createElement("div");
        textoDiv.innerText = item.mensaje || "";
        mensajeEl.appendChild(textoDiv);

        // 3. Si tiene CANCIÓN
        if (item.cancion) {
            if (item.cancion.startsWith("http")) {
                const enlace = document.createElement("a");
                enlace.href = item.cancion;
                enlace.target = "_blank";
                enlace.className = "btn-cancion";
                enlace.innerText = "🎵 Escuchar nuestra canción";
                mensajeEl.appendChild(enlace);
            } else {
                const audio = document.createElement("audio");
                audio.src = item.cancion;
                audio.controls = true;
                audio.id = "reproductor-modal";
                mensajeEl.appendChild(audio);
            }
        }
    }

    if (modalTarjeta) {
        if (item.tipo === "dorado") {
            modalTarjeta.classList.add("es-dorado");
        } else {
            modalTarjeta.classList.remove("es-dorado");
        }
    }

    if (modal) {
        modal.style.display = "flex";
    }
}

function cerrarModal() {
    const audio = document.getElementById("reproductor-modal");
    if (audio) audio.pause();
    if (modal) modal.style.display = "none";
}

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) cerrarModal();
    });
}

function mostrarToast(texto) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerText = texto;
    toast.classList.add("mostrar");
    setTimeout(() => toast.classList.remove("mostrar"), 3000);
}

function lanzarConfeti(tipo) {
    if (typeof confetti === "function") {
        const esEspecial = Boolean(tipo);
        confetti({
            particleCount: esEspecial ? 160 : 70,
            spread: esEspecial ? 100 : 60,
            origin: { y: 0.6 },
            colors: tipo === "dorado" 
                ? ['#FFD700', '#FFA500', '#FFF8DC', '#FF4D6D'] 
                : ['#ff4d6d', '#ff8fa3', '#fff0f3', '#ffd166']
        });
    }
}

