// Crear estrellas
// -----------------------
// CIELO ESTRELLADO REALISTA
// -----------------------

const stars = document.getElementById("stars");
const shootingStars = document.getElementById("shooting-stars");
const floatingHearts = document.getElementById("floating-hearts");
const escenaFinal1 = document.getElementById("escenaFinal1");
const escenaFinal2 = document.getElementById("escenaFinal2");
const escenaFinal3 = document.getElementById("escenaFinal3");
const estrellasFinales = document.getElementById("estrellasFinales");

for (let i = 0; i < 320; i++) {
    const star = document.createElement("div");

    star.classList.add("star");

    const probabilidad = Math.random();

    let size;

    if (probabilidad < 0.65) {
        size = Math.random() * 1.2 + 0.4;
        star.classList.add("profunda");
    } else if (probabilidad < 0.93) {
        size = Math.random() * 1.8 + 1;
        star.classList.add("media");
    } else {
        size = Math.random() * 2.4 + 2;
        star.classList.add("brillante");
    }

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration =
        Math.random() * 4 + 2 + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    stars.appendChild(star);
}

// Crear una estrella fugaz
function crearEstrellaFugaz() {
    const estrella = document.createElement("div");

    estrella.classList.add("estrella-fugaz");

    estrella.style.left =
        Math.random() * 70 + 30 + "%";

    estrella.style.top =
        Math.random() * 35 + 5 + "%";

    const escala = Math.random() * 0.5 + 0.75;

    estrella.style.transform =
        `rotate(-35deg) scale(${escala})`;

    shootingStars.appendChild(estrella);

    setTimeout(() => {
        estrella.remove();
    }, 1700);
}

// Crear estrellas fugaces en momentos aleatorios
function programarEstrellaFugaz() {
    const espera = Math.random() * 6500 + 3500;

    setTimeout(() => {
        crearEstrellaFugaz();
        programarEstrellaFugaz();
    }, espera);
}

programarEstrellaFugaz();

// Elementos principales
const boton = document.getElementById("startButton");
const portada = document.querySelector(".container");
const sorpresa = document.getElementById("sorpresa");
const mensajeSorpresa = document.getElementById("mensajeSorpresa");

// Texto con efecto de máquina de escribir
const texto = "Feliz cumpleaños, mi amor. Hoy quiero recordarte lo increíblemente importante que eres para mí. ❤️";

function escribirTexto(textoCompleto, elemento, velocidad = 55) {
    let posicion = 0;
    elemento.textContent = "";

    const intervalo = setInterval(() => {
        elemento.textContent += textoCompleto.charAt(posicion);
        posicion++;

        if (posicion >= textoCompleto.length) {
            clearInterval(intervalo);
        }
    }, velocidad);
}

// Comenzar la sorpresa
boton.addEventListener("click", () => {
    musicaFondo.volume = 0.35;
    musicaFondo.play();
    iniciarCorazones();

    portada.classList.add("desaparecer");

    setTimeout(() => {
        portada.style.display = "none";
        sorpresa.classList.remove("oculto");

        escribirTexto(texto, mensajeSorpresa);
    }, 1000);
});
// -----------------------
// GLOBOS INTERACTIVOS
// -----------------------

const botonGlobos = document.getElementById("verGlobos");
const zonaGlobos = document.getElementById("zonaGlobos");
const contenedorGlobos = document.getElementById("contenedorGlobos");
const mensajeGlobo = document.getElementById("mensajeGlobo");
const contadorGlobos = document.getElementById("contadorGlobos");

let globosReventados = 0;
const totalGlobos = 10;

const mensajesDeAmor = [
    "❤️ Te amo muchísimo, mi amor.",
    "💜 Gracias por llegar a mi vida.",
    "✨ Eres una persona increíblemente especial.",
    "🌹 Siempre elegiría encontrarte otra vez.",
    "🥰 Me haces muy feliz.",
    "💖 Eres mi lugar favorito.",
    "🌸 Gracias por cada momento que compartimos.",
    "🎂 Deseo que hoy seas inmensamente feliz.",
    "💌 Mi corazón siempre estará contigo.",
    "👑 Feliz cumpleaños, mi princesa."
];

const coloresGlobos = [
    "#ff4fa3",
    "#a855f7",
    "#ff6b81",
    "#f9a8d4",
    "#7c3aed",
    "#ec4899",
    "#fb7185",
    "#c084fc"
];

