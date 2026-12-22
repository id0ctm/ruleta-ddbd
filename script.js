// 🔹 MODO
let modoActual = "survivor";

// 🔹 DICCIONARIOS DE TRADUCCIÓN (Nombres con espacios y tildes)
const TRADUCCION_PERKS = {
    "ultimoenfrentamiento": "Último Enfrentamiento",
    "caidaequilibrada": "Caída Equilibrada",
    "demuestraloquevales": "Demuestra lo que Vales",
    "cuesteloquecueste": "Cueste lo que Cueste",
    "granadaaturdidora": "Granada Aturdidora",
    "voluntaddehierro": "Voluntad de Hierro",
    "postratamiento": "Postratamiento",
    "velocidadsilenciosa": "Velocidad Silenciosa",
    "minaexplosiva": "Mina Explosiva",
    "giroargumental": "Giro Argumental",
    "construccionduradera": "Construcción Duradera",
    "exitoarrollador": "Éxito Arrollador",
    "sistemadeespionaje": "Sistema de Espionaje",
    "instintodesaqueador": "Instinto de Saqueador",
    "autopreservacion": "Autopreservación",
    "conexionempatica": "Conexión Empática",
    "escalofrios": "Escalofríos",
    "liberacion": "Liberación",
    "luchadepoderes": "Lucha de Poderes",
    "cincopasosadelante": "Cinco Pasos Adelante",
    "estadodeflujo": "Estado de Flujo",
    "adrenalina": "Adrenalina",
    "agilidad": "Agilidad",
    "alerta": "Alerta",
    "autodidacta": "Autodidacta",
    "bailaconmigo": "Baila Conmigo",
    "camaraderia": "Camaradería",
    "dejavu": "Deja Vu",
    "distraccion": "Distracción",
    "dramaturgia": "Dramaturgia",
    "elegancia": "Elegancia",
    "engaño": "Engaño",
    "fajador": "Fajador",
    "fijacion": "Fijación",
    "fuerzainterior": "Fuerza Interior",
    "defrente": "De Frente",
    "golpedecisivo": "Golpe Decisivo",
    "inquebrantable": "Inquebrantable",
    "nosvemos": "Nos Vemos",
    "oportunidades": "Oportunidades",
    "pasion": "Pasión",
    "resiliencia": "Resiliencia",
    "resurgimiento": "Resurgimiento",
    "serenidad": "Serenidad",
    "tenacidad": "Tenacidad",
    "viarapida": "Vía Rápida",
    "vigilia": "Vigilia",
    "despierta": "Despierta"
};

const TRADUCCION_KILLERS = {
    "ghostface": "Ghost Face",
    "deathslinger": "El Arponero",
    "executioner": "El Ejecutador",
    "mastermind": "La Mente Maestra",
    "unknown": "Lo Desconocido",
    "trapper": "El Trampero",
    "wraith": "El Espectro",
    "hillbilly": "Hillbilly",
    "nurse": "La Enfermera",
    "shape": "La Forma",
    "hag": "La Bruja",
    "doctor": "El Doctor",
    "huntress": "La Cazadora",
    "cannibal": "El Cannibal",
    "nightmare": "La Pesadilla",
    "pig": "La Cerda",
    "clown": "El Payaso",
    "spirit": "La Espiritu",
    "legion": "Legion",
    "plague": "La Plaga",
    "demogorgon": "El Demogorgon",
    "oni": "El Oni",
    "blight": "El Deterioro",
    "twins": "Los Gemelos",
    "trickster": "El Trickster",
    "nemesis": "Nemesis",
    "artist": "La Artista",
    "onryo": "Onryo",
    "dredge": "The Dredge",
    "knight": "El Caballero",
    "springtrap": "El Animatronico",
    "chucky": "El Chico Bueno",
    "dracula": "El Señor Oscuro",
    "ghoul": "El Ghoul",
    "cenobite": "El Cenobita",
    "first": "Uno",
    "houndmaster": "La Señora de Los Sabuesos",
    "judgement": "El Juicio",
    "krasue": "La Krasue",
    "singularity": "Singularidad",
    "skullmerchant": "La Comerciante de Calaveras",
    "slasher": "El Acuchillador",
    "terrifier": "El Aterrador",
    "vecna": "El Liche",
    "xenomorph": "El Xenomorfo"
    "dredge": "La Plaga"
};

// 🔹 KILLERS
const MIS_KILLERS = [
    "trapper","wraith","hillbilly","nurse","shape",
    "hag","doctor","huntress","cannibal","nightmare",
    "pig","clown","spirit","legion","plague",
    "ghostface","demogorgon","oni","deathslinger",
    "executioner","blight","twins","trickster",
    "nemesis","artist","onryo", "dredge"
    "dredge","mastermind","knight","springtrap",
    "chucky","dracula","unknown","ghoul", "cenobite",
    "first", "houndmaster", "judgement", "krasue",
    "singularity", "skullmerchant", "slasher",
    "terrifier", "vecna", "xenomorph"
];

// 🔹 PERKS ORIGINALES (las que tienen imagen en la carpeta perks)
const MIS_PERKS = [
    "tenacidad", "resiliencia", "caidaequilibrada", "fajador", "adrenalina",
    "cuesteloquecueste", "dejavu", "distraccion", "oportunidades", "granadaaturdidora",
    "voluntaddehierro", "esprint", "alerta", "demuestraloquevales", "postratamiento",
    "autodidacta", "bailaconmigo", "fijacion", "serenidad", "fuerzainterior",
    "defrente", "golpedecisivo", "velocidadsilenciosa", "minaexplosiva", "giroargumental",
    "inquebrantable", "construccionduradera", "dramaturgia", "exitoarrollador", "agilidad",
    "engaño", "resurgimiento", "despierta", "viarapida", "sistemadeespionaje",
    "vigilia", "instintodesaqueador", "autopreservacion", "camaraderia", "conexionempatica",
    "escalofrios", "liberacion", "luchadepoderes", "nosvemos", "pasion", "elegancia", "cincopasosadelante",
    "estadodeflujo", "ultimoenfrentamiento",
    // Dwight Fairfield
    "vinculo", "lider",
    // Claudette Morel
    "empatia", "conocimientosdebotanica", "autocuracion",
    // Jake Park
    "espiritucalmado", "sabotear",
    // Nea Karlsson
    "evasionurbana", "delacalle",
    // Bill Overbeck
    "abandonadoatusuerte", "tiempoprestado",
    // Laurie Strode
    "soloquedoyo", "objetodeobsesion",
    // Ace Visconti
    "amanodescubierta", "subirlasapuestas", "asdelamanga",
    // Feng Min
    "periciatecnica",
    // David King
    "vamosavivirparasiempre", "medaigual",
    // Quentin Smith
    "farmacia",
    // David Tapp
    "corazonada", "bajovigilancia",
    // Kate Denson
    "arrebato",
    // Jeff Johansen
    "ruptura", "distorsion",
    // Jane Romero
    "solidaridad",
    // Ash Williams
    "sujetate", "eltempledelhombre",
    // Nancy Wheeler
    "mejorjuntos",
    // Steve Harrington
    "niñero", "segundoaliento",
    // Yui Kimura
    "golpedesuerte", "fuga",
    // Cheryl Mason
    "defensadelalma", "pactodesangre", "alianzareprimida",
    // Felix Richter
    "visionario", "medidasdesesperadas",
    // Élodie Rakoto
    "detallista",
    // Jill Valentine
    "contramedida",
    // Leon S. Kennedy
    "aguanteeldolor", "espiritudenovato",
    // Mikaela Reid
    "clarividencia", "bendicioncirculodecuracion", "bendicionpasodelassombras",
    // Yoichi Asakawa
    "consejosdepapa", "bendicionteoriaoscura",
    // Haddie Kaur
    "enfoqueinterno", "manifiestoresidual",
    // Ada Wong
    "curacionreactiva", "perfilbajo",
    // Rebecca Chambers
    "mejorquenuevo", "consuelo", "hiperconcentracion",
    // Nicolas Cage
    "compañerodeescena",
    // Sable Ward
    "invocacionarañastejedoras", "fortalezaenlassombras", "malicia",
    // Lara Croft
    "endurecida", "especialista",
    // Trevor Belmont
    "ojosdebelmont", "exultacion", "momentodegloria",
    // Rick Grimes
    "ingenioapocaliptico", "venpormi", "trabajoenequipoentereza",
    // Michonne Grimes
    "conviccion", "trabajoenequipolanzamiento",
    // Dustin Henderson
    "trabajoenequipocircuitocompleto", "cambiodeplanes", "badabadabum",
    // Once
    "percepcionextrasensorial", "tevemos", "trabajoenequipotonogentil",
    // Kwon Tae-Young
    "unlugarparanosotros"
];

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// 🔹 ESTADO DE CADA PESTAÑA (se conserva al cambiar de modo)
// Cada pestaña guarda su lista mezclada, sus cartas ya dibujadas y cuáles están iluminadas.
const pestanas = {
    survivor: { lista: [], seleccionadas: new Set(), cartas: [] },
    killer:   { lista: [], seleccionadas: new Set(), cartas: [] }
};
let ruletaEnCurso = false; // true mientras una ruleta gira, en cualquier pestaña

