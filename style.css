/* ============================================================
   RULETA DBD · style.css (archivo completo)
   ============================================================ */

/* --- FUNDAMENTOS --- */
body {
    background-image: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('fondo.jpg');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    color: white;
    font-family: 'Barlow Condensed', 'Roboto', sans-serif;
    font-size: 17px;
    margin: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding: 10px 30px 30px;
}

/* --- TÍTULO --- */
h1 {
    font-family: 'Staatliches', 'Bebas Neue', sans-serif;
    font-weight: 400;
    color: #ff3333;
    text-shadow: 0 0 15px rgba(255, 0, 0, 0.7);
    letter-spacing: 6px;
    margin: 0 0 10px 0;
    font-size: 56px;
}

.titulo-container {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;
    margin-bottom: 5px;
}

.logo-titulo {
    width: 100px;
    height: 100px;
    object-fit: contain;
    filter: drop-shadow(0 0 10px #ff3333);
}

/* --- NIEBLA ROJA ARRASTRÁNDOSE + VIÑETA --- */
html::before,
body::before {
    content: "";
    position: fixed;
    inset: -30%;
    z-index: -1;
    pointer-events: none;
    filter: blur(50px);
    will-change: transform;
}

/* Capa 1: va hacia la derecha */
html::before {
    background:
        radial-gradient(ellipse 30% 22% at 15% 65%, rgba(255, 40, 40, 0.28), transparent 70%),
        radial-gradient(ellipse 35% 25% at 55% 80%, rgba(200, 0, 0, 0.3), transparent 70%),
        radial-gradient(ellipse 28% 20% at 85% 55%, rgba(255, 60, 60, 0.22), transparent 70%);
    animation: nieblaDerecha 28s ease-in-out infinite alternate;
}

/* Capa 2: va hacia la izquierda, más lenta */
body::before {
    background:
        radial-gradient(ellipse 32% 24% at 25% 25%, rgba(255, 50, 50, 0.22), transparent 70%),
        radial-gradient(ellipse 38% 26% at 70% 40%, rgba(180, 0, 0, 0.26), transparent 70%),
        radial-gradient(ellipse 26% 18% at 45% 95%, rgba(255, 70, 70, 0.2), transparent 70%);
    animation: nieblaIzquierda 40s ease-in-out infinite alternate;
}

body::after {
    content: "";
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: radial-gradient(ellipse at center, transparent 45%, rgba(0, 0, 0, 0.75) 100%);
}

@keyframes nieblaDerecha {
    from { transform: translate3d(-18%, 4%, 0) scale(1); }
    to   { transform: translate3d(18%, -4%, 0) scale(1.15); }
}

@keyframes nieblaIzquierda {
    from { transform: translate3d(16%, -3%, 0) scale(1.1); }
    to   { transform: translate3d(-16%, 5%, 0) scale(1); }
}

/* --- BRASAS ROJAS SUBIENDO --- */
.brasas {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 1;
}

/* Capa cercana: más grandes y rápidas */
.brasas-1 {
    opacity: 0.75;
    background-image:
        radial-gradient(circle, rgba(255, 150, 50, 1) 0 1.5px, rgba(255, 70, 20, 0.35) 2px, transparent 7px),
        radial-gradient(circle, rgba(255, 90, 40, 1) 0 1px, rgba(255, 40, 20, 0.3) 1.5px, transparent 5px),
        radial-gradient(circle, rgba(255, 180, 70, 1) 0 2px, rgba(255, 80, 20, 0.3) 2.5px, transparent 9px);
    background-size: 310px 470px, 230px 380px, 410px 560px;
    background-position: 40px 60px, 150px 200px, 260px 340px;
    animation: subirBrasas1 24s linear infinite;
}

/* Capa lejana: más chicas y lentas */
.brasas-2 {
    opacity: 0.5;
    background-image:
        radial-gradient(circle, rgba(255, 110, 40, 1) 0 1px, rgba(255, 50, 20, 0.3) 1.5px, transparent 5px),
        radial-gradient(circle, rgba(255, 140, 60, 1) 0 1px, rgba(255, 60, 20, 0.25) 1.5px, transparent 4px);
    background-size: 260px 420px, 340px 520px;
    background-position: 100px 100px, 20px 300px;
    animation: subirBrasas2 38s linear infinite;
}

@keyframes subirBrasas1 {
    to { background-position: 40px -410px, 150px -180px, 260px -220px; }
}

@keyframes subirBrasas2 {
    to { background-position: 100px -320px, 20px -220px; }
}

/* --- GRANO DE PELÍCULA --- */
.grano {
    position: fixed;
    inset: -50%;
    pointer-events: none;
    z-index: 2;
    opacity: 0.07;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
    animation: granoMover 0.8s steps(6) infinite;
}

@keyframes granoMover {
    0%   { transform: translate(0, 0); }
    17%  { transform: translate(-3%, 2%); }
    34%  { transform: translate(2%, -3%); }
    51%  { transform: translate(-2%, -2%); }
    68%  { transform: translate(3%, 3%); }
    85%  { transform: translate(-1%, 1%); }
    100% { transform: translate(0, 0); }
}

/* --- SELECTOR DE MODO (SURVI / KILLER / BUILD AUTO) --- */
.selector-modo {
    display: flex;
    gap: 10px;
    margin-bottom: 12px;
}

.selector-modo button.modo-activo {
    background: #ff0000;
    box-shadow: 0 0 15px #ff0000;
}

/* --- PANEL DE CONTROLES (BARRA SUPERIOR) --- */
.controles {
    background: rgba(15, 15, 15, 0.9);
    backdrop-filter: blur(10px);
    padding: 10px 30px;
    border-radius: 50px;
    border: 1px solid rgba(255, 51, 51, 0.3);
    display: flex;
    gap: 20px;
    align-items: center;
    margin-bottom: 25px;
    box-shadow: 0 0 30px rgba(0,0,0,0.8);
}

.input-group {
    display: flex;
    align-items: center;
}

.input-group label {
    font-size: 16px;
    font-weight: bold;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    margin-right: 10px;
}

.input-group input {
    width: 45px;
    background: #222;
    color: white;
    border: 1px solid #ff3333;
    padding: 5px;
    border-radius: 5px;
}

/* --- BOTONES --- */
button,
input {
    font-family: 'Barlow Condensed', 'Roboto', sans-serif;
}

button {
    background: #8b0000;
    border: 1px solid #ff3333;
    padding: 10px 25px;
    border-radius: 20px;
    transition: 0.3s;
    font-weight: 600;
    font-size: 17px;
    letter-spacing: 2px;
    color: #fff;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
    cursor: pointer;
    text-transform: uppercase;
}

button:hover {
    background: #ff0000;
    box-shadow: 0 0 15px #ff0000;
}

/* Botón GIRAR: late, se hunde al apretar y se apaga mientras gira */
#btnGirar {
    font-size: 20px;
    font-weight: 700;
    background: #b30000;
}