botonGlobos.addEventListener("click", () => {
    sorpresa.classList.add("oculto");
    zonaGlobos.classList.remove("oculto");

    crearGlobos();
});

function crearGlobos() {
    contenedorGlobos.innerHTML = "";

    for (let i = 0; i < totalGlobos; i++) {
        setTimeout(() => {
            crearUnGlobo(i);
        }, i * 350);
    }
}

function crearUnGlobo(numeroMensaje) {
    const globo = document.createElement("button");

    globo.classList.add("globo");
    globo.setAttribute("aria-label", "Reventar globo");

    const posicionHorizontal = Math.random() * 85;
    const duracion = Math.random() * 5 + 10;
    const color =
        coloresGlobos[Math.floor(Math.random() * coloresGlobos.length)];

    globo.style.left = posicionHorizontal + "%";
    globo.style.background = color;
    globo.style.animationDuration = duracion + "s";

    globo.addEventListener("click", () => {
        reventarGlobo(globo, numeroMensaje);
    });

    globo.addEventListener("animationend", () => {
        if (!globo.classList.contains("reventado")) {
            globo.style.bottom = "-170px";
            globo.style.animation = "none";

            setTimeout(() => {
                globo.style.animation =
                    `subirGlobo ${duracion}s linear forwards`;
            }, 20);
        }
    });

    contenedorGlobos.appendChild(globo);
}

function reventarGlobo(globo, numeroMensaje) {
    if (globo.classList.contains("reventado")) {
        return;
    }

    globo.classList.add("reventado");

    globosReventados++;

    contadorGlobos.textContent =
        `Mensajes descubiertos: ${globosReventados} de ${totalGlobos}`;

    mostrarMensajeGlobo(mensajesDeAmor[numeroMensaje]);

    setTimeout(() => {
        globo.remove();
    }, 350);

    if (globosReventados === totalGlobos) {
        setTimeout(() => {
            mostrarMensajeGlobo(
                "💌 Descubriste todos los mensajes. Todavía tengo algo más para ti..."
            );

            setTimeout(() => {
                abrirCarta.classList.remove("oculto");
            }, 2200);
        }, 500);
    }
}

function mostrarMensajeGlobo(mensaje) {
    mensajeGlobo.textContent = mensaje;
    mensajeGlobo.classList.remove("oculto");

    clearTimeout(mensajeGlobo.temporizador);

    mensajeGlobo.temporizador = setTimeout(() => {
        mensajeGlobo.classList.add("oculto");
    }, 2200);
}

function mostrarMensajeGlobo(mensaje) {
    mensajeGlobo.textContent = mensaje;
    mensajeGlobo.classList.remove("oculto");

    clearTimeout(mensajeGlobo.temporizador);

    mensajeGlobo.temporizador = setTimeout(() => {
        mensajeGlobo.classList.add("oculto");
    }, 2200);
}
// -----------------------
// CARTA ANIMADA
// -----------------------

const abrirCarta = document.getElementById("abrirCarta");
const seccionCarta = document.getElementById("seccionCarta");
const textoCarta = document.getElementById("textoCarta");
const verRecuerdos = document.getElementById("verRecuerdos");