// 🔹 CAMBIAR MODO
function cambiarModo(modo) {
    modoActual = modo;
    document.getElementById('resultado').className = 'resultado-oculto';

    // Marcar la pestaña activa
    document.querySelectorAll('.selector-modo button').forEach(b => b.classList.remove('modo-activo'));
    const ids = { survivor: 'btnModoSurvivor', killer: 'btnModoKiller', build: 'btnModoBuild' };
    const btnActivo = document.getElementById(ids[modo]);
    if (btnActivo) btnActivo.classList.add('modo-activo');

    const esBuild = modo === 'build';
    document.getElementById('mosaico').style.display = esBuild ? 'none' : 'flex';
    document.getElementById('panelBuild').style.display = esBuild ? 'flex' : 'none';
    document.getElementById('btnGirar').style.display = esBuild ? 'none' : '';
    document.getElementById('btnReiniciar').style.display = esBuild ? 'none' : '';
    document.querySelector('button[onclick="mezclarPerks()"]').style.display = esBuild ? 'none' : '';

    // GIRAR sigue apagado si hay una ruleta girando en otra pestaña
    document.getElementById('btnGirar').disabled = ruletaEnCurso;

    if (esBuild) {
        document.getElementById('buildContenedor').innerHTML = '';
    } else {
        mostrarPestana(modo);
    }

    dibujarHistorial();
}

// Pone en pantalla las cartas de esa pestaña (las mismas de siempre, aunque sigan girando)
function mostrarPestana(modo) {
    const p = pestanas[modo];
    if (p.cartas.length === 0) crearCartas(modo); // primera vez: mezcla y crea
    document.getElementById('mosaico').replaceChildren(...p.cartas);

    // La primera vez que entras sin selección guardada, pregunta qué tienes
    if (seleccion[modo] === null && !yaPreguntado[modo]) {
        yaPreguntado[modo] = true;
        abrirPanelSeleccion(modo);
    }
}

// Mezcla una lista nueva y crea las cartas de esa pestaña
function crearCartas(modo) {
    const p = pestanas[modo];
    const lista = modo === "survivor" ? perksDisponibles() : killersDisponibles();
    const carpeta = modo === "survivor" ? "perks" : "killers";
    const diccionario = modo === "survivor" ? TRADUCCION_PERKS : TRADUCCION_KILLERS;

    p.lista = [...lista].sort(() => Math.random() - 0.5);
    p.seleccionadas.clear();

    p.cartas = p.lista.map((nombre, index) => {
        const div = document.createElement('div');
        div.className = 'perk-card';
        div.id = `perk-${modo}-${index}`;
        div.style.backgroundImage = `url('${carpeta}/${nombre}.png')`;
        div.dataset.nombre = diccionario[nombre] || nombre;
        return div;
    });
}

// 🔹 VOLUMEN Y AUDIO
const musicaFondo = document.getElementById('musicaFondo');
const risaAudio = new Audio('risa.mp3');
risaAudio.loop = false;

const volumenSlider = document.getElementById('volumenControl');

// Los efectos (tic y sonido de éxito) pasan por un control maestro
const masterGain = audioCtx.createGain();
masterGain.connect(audioCtx.destination);

const FACTOR_EFECTOS = 10; // con el slider en 0.1 los efectos suenan como antes
let silenciadoPorPestana = false;

function volumenActual() {
    return volumenSlider ? parseFloat(volumenSlider.value) : 0.1;
}

function aplicarVolumen() {
    const vol = silenciadoPorPestana ? 0 : volumenActual();
    if (musicaFondo) musicaFondo.volume = vol;
    risaAudio.volume = vol * 0.2;
    masterGain.gain.value = vol * FACTOR_EFECTOS;
}

// Relleno del slider y estado "en mínimo"
function actualizarSlider() {
    if (!volumenSlider) return;
    const min = parseFloat(volumenSlider.min);
    const max = parseFloat(volumenSlider.max);
    const p = (parseFloat(volumenSlider.value) - min) / (max - min);
    volumenSlider.style.setProperty('--p', p);
    volumenSlider.classList.toggle('en-minimo', p === 0);
}

if (volumenSlider) {
    volumenSlider.addEventListener('input', () => {
        actualizarSlider();
        aplicarVolumen();
    });
    actualizarSlider();
}
aplicarVolumen();

// Silencio al salir de la pestaña o de la ventana del navegador
function silenciarPestana(silenciar) {
    silenciadoPorPestana = silenciar;
    aplicarVolumen();
}
document.addEventListener('visibilitychange', () => silenciarPestana(document.hidden));
window.addEventListener('blur', () => silenciarPestana(true));
window.addEventListener('focus', () => silenciarPestana(document.hidden));

// 🔹 MÚSICA
function reproducirMusica() {
    if (musicaFondo && musicaFondo.paused) {
        musicaFondo.loop = true;
        aplicarVolumen();
        musicaFondo.play().catch(error => {
            console.log("Bloqueo de audio:", error);
        });
    }
}

// 🔹 SONIDOS
function playTickSound() {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
}

function playSuccessSound() {
    const notas = [440, 554, 659];
    notas.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + (i * 0.1));
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime + (i * 0.1));
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + (i * 0.1) + 0.5);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(audioCtx.currentTime + (i * 0.1));
        osc.stop(audioCtx.currentTime + (i * 0.1) + 0.5);
    });
}

// 🔹 INICIA LA RULETA
function iniciarRuletaAleatoria() {
    if (ruletaEnCurso) return;

    // La ruleta se acuerda de en qué pestaña empezó, aunque después cambies de modo
    const modo = modoActual;
    const p = pestanas[modo];
    if (!p || p.cartas.length === 0) return;

    ruletaEnCurso = true;

    document.getElementById('mosaico').classList.add('ruleta-activa');
    reproducirMusica();
    risaAudio.currentTime = 0;
    risaAudio.play();

    if (audioCtx.state === 'suspended') audioCtx.resume();

    const cards = p.cartas;
    const btn = document.getElementById('btnGirar');
    let tiempoInput = parseFloat(document.getElementById('inputTiempo').value);
    const tiempoTotal = (isNaN(tiempoInput) || tiempoInput <= 0 ? 3 : tiempoInput) * 1000;

    document.getElementById('resultado').className = 'resultado-oculto';
    btn.disabled = true;

    // ===== AJUSTES DEL SUSPENSO =====
    const RETRASO_INICIAL = 60;         // ms entre cartas al empezar
    const RETRASO_FINAL = 800;          // ms entre cartas al final (más alto = frena más)
    const PAUSA_AMAGUE = 1500;          // ms que se queda en la carta falsa
    const PAUSA_ANTES_RESULTADO = 700;  // ms entre el salto final y el cartel
    // =================================

    // 1) Precalcular los saltos: cada vez más espaciados
    const tiempos = [];
    let t = 0;
    while (t < tiempoTotal) {
        tiempos.push(t);
        const progreso = Math.min(t / tiempoTotal, 1);
        const retraso = RETRASO_INICIAL + (RETRASO_FINAL - RETRASO_INICIAL) * Math.pow(progreso, 3);
        t += retraso;
    }

    let ultimaCardIdx = -1;
    let paso = 0;
    const inicio = Date.now();

    function elegirOtra(excluir) {
        let idx;
        do {
            idx = Math.floor(Math.random() * cards.length);
        } while (idx === excluir && cards.length > 1);
        return idx;
    }

    function iluminar(idx) {
        if (ultimaCardIdx !== -1 && !p.seleccionadas.has(ultimaCardIdx)) {
            cards[ultimaCardIdx].classList.remove('activa');
        }
        cards[idx].classList.add('activa');
        playTickSound();
        ultimaCardIdx = idx;
    }

    function terminar(idxFinal) {
        if (p.seleccionadas.has(idxFinal)) {
            p.seleccionadas.delete(idxFinal);
            cards[idxFinal].classList.remove('activa');
        } else {
            p.seleccionadas.add(idxFinal);
            cards[idxFinal].classList.add('activa');
        }

        finalizarRuleta(idxFinal, modo, p.lista);
        document.getElementById('mosaico').classList.remove('ruleta-activa');
        risaAudio.pause();
        risaAudio.currentTime = 0;
        playSuccessSound();
        ruletaEnCurso = false;
        btn.disabled = false;
    }

    // 2) Ejecutar los saltos según el plan
    function siguientePaso() {
        const idx = elegirOtra(ultimaCardIdx);
        iluminar(idx);

        if (paso >= tiempos.length - 1) {
            // AMAGUE: se queda en esta carta como si fuera la ganadora...
            setTimeout(() => {
                // ...y salta a la verdadera
                const ganador = elegirOtra(ultimaCardIdx);
                iluminar(ganador);
                setTimeout(() => terminar(ganador), PAUSA_ANTES_RESULTADO);
            }, PAUSA_AMAGUE);
            return;
        }

        paso++;
        const espera = Math.max(tiempos[paso] - (Date.now() - inicio), 0);
        setTimeout(siguientePaso, espera);
    }

    siguientePaso();
}