#btnGirar:not(:disabled) {
    animation: latidoGirar 2s ease-in-out infinite;
}

@keyframes latidoGirar {
    0%, 100% { box-shadow: 0 0 6px rgba(255, 0, 0, 0.4); transform: scale(1); }
    50%      { box-shadow: 0 0 24px rgba(255, 40, 40, 0.95); transform: scale(1.04); }
}

#btnGirar:active:not(:disabled) {
    animation: none;
    transform: scale(0.94);
    box-shadow: inset 0 3px 10px rgba(0, 0, 0, 0.7);
}

#btnGirar:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    filter: grayscale(0.4);
}

/* --- SLIDER DE VOLUMEN PERSONALIZADO --- */
#volumenControl {
    -webkit-appearance: none;
    appearance: none;
    width: 110px;
    height: 6px;
    padding: 0;
    border: none;
    border-radius: 3px;
    outline: none;
    cursor: pointer;
    vertical-align: middle;
    --p: 0.1;
    background: linear-gradient(to right,
        #ff3333 calc(8px + (100% - 16px) * var(--p)),
        #3a3a3a calc(8px + (100% - 16px) * var(--p)));
}

#volumenControl::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #ff3333;
    border: 2px solid #fff;
    box-shadow: 0 0 8px rgba(255, 51, 51, 0.8);
    transition: background 0.2s, box-shadow 0.2s;
}