const cartaDeCumpleanos =
`🎂💜 Feliz cumpleaños, My Love. 💜🎂

Hoy es uno de los días más importantes del año, porque nació la mujer que cambió mi vida por completo. ❤️

No sé cómo explicarlo, pero desde que llegaste todo se siente diferente. Los días tienen más sentido, las sonrisas son más sinceras y hasta los momentos más simples se vuelven inolvidables cuando los comparto contigo.

Me encanta que nuestra historia se haya construido de una forma tan única. Quién diría que todo empezó por chismear juntos 🤭🎮. Lo que comenzó como una simple conversación terminó convirtiéndose en el amor más bonito que he conocido.

Gracias por cada noche jugando conmigo, por todas las veces que nos hemos quedado despiertos hasta tarde, por cada partida donde rankeamos juntos, por cada Pal que capturamos, por todas las veces que nos emocionamos cuando conseguíamos algo difícil y hasta por esos momentos donde simplemente nos reíamos por cualquier tontería. Esos recuerdos, aunque parezcan pequeños, son de los más valiosos que tengo, porque siempre fueron contigo. 🥹💜

También hemos pasado por momentos complicados. Nos hemos sentido, nos hemos enojado, hemos tenido diferencias pero nunca dejamos que eso fuera más grande que el amor que nos tenemos. Siempre encontramos la forma de volver a nosotros, de hablar, de entendernos y de seguir caminando de la mano. Y eso me hace sentir que no importa lo que venga, siempre podremos con todo mientras estemos juntos. 🤍

Quiero que sepas que estoy inmensamente orgulloso de ti. De la mujer fuerte, inteligente, noble y maravillosa que eres. Admiro todo el esfuerzo que haces por cumplir tus sueños y nunca voy a dejar de apoyarte. Siempre estaré ahí para celebrar tus logros, para levantarte cuando lo necesites y para recordarte lo increíble que eres, incluso cuando tú no lo veas.

Mi deseo para este cumpleaños no es solo que seas feliz hoy, sino que cada año que pase podamos seguir creando recuerdos juntos. Quiero seguir jugando contigo, seguir riéndome contigo, seguir haciendo planes contigo, seguir soñando con nuestra boda, con nuestro hogar, con nuestra familia y con todas esas locuras que imaginamos. Quiero que algún día podamos mirar hacia atrás y decir: "Valió la pena cada paso que dimos juntos." 🏡💍👨‍👩‍👧

Gracias por existir, por elegirme todos los días y por permitirme formar parte de tu vida.

💜 Feliz cumpleaños, mi amor.

Te amo, Ann.
Te amo, Giovanna.
Te amo, Georgette.
Te amo, My Love.

Y si la vida me diera la oportunidad de volver a empezar mil veces, mil veces volvería a buscarte, volvería a chismear contigo y volvería a enamorarme de ti. ❤️

Nuestro camino siempre será el mismo.
Tú y yo, para siempre. ♾️💜`;

abrirCarta.addEventListener("click", () => {
    zonaGlobos.classList.add("oculto");
    seccionCarta.classList.remove("oculto");

    escribirCarta(cartaDeCumpleanos);
});

function escribirCarta(texto) {
    let posicion = 0;

    textoCarta.textContent = "";
    verRecuerdos.classList.add("oculto");

    const intervaloCarta = setInterval(() => {
        textoCarta.textContent += texto.charAt(posicion);
        posicion++;

        if (posicion >= texto.length) {
            clearInterval(intervaloCarta);

            setTimeout(() => {
                verRecuerdos.classList.remove("oculto");
            }, 700);
        }
    }, 25);
}

// -----------------------
// GALERÍA DE 4 IMÁGENES
// -----------------------

const seccionRecuerdos = document.getElementById("seccionRecuerdos");
const fotoRecuerdo = document.getElementById("fotoRecuerdo");
const fraseRecuerdo = document.getElementById("fraseRecuerdo");
const contadorRecuerdo = document.getElementById("contadorRecuerdo");
const anteriorRecuerdo = document.getElementById("anteriorRecuerdo");
const siguienteRecuerdo = document.getElementById("siguienteRecuerdo");

let recuerdoActual = 0;

const recuerdos = [
    {
        imagen: "img/foto1.png.png",
        frase:
            "Siempre imagino nuestra boda y como estaremos los dos nerviosos."
    },
    {
        imagen: "img/foto2.png.png",
        frase:
            "Yo sé que no será una sorpresa, pero para ti si así que fingiré estar sorprendido, ayayayyyy."
    },
    {
        imagen: "img/foto3.png.png",
        frase:
            "Sabes que serán dos y así las amaremos como nos amamos siempre desde el día que nos movimos el tapete."
    },
    {
        imagen: "img/foto4.png.png",
        frase:
            "Esa etapa será un horror porque no sabemos que personalidad será la dominante."
    }
];

verRecuerdos.addEventListener("click", () => {
    seccionCarta.classList.add("oculto");
    seccionRecuerdos.classList.remove("oculto");

    mostrarRecuerdo();
});

anteriorRecuerdo.addEventListener("click", () => {
    recuerdoActual--;

    if (recuerdoActual < 0) {
        recuerdoActual = recuerdos.length - 1;
    }

    mostrarRecuerdo();
});