// 🔹 FINALIZAR RULETA (con los datos de la pestaña donde se hizo el sorteo)
function finalizarRuleta(idx, modo, lista) {
    const nombreOriginal = lista[idx];
    const carpeta = modo === "survivor" ? "perks" : "killers";
    const diccionario = modo === "survivor" ? TRADUCCION_PERKS : TRADUCCION_KILLERS;

    const nombreMostrar = diccionario[nombreOriginal] || nombreOriginal;
    agregarAlHistorial(nombreOriginal, carpeta, diccionario, modo);

    document.getElementById('nombreGanador').innerText = nombreMostrar.toUpperCase();
    document.getElementById('contenedorImagenGanadora').style.backgroundImage =
        `url('${carpeta}/${nombreOriginal}.png')`;

    document.getElementById('resultado').className = 'resultado-visible';

    limpiarCantidadPerks();
    if (modo === "killer") {
        ruletaCantidadPerksKiller();
    }
}

function cerrarResultado() {
    document.getElementById('resultado').className = 'resultado-oculto';
}

// 🔹 REINICIAR / MEZCLAR (solo afectan a la pestaña actual y no funcionan mientras gira)
function reiniciarBuild() {
    if (ruletaEnCurso) return;
    const p = pestanas[modoActual];
    if (!p) return;

    p.seleccionadas.clear();
    p.cartas.forEach(c => c.classList.remove('activa'));
    risaAudio.pause();
    risaAudio.currentTime = 0;
    document.getElementById('btnGirar').disabled = false;
}

function mezclarPerks() {
    if (ruletaEnCurso) return;
    const p = pestanas[modoActual];
    if (!p) return;

    crearCartas(modoActual);
    document.getElementById('mosaico').replaceChildren(...p.cartas);
}

// 🔹 CANTIDAD DE PERKS DEL KILLER (aparte del nombre)
let tokenCantidad = 0;

function limpiarCantidadPerks() {
    tokenCantidad++;
    const cont = document.getElementById('cantidadPerks');
    if (cont) {
        cont.textContent = '';
        cont.classList.remove('final');
    }
}

function ruletaCantidadPerksKiller() {
    const opciones = ["0 PERKS", "1 PERK", "2 PERKS", "3 PERKS", "4 PERKS"];
    const cont = document.getElementById('cantidadPerks');
    if (!cont) return;

    limpiarCantidadPerks();
    const miToken = tokenCantidad;
    const tiempoTotal = 2000;
    let inicio = 0;
    let ultimo = -1;

    function animar() {
        if (miToken !== tokenCantidad) return;

        let idx;
        do {
            idx = Math.floor(Math.random() * opciones.length);
        } while (idx === ultimo);
        ultimo = idx;
        cont.textContent = opciones[idx];

        const transcurrido = Date.now() - inicio;
        if (transcurrido < tiempoTotal) {
            // Cada vez más lento, como la ruleta principal
            setTimeout(animar, 70 + (transcurrido / tiempoTotal) * 200);
        } else {
            cont.classList.add('final');
        }
    }

    setTimeout(() => {
        if (miToken !== tokenCantidad) return;
        inicio = Date.now();
        animar();
    }, 800);
}

// 🔹 HISTORIAL (uno por pestaña)
const historiales = { survivor: [], killer: [], build: [] };
const MAX_HISTORIAL = { survivor: 10, killer: 10, build: 12 };
const SUBTITULOS_HISTORIAL = { survivor: 'Survivors', killer: 'Killers', build: 'Builds' };

function agregarAlHistorial(nombreOriginal, carpeta, diccionario, modo = modoActual) {
    registrarResultado(nombreOriginal, carpeta, modo);
    const lista = historiales[modo];
    lista.unshift({
        nombre: diccionario[nombreOriginal] || nombreOriginal,
        imagen: `${carpeta}/${nombreOriginal}.png`
    });
    if (lista.length > MAX_HISTORIAL[modo]) lista.pop();
    if (modo === modoActual) dibujarHistorial();
}

function dibujarHistorial() {
    const cont = document.getElementById('historial');
    if (!cont) return;

    const titulo = document.querySelector('.columna-historial h3');
    if (titulo) {
        titulo.innerHTML = `Historial<br><small style="font-size:12px;color:#aaa;letter-spacing:3px;">${SUBTITULOS_HISTORIAL[modoActual]}</small>`;
    }

    cont.innerHTML = '';
    const lista = historiales[modoActual];

    if (lista.length === 0) {
        cont.innerHTML = '<div class="historial-vacio">Aún no hay resultados</div>';
        return;
    }

    lista.forEach(item => {
        const div = document.createElement('div');
        div.className = 'historial-item';

        const img = document.createElement('div');
        img.className = 'mini-imagen';
        img.style.backgroundImage = `url('${item.imagen}')`;

        const nombre = document.createElement('div');
        nombre.className = 'mini-nombre';
        nombre.textContent = item.nombre;

        div.appendChild(img);
        div.appendChild(nombre);
        cont.appendChild(div);
    });
}

function limpiarHistorial() {
    historiales[modoActual] = [];
    dibujarHistorial();
}

// 🔹 BUILD AUTOMÁTICO (4 perks al azar, solo de las que marcaste)
function sacarBuildAuto() {
    const cont = document.getElementById('buildContenedor');
    cont.innerHTML = '';

    const elegidas = perksDisponibles().sort(() => Math.random() - 0.5).slice(0, 4);

    elegidas.forEach((nombre, i) => {
        const div = document.createElement('div');
        div.className = 'build-perk';
        div.style.animationDelay = `${i * 0.15}s`;

        const img = document.createElement('div');
        img.className = 'build-imagen';
        img.style.backgroundImage = `url('perks/${nombre}.png')`;

        const label = document.createElement('div');
        label.className = 'build-nombre';
        label.textContent = TRADUCCION_PERKS[nombre] || nombre;

        div.appendChild(img);
        div.appendChild(label);
        cont.appendChild(div);

        agregarAlHistorial(nombre, 'perks', TRADUCCION_PERKS);
    });

    registrarBuild();
    playSuccessSound();
}

// 🔹 SURVIVORS Y SUS PERKS (los que tienes, con los nombres tal como salen en el juego)
const SURVIVORS = {
    "Dwight Fairfield": ["Vínculo", "Demuestra lo que vales", "Líder"],
    "Meg Thomas": ["Velocidad silenciosa", "Esprint", "Adrenalina"],
    "Claudette Morel": ["Empatía", "Conocimientos de botánica", "Autocuración"],
    "Jake Park": ["Voluntad de hierro", "Espíritu calmado", "Sabotear"],
    "Nea Karlsson": ["Caída equilibrada", "Evasión urbana", "De la calle"],
    "Bill Overbeck": ["Abandonado a tu suerte", "Tiempo prestado", "Inquebrantable"],
    "Laurie Strode": ["Solo quedo yo", "Objeto de obsesión", "Golpe decisivo"],
    "Ace Visconti": ["A mano descubierta", "Subir las apuestas", "As de la manga"],
    "Feng Min": ["Pericia técnica", "Agilidad", "Alerta"],
    "David King": ["Vamos a vivir para siempre", "Fajador", "Me da igual"],
    "Quentin Smith": ["¡Despierta!", "Farmacia", "Vigilia"],
    "David Tapp": ["Tenacidad", "Corazonada", "Bajo vigilancia"],
    "Kate Denson": ["Baila conmigo", "Oportunidades", "Arrebato"],
    "Adam Francis": ["Distracción", "Liberación", "Autodidacta"],
    "Jeff Johansen": ["Ruptura", "Postratamiento", "Distorsión"],
    "Jane Romero": ["Solidaridad", "Serenidad", "De frente"],
    "Ash Williams": ["Nos vemos", "Sujétate", "El temple del hombre"],
    "Nancy Wheeler": ["Mejor juntos", "Fuerza interior", "Fijación"],
    "Steve Harrington": ["Niñero", "Camaradería", "Segundo aliento"],
    "Yui Kimura": ["Golpe de suerte", "Por cualquier medio", "Fuga"],
    "Cheryl Mason": ["Defensa del alma", "Pacto de sangre", "Alianza reprimida"],
    "Felix Richter": ["Visionario", "Medidas desesperadas", "Diseñado para durar"],
    "Élodie Rakoto": ["Detallista", "Engaño", "Lucha de poderes"],
    "Yun-Jin Lee": ["Vía rápida", "Éxito arrollador", "Autopreservación"],
    "Jill Valentine": ["Contramedida", "Resurgimiento", "Mina cegadora"],
    "Leon S. Kennedy": ["Aguante el dolor", "Granada aturdidora", "Espíritu de novato"],
    "Mikaela Reid": ["Clarividencia", "Bendición: Círculo de curación", "Bendición: Paso de las sombras"],
    "Yoichi Asakawa": ["Consejos de papá", "Conexión empática", "Bendición: Teoría oscura"],
    "Haddie Kaur": ["Enfoque interno", "Manifiesto residual", "Demasiado entusiasta"],
    "Ada Wong": ["Sistema de espionaje", "Curación reactiva", "Perfil bajo"],
    "Rebecca Chambers": ["Mejor que nuevo", "Consuelo", "Hiperconcentración"],
    "Nicolas Cage": ["Dramaturgia", "Compañero de escena", "Giro argumental"],
    "Sable Ward": ["Invocación: Arañas tejedoras", "Fortaleza en las sombras", "Malicia"],
    "Lara Croft": ["Elegancia", "Endurecida", "Especialista"],
    "Trevor Belmont": ["Ojos de Belmont", "Exultación", "Momento de gloria"],
    "Rick Grimes": ["Ingenio apocalíptico", "¡Ven por mí!", "Trabajo en equipo: Entereza"],
    "Michonne Grimes": ["Convicción", "Último enfrentamiento", "Trabajo en equipo: Lanzamiento"],
    "Dustin Henderson": ["Trabajo en equipo: Circuito completo", "Cambio de planes", "Bada bada bum"],
    "Once": ["Percepción extrasensorial", "Te vemos", "Trabajo en equipo: Tono gentil"],
    "Kwon Tae-Young": ["Estado de flujo", "Un lugar para nosotros", "Cinco movimientos adelante"],
    "Sienna Shaw": ["Furia de la valquiria", "Trauma compartido", "El mejor regalo del mundo"]
};