#volumenControl::-moz-range-thumb {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #ff3333;
    border: 2px solid #fff;
    box-shadow: 0 0 8px rgba(255, 51, 51, 0.8);
}

#volumenControl::-moz-range-track {
    background: transparent;
    height: 6px;
}

/* En mínimo: bolita apagada, sin rojo ni brillo */
#volumenControl.en-minimo::-webkit-slider-thumb {
    background: #555;
    border-color: #888;
    box-shadow: none;
}

#volumenControl.en-minimo::-moz-range-thumb {
    background: #555;
    border-color: #888;
    box-shadow: none;
}

/* --- LAYOUT: RULETA A LA IZQUIERDA, HISTORIAL A LA DERECHA --- */
.layout-principal {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 30px;
    width: 95%;
    max-width: 1700px;
}

.columna-ruleta {
    flex: 1;
    min-width: 0;
}

/* --- MOSAICO DE CARTAS --- */
.mosaico {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 15px;
    width: 90%;
    max-width: 1400px;
    background: rgba(0,0,0,0.4);
    padding: 20px;
    border-radius: 20px;
    margin-bottom: 100px;
}

.columna-ruleta .mosaico {
    width: auto;
    margin-bottom: 20px;
}

.perk-card {
    position: relative;
    width: 102px;
    height: 102px;
    aspect-ratio: 1/1;
    background-size: cover;
    filter: brightness(0.3);
    transition: all 0.2s ease-in-out;
    border-radius: 8px;
    cursor: help;
    animation: aparecerCarta 0.5s ease-out backwards;
}

@keyframes aparecerCarta {
    from { opacity: 0; transform: translateY(12px) scale(0.9); }
}

.perk-card.activa {
    filter: brightness(1.2) drop-shadow(0 0 15px #ff3333) !important;
    transform: scale(1.1);
    z-index: 10;
}

/* La carta ganadora queda latiendo cuando termina el sorteo */
#mosaico:not(.ruleta-activa) .perk-card.activa {
    animation: pulsoGanador 1.8s ease-in-out infinite;
}

@keyframes pulsoGanador {
    0%, 100% { transform: scale(1.1); }
    50%      { transform: scale(1.18); }
}

/* Al pasar el mouse: se agranda y el brillo sigue la forma del rombo */
.perk-card:hover {
    transform: scale(1.2);
    filter: brightness(1.05) drop-shadow(0 0 10px rgba(255, 51, 51, 0.85));
    z-index: 100;
    box-shadow: none;
}

/* Nombre que aparece debajo de la carta */
.perk-card::after {
    content: attr(data-nombre);
    position: absolute;
    bottom: -30px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.9);
    color: #ff3333;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 14px;
    letter-spacing: 1px;
    font-weight: bold;
    white-space: nowrap;
    opacity: 0;
    transition: opacity 0.2s;
    pointer-events: none;
    border: 1px solid #ff3333;
    text-transform: uppercase;
}

.perk-card:hover::after {
    opacity: 1;
}

/* Animación de barajado */
@keyframes shuffle {
    0% { transform: scale(1) rotate(0deg); opacity: 1; }
    50% { transform: scale(0.5) rotate(180deg); opacity: 0; }
    100% { transform: scale(1) rotate(360deg); opacity: 1; }
}

.perk-card.shuffle {
    animation: shuffle 0.6s ease;
}

/* --- BLOQUEO DE INTERACCIÓN DURANTE EL SORTEO --- */
#mosaico.ruleta-activa .perk-card,
#mosaico.ruleta-activa .perk-card:hover {
    cursor: default !important;
}

#mosaico.ruleta-activa .perk-card:hover {
    transform: none !important;
    filter: brightness(0.3) !important;
    box-shadow: none !important;
}

#mosaico.ruleta-activa .perk-card:hover::after {
    display: none !important;
    opacity: 0 !important;
}

/* --- CARTEL DEL GANADOR --- */
#resultado {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(10, 10, 10, 0.98);
    padding: 30px;
    border: 3px solid #ff3333;
    border-radius: 20px;
    text-align: center;
    z-index: 10000;
    box-shadow: 0 0 150px rgba(0,0,0,1);
    min-width: 300px;
    pointer-events: none;
}

#resultado * {
    pointer-events: auto;
}