siguienteRecuerdo.addEventListener("click", () => {
    recuerdoActual++;

    if (recuerdoActual >= recuerdos.length) {
        recuerdoActual = 0;
    }

    mostrarRecuerdo();
});

function mostrarRecuerdo() {
    const recuerdo = recuerdos[recuerdoActual];

    fotoRecuerdo.style.animation = "none";

    setTimeout(() => {
        fotoRecuerdo.src = recuerdo.imagen;
        fotoRecuerdo.alt = "Recuerdo " + (recuerdoActual + 1);
        fraseRecuerdo.textContent = recuerdo.frase;
        contadorRecuerdo.textContent =
            `${recuerdoActual + 1} de ${recuerdos.length}`;

        fotoRecuerdo.style.animation = "cambiarImagen 0.7s ease";
        actualizarBotonPastel();
    }, 30);
}
// -----------------------
// PASTEL INTERACTIVO
// -----------------------

const continuarPastel = document.getElementById("continuarPastel");
const seccionPastel = document.getElementById("seccionPastel");
const pastel = document.getElementById("pastel");
const soplarVelas = document.getElementById("soplarVelas");
const instruccionPastel = document.getElementById("instruccionPastel");
const confeti = document.getElementById("confeti");
const mensajeFinal = document.getElementById("mensajeFinal");
const fuegosArtificiales = document.getElementById("fuegosArtificiales");

let velasEncendidas = false;
let finalIniciado = false;

// Mostrar el botón del pastel únicamente en la cuarta imagen
function actualizarBotonPastel() {
    if (recuerdoActual === recuerdos.length - 1) {
        continuarPastel.classList.remove("oculto");
    } else {
        continuarPastel.classList.add("oculto");
    }
}

// Abrir la sección del pastel
continuarPastel.addEventListener("click", () => {
    seccionRecuerdos.classList.add("oculto");
    seccionPastel.classList.remove("oculto");
});

// Encender las velas al tocar el pastel
pastel.addEventListener("click", encenderVelas);

pastel.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        encenderVelas();
    }
});

function encenderVelas() {
    if (velasEncendidas) {
        return;
    }

    velasEncendidas = true;

    pastel.classList.add("encendido");
    pastel.classList.remove("velas-apagadas");

    instruccionPastel.textContent =
        "Ahora pide un deseo... cuando estés lista, apaga las velas. ❤️";

    soplarVelas.classList.remove("oculto");
}

// Apagar velas
soplarVelas.addEventListener("click", () => {
    if (!velasEncendidas || finalIniciado) {
        return;
    }

    finalIniciado = true;

    pastel.classList.remove("encendido");
    pastel.classList.add("velas-apagadas");

    soplarVelas.classList.add("oculto");

    instruccionPastel.textContent =
        "Espero que todos tus deseos se hagan realidad. ✨";

    crearConfeti();

    setTimeout(() => {
    seccionPastel.classList.add("oculto");
    mensajeFinal.classList.remove("oculto");

    iniciarFinalInolvidable();
    }, 3000);
});

// Crear confeti
function crearConfeti() {
    const coloresConfeti = [
        "#ff4fa3",
        "#ffd166",
        "#a855f7",
        "#ffffff",
        "#fb7185",
        "#60a5fa"
    ];

    for (let i = 0; i < 120; i++) {
        const pieza = document.createElement("div");

        pieza.classList.add("pieza-confeti");

        pieza.style.left = Math.random() * 100 + "%";
        pieza.style.background =
            coloresConfeti[
                Math.floor(Math.random() * coloresConfeti.length)
            ];

        pieza.style.animationDuration =
            Math.random() * 2.5 + 2.5 + "s";

        pieza.style.animationDelay =
            Math.random() * 1.2 + "s";

        pieza.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        confeti.appendChild(pieza);

        setTimeout(() => {
            pieza.remove();
        }, 6000);
    }
}

// Crear fuegos artificiales
function iniciarFuegosArtificiales() {
    crearExplosionFuego();

    const intervaloFuegos = setInterval(() => {
        crearExplosionFuego();
    }, 900);

    setTimeout(() => {
        clearInterval(intervaloFuegos);
    }, 12000);
}