// Perks que ya tenías con imagen bajo otro nombre (nombre normalizado → nombre de archivo existente)
const ALIAS_PERKS = {
    "minacegadora": "minaexplosiva",
    "diseñadoparadurar": "construccionduradera",
    "cincomovimientosadelante": "cincopasosadelante",
    "porcualquiermedio": "cuesteloquecueste",
    "demasiadoentusiasta": "pasion"
};

// "Vía rápida" → "viarapida" (sin tildes, espacios ni signos; la ñ se mantiene)
function normalizarNombre(nombre) {
    return nombre
        .toLowerCase()
        .replace(/ñ/g, '§')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/§/g, 'ñ')
        .replace(/[^a-zñ0-9]/g, '');
}

// Catálogo con los ids (nombres de archivo) ya calculados
const CATALOGO = Object.entries(SURVIVORS).map(([survivor, perks]) => ({
    survivor,
    perks: perks.map(nombre => {
        const limpio = normalizarNombre(nombre);
        const id = ALIAS_PERKS[limpio] || limpio;
        // Las perks nuevas toman su nombre del catálogo; los alias también
        if (!TRADUCCION_PERKS[id] || ALIAS_PERKS[limpio]) TRADUCCION_PERKS[id] = nombre;
        return { id, nombre };
    })
}));

// Perks generales: tienen imagen pero no pertenecen a ningún survivor
const PERKS_EN_CATALOGO = new Set(CATALOGO.flatMap(s => s.perks.map(p => p.id)));
const PERKS_GENERALES = MIS_PERKS.filter(id => !PERKS_EN_CATALOGO.has(id));

