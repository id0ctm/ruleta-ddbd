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
    "deathslinger": "Deathslinger",
    "executioner": "The Executioner",
    "mastermind": "The Mastermind",
    "unknown": "The Unknown",
    "trapper": "The Trapper",
    "wraith": "The Wraith",
    "hillbilly": "The Hillbilly",
    "nurse": "The Nurse",
    "shape": "The Shape",
    "hag": "The Hag",
    "doctor": "The Doctor",
    "huntress": "The Huntress",
    "cannibal": "The Cannibal",
    "nightmare": "The Nightmare",
    "pig": "The Pig",
    "clown": "The Clown",
    "spirit": "The Spirit",
    "legion": "The Legion",
    "plague": "The Plague",
    "demogorgon": "The Demogorgon",
    "oni": "The Oni",
    "blight": "The Blight",
    "twins": "The Twins",
    "trickster": "The Trickster",
    "nemesis": "The Nemesis",
    "artist": "The Artist",
    "onryo": "The Onryo",
    "dredge": "The Dredge",
    "knight": "The Knight",
    "springtrap": "Springtrap",
    "chucky": "Chucky",
    "dracula": "Dracula",
    "ghoul": "The Ghoul"
};

// 🔹 KILLERS
const MIS_KILLERS = [
    "trapper","wraith","hillbilly","nurse","shape",
    "hag","doctor","huntress","cannibal","nightmare",
    "pig","clown","spirit","legion","plague",
    "ghostface","demogorgon","oni","deathslinger",
    "executioner","blight","twins","trickster",
    "nemesis","artist","onryo",
    "dredge","mastermind","knight","springtrap",
    "chucky","dracula","unknown","ghoul"
];

// 🔹 PERKS ORIGINALES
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
    "estadodeflujo", "ultimoenfrentamiento"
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
}

// Mezcla una lista nueva y crea las cartas de esa pestaña
function crearCartas(modo) {
    const p = pestanas[modo];
    const lista = modo === "survivor" ? MIS_PERKS : MIS_KILLERS;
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

// Mantiene el nombre original (el index.html todavía lo nombra al cargar)
function cargarPerksPredefinidas() {
    cambiarModo(modoActual === 'build' ? 'survivor' : modoActual);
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
        } while (idx === excluir);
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

// 🔹 BUILD AUTOMÁTICO (4 perks al azar)
function sacarBuildAuto() {
    const cont = document.getElementById('buildContenedor');
    cont.innerHTML = '';

    const elegidas = [...MIS_PERKS].sort(() => Math.random() - 0.5).slice(0, 4);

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

    playSuccessSound();
}

// 🔹 EJECUCIÓN INICIAL AL CARGAR LA PÁGINA
window.onload = function() {
    cambiarModo('survivor');
};
