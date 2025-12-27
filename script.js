// Caracteres para el efecto de encriptación
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

// Efecto de encriptación en hover para enlaces
function setupLinkEncryption() {
    const links = document.querySelectorAll('.link, .footer-link');
    
    links.forEach(link => {
        const originalText = link.textContent;
        let interval = null;
        
        link.addEventListener('mouseenter', () => {
            let iteration = 0;
            clearInterval(interval);
            
            interval = setInterval(() => {
                link.textContent = originalText
                    .split('')
                    .map((char, index) => {
                        if (char === ' ') return ' ';
                        if (index < iteration) {
                            return originalText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');
                
                if (iteration >= originalText.length) {
                    clearInterval(interval);
                }
                
                iteration += 1;
            }, 20);
        });
        
        link.addEventListener('mouseleave', () => {
            clearInterval(interval);
            link.textContent = originalText;
        });
    });
}

// Efecto de encriptación en el título hero
function setupHeroEncryption() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const originalText = heroTitle.textContent;
    let interval = null;
    
    heroTitle.addEventListener('mouseenter', () => {
        let iteration = 0;
        clearInterval(interval);
        
        interval = setInterval(() => {
            heroTitle.textContent = originalText
                .split('')
                .map((char, index) => {
                    if (char === ' ') return ' ';
                    if (index < iteration) {
                        return originalText[index];
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');
            
            if (iteration >= originalText.length) {
                clearInterval(interval);
            }
            
            iteration += 1.5;
        }, 15);
    });
    
    heroTitle.addEventListener('mouseleave', () => {
        clearInterval(interval);
        heroTitle.textContent = originalText;
    });
}

// Efecto de encriptación para el botón Encrypt
function setupEncryptButton() {
    const encryptBtn = document.getElementById('encrypt-btn');
    if (!encryptBtn) return;
    
    let isEncrypted = false;
    const originalTexts = new Map();
    
    // Guardar textos originales
    const allElements = document.querySelectorAll('.hero-title, .link, .section-title, .footer-link');
    allElements.forEach(element => {
        originalTexts.set(element, element.textContent);
    });
    
    encryptBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        if (!isEncrypted) {
            // Encriptar: efecto progresivo letra por letra
            isGlobalEncrypted = true;
            let delay = 0;
            allElements.forEach(element => {
                setTimeout(() => {
                    const originalText = originalTexts.get(element);
                    let iteration = 0;
                    
                    const interval = setInterval(() => {
                        element.textContent = originalText
                            .split('')
                            .map((char, index) => {
                                if (char === ' ') return ' ';
                                if (index < iteration) {
                                    return chars[Math.floor(Math.random() * chars.length)];
                                }
                                return originalText[index];
                            })
                            .join('');
                        
                        if (iteration >= originalText.length) {
                            clearInterval(interval);
                        }
                        
                        iteration += 1;
                    }, 15);
                }, delay);
                delay += 50;
            });
            
            encryptBtn.textContent = 'Decrypt';
            isEncrypted = true;
            
            // Distorsionar el canvas
            animateGridScramble(true);
            
        } else {
            // Desencriptar: animar de vuelta al texto original
            let delay = 0;
            allElements.forEach(element => {
                setTimeout(() => {
                    const originalText = originalTexts.get(element);
                    let iteration = 0;
                    
                    const interval = setInterval(() => {
                        element.textContent = originalText
                            .split('')
                            .map((char, index) => {
                                if (char === ' ') return ' ';
                                if (index < iteration) {
                                    return originalText[index];
                                }
                                return chars[Math.floor(Math.random() * chars.length)];
                            })
                            .join('');
                        
                        if (iteration >= originalText.length) {
                            clearInterval(interval);
                        }
                        
                        iteration += 1;
                    }, 15);
                }, delay);
                delay += 50;
            });
            
            encryptBtn.textContent = 'Encrypt';
            isGlobalEncrypted = false;
            isEncrypted = false;
            
            // Restaurar el canvas
            animateGridScramble(false);
        }
    });
}

// Canvas con cuadrícula interactiva
let canvas, ctx;
const GRID_SIZE = 16;

// Patrón de colores para la cuadrícula (16x16)
const GRID_COLORS = [
    "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#262626", "#404040", "#1d1d1d", "#111111", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#262626", "#0f0f0f", "#404040", "#171717", "#2b2b2b", "#3e3e3e", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#111111", "#171717", "#0f0f0f", "#101010", "#101010", "#111111", "#111111", "#404040", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#151515", "#3f3f3f", "#111111", "#101010", "#111111", "#111111", "#1f1f1f", "#c7c7c7", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#272727", "#111111", "#111111", "#0f0f0f", "#111111", "#111111", "#1f1f1f", "#767676", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#1d1d1d", "#929292", "#404040", "#262626", "#111111", "#111111", "#121212", "#767676", "#1b1b1b", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#0f0f0f", "#929292", "#404040", "#3a3a3a", "#111111", "#111111", "#1d1d1d", "#bbbbbb", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#111111", "#1b1b1b", "#5b5b5b", "#232323", "#111111", "#111111", "#111111", "#3c3c3c", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#111111", "#5e5e5e", "#5e5e5e", "#5e5e5e", "#0f0f0f", "#111111", "#262626", "#9b9b9b", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#111111", "#5e5e5e", "#111111", "#1a1a1a", "#0f0f0f", "#111111", "#1b1b1b", "#111111", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#3e3e3e", "#5e5e5e", "#111111", "#111111", "#1b1b1b", "#515151", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111",
    "#111111", "#111111", "#171717", "#171717", "#5e5e5e", "#242424", "#111111", "#111111", "#1b1b1b", "#a2a2a2", "#262626", "#111111", "#111111", "#111111", "#111111", "#111111",
    "#171717", "#171717", "#111111", "#111111", "#111111", "#131313", "#111111", "#111111", "#5d5d5d", "#1a1a1a", "#3a3a3a", "#262626", "#111111", "#111111", "#111111", "#111111",
    "#171717", "#111111", "#111111", "#111111", "#111111", "#111111", "#222222", "#111111", "#1a1a1a", "#1a1a1a", "#1a1a1a", "#2b2b2b", "#222222", "#3a3a3a", "#111111", "#111111",
    "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#111111", "#171717", "#171717", "#171717", "#2b2b2b", "#2b2b2b", "#222222", "#222222", "#3a3a3a", "#111111"
];

let mouseX = -1;
let mouseY = -1;
let currentPositions = [...Array(GRID_SIZE * GRID_SIZE)].map((_, i) => i);
let isAnimating = false;
let startTime = Date.now();
const PULSE_DURATION = 1000;

let traceSquares = new Set();
const TRACE_DURATION = 2000;
const TRACE_INTERVAL = 1600;

let selectedAdjacent = new Set();
let lastAdjacentUpdate = 0;
const ADJACENT_UPDATE_INTERVAL = 100;

function setupPixelCanvas() {
    canvas = document.getElementById('pixel-canvas');
    if (!canvas) return;
    
    ctx = canvas.getContext('2d');
    updateCanvasSize();
    
    canvas.addEventListener('mousemove', (e) => {
        if (isAnimating) return;
        const rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
        drawGrid();
    });

    canvas.addEventListener('mouseleave', () => {
        mouseX = -1;
        mouseY = -1;
        selectedAdjacent.clear();
        drawGrid();
    });

    canvas.addEventListener('click', () => {
        const encryptButton = document.getElementById('encrypt-btn');
        if (encryptButton) {
            encryptButton.click();
        }
    });

    window.addEventListener('resize', updateCanvasSize);
    
    updateTraceSquares();
}

function updateCanvasSize() {
    const GRID_LINE = 1;
    let CELL_SIZE = 6;

    if (window.innerWidth >= 768) {
        CELL_SIZE = 8;
    }

    const exactSize = (GRID_SIZE * CELL_SIZE) + ((GRID_SIZE + 1) * GRID_LINE);
    canvas.width = exactSize;
    canvas.height = exactSize;
    canvas.cellSize = CELL_SIZE;

    drawGrid();
}

function drawGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const CELL_SIZE = canvas.cellSize;
    const GRID_LINE = 1;
    const TOTAL_CELL_SIZE = CELL_SIZE + GRID_LINE;

    let hoveredRow = -1;
    let hoveredCol = -1;
    
    if (mouseX >= 0 && mouseY >= 0) {
        hoveredCol = Math.floor(mouseX / TOTAL_CELL_SIZE);
        hoveredRow = Math.floor(mouseY / TOTAL_CELL_SIZE);
    }

    if (hoveredRow !== -1 && hoveredCol !== -1) {
        const currentTime = Date.now();
        if (currentTime - lastAdjacentUpdate > ADJACENT_UPDATE_INTERVAL) {
            selectedAdjacent.clear();
            const adjacentPositions = [];

            for (let r = -1; r <= 1; r++) {
                for (let c = -1; c <= 1; c++) {
                    if (r === 0 && c === 0) continue;
                    const adjRow = hoveredRow + r;
                    const adjCol = hoveredCol + c;
                    if (adjRow >= 0 && adjRow < GRID_SIZE && adjCol >= 0 && adjCol < GRID_SIZE) {
                        adjacentPositions.push([adjRow, adjCol]);
                    }
                }
            }

            shuffleArray(adjacentPositions)
                .slice(0, Math.floor(adjacentPositions.length / 2))
                .forEach(([row, col]) => {
                    selectedAdjacent.add(`${row},${col}`);
                });
            lastAdjacentUpdate = currentTime;
        }
    }

    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
        const currentIndex = currentPositions[i];
        const row = Math.floor(i / GRID_SIZE);
        const col = i % GRID_SIZE;

        const x = col * TOTAL_CELL_SIZE;
        const y = row * TOTAL_CELL_SIZE;

        const baseColor = GRID_COLORS[currentIndex];
        let fillColor = baseColor;

        const isMainHover = row === hoveredRow && col === hoveredCol;
        const isAdjacent = selectedAdjacent.has(`${row},${col}`);
        const isTrace = Array.from(traceSquares).find(trace => trace.index === i);

        if (isMainHover) {
            fillColor = '#FFFFFF';
        } else if (isAdjacent) {
            const uniqueOffset = (row * GRID_SIZE + col) * 100;
            const elapsed = (Date.now() - startTime + uniqueOffset) % PULSE_DURATION;
            const progress = elapsed / PULSE_DURATION;
            const opacity = 0.1 + (Math.sin(progress * Math.PI * 2) * 0.2 + 0.2);
            fillColor = `rgba(255, 255, 255, ${opacity})`;
        } else if (isTrace) {
            const traceAge = (Date.now() - isTrace.startTime) / TRACE_DURATION;
            const elapsed = (Date.now() - isTrace.startTime) % PULSE_DURATION;
            const progress = elapsed / PULSE_DURATION;
            const pulseOpacity = 0.1 + (Math.sin(progress * Math.PI * 2) * 0.2 + 0.2);
            const fadeOpacity = 1 - traceAge;
            const finalOpacity = pulseOpacity * fadeOpacity;
            fillColor = `rgba(255, 255, 255, ${finalOpacity})`;
        }

        ctx.fillStyle = fillColor;
        ctx.fillRect(x + GRID_LINE, y + GRID_LINE, CELL_SIZE, CELL_SIZE);
    }

    // Líneas de la cuadrícula (usar color de fondo)
    const bgColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--color-bg').trim();
    ctx.fillStyle = bgColor;
    
    for (let i = 0; i <= GRID_SIZE; i++) {
        const x = i * TOTAL_CELL_SIZE;
        ctx.fillRect(x, 0, GRID_LINE, canvas.height);
    }

    for (let i = 0; i <= GRID_SIZE; i++) {
        const y = i * TOTAL_CELL_SIZE;
        ctx.fillRect(0, y, canvas.width, GRID_LINE);
    }

    if (hoveredRow !== -1 && hoveredCol !== -1 || traceSquares.size > 0) {
        requestAnimationFrame(() => drawGrid());
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function lerp(start, end, t) {
    return start * (1 - t) + end * t;
}

function easeInOutCubic(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function updateTraceSquares() {
    if (Math.random() < 0.6) {
        const randomIndex = Math.floor(Math.random() * (GRID_SIZE * GRID_SIZE));
        traceSquares.add({
            index: randomIndex,
            startTime: Date.now()
        });
    }

    if (Math.random() < 0.3) {
        const randomIndex = Math.floor(Math.random() * (GRID_SIZE * GRID_SIZE));
        traceSquares.add({
            index: randomIndex,
            startTime: Date.now()
        });
    }

    const currentTime = Date.now();
    traceSquares.forEach(trace => {
        if (currentTime - trace.startTime > TRACE_DURATION) {
            traceSquares.delete(trace);
        }
    });

    drawGrid();
    setTimeout(updateTraceSquares, TRACE_INTERVAL);
}

function animateGridScramble(isEncrypting) {
    if (isAnimating) return;
    isAnimating = true;

    const originalPositions = [...Array(GRID_SIZE * GRID_SIZE)].map((_, i) => i);
    const targetPositions = isEncrypting
        ? shuffleArray([...originalPositions])
        : [...originalPositions];

    let start = null;
    const duration = 500;

    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = (timestamp - start) / duration;

        if (progress < 1) {
            currentPositions = currentPositions.map((pos, i) => {
                const target = targetPositions[i];
                return Math.floor(lerp(pos, target, easeInOutCubic(progress)));
            });
            drawGrid();
            requestAnimationFrame(animate);
        } else {
            currentPositions = [...targetPositions];
            drawGrid();
            isAnimating = false;
        }
    }

    requestAnimationFrame(animate);
}

// Efecto aleatorio de encriptación de palabras
let isGlobalEncrypted = false;

function randomWordEncryption() {
    // Solo ejecutar si NO está globalmente encriptado
    if (isGlobalEncrypted) return;
    
    const allElements = document.querySelectorAll('.hero-title, .link, .section-title');
    if (allElements.length === 0) return;
    
    // Elegir un elemento aleatorio
    const randomElement = allElements[Math.floor(Math.random() * allElements.length)];
    const originalText = randomElement.textContent.trim();
    
    // Evitar elementos muy cortos
    if (originalText.length < 3) return;
    
    // Encriptar el texto con efecto
    let iteration = 0;
    const maxIterations = originalText.length;
    
    const interval = setInterval(() => {
        randomElement.textContent = originalText
            .split('')
            .map((char, index) => {
                if (char === ' ') return ' ';
                if (index < iteration) {
                    return chars[Math.floor(Math.random() * chars.length)];
                }
                return originalText[index];
            })
            .join('');
        
        if (iteration >= maxIterations) {
            clearInterval(interval);
            
            // Mantener encriptado por un momento y luego desencriptar
            setTimeout(() => {
                let decryptIteration = 0;
                
                const decryptInterval = setInterval(() => {
                    randomElement.textContent = originalText
                        .split('')
                        .map((char, index) => {
                            if (char === ' ') return ' ';
                            if (index < decryptIteration) {
                                return originalText[index];
                            }
                            return chars[Math.floor(Math.random() * chars.length)];
                        })
                        .join('');
                    
                    if (decryptIteration >= originalText.length) {
                        clearInterval(decryptInterval);
                        randomElement.textContent = originalText;
                    }
                    
                    decryptIteration += 1;
                }, 20);
            }, 800);
        }
        
        iteration += 1;
    }, 15);
}

// Iniciar el efecto aleatorio
function startRandomEncryption() {
    setInterval(() => {
        if (!isGlobalEncrypted && Math.random() < 0.3) {
            randomWordEncryption();
        }
    }, 3000);
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    setupLinkEncryption();
    setupHeroEncryption();
    setupPixelCanvas();
    setupEncryptButton();
    startRandomEncryption();
});
