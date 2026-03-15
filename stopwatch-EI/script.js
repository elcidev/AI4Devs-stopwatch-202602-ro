
/**
 * Lógica de precisión con performance.now()
 */

let startTime = 0;
let elapsedTime = 0;
let timerFrame = null;
let isRunning = false;

const mainDisplay = document.getElementById('main-display');
const msDisplay = document.getElementById('ms-display');
const startStopBtn = document.getElementById('startStopBtn');
const clearBtn = document.getElementById('clearBtn');
const lapsList = document.getElementById('lapsList');

function formatTime(totalMs) {
    const hours = Math.floor(totalMs / 3600000);
    const minutes = Math.floor((totalMs % 3600000) / 60000);
    const seconds = Math.floor((totalMs % 60000) / 1000);
    const ms = Math.floor(totalMs % 1000);

    return {
        main: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
        ms: String(ms).padStart(3, '0')
    };
}

function update() {
    if (!isRunning) return;

    const now = performance.now();
    const currentTotal = now - startTime + elapsedTime;
    const formatted = formatTime(currentTotal);

    mainDisplay.textContent = formatted.main;
    msDisplay.textContent = formatted.ms;

    timerFrame = requestAnimationFrame(update);
}

function toggleStartStop() {
    if (!isRunning) {
        // Iniciar
        isRunning = true;
        startTime = performance.now();
        startStopBtn.textContent = 'Stop';
        startStopBtn.className = 'btn btn-stop';
        update();
    } else {
        // Detener
        isRunning = false;
        elapsedTime += performance.now() - startTime;
        cancelAnimationFrame(timerFrame);
        startStopBtn.textContent = 'Start';
        startStopBtn.className = 'btn btn-start';
        
        // Al detener, registramos una vuelta automáticamente como buena práctica
        addLap();
    }
}

function clearStopwatch() {
    isRunning = false;
    cancelAnimationFrame(timerFrame);
    startTime = 0;
    elapsedTime = 0;
    
    mainDisplay.textContent = '00:00:00';
    msDisplay.textContent = '000';
    
    startStopBtn.textContent = 'Start';
    startStopBtn.className = 'btn btn-start';
    lapsList.innerHTML = '';
}

function addLap() {
    const formatted = formatTime(isRunning ? (performance.now() - startTime + elapsedTime) : elapsedTime);
    const lap = document.createElement('div');
    lap.className = 'lap-item';
    lap.innerHTML = `<span>Vuelta</span> <span>${formatted.main}.${formatted.ms}</span>`;
    lapsList.prepend(lap);
}

// Eventos
startStopBtn.addEventListener('click', toggleStartStop);
clearBtn.addEventListener('click', clearStopwatch);

// Teclado
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        toggleStartStop();
    }
    if (e.code === 'KeyC') {
        clearStopwatch();
    }
});