// 🔹 DESCRIPCIONES DE LAS PERKS (resumen en español; pueden cambiar con los parches del juego)
const DESCRIPCIONES_PERKS = {
    // Dwight Fairfield
    "vinculo": "Muestras las auras de los demás supervivientes que estén cerca de ti.",
    "demuestraloquevales": "Reparas generadores más rápido por cada compañero que tengas a tu lado, y ellos también reciben el efecto.",
    "lider": "Los compañeros que estén cerca de ti actúan más rápido al curar, descolgar, abrir puertas, sabotear, limpiar tótems y abrir cofres.",

    // Meg Thomas
    "velocidadsilenciosa": "Saltar ventanas o pallets con carrera, o entrar y salir de armarios, no hace ruido ni avisa al asesino (con enfriamiento).",
    "esprint": "Al empezar a correr recibes una ráfaga de velocidad de dos segundos. Luego quedas agotado.",
    "adrenalina": "Cuando se activan las puertas de salida te cura un estado de salud y te da un impulso de velocidad. Después quedas agotado.",

    // Claudette Morel
    "empatia": "Ves las auras de los supervivientes heridos o moribundos, incluso desde muy lejos.",
    "conocimientosdebotanica": "Aumenta tu velocidad al curar.",
    "autocuracion": "Te permite curarte a ti mismo sin botiquín, a una velocidad menor que la normal.",

    // Jake Park
    "voluntaddehierro": "Estando herido, tus gruñidos de dolor suenan mucho más bajo (en el nivel máximo, no suenan).",
    "espiritucalmado": "Los cuervos no se espantan cerca de ti y no gritas. Abrir cofres y limpiar o bendecir tótems hace menos ruido y es más rápido.",
    "sabotear": "Cuando el asesino carga a alguien, ves los ganchos cercanos a ese punto. Además puedes sabotear ganchos sin caja de herramientas (con enfriamiento).",

    // Nea Karlsson
    "caidaequilibrada": "Al caer desde una altura no haces ruido, te aturdes mucho menos al aterrizar y ganas un impulso de velocidad. Luego quedas agotado.",
    "evasionurbana": "Te mueves mucho más rápido cuando vas agachado.",
    "delacalle": "Los objetos con carga que saques de cofres traen más carga. Cuando se te agota el objeto por primera vez, ves el aura del asesino unos segundos.",

    // Bill Overbeck
    "abandonadoatusuerte": "Cuando eres el último superviviente, ves el aura de la trampilla si estás dentro de cierta distancia.",
    "tiempoprestado": "Al descolgar a un compañero, recibe más tiempo de resistencia y de velocidad.",
    "inquebrantable": "Si el asesino te deja moribundo, te recuperas más rápido y puedes levantarte tú solo, una vez por partida.",

    // Laurie Strode
    "soloquedoyo": "Ganas fichas al reparar o al ser colgado: los demás abren las puertas más rápido y, si quedas último, puedes abrir la trampilla sin llave y ocultar tu aura. También te hace más probable ser la obsesión.",
    "objetodeobsesion": "Cuando el asesino lee tu aura, tú ves la suya y actúas más rápido al reparar, curar y limpiar. Si eres su obsesión, tu aura se revela cada cierto tiempo.",
    "golpedecisivo": "Tras ser descolgado, durante un rato puedes acertar una prueba de habilidad al ser cargado para apuñalar y aturdir al asesino y escapar. Te conviertes en la nueva obsesión.",

    // Ace Visconti
    "amanodescubierta": "Aumenta el alcance de todas las habilidades de ver auras, las tuyas y las de tus compañeros.",
    "subirlasapuestas": "Permite intentar autodescolgarse en la primera etapa del gancho y, por cada superviviente que siga en la partida, sube la suerte de todos para lograrlo.",
    "asdelamanga": "Los objetos que saques de cofres traen complementos, y los complementos de tu objeto no se gastan al escapar.",

    // Feng Min
    "periciatecnica": "Al reparar generadores haces menos ruido y evitas la explosión y su aviso, a cambio de una penalización mayor si fallas una prueba.",
    "agilidad": "Al saltar con carrera una ventana o un pallet ganas un impulso de velocidad. Luego quedas agotado.",
    "alerta": "Cuando el asesino rompe o daña algo, ves su aura unos segundos.",

    // David King
    "vamosavivirparasiempre": "Curas mucho más rápido a un compañero moribundo y, al levantarlo, recibe resistencia unos segundos (con enfriamiento).",
    "fajador": "Tras ser descolgado, estando herido y corriendo puedes usar la habilidad para recibir resistencia un instante y aguantar un golpe. Luego quedas agotado.",
    "medaigual": "Quedas siempre roto (no puedes curarte), pero no dejas sangre, no gruñes de dolor y puedes recuperarte solo del suelo, más rápido.",

    // Quentin Smith
    "despierta": "Cuando se completan los generadores ves los interruptores de las puertas y las abres más rápido, pero tu aura se revela a los demás mientras abres.",
    "farmacia": "Abrir y registrar cofres es más rápido y silencioso, y te garantiza un botiquín de emergencia.",
    "vigilia": "Tú y los compañeros que estén cerca os recuperáis más rápido del agotamiento.",

    // David Tapp
    "tenacidad": "Estando moribundo puedes arrastrarte mientras te recuperas, vas más rápido, gruñes menos y no pueden leer tu aura.",
    "corazonada": "Cuando se completa un generador, ves unos segundos las auras de cofres, generadores y tótems cercanos.",
    "bajovigilancia": "Estar cerca del asesino sin ser perseguido te da fichas que cambian tus pruebas de habilidad por unas especiales que avanzan más.",

    // Kate Denson
    "bailaconmigo": "Al saltar con carrera una ventana o salir de un armario, no dejas huellas por unos segundos (con enfriamiento).",
    "oportunidades": "Ves las auras de las ventanas cercanas y las saltas más rápido (con enfriamiento).",
    "arrebato": "Cuando el asesino te carga, forcejeas con más fuerza, evitas que vea los ganchos cercanos y avanzas más si te suelta desde una altura.",

    // Adam Francis
    "distraccion": "Tras un rato en el radio de terror sin ser perseguido, puedes lanzar una piedra que crea ruido y huellas falsas lejos de ti.",
    "liberacion": "Tras descolgar a alguien, puedes autodescolgarte una vez en la primera etapa del gancho, y quedas roto un buen rato.",
    "autodidacta": "Al curar a otro, acertar pruebas de habilidad te da fichas que aumentan el progreso de la curación. No funciona con botiquín.",

    // Jeff Johansen
    "ruptura": "Al ser descolgado, el gancho se rompe y ves el aura del asesino unos segundos.",
    "postratamiento": "Ves las auras de los últimos supervivientes que te ayudaron o a los que ayudaste, y ellos ven la tuya.",
    "distorsion": "Cuando el asesino intenta leer tu aura, la bloqueas y no dejas huellas por unos segundos. Se recarga mientras te persiguen.",

    // Jane Romero
    "solidaridad": "Cuando curas a otro estando herido, te curas tú también al mismo tiempo, a menor velocidad.",
    "serenidad": "Al completarse un generador no dejas huellas por un rato, y la primera vez que empiezas a reparar uno ves el aura del asesino unos segundos.",
    "defrente": "Tras estar unos segundos en un armario, puedes salir embistiendo para aturdir al asesino si está muy cerca. Si fallas, hace ruido. Si aciertas, quedas agotado.",

    // Ash Williams
    "nosvemos": "Mientras te recuperas estando moribundo, también avanzas la barra de forcejeo, para zafarte antes cuando el asesino te cargue.",
    "sujetate": "Al curar a un moribundo, ambos veis el aura del asesino y, al terminar, el curado gana velocidad y no deja huellas unos segundos.",
    "eltempledelhombre": "Tras tu tercer golpe de protección, estando herido absorbes el siguiente golpe que te dejaría moribundo. A cambio, tu aura puede revelarse al asesino y es más probable que seas la obsesión.",

    // Nancy Wheeler
    "mejorjuntos": "Mientras reparas, el generador se resalta para todos los supervivientes. Si el asesino derriba a alguien mientras reparas, ves las auras de todos un rato.",
    "fuerzainterior": "Tras limpiar un tótem, puedes esconderte unos segundos en un armario para curarte un estado de salud.",
    "fijacion": "Caminas más rápido y puedes ver tus propias huellas.",

    // Steve Harrington
    "niñero": "Al descolgar a alguien ves el aura del asesino unos segundos, y esa persona no deja huellas ni sangre y gana más velocidad un rato.",
    "camaraderia": "Si estás en la fase de forcejeo del gancho, el tiempo se pausa mientras un compañero esté cerca de ti.",
    "segundoaliento": "Tras curar a otro, la próxima vez que te descuelguen quedas roto pero te curas solo pasados unos segundos.",

    // Yui Kimura
    "golpedesuerte": "Estando herido no dejas sangre ni huellas por un rato, y se recarga mientras curas a otros.",
    "cuesteloquecueste": "Ves las auras de los pallets caídos y puedes volver a levantar uno, manteniendo la habilidad junto a él.",
    "fuga": "Cerca de un asesino que carga a alguien, ganas velocidad y el compañero cargado forcejea más rápido.",

    // Cheryl Mason
    "defensadelalma": "Al curarte o recuperarte del suelo recibes resistencia unos segundos. Si estás maldito, también puedes levantarte solo.",
    "pactodesangre": "Si tú o tu obsesión os herís, vuestras auras se ven entre sí y, al curaros mutuamente y estar cerca, ganáis velocidad.",
    "alianzareprimida": "Tras reparar un rato, puedes pedir a la Entidad que bloquee unos segundos el generador que estás reparando.",

    // Felix Richter
    "visionario": "Ves las auras de los generadores cercanos. Se desactiva un rato cada vez que se completa uno.",
    "medidasdesesperadas": "Curas y descuelgas más rápido por cada superviviente herido, moribundo o colgado.",
    "construccionduradera": "Escondido en un armario con un objeto gastado, lo recargas en parte pasados unos segundos (hasta tres veces).",

    // Élodie Rakoto
    "detallista": "Empiezas con fichas para registrar cofres: puedes sacar un objeto extra de cada uno y registras más rápido.",
    "engaño": "Corriendo hacia un armario, puedes pasarte de largo fingiendo que entraste: no dejas huellas ni sangre un rato y haces ruido en el armario.",
    "luchadepoderes": "Moribundo, ves los pallets de pie. Si avanzas lo bastante en el forcejeo al ser cargado, puedes tirar un pallet cercano para aturdir al asesino y soltarte.",

    // Yun-Jin Lee
    "viarapida": "Al descolgar ganas fichas. Acertar una prueba excelente al reparar las gasta y reduce para siempre las cargas que necesita ese generador.",
    "exitoarrollador": "Al aturdir al asesino con un pallet ganas velocidad unos segundos. Luego quedas agotado.",
    "autopreservacion": "Cuando cuelgan a otro superviviente, recibes el efecto Elusive unos segundos.",

    // Jill Valentine
    "contramedida": "Limpias tótems más rápido, y cada tótem limpiado te acelera aún más. Además ves el aura del tótem más lejano por un rato.",
    "resurgimiento": "Después de ser descolgado, recuperas una parte del progreso de curación.",
    "minaexplosiva": "Tras reparar un poco, puedes poner una trampa en un generador: si el asesino lo daña, queda aturdido y se ciega a quien esté cerca.",

    // Leon S. Kennedy
    "aguanteeldolor": "Al curarte o curar a otros no suenan gruñidos, y fallar pruebas de curación no hace ruido y penaliza menos.",
    "granadaaturdidora": "Tras reparar generadores durante un rato, puedes fabricar una granada aturdidora escondido en un armario.",
    "espiritudenovato": "Tras acertar varias pruebas al reparar, ves las auras de los generadores que retroceden hasta que dejan de hacerlo.",

    // Mikaela Reid
    "clarividencia": "Tras limpiar o bendecir un tótem, puedes ver por un rato las auras de cofres, puertas, generadores, trampilla y ganchos a gran distancia.",
    "bendicioncirculodecuracion": "Bendice un tótem: dentro de su zona, todos curan más rápido a otros sin botiquín y ven las auras de los heridos.",
    "bendicionpasodelassombras": "Bendice un tótem: dentro de su zona nadie deja huellas y el asesino no ve sus auras (el efecto dura unos segundos al salir).",

    // Yoichi Asakawa
    "consejosdepapa": "Tras aturdir al asesino, no dejas huellas, sangre ni gruñidos por unos segundos.",
    "conexionempatica": "Curas más rápido a otros, y cuando alguien se hiere ve tu aura como posible sanador.",
    "bendicionteoriaoscura": "Bendice un tótem: dentro de su zona todos ganan un poco de velocidad, que dura unos segundos tras salir.",

    // Haddie Kaur
    "enfoqueinterno": "Ves las huellas de tus compañeros, y cuando uno pierde un estado de salud por el asesino, ves el aura de este unos segundos.",
    "manifiestoresidual": "Cegar al asesino lo deja cegado más tiempo, y puedes sacar una linterna básica de un cofre abierto.",
    "pasion": "Tras limpiar o bendecir un tótem, reparas generadores más rápido (más si el tótem era maldito).",

    // Ada Wong
    "sistemadeespionaje": "Tras reparar un rato, puedes poner un micrófono en un generador: si el asesino se acerca a él, todos ven su aura.",
    "curacionreactiva": "Si otro superviviente cercano pierde un estado de salud mientras tú estás herido, recibes parte de tu curación pendiente.",
    "perfilbajo": "Cuando eres el único superviviente en pie, no dejas huellas, sangre ni gruñidos por un buen rato.",

    // Rebecca Chambers
    "mejorquenuevo": "Cuando curas a alguien, durante un rato (hasta que lo hieran) actúa más rápido al curar, bendecir, limpiar y abrir.",
    "consuelo": "Junto a un compañero colgado, puedes pausar unos segundos su sacrificio (una vez por cada gancho).",
    "hiperconcentracion": "Acertar pruebas excelentes al reparar o curar acumula fichas que aumentan la frecuencia y el bonus de las pruebas.",

    // Nicolas Cage
    "dramaturgia": "Con la salud completa, al correr haces un movimiento teatral que te da velocidad y un efecto extra al azar, bueno o malo. Luego quedas agotado.",
    "compañerodeescena": "Dentro del radio de terror, mirar al asesino te hace gritar y ver su aura unos segundos (con enfriamiento).",
    "giroargumental": "Estando herido, puedes caer al suelo en silencio, recuperarte solo, quedar curado del todo y ganar velocidad. Se reactiva al abrirse las puertas.",

    // Sable Ward
    "invocacionarañastejedoras": "En el sótano, junto al círculo, haces una invocación que reduce las cargas de todos los generadores. A cambio quedas herido y roto.",
    "fortalezaenlassombras": "En el sótano puedes curarte sin botiquín y, al terminar, ves el aura del asesino un rato.",
    "malicia": "Tras ser descolgado ves el aura del asesino un rato. Si te cuelgan en el sótano, puedes autodescolgarte con éxito seguro en la primera etapa.",

    // Lara Croft
    "elegancia": "Estando sano, tus saltos rápidos de ventanas son más veloces (con enfriamiento).",
    "endurecida": "Tras abrir un cofre y limpiar o bendecir un tótem, en vez de gritar ves el aura del asesino unos segundos.",
    "especialista": "Abrir y registrar cofres te da fichas. Acertar una prueba excelente al reparar las gasta y reduce las cargas que necesita ese generador.",

    // Trevor Belmont
    "ojosdebelmont": "Cuando se completa un generador, ves el aura del asesino un momento, y todas las veces que ves su aura duran más.",
    "exultacion": "Si aturdes al asesino con un pallet llevando un objeto, ese objeto se recarga y sube de rareza (con enfriamiento).",
    "momentodegloria": "Tras abrir un cofre, la próxima vez que te hieran quedas roto, pero te curas solo pasado un rato.",

    // Rick Grimes
    "ingenioapocaliptico": "Ves las auras de los pallets rotos cercanos y, tras registrar un cofre, puedes reconstruirlos como pallets frágiles.",
    "venpormi": "Tras descolgar a alguien, agachado y quieto, ocultas huellas, sangre y gruñidos de los heridos cercanos, a cambio de revelar tu aura al asesino.",
    "trabajoenequipoentereza": "Estando herido, cuando un compañero cercano ciega o aturde con pallet al asesino, no dejas huellas, sangre ni gruñidos por un rato.",

    // Michonne Grimes
    "conviccion": "Tras curar a alguien, estando moribundo y con algo de progreso, puedes levantarte tú sola. Quedas rota y vuelves a caer pasados unos segundos.",
    "ultimoenfrentamiento": "Tras un rato sin ser perseguido dentro del radio de terror, un salto rápido junto al asesino lo aturde (una vez por partida).",
    "trabajoenequipolanzamiento": "Cuando cegas o aturdes con pallet al asesino, tus compañeros heridos cercanos reciben resistencia unos segundos.",

    // Dustin Henderson
    "trabajoenequipocircuitocompleto": "Reparar con otros agranda la zona de las pruebas buenas y repara algo más rápido.",
    "cambiodeplanes": "Escondido en un armario con una caja de herramientas normal, puedes convertirla en un botiquín.",
    "badabadabum": "Tras reparar un poco, puedes poner trampas en ventanas: si el asesino salta una, queda ralentizado. Todos ven las ventanas trampa.",

    // Once
    "percepcionextrasensorial": "Agachado unos segundos, ves auras de supervivientes, asesino y objetos en un radio amplio por un rato, y recibes los efectos Elusive y Oblivious. Luego tiene enfriamiento.",
    "tevemos": "Ganas fichas cuando el asesino lee tu aura. Con cuatro, se gastan y todos ven el aura del asesino unos segundos.",
    "trabajoenequipotonogentil": "Al reparar con otros, el ruido del generador se oye menos lejos y reparas algo más rápido.",

    // Kwon Tae-Young
    "estadodeflujo": "Cada generador completado te da una ficha (hasta cinco) que acelera bendecir y limpiar tótems, curar y descolgar.",
    "unlugarparanosotros": "Al curar a otro, ambos recibís el efecto Elusive; si curas a la obsesión, dura más. Reduce tu probabilidad de ser la obsesión inicial.",
    "cincopasosadelante": "Mientras te persiguen o estás en el radio de terror, tras tirar un pallet empiezas a moverte antes y ves los cinco pallets más cercanos (con enfriamiento).",

    // Sienna Shaw
    "furiadelavalquiria": "Tras ser perseguido un buen rato, el próximo aturdimiento con pallet al asesino dura más.",
    "traumacompartido": "Al recibir un golpe de protección, tú y los supervivientes cercanos os recuperáis del agotamiento mientras corréis, y ves las auras de los agotados.",
    "elmejorregalodelmundo": "Empiezas con fichas: la primera vez que sueltas cada tipo de objeto, la Entidad lo consume y recibes un efecto según el objeto (linterna, vial de niebla, llave, mapa, botiquín o caja de herramientas).",

    // Perks generales
    "dejavu": "Ves las auras de los tres generadores más cercanos entre sí y los reparas algo más rápido.",
    "instintodesaqueador": "Ves cofres cerrados y objetos tirados, aumenta la probabilidad de objetos raros en los cofres y los abres mucho más rápido.",
    "resiliencia": "Estando herido, actúas algo más rápido al reparar, curar, abrir puertas, sabotear, descolgar, saltar ventanas, registrar cofres y limpiar o bendecir tótems.",
    "escalofrios": "Cuando el asesino está cerca y te mira, recibes un aviso y durante unos segundos no puedes gritar y saltas más rápido (con enfriamiento)."
};