.resultado-oculto { display: none !important; }
.resultado-visible { display: block !important; }

/* Entrada: sale chico y brillante, se pasa un poquito y se asienta */
#resultado.resultado-visible {
    animation:
        revelacionGanador 0.7s cubic-bezier(0.2, 0.9, 0.3, 1) both,
        brilloMarco 2s ease-in-out 0.7s infinite alternate;
}

@keyframes revelacionGanador {
    0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.3) rotate(-4deg); filter: brightness(3); }
    60%  { opacity: 1; transform: translate(-50%, -50%) scale(1.08) rotate(1deg); filter: brightness(1.5); }
    80%  { transform: translate(-50%, -50%) scale(0.97) rotate(0deg); filter: brightness(1.1); }
    100% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); filter: brightness(1); }
}

/* Marco que respira con un brillo rojo */
@keyframes brilloMarco {
    from { box-shadow: 0 0 25px rgba(255, 51, 51, 0.35), 0 0 150px rgba(0, 0, 0, 1); }
    to   { box-shadow: 0 0 70px rgba(255, 51, 51, 0.85), 0 0 150px rgba(0, 0, 0, 1); }
}

#nombreGanador {
    font-family: 'Barlow Condensed', 'Roboto', sans-serif;
    font-weight: 700;
    font-size: 42px;
    letter-spacing: 3px;
    color: #ff3333;
    margin-bottom: 15px;
    text-transform: uppercase;
    text-shadow: 0 0 14px rgba(255, 51, 51, 0.9), 0 0 30px rgba(255, 0, 0, 0.5);
}

#contenedorImagenGanadora {
    position: relative;
    overflow: hidden;
    width: 220px;
    height: 220px;
    margin: 0 auto;
    background-size: cover;
    background-position: center;
    border: 4px solid #ff3333;
    border-radius: 10px;
}

/* Barrido de luz sobre la imagen ganadora */
#contenedorImagenGanadora::after {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.5), transparent);
    transform: skewX(-20deg);
}

#resultado.resultado-visible #contenedorImagenGanadora::after {
    animation: barridoLuz 1.2s ease-out 0.5s;
}

@keyframes barridoLuz {
    to { left: 160%; }
}

.btn-cerrar {
    margin-top: 20px;
    background: #333;
    border: 1px solid #555;
    font-size: 14px;
}

/* Cantidad de perks del killer (aparte del nombre) */
.cantidad-perks {
    margin-top: 18px;
    padding: 8px 24px;
    font-family: 'Barlow Condensed', 'Roboto', sans-serif;
    font-weight: 700;
    font-size: 34px;
    letter-spacing: 3px;
    color: #fff;
    text-shadow: 0 0 10px rgba(255, 51, 51, 0.7);
    background: rgba(139, 0, 0, 0.35);
    border: 1px solid rgba(255, 51, 51, 0.5);
    border-radius: 10px;
}

.cantidad-perks:empty {
    display: none;
}

.cantidad-perks.final {
    color: #ff3333;
    border-color: #ff3333;
    box-shadow: 0 0 25px rgba(255, 51, 51, 0.6);
    animation: golpeCantidad 0.5s ease-out;
}

@keyframes golpeCantidad {
    0%   { transform: scale(1.5); }
    100% { transform: scale(1); }
}

/* Destello rojo en toda la pantalla al aparecer el ganador */
html::after {
    content: "";
    position: fixed;
    inset: 0;
    z-index: 9999;
    pointer-events: none;
    opacity: 0;
    background: radial-gradient(ellipse at center, rgba(255, 40, 40, 0.55), rgba(255, 0, 0, 0.15) 60%, transparent 80%);
}

html:has(#resultado.resultado-visible)::after {
    animation: destelloRojo 0.8s ease-out;
}

@keyframes destelloRojo {
    0%   { opacity: 1; }
    100% { opacity: 0; }
}