function crearExplosionFuego() {
    const coloresFuego = [
        "#ff4fa3",
        "#ffd166",
        "#a855f7",
        "#60a5fa",
        "#ffffff",
        "#fb7185"
    ];

    const centroX = Math.random() * 80 + 10;
    const centroY = Math.random() * 55 + 10;
    const color =
        coloresFuego[
            Math.floor(Math.random() * coloresFuego.length)
        ];

    for (let i = 0; i < 26; i++) {
        const particula = document.createElement("div");

        particula.classList.add("particula-fuego");

        const angulo = (Math.PI * 2 * i) / 26;
        const distancia = Math.random() * 130 + 70;

        const movimientoX = Math.cos(angulo) * distancia;
        const movimientoY = Math.sin(angulo) * distancia;

        particula.style.left = centroX + "%";
        particula.style.top = centroY + "%";
        particula.style.background = color;

        particula.style.setProperty(
            "--movimiento-x",
            movimientoX + "px"
        );

        particula.style.setProperty(
            "--movimiento-y",
            movimientoY + "px"
        );

        fuegosArtificiales.appendChild(particula);

        setTimeout(() => {
            particula.remove();
        }, 1500);
    }
}
// -----------------------
// CORAZONES FLOTANTES
// -----------------------

const corazones = [
    "❤️",
    "💖",
    "💜",
    "💕"
];

function crearCorazon(){

    const corazon=document.createElement("div");

    corazon.classList.add("floating-heart");

    corazon.textContent=
        corazones[
            Math.floor(Math.random()*corazones.length)
        ];

    corazon.style.left=
        Math.random()*100+"%";

    corazon.style.fontSize=
        (22+Math.random()*20)+"px";

    corazon.style.animationDuration=
        (8+Math.random()*6)+"s";

    corazon.style.opacity=
        (.35+Math.random()*.45);

    floatingHearts.appendChild(corazon);

    setTimeout(()=>{

        corazon.remove();

    },15000);

}

let corazonesIniciados = false;

function iniciarCorazones() {
    if (corazonesIniciados) {
        return;
    }

    corazonesIniciados = true;

    crearCorazon();

    setInterval(() => {
        crearCorazon();
    }, 3500);
}

// =================================
// FINAL INOLVIDABLE
// =================================

function iniciarFinalInolvidable() {
    escenaFinal1.classList.remove("oculto");
    escenaFinal2.classList.add("oculto");
    escenaFinal3.classList.add("oculto");

    iniciarFuegosArtificiales();
    crearEstrellasFinales();
    bajarMusicaSuavemente(0.16, 5000);

    // Primer mensaje
    setTimeout(() => {
        escenaFinal1.classList.add("oculto");
        escenaFinal2.classList.remove("oculto");
    }, 7000);

    // Segundo mensaje
    setTimeout(() => {
        escenaFinal2.classList.add("oculto");
        escenaFinal3.classList.remove("oculto");

        crearExplosionFuego();
        bajarMusicaSuavemente(0.09, 6000);
    }, 15000);
}

// Bajar el volumen gradualmente sin detener la música
function bajarMusicaSuavemente(volumenFinal, duracion) {
    const volumenInicial = musicaFondo.volume;
    const pasos = 50;
    const intervaloTiempo = duracion / pasos;

    let pasoActual = 0;

    const intervaloVolumen = setInterval(() => {
        pasoActual++;

        const progreso = pasoActual / pasos;

        musicaFondo.volume =
            volumenInicial -
            (volumenInicial - volumenFinal) * progreso;

        if (pasoActual >= pasos) {
            musicaFondo.volume = volumenFinal;
            clearInterval(intervaloVolumen);
        }
    }, intervaloTiempo);
}

// Pequeñas estrellas subiendo durante el final
function crearEstrellasFinales() {
    const intervaloEstrellas = setInterval(() => {
        const estrella = document.createElement("div");

        estrella.classList.add("estrella-final");

        const tamano = Math.random() * 4 + 2;

        estrella.style.width = tamano + "px";
        estrella.style.height = tamano + "px";
        estrella.style.left = Math.random() * 100 + "%";
        estrella.style.bottom = "-15px";
        estrella.style.animationDuration =
            Math.random() * 5 + 6 + "s";

        estrellasFinales.appendChild(estrella);

        setTimeout(() => {
            estrella.remove();
        }, 12000);
    }, 500);

    setTimeout(() => {
        clearInterval(intervaloEstrellas);
    }, 30000);
}