// 🔹 SELECCIÓN DEL USUARIO (se guarda en el navegador)
const CLAVE_SELECCION = 'ruletaDBD_seleccion_v2';
// survivor = ids de las perks marcadas · killer = ids de los killers marcados
// null = todavía no eligió (se usan todas)
const seleccion = { survivor: null, killer: null };
const yaPreguntado = { survivor: false, killer: false };
let modoPanel = 'survivor';

function cargarSeleccion() {
    try {
        const g = JSON.parse(localStorage.getItem(CLAVE_SELECCION));
        if (!g) return;
        if (Array.isArray(g.survivorExcluidas)) {
            seleccion.survivor = MIS_PERKS.filter(id => !g.survivorExcluidas.includes(id));
        }
        if (Array.isArray(g.killerExcluidos)) {
            seleccion.killer = MIS_KILLERS.filter(k => !g.killerExcluidos.includes(k));
        }
    } catch (e) {
        // sin datos guardados
    }
}

// Se guardan las que desmarcaste: así las perks o killers nuevos aparecen marcados
function guardarSeleccion() {
    try {
        const datos = {
            survivorExcluidas: seleccion.survivor === null
                ? null : MIS_PERKS.filter(id => !seleccion.survivor.includes(id)),
            killerExcluidos: seleccion.killer === null
                ? null : MIS_KILLERS.filter(k => !seleccion.killer.includes(k))
        };
        localStorage.setItem(CLAVE_SELECCION, JSON.stringify(datos));
    } catch (e) {
        // si el navegador no deja guardar, se usa solo en esta sesión
    }
}

// Perks que entran a la ruleta y al build automático
function perksDisponibles() {
    if (seleccion.survivor === null) return [...MIS_PERKS];
    const resultado = MIS_PERKS.filter(id => seleccion.survivor.includes(id));
    return resultado.length > 0 ? resultado : [...MIS_PERKS];
}

// Killers que entran a la ruleta
function killersDisponibles() {
    if (seleccion.killer === null) return [...MIS_KILLERS];
    const resultado = MIS_KILLERS.filter(k => seleccion.killer.includes(k));
    return resultado.length > 0 ? resultado : [...MIS_KILLERS];
}

// 🔹 PANEL DE SELECCIÓN + ENGRANAJE

// Casilla de un killer
function crearChip(valor, nombre, iconos, marcado) {
    const label = document.createElement('label');
    label.className = 'sel-chip' + (marcado ? ' marcado' : '');
    label.dataset.busca = normalizarBusqueda(nombre);

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = valor;
    input.checked = marcado;
    input.addEventListener('change', () => label.classList.toggle('marcado', input.checked));

    const cont = document.createElement('div');
    cont.className = 'sel-iconos';
    iconos.forEach(src => {
        const img = document.createElement('div');
        img.className = 'sel-icono';
        img.style.backgroundImage = `url('${src}')`;
        cont.appendChild(img);
    });

    const n = document.createElement('div');
    n.className = 'sel-nombre';
    n.textContent = nombre;

    label.appendChild(input);
    label.appendChild(cont);
    label.appendChild(n);
    return label;
}

// Casilla de una perk (apagada si todavía no tiene imagen)
function crearChipPerk(p, marcado) {
    const disponible = MIS_PERKS.includes(p.id);

    const label = document.createElement('label');
    label.className = 'sel-perk' + (disponible ? '' : ' sin-imagen') + (disponible && marcado ? ' marcado' : '');
    label.dataset.busca = normalizarBusqueda(p.nombre);

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = p.id;
    input.checked = disponible && marcado;
    input.disabled = !disponible;
    if (disponible) {
        input.addEventListener('change', () => label.classList.toggle('marcado', input.checked));
    }

    const icono = document.createElement('div');
    icono.className = 'sel-icono';
    if (disponible) icono.style.backgroundImage = `url('perks/${p.id}.png')`;

    const nombre = document.createElement('span');
    nombre.className = 'sel-perk-nombre';
    nombre.textContent = p.nombre;

    // Marca "i": con el mouse basta pasar por encima; en pantallas táctiles se toca
    const info = document.createElement('span');
    info.className = 'sel-info';
    info.textContent = 'i';
    info.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        mostrarTooltipPerk(label, p, disponible);
    });

    label.addEventListener('mouseenter', () => mostrarTooltipPerk(label, p, disponible));
    label.addEventListener('mouseleave', ocultarTooltipPerk);

    label.appendChild(input);
    label.appendChild(icono);
    label.appendChild(nombre);
    label.appendChild(info);
    return label;
}

// Cuadro flotante con la descripción de la perk
function mostrarTooltipPerk(elemento, p, disponible) {
    const t = document.getElementById('tooltipPerk');
    if (!t) return;

    t.innerHTML = '';

    const titulo = document.createElement('div');
    titulo.className = 'tooltip-titulo';
    titulo.textContent = p.nombre;

    const texto = document.createElement('div');
    texto.className = 'tooltip-texto';
    texto.textContent = DESCRIPCIONES_PERKS[p.id] || 'Todavía no hay descripción para esta perk.';

    t.appendChild(titulo);
    t.appendChild(texto);

    if (!disponible) {
        const aviso = document.createElement('div');
        aviso.className = 'tooltip-aviso';
        aviso.textContent = `Sin imagen: sube perks/${p.id}.png y agrega "${p.id}" a MIS_PERKS.`;
        t.appendChild(aviso);
    }

    t.classList.add('visible');

    // Posición: debajo de la casilla; si no cabe, arriba
    const r = elemento.getBoundingClientRect();
    const ancho = t.offsetWidth;
    const alto = t.offsetHeight;
    const izquierda = Math.min(Math.max(8, r.left), window.innerWidth - ancho - 8);
    let arriba = r.bottom + 8;
    if (arriba + alto > window.innerHeight - 8) arriba = Math.max(8, r.top - alto - 8);
    t.style.left = izquierda + 'px';
    t.style.top = arriba + 'px';
}

function ocultarTooltipPerk() {
    const t = document.getElementById('tooltipPerk');
    if (t) t.classList.remove('visible');
}

// Bloque de un survivor con sus perks y el botón TODAS / NINGUNA
function crearBloqueSurvivor(nombreSurvivor, perks, marcadas) {
    const bloque = document.createElement('div');
    bloque.className = 'sel-survivor';
    bloque.dataset.busca = normalizarBusqueda(nombreSurvivor);

    const cabecera = document.createElement('div');
    cabecera.className = 'sel-cabecera';

    const titulo = document.createElement('div');
    titulo.className = 'sel-survivor-nombre';
    titulo.textContent = nombreSurvivor;

    const btn = document.createElement('button');
    btn.className = 'sel-toggle';
    btn.textContent = 'TODAS / NINGUNA';

    cabecera.appendChild(titulo);
    cabecera.appendChild(btn);

    const fila = document.createElement('div');
    fila.className = 'sel-perks';
    perks.forEach(p => fila.appendChild(crearChipPerk(p, marcadas.includes(p.id))));

    btn.addEventListener('click', () => {
        const inputs = [...fila.querySelectorAll('input:not(:disabled)')]
            .filter(i => !i.parentElement.classList.contains('oculto'));
        const marcarTodas = inputs.some(i => !i.checked);
        inputs.forEach(i => {
            i.checked = marcarTodas;
            i.parentElement.classList.toggle('marcado', marcarTodas);
        });
    });

    bloque.appendChild(cabecera);
    bloque.appendChild(fila);
    return bloque;
}

function crearInterfazSeleccion() {
    // Engranaje en la esquina superior derecha
    const engranaje = document.createElement('button');
    engranaje.id = 'btnEngranaje';
    engranaje.title = 'Elegir mis perks y killers';
    engranaje.textContent = '⚙';
    engranaje.addEventListener('click', () => {
        abrirPanelSeleccion(modoActual === 'killer' ? 'killer' : 'survivor');
    });
    document.body.appendChild(engranaje);

    // Panel de selección
    const panel = document.createElement('div');
    panel.id = 'panelSeleccion';
    panel.innerHTML = `
        <div class="sel-caja">
            <h2 id="selTitulo"></h2>
            <p id="selSubtitulo"></p>
            <input id="selBuscar" type="search" placeholder="Buscar…" autocomplete="off">
            <div class="sel-acciones">
                <button id="selTodo" class="sel-mini">MARCAR TODO</button>
                <button id="selNada" class="sel-mini">DESMARCAR TODO</button>
            </div>
            <div id="selGrid" class="sel-grid"></div>
            <div id="selVacio" class="sel-nota" style="display:none">No hay resultados para esa búsqueda.</div>
            <div id="selNota" class="sel-nota"></div>
            <div id="selAviso" class="sel-aviso"></div>
            <div class="sel-botones">
                <button id="selCancelar" class="sel-cancelar">CANCELAR</button>
                <button id="selGuardar">GUARDAR</button>
            </div>
        </div>`;
    document.body.appendChild(panel);

    // Cuadro flotante de descripciones
    const tooltip = document.createElement('div');
    tooltip.id = 'tooltipPerk';
    document.body.appendChild(tooltip);
    document.addEventListener('click', ocultarTooltipPerk);
    document.getElementById('selGrid').addEventListener('scroll', ocultarTooltipPerk);
    document.getElementById('selBuscar').addEventListener('input', aplicarFiltroPanel);

    document.getElementById('selTodo').addEventListener('click', () => cambiarTodos(true));
    document.getElementById('selNada').addEventListener('click', () => cambiarTodos(false));
    document.getElementById('selCancelar').addEventListener('click', cerrarPanelSeleccion);
    document.getElementById('selGuardar').addEventListener('click', guardarPanelSeleccion);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            cerrarPanelSeleccion();
            cerrarStats();
        }
    });
}

function abrirPanelSeleccion(modo) {
    if (ruletaEnCurso) return;
    modoPanel = modo;
    const esSurv = modo === 'survivor';

    document.getElementById('selTitulo').textContent =
        esSurv ? '¿Qué perks quieres usar?' : '¿Qué killers tienes?';
    document.getElementById('selSubtitulo').textContent = esSurv
        ? 'Marca las perks para la ruleta y el build automático. El botón de cada survivor marca o desmarca todas sus perks.'
        : 'La ruleta usará solo los killers que marques.';
    document.getElementById('selAviso').textContent = '';
    document.getElementById('selNota').textContent = '';
    const buscar = document.getElementById('selBuscar');
    buscar.value = '';
    buscar.placeholder = esSurv ? 'Buscar perk o survivor…' : 'Buscar killer…';

    const grid = document.getElementById('selGrid');
    grid.innerHTML = '';
    grid.className = esSurv ? 'sel-lista' : 'sel-grid';

    if (esSurv) {
        const marcadas = seleccion.survivor === null ? MIS_PERKS : seleccion.survivor;
        let ocultos = 0;

        CATALOGO.forEach(s => {
            if (!s.perks.some(p => MIS_PERKS.includes(p.id))) {
                ocultos++; // ninguna de sus perks tiene imagen todavía
                return;
            }
            grid.appendChild(crearBloqueSurvivor(s.survivor, s.perks, marcadas));
        });

        if (PERKS_GENERALES.length > 0) {
            const generales = PERKS_GENERALES.map(id => ({ id, nombre: TRADUCCION_PERKS[id] || id }));
            grid.appendChild(crearBloqueSurvivor('Perks generales', generales, marcadas));
        }

        if (ocultos > 0) {
            document.getElementById('selNota').textContent =
                `${ocultos} survivors no se muestran porque todavía no tienen ninguna perk con imagen.`;
        }
    } else {
        const marcados = seleccion.killer === null ? MIS_KILLERS : seleccion.killer;
        MIS_KILLERS.forEach(id => {
            grid.appendChild(crearChip(
                id,
                TRADUCCION_KILLERS[id] || id,
                [`killers/${id}.png`],
                marcados.includes(id)
            ));
        });
    }

    aplicarFiltroPanel();
    document.getElementById('panelSeleccion').classList.add('visible');
    if (!('ontouchstart' in window)) buscar.focus();
}

function cerrarPanelSeleccion() {
    ocultarTooltipPerk();
    const panel = document.getElementById('panelSeleccion');
    if (panel) panel.classList.remove('visible');
}

function cambiarTodos(valor) {
    document.querySelectorAll('#selGrid input:not(:disabled)').forEach(i => {
        if (i.parentElement.classList.contains('oculto')) return; // respeta el filtro del buscador
        i.checked = valor;
        i.parentElement.classList.toggle('marcado', valor);
    });
}

function guardarPanelSeleccion() {
    const marcados = [...document.querySelectorAll('#selGrid input:checked')].map(i => i.value);

    if (marcados.length === 0) {
        document.getElementById('selAviso').textContent = 'Marca al menos una opción.';
        return;
    }

    if (modoPanel === 'survivor') {
        seleccion.survivor = marcados;
    } else {
        seleccion.killer = marcados;
    }

    guardarSeleccion();
    cerrarPanelSeleccion();

    // Reconstruye las cartas de esa pestaña con la nueva selección
    crearCartas(modoPanel);
    if (modoActual === modoPanel) {
        document.getElementById('mosaico').replaceChildren(...pestanas[modoPanel].cartas);
    }
}

// 🔹 BUSCADOR DEL PANEL (sin tildes, espacios ni signos; la ñ cuenta como n)
function normalizarBusqueda(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
}

function aplicarFiltroPanel() {
    const q = normalizarBusqueda(document.getElementById('selBuscar').value);
    const grid = document.getElementById('selGrid');
    let visibles = 0;

    if (grid.classList.contains('sel-lista')) {
        grid.querySelectorAll('.sel-survivor').forEach(bloque => {
            // Si coincide el nombre del survivor, se muestran todas sus perks
            const coincideSurvivor = q !== '' && bloque.dataset.busca.includes(q);
            let alguno = false;
            bloque.querySelectorAll('.sel-perk').forEach(chip => {
                const coincide = q === '' || coincideSurvivor || chip.dataset.busca.includes(q);
                chip.classList.toggle('oculto', !coincide);
                if (coincide) { alguno = true; visibles++; }
            });
            bloque.classList.toggle('oculto', !alguno);
        });
    } else {
        grid.querySelectorAll('.sel-chip').forEach(chip => {
            const coincide = q === '' || chip.dataset.busca.includes(q);
            chip.classList.toggle('oculto', !coincide);
            if (coincide) visibles++;
        });
    }

    grid.scrollTop = 0;
    document.getElementById('selVacio').style.display = visibles === 0 ? 'block' : 'none';
}