/* Pequeña sacudida de la pantalla */
body:has(#resultado.resultado-visible) .layout-principal,
body:has(#resultado.resultado-visible) .controles {
    animation: sacudida 0.5s ease-out;
}

@keyframes sacudida {
    0%, 100% { transform: translate(0, 0); }
    15% { transform: translate(-8px, 4px); }
    30% { transform: translate(7px, -5px); }
    45% { transform: translate(-6px, -3px); }
    60% { transform: translate(5px, 4px); }
    75% { transform: translate(-3px, 2px); }
}

/* --- HISTORIAL (COLUMNA DERECHA) --- */
.columna-historial {
    width: 260px;
    flex-shrink: 0;
    background: rgba(15, 15, 15, 0.9);
    border: 1px solid rgba(255, 51, 51, 0.3);
    border-radius: 20px;
    padding: 20px;
    box-shadow: 0 0 30px rgba(0,0,0,0.8);
    position: sticky;
    top: 20px;
}

.columna-historial h3 {
    margin: 0 0 15px 0;
    color: #ff3333;
    text-transform: uppercase;
    letter-spacing: 2px;
    text-align: center;
}

.historial {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-height: 600px;
    overflow-y: auto;
}

.historial-vacio {
    text-align: center;
    color: #777;
    font-size: 13px;
}

.historial-item {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 51, 51, 0.2);
    border-radius: 10px;
    padding: 6px;
    animation: zoomHistorial 0.3s ease-out;
}

.historial-item .mini-imagen {
    width: 50px;
    height: 50px;
    flex-shrink: 0;
    background-size: cover;
    background-position: center;
    border-radius: 6px;
    border: 1px solid #ff3333;
}

.historial-item .mini-nombre {
    font-size: 13px;
    font-weight: bold;
    text-transform: uppercase;
    line-height: 1.2;
}

.btn-limpiar {
    width: 100%;
    margin-top: 15px;
    background: #333;
    border: 1px solid #555;
    font-size: 12px;
    padding: 8px;
}

@keyframes zoomHistorial {
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
}

/* --- PESTAÑA BUILD AUTO --- */
.panel-build {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 25px;
    background: rgba(0, 0, 0, 0.4);
    border-radius: 20px;
    padding: 40px 30px;
}

.build-contenedor {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 25px;
}

.build-perk {
    width: 150px;
    text-align: center;
    animation: zoomHistorial 0.4s ease-out;
}

.build-perk .build-imagen {
    width: 150px;
    height: 150px;
    background-size: cover;
    background-position: center;
    border: 3px solid #ff3333;
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(255, 51, 51, 0.5);
}

.build-perk .build-nombre {
    margin-top: 10px;
    font-size: 14px;
    font-weight: bold;
    color: #ff3333;
    text-transform: uppercase;
}

/* --- ENGRANAJE --- */
#btnEngranaje {
    position: fixed;
    top: 14px;
    right: 18px;
    z-index: 50;
    width: 46px;
    height: 46px;
    padding: 0;
    border-radius: 50%;
    font-size: 26px;
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(15, 15, 15, 0.9);
}

#btnEngranaje:hover {
    transform: rotate(60deg);
}

/* --- PANEL DE SELECCIÓN (PERKS Y KILLERS) --- */
#panelSeleccion {
    position: fixed;
    inset: 0;
    z-index: 20000;
    display: none;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(4px);
}

#panelSeleccion.visible {
    display: flex;
}

.sel-caja {
    width: min(900px, 92vw);
    max-height: 88vh;
    display: flex;
    flex-direction: column;
    background: rgba(10, 10, 10, 0.98);
    border: 2px solid #ff3333;
    border-radius: 20px;
    padding: 25px;
    box-shadow: 0 0 80px rgba(255, 0, 0, 0.25);
}

.sel-caja h2 {
    margin: 0 0 6px;
    color: #ff3333;
    text-align: center;
    text-transform: uppercase;
    letter-spacing: 3px;
}

.sel-caja p {
    margin: 0 0 15px;
    text-align: center;
    color: #aaa;
}

.sel-acciones {
    display: flex;
    gap: 10px;
    justify-content: center;
    margin-bottom: 15px;
}

.sel-mini {
    padding: 6px 16px;
    font-size: 14px;
    background: #333;
    border: 1px solid #555;
}

/* Lista de killers */
.sel-grid {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 10px;
    padding: 4px;
}

.sel-chip {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border: 1px solid rgba(255, 51, 51, 0.25);
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.03);
    cursor: pointer;
    opacity: 0.55;
    transition: 0.2s;
}

.sel-chip:hover {
    opacity: 0.85;
}