// 🔹 ESTADÍSTICAS (se guardan en el navegador)
const CLAVE_STATS = 'ruletaDBD_stats_v1';
let stats = { giros: { survivor: 0, killer: 0, build: 0 }, perks: {}, killers: {}, desde: Date.now() };

// A qué survivor pertenece cada perk (para la lista de survivors más sacados)
const PERK_A_SURVIVOR = {};
CATALOGO.forEach(s => s.perks.forEach(p => { PERK_A_SURVIVOR[p.id] = s.survivor; }));
PERKS_GENERALES.forEach(id => { PERK_A_SURVIVOR[id] = 'Perks generales'; });

function cargarStats() {
    try {
        const g = JSON.parse(localStorage.getItem(CLAVE_STATS));
        if (!g) return;
        stats.giros = Object.assign({ survivor: 0, killer: 0, build: 0 }, g.giros);
        stats.perks = g.perks || {};
        stats.killers = g.killers || {};
        stats.desde = g.desde || Date.now();
    } catch (e) {
        // sin datos guardados
    }
}

function guardarStats() {
    try {
        localStorage.setItem(CLAVE_STATS, JSON.stringify(stats));
    } catch (e) {
        // si el navegador no deja guardar, se cuenta solo en esta sesión
    }
}

// Cada perk o killer que sale se suma; en SURVI y KILLER cuenta además un sorteo
function registrarResultado(id, carpeta, modo) {
    if (carpeta === 'perks') {
        stats.perks[id] = (stats.perks[id] || 0) + 1;
    } else {
        stats.killers[id] = (stats.killers[id] || 0) + 1;
    }
    if (modo === 'survivor' || modo === 'killer') stats.giros[modo]++;
    guardarStats();
}

function registrarBuild() {
    stats.giros.build++;
    guardarStats();
}

function topDe(conteos, n = 5) {
    return Object.entries(conteos).sort((a, b) => b[1] - a[1]).slice(0, n);
}

// Una fila con nombre, barra y número
function filaStats({ nombre, texto, porcentaje, icono }) {
    const fila = document.createElement('div');
    fila.className = 'stats-fila';

    if (icono) {
        const ic = document.createElement('div');
        ic.className = 'stats-icono';
        ic.style.backgroundImage = `url('${icono}')`;
        fila.appendChild(ic);
    }

    const centro = document.createElement('div');
    centro.className = 'stats-centro';

    const n = document.createElement('div');
    n.className = 'stats-nombre';
    n.textContent = nombre;

    const barra = document.createElement('div');
    barra.className = 'stats-barra';
    const relleno = document.createElement('div');
    relleno.className = 'stats-relleno';
    relleno.style.width = Math.max(4, Math.round(porcentaje)) + '%';
    barra.appendChild(relleno);

    centro.appendChild(n);
    centro.appendChild(barra);

    const c = document.createElement('div');
    c.className = 'stats-cantidad';
    c.textContent = texto;

    fila.appendChild(centro);
    fila.appendChild(c);
    return fila;
}

function cajaStats(titulo, filas) {
    const caja = document.createElement('div');
    caja.className = 'stats-caja';
    const h = document.createElement('h3');
    h.textContent = titulo;
    caja.appendChild(h);
    filas.forEach(f => caja.appendChild(f));
    return caja;
}

// Caja con un top: la barra más larga es la que más salió
function cajaTop(titulo, items) {
    if (items.length === 0) return cajaStats(titulo, []);
    const max = items[0].cantidad;
    return cajaStats(titulo, items.map(it => filaStats({
        nombre: it.nombre,
        texto: String(it.cantidad),
        porcentaje: (it.cantidad / max) * 100,
        icono: it.icono
    })));
}

function abrirStats() {
    const g = stats.giros;
    const cont = document.getElementById('statsContenido');
    cont.innerHTML = '';
    document.getElementById('statsDesde').textContent =
        'Contando desde el ' + new Date(stats.desde).toLocaleDateString('es-CL');

    // Totales
    const totales = document.createElement('div');
    totales.className = 'stats-totales';
    [['Sorteos survi', g.survivor], ['Sorteos killer', g.killer], ['Builds', g.build]].forEach(([texto, valor]) => {
        const t = document.createElement('div');
        t.className = 'stats-total';
        const b = document.createElement('b');
        b.textContent = valor;
        const sp = document.createElement('span');
        sp.textContent = texto;
        t.appendChild(b);
        t.appendChild(sp);
        totales.appendChild(t);
    });
    cont.appendChild(totales);

    if (g.survivor + g.killer + g.build === 0) {
        const vacio = document.createElement('div');
        vacio.className = 'stats-vacio';
        vacio.style.gridColumn = '1 / -1';
        vacio.textContent = 'Aún no hay datos. Gira la ruleta y vuelve a mirar.';
        cont.appendChild(vacio);
    } else {
        // Perks más sacadas (ruleta y build automático juntos)
        cont.appendChild(cajaTop('Perks más sacadas', topDe(stats.perks).map(([id, n]) => ({
            nombre: TRADUCCION_PERKS[id] || id, cantidad: n, icono: `perks/${id}.png`
        }))));

        // Survivors más sacados (suma de sus perks)
        const porSurvivor = {};
        Object.entries(stats.perks).forEach(([id, n]) => {
            const duenio = PERK_A_SURVIVOR[id] || 'Otras perks';
            porSurvivor[duenio] = (porSurvivor[duenio] || 0) + n;
        });
        cont.appendChild(cajaTop('Survivors más sacados', topDe(porSurvivor).map(([nombre, n]) => ({
            nombre, cantidad: n
        }))));

        // Killers más sacados
        cont.appendChild(cajaTop('Killers más sacados', topDe(stats.killers).map(([id, n]) => ({
            nombre: TRADUCCION_KILLERS[id] || id, cantidad: n, icono: `killers/${id}.png`
        }))));

        // Cuántas ya han salido, entre las que tienes activas
        const perksActivas = perksDisponibles();
        const killersActivos = killersDisponibles();
        const perksSalidas = perksActivas.filter(id => stats.perks[id]).length;
        const killersSalidos = killersActivos.filter(id => stats.killers[id]).length;
        cont.appendChild(cajaStats('Cuántas han salido', [
            filaStats({
                nombre: 'Perks',
                texto: `${perksSalidas} de ${perksActivas.length}`,
                porcentaje: (perksSalidas / perksActivas.length) * 100
            }),
            filaStats({
                nombre: 'Killers',
                texto: `${killersSalidos} de ${killersActivos.length}`,
                porcentaje: (killersSalidos / killersActivos.length) * 100
            })
        ]));
    }

    document.getElementById('panelStats').classList.add('visible');
}

function cerrarStats() {
    const panel = document.getElementById('panelStats');
    if (panel) panel.classList.remove('visible');
    const reset = document.getElementById('statsReset');
    if (reset) {
        reset.dataset.confirmar = '';
        reset.textContent = 'REINICIAR ESTADÍSTICAS';
    }
}

function crearInterfazStats() {
    // Botón junto al engranaje
    const boton = document.createElement('button');
    boton.id = 'btnStats';
    boton.title = 'Estadísticas';
    boton.innerHTML = '<span class="icono-barras"><i></i><i></i><i></i></span>';
    boton.addEventListener('click', abrirStats);
    document.body.appendChild(boton);

    const panel = document.createElement('div');
    panel.id = 'panelStats';
    panel.innerHTML = `
        <div class="sel-caja stats-panel">
            <h2>Estadísticas</h2>
            <p id="statsDesde"></p>
            <div id="statsContenido" class="stats-contenido"></div>
            <div class="sel-botones">
                <button id="statsReset" class="sel-cancelar">REINICIAR ESTADÍSTICAS</button>
                <button id="statsCerrar">CERRAR</button>
            </div>
        </div>`;
    document.body.appendChild(panel);

    document.getElementById('statsCerrar').addEventListener('click', cerrarStats);

    // Reiniciar pide confirmación: hay que tocar dos veces seguidas
    const reset = document.getElementById('statsReset');
    reset.addEventListener('click', () => {
        if (reset.dataset.confirmar !== '1') {
            reset.dataset.confirmar = '1';
            reset.textContent = '¿SEGURO? TOCA DE NUEVO';
            setTimeout(() => {
                reset.dataset.confirmar = '';
                reset.textContent = 'REINICIAR ESTADÍSTICAS';
            }, 3500);
            return;
        }
        stats = { giros: { survivor: 0, killer: 0, build: 0 }, perks: {}, killers: {}, desde: Date.now() };
        guardarStats();
        reset.dataset.confirmar = '';
        reset.textContent = 'REINICIAR ESTADÍSTICAS';
        abrirStats();
    });
}

cargarSeleccion();
crearInterfazSeleccion();
cargarStats();
crearInterfazStats();

// 🔹 EJECUCIÓN INICIAL AL CARGAR LA PÁGINA
window.onload = function() {
    cambiarModo('survivor');
};