.sel-chip.marcado {
    opacity: 1;
    border-color: #ff3333;
    background: rgba(139, 0, 0, 0.35);
    box-shadow: 0 0 12px rgba(255, 51, 51, 0.3);
}

.sel-chip input {
    accent-color: #ff3333;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    cursor: pointer;
}

.sel-iconos {
    display: flex;
    gap: 3px;
    flex-shrink: 0;
}

.sel-icono {
    width: 30px;
    height: 30px;
    background-size: cover;
    background-position: center;
    border-radius: 4px;
}

.sel-nombre {
    font-weight: 700;
    font-size: 17px;
    text-transform: uppercase;
    letter-spacing: 1px;
}

/* Lista de survivors con sus perks */
.sel-lista {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 4px;
}

.sel-survivor {
    border: 1px solid rgba(255, 51, 51, 0.2);
    border-radius: 12px;
    padding: 10px 12px;
    background: rgba(255, 255, 255, 0.02);
}

.sel-cabecera {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 8px;
}

.sel-survivor-nombre {
    font-weight: 700;
    font-size: 19px;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: #ff3333;
}

.sel-toggle {
    padding: 4px 12px;
    font-size: 12px;
    background: #333;
    border: 1px solid #555;
}

.sel-perks {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.sel-perk {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px solid rgba(255, 51, 51, 0.25);
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.03);
    cursor: pointer;
    opacity: 0.5;
    transition: 0.2s;
}

.sel-perk:hover {
    opacity: 0.85;
}

.sel-perk.marcado {
    opacity: 1;
    border-color: #ff3333;
    background: rgba(139, 0, 0, 0.35);
    box-shadow: 0 0 10px rgba(255, 51, 51, 0.3);
}

.sel-perk input {
    accent-color: #ff3333;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    cursor: pointer;
}

.sel-perk-nombre {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
}

/* Perks que todavía no tienen imagen */
.sel-perk.sin-imagen {
    opacity: 0.25;
    border-style: dashed;
    cursor: not-allowed;
}

.sel-perk.sin-imagen:hover {
    opacity: 0.35;
}

.sel-perk.sin-imagen input {
    cursor: not-allowed;
}

.sel-perk.sin-imagen .sel-icono {
    background-color: #222;
    border: 1px dashed #555;
}

.sel-nota {
    margin-top: 8px;
    text-align: center;
    color: #888;
    font-size: 14px;
}

.sel-aviso {
    min-height: 22px;
    margin-top: 10px;
    text-align: center;
    color: #ff6666;
    font-weight: 700;
}

.sel-botones {
    display: flex;
    gap: 15px;
    justify-content: center;
    margin-top: 10px;
}

.sel-cancelar {
    background: #333;
    border: 1px solid #555;
}

/* --- PANTALLAS CHICAS: el historial baja debajo de la ruleta --- */
@media (max-width: 900px) {
    .layout-principal {
        flex-direction: column;
        align-items: center;
    }
    .columna-historial {
        width: 90%;
        position: static;
    }
}

/* --- DESCRIPCIÓN DE LAS PERKS (marca "i" y cuadro flotante) --- */
.sel-info {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    margin-left: 2px;
    border: 1px solid #ff3333;
    border-radius: 50%;
    color: #ff3333;
    font-size: 12px;
    font-weight: 700;
    font-style: italic;
    cursor: help;
}

.sel-info:hover {
    background: #ff3333;
    color: #fff;
}

#tooltipPerk {
    position: fixed;
    display: none;
    z-index: 20001;
    max-width: 320px;
    padding: 12px 14px;
    background: rgba(8, 8, 8, 0.98);
    border: 1px solid #ff3333;
    border-radius: 12px;
    box-shadow: 0 0 25px rgba(255, 51, 51, 0.35);
    pointer-events: none;
}

#tooltipPerk.visible {
    display: block;
}

.tooltip-titulo {
    margin-bottom: 4px;
    color: #ff3333;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
}

.tooltip-texto {
    color: #ddd;
    font-size: 16px;
    line-height: 1.3;
}

.tooltip-aviso {
    margin-top: 8px;
    padding-top: 6px;
    border-top: 1px dashed #555;
    color: #999;
    font-size: 13px;
}
