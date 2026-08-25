// BLOOMVERSE — Creative Generative Flower Art Engine
// Premium AI-Grade Layered Generative Render Engine & Standalone Draw Workspace

const sceneCanvas = document.getElementById('sceneCanvas');
const drawCanvas = document.getElementById('drawCanvas');
const sceneCtx = sceneCanvas ? sceneCanvas.getContext('2d') : null;
const drawCtx = drawCanvas ? drawCanvas.getContext('2d') : null;

const rad = Math.PI / 180;
let reducedMotion = false;
try {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
} catch (e) {
    reducedMotion = false;
}

let animationFrameId;
let lastFrameTime = performance.now();
const MAX_GARDEN_FLOWERS = 12;

// PALETTES — Curated Multi-Tone Jewel & Neon Gradients
const palettes = {
    neon: ['#ff2a8d', '#9b00e8', '#00f0ff', '#ffb700', '#ff0055'],
    pastel: ['#ff9ebb', '#c3aed6', '#86e3ce', '#ffd3b6', '#ffaaa5'],
    rainbow: ['#ff3366', '#ff9933', '#ffff33', '#33cc66', '#3399ff', '#9933ff'],
    galaxy: ['#7b2cbf', '#3a0ca3', '#4361ee', '#4cc9f0', '#f72585'],
    fire: ['#d00000', '#ff4800', '#ff7b00', '#ffb703', '#ffee32'],
    ice: ['#03045e', '#0077b6', '#00b4d8', '#90e0ef', '#caf0f8'],
    gold: ['#ffb703', '#fb8500', '#ffd166', '#fff3b0', '#ffffff'],
    solid: ['#ff4d94', '#e60073', '#ff80bf', '#ffb3d9', '#ffffff']
};

const quickColors = ['#ffffff', '#000000', '#ff3366', '#ff9933', '#ffff33', '#33cc66', '#00f0ff', '#3399ff', '#9933ff', '#ff4df5'];

const flowerTypes = [
    { id: 'rose', label: 'Rose' },
    { id: 'lotus', label: 'Lotus' },
    { id: 'daisy', label: 'Daisy' },
    { id: 'sunflower', label: 'Sunflower' },
    { id: 'mandala', label: 'Mandala' },
    { id: 'spiral', label: 'Spiral' },
    { id: 'galaxy', label: 'Galaxy Flower' },
    { id: 'heart', label: 'Heart Flower' },
    { id: 'fractal', label: 'Fractal Flower' },
    { id: 'crystal', label: 'Crystal Flower' }
];

const petalPresets = {
    rose: { curve: 0.95, twist: 0.25, roundness: 0.32, petalWidth: 0.65, detail: 1.12 },
    lotus: { curve: 0.6, twist: 0.18, roundness: 0.2, petalWidth: 0.84, detail: 0.9 },
    daisy: { curve: 0.12, twist: 0.1, roundness: 0.72, petalWidth: 0.92, detail: 0.62 },
    sunflower: { curve: 0.28, twist: 0.2, roundness: 0.45, petalWidth: 0.82, detail: 0.72 },
    mandala: { curve: 0.78, twist: 0.5, roundness: 0.4, petalWidth: 0.7, detail: 1.55 },
    spiral: { curve: 1.12, twist: 0.88, roundness: 0.32, petalWidth: 0.52, detail: 1.12 },
    galaxy: { curve: 0.6, twist: 0.15, roundness: 0.16, petalWidth: 0.86, detail: 0.95 },
    heart: { curve: 0.25, twist: 0.42, roundness: 0.82, petalWidth: 0.72, detail: 0.4 },
    fractal: { curve: 0.9, twist: 0.4, roundness: 0.18, petalWidth: 0.64, detail: 1.95 },
    crystal: { curve: 0.12, twist: 0.6, roundness: 0.14, petalWidth: 0.38, detail: 0.54 }
};

// UI REFERENCES
const ui = {
    togglePanelBtn: document.getElementById('togglePanelBtn'),
    floatingExpandBtn: document.getElementById('floatingExpandBtn'),
    uiShell: document.getElementById('uiShell'),
    toastNotification: document.getElementById('toastNotification'),
    modeButtons: [...document.querySelectorAll('.mode-pill')],
    flowerControls: document.getElementById('flowerControls'),
    drawControls: document.getElementById('drawControls'),
    colorControls: document.getElementById('colorControls'),
    generateControls: document.getElementById('generateControls'),
    audioControls: document.getElementById('audioControls'),
    lifeStageBadge: document.getElementById('lifeStageBadge'),
    lifeCycleToggle: document.getElementById('lifeCycleToggle'),
    flowerTypeSelect: document.getElementById('flowerTypeSelect'),
    paletteSelect: document.getElementById('paletteSelect'),
    petalsRange: document.getElementById('petalsRange'),
    sizeRange: document.getElementById('sizeRange'),
    complexityRange: document.getElementById('complexityRange'),
    symmetryRange: document.getElementById('symmetryRange'),
    speedRange: document.getElementById('speedRange'),
    rotationRange: document.getElementById('rotationRange'),
    glowRange: document.getElementById('glowRange'),
    particleRange: document.getElementById('particleRange'),
    trailsRange: document.getElementById('trailsRange'),
    physicsRange: document.getElementById('physicsRange'),
    petalsValue: document.getElementById('petalsValue'),
    sizeValue: document.getElementById('sizeValue'),
    complexityValue: document.getElementById('complexityValue'),
    symmetryValue: document.getElementById('symmetryValue'),
    speedValue: document.getElementById('speedValue'),
    rotationValue: document.getElementById('rotationValue'),
    glowValue: document.getElementById('glowValue'),
    particleValue: document.getElementById('particleValue'),
    trailsValue: document.getElementById('trailsValue'),
    physicsValue: document.getElementById('physicsValue'),
    brushSizeRange: document.getElementById('brushSizeRange'),
    brushSizeValue: document.getElementById('brushSizeValue'),
    drawColorPicker: document.getElementById('drawColorPicker'),
    quickColorSwatches: document.getElementById('quickColorSwatches'),
    eyeDropperBtn: document.getElementById('eyeDropperBtn'),
    drawBgSelect: document.getElementById('drawBgSelect'),
    flowerColorPicker: document.getElementById('flowerColorPicker'),
    accentColorPicker: document.getElementById('accentColorPicker'),
    colorPaletteButtons: document.getElementById('colorPaletteButtons'),
    generateBtn: document.getElementById('generateBtn'),
    gardenBtn: document.getElementById('gardenBtn'),
    lockShape: document.getElementById('lockShape'),
    lockColor: document.getElementById('lockColor'),
    lockPetals: document.getElementById('lockPetals'),
    audioBtn: document.getElementById('audioBtn'),
    muteBtn: document.getElementById('muteBtn'),
    audioSensitivityRange: document.getElementById('audioSensitivityRange'),
    audioMeterFill: document.getElementById('audioMeterFill'),
    audioLevel: document.getElementById('audioLevel'),
    backgroundSelect: document.getElementById('backgroundSelect'),
    fullscreenBtn: document.getElementById('fullscreenBtn'),
    saveBtn: document.getElementById('saveBtn'),
    resetBtn: document.getElementById('resetBtn'),
    copyBtn: document.getElementById('copyBtn'),
    // Draw Mode Elements
    drawHeaderBar: document.getElementById('drawHeaderBar'),
    drawBackBtn: document.getElementById('drawBackBtn'),
    drawBackPanelBtn: document.getElementById('drawBackPanelBtn'),
    drawToolBrush: document.getElementById('drawToolBrush'),
    drawToolEraser: document.getElementById('drawToolEraser'),
    drawToolUndo: document.getElementById('drawToolUndo'),
    drawToolRedo: document.getElementById('drawToolRedo'),
    drawToolClear: document.getElementById('drawToolClear'),
    drawSavePngBtn: document.getElementById('drawSavePngBtn'),
    drawFullscreenBtn: document.getElementById('drawFullscreenBtn'),
    clearConfirmModal: document.getElementById('clearConfirmModal'),
    cancelClearBtn: document.getElementById('cancelClearBtn'),
    confirmClearBtn: document.getElementById('confirmClearBtn')
};

// STATE
const state = {
    mode: 'flower',
    theme: 'black',
    flowerType: 'rose',
    palette: 'neon',
    petals: 8,
    size: 180,
    complexity: 0.45,
    symmetry: 0.92,
    speed: 0.9,
    rotation: 0,
    glow: 0.55,
    particleDensity: 0.34,
    trails: 0.45,
    physics: 0.52,
    lifeCycleEnabled: false,
    drawTool: 'brush',
    brushStyle: 'normal', // normal, soft, glow, neon, pencil
    brushSize: 18,
    drawColor: '#ff6ec7',
    drawBg: 'dark', // dark, white, transparent
    accentColor: '#5afff5',
    audioEnabled: false,
    audioMuted: false,
    audioSensitivity: 1,
    lockShape: false,
    lockColor: false,
    lockPetals: false,
    flowers: [],
    ripples: [],
    pointer: { x: 0, y: 0, down: false, lastX: 0, lastY: 0, vx: 0, vy: 0 },
    clickTimeout: null,
    eyeDropperActive: false,
    eyeDropperHandler: null,
    panelCollapsed: false
};

// UTILS
function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
}

function lerp(a, b, t) {
    return a + (b - a) * t;
}

function choose(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

let toastTimer = null;
function showToast(message) {
    if (!ui.toastNotification) return;
    ui.toastNotification.textContent = message;
    ui.toastNotification.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        if (ui.toastNotification) ui.toastNotification.classList.add('hidden');
    }, 2500);
}

// PARTICLES ENGINE (Pooled & Hard Capped)
class Particle {
    constructor() {
        this.active = false;
        this.x = 0;
        this.y = 0;
        this.vx = 0;
        this.vy = 0;
        this.radius = 1;
        this.life = 1;
        this.age = 0;
        this.hue = 0;
        this.alpha = 1;
        this.type = 'sparkle';
        this.rotation = 0;
        this.spin = 0;
    }
    reset(x, y, hue, lifetime, radius, vx, vy, type = 'sparkle') {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.radius = radius;
        this.life = lifetime;
        this.age = 0;
        this.hue = hue;
        this.alpha = 1;
        this.type = type;
        this.rotation = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 3;
        this.active = true;
    }
    update(dt) {
        if (!this.active) return false;
        this.age += dt;
        if (this.age >= this.life) {
            this.active = false;
            return false;
        }
        const progress = this.age / this.life;
        this.alpha = 1 - progress;
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.rotation += this.spin * dt;
        if (this.type === 'dust' || this.type === 'petal') {
            this.vy += 12 * dt;
            this.vx *= 0.97;
        } else if (this.type === 'galaxy') {
            this.vx *= 0.95;
            this.vy *= 0.95;
        }
        return true;
    }
    draw(ctx) {
        if (!this.active) return;
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha * 0.85);
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        if (this.type === 'petal') {
            ctx.fillStyle = `hsla(${this.hue}, 95%, 70%, ${this.alpha})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, this.radius * 2, this.radius * 0.9, 0, 0, Math.PI * 2);
            ctx.fill();
        } else {
            const radSize = Math.max(1, this.radius * 1.8);
            const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, radSize);
            grad.addColorStop(0, `hsla(${this.hue}, 100%, 85%, ${this.alpha})`);
            grad.addColorStop(1, 'transparent');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, radSize, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

class ParticleEngine {
    constructor(maxCount = 180) {
        this.pool = Array.from({ length: maxCount }, () => new Particle());
    }
    spawn(x, y, count, hue, scale = 1, type = 'sparkle') {
        const densityFactor = state.particleDensity !== undefined ? (0.25 + state.particleDensity * 0.75) : 1;
        const targetCount = Math.min(count, Math.ceil(count * densityFactor));
        let spawned = 0;
        for (let i = 0; i < this.pool.length && spawned < targetCount; i++) {
            const p = this.pool[i];
            if (!p.active) {
                const angle = Math.random() * Math.PI * 2;
                const speed = (Math.random() * 80 + 20) * scale;
                p.reset(
                    x, y,
                    hue + Math.random() * 40 - 20,
                    0.5 + Math.random() * 0.7,
                    1.2 + Math.random() * 2.5,
                    Math.cos(angle) * speed,
                    Math.sin(angle) * speed,
                    type
                );
                spawned++;
            }
        }
    }
    update(dt) {
        for (const p of this.pool) {
            if (p.active) p.update(dt);
        }
    }
    draw(ctx) {
        for (const p of this.pool) {
            if (p.active) p.draw(ctx);
        }
    }
    clear() {
        for (const p of this.pool) p.active = false;
    }
}

// AUDIO REACTIVE ENGINE
class AudioEngine {
    constructor() {
        this.analyser = null;
        this.data = null;
        this.stream = null;
        this.audioCtx = null;
        this.bass = 0;
        this.treble = 0;
        this.volume = 0;
        this.beat = false;
        this.lastVolume = 0;
        this.enabled = false;
        this.lastBeatTime = 0;
        this.audioScaleOffset = 0;
    }
    async start() {
        if (!navigator.mediaDevices?.getUserMedia) return false;
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const source = this.audioCtx.createMediaStreamSource(this.stream);
            this.analyser = this.audioCtx.createAnalyser();
            this.analyser.fftSize = 512;
            source.connect(this.analyser);
            this.data = new Uint8Array(this.analyser.frequencyBinCount);
            this.enabled = true;
            return true;
        } catch (err) {
            console.warn('Audio access denied:', err);
            return false;
        }
    }
    stop() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        if (this.audioCtx) {
            try { this.audioCtx.close(); } catch(e){}
            this.audioCtx = null;
        }
        this.enabled = false;
        this.bass = 0;
        this.treble = 0;
        this.volume = 0;
        this.audioScaleOffset = 0;
    }
    update(dt) {
        if (!this.enabled || !this.analyser) return;
        this.analyser.getByteFrequencyData(this.data);
        const len = this.data.length;
        const bassBins = this.data.slice(0, Math.floor(len * 0.15));
        const trebleBins = this.data.slice(Math.floor(len * 0.6), len);

        const rawBass = (bassBins.reduce((a, b) => a + b, 0) / bassBins.length / 255) * state.audioSensitivity;
        const rawTreble = (trebleBins.reduce((a, b) => a + b, 0) / trebleBins.length / 255) * state.audioSensitivity;
        const rawVol = (this.data.reduce((a, b) => a + b, 0) / len / 255) * state.audioSensitivity;

        this.bass = lerp(this.bass, rawBass, Math.min(1, dt * 10));
        this.treble = lerp(this.treble, rawTreble, Math.min(1, dt * 10));
        this.volume = lerp(this.volume, rawVol, Math.min(1, dt * 10));

        const now = performance.now();
        if ((this.volume - this.lastVolume) > 0.14 && (now - this.lastBeatTime > 200)) {
            this.beat = true;
            this.lastBeatTime = now;
        } else {
            this.beat = false;
        }
        this.lastVolume = this.volume;

        this.audioScaleOffset = lerp(this.audioScaleOffset, this.bass * 0.35, Math.min(1, dt * 8));
    }
}

// LEGACY MATHEMATICAL CANVAS CORE
class LegacyFlowerLayer {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.width = 400;
        this.canvas.height = 400;
        this.ctx = this.canvas.getContext('2d');
    }
    render(time, petals, size, hue) {
        const ctx = this.ctx;
        const cw = this.canvas.width;
        const ch = this.canvas.height;
        const cx = cw / 2;
        const cy = ch / 2;
        ctx.clearRect(0, 0, cw, ch);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 0.22;
        const t = time * rad;
        const rx = size * 0.55 * Math.abs(Math.cos(t)) + 40;
        const ry = size * 0.45 * Math.abs(Math.sin(t)) + 40;
        const kx = 2.4 + Math.sin(time * 0.03) * 0.8;
        const ky = 3.6 + Math.cos(time * 0.02) * 0.6;
        const x = cx + rx * Math.sin(kx * t + Math.PI / 2);
        const y = cy + ry * Math.sin(ky * t + Math.PI / 2);
        const x1 = cx + rx * Math.sin(kx * t + Math.PI);
        const y1 = cy - ry * Math.sin(ky * t + Math.PI);
        const x2 = cx + rx * Math.sin(kx * t);
        const y2 = cy - ry * Math.sin(ky * t);
        ctx.beginPath();
        ctx.strokeStyle = `hsla(${hue}, 100%, 68%, 0.85)`;
        ctx.moveTo(x - cx, y - cy);
        ctx.quadraticCurveTo(x1 - cx, y1 - cy, x2 - cx, y2 - cy);
        ctx.stroke();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < petals; i++) {
            ctx.save();
            ctx.rotate((Math.PI * 2 / petals) * i);
            ctx.drawImage(this.canvas, -cx, -cy, cw, ch);
            ctx.restore();
        }
        ctx.restore();
        return this.canvas;
    }
}

// BACKGROUND ENGINE
class BackgroundEngine {
    constructor() {
        this.stars = Array.from({ length: 120 }, () => ({
            x: Math.random(),
            y: Math.random(),
            size: Math.random() * 2.0 + 0.5,
            alpha: Math.random()
        }));
        this.blossoms = Array.from({ length: 30 }, () => ({
            x: Math.random(),
            y: Math.random(),
            size: Math.random() * 5 + 3,
            speedY: Math.random() * 40 + 20,
            speedX: Math.random() * 20 - 10,
            rot: Math.random() * Math.PI * 2
        }));
    }
    render(ctx, width, height, theme, time) {
        if (!ctx) return;
        ctx.save();
        if (theme === 'black') {
            const grad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, Math.max(width, height) * 0.75);
            grad.addColorStop(0, '#090b10');
            grad.addColorStop(1, '#020204');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
        } else if (theme === 'deep-space') {
            ctx.fillStyle = '#04050d';
            ctx.fillRect(0, 0, width, height);
            this.stars.forEach(s => {
                const tw = Math.sin(time * 2 + s.alpha * 10) * 0.3 + 0.7;
                ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * tw * 0.8})`;
                ctx.beginPath();
                ctx.arc(s.x * width, s.y * height, s.size, 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (theme === 'aurora') {
            ctx.fillStyle = '#050a14';
            ctx.fillRect(0, 0, width, height);
            for (let i = 0; i < 3; i++) {
                const yOff = height * (0.3 + i * 0.2);
                ctx.beginPath();
                ctx.moveTo(0, yOff);
                for (let x = 0; x <= width; x += 50) {
                    const y = yOff + Math.sin(x * 0.005 + time * (0.6 + i * 0.2)) * 50;
                    ctx.lineTo(x, y);
                }
                ctx.lineTo(width, height);
                ctx.lineTo(0, height);
                const col = i === 0 ? 'hsla(160, 100%, 50%, 0.07)' : i === 1 ? 'hsla(270, 100%, 60%, 0.07)' : 'hsla(190, 100%, 50%, 0.07)';
                ctx.fillStyle = col;
                ctx.fill();
            }
        } else if (theme === 'sunset') {
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            grad.addColorStop(0, '#15061a');
            grad.addColorStop(0.5, '#401235');
            grad.addColorStop(1, '#0c0512');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
        } else if (theme === 'ocean') {
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            grad.addColorStop(0, '#04121e');
            grad.addColorStop(1, '#02060b');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
        } else if (theme === 'galaxy') {
            ctx.fillStyle = '#04030a';
            ctx.fillRect(0, 0, width, height);
            const grad = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, width * 0.6);
            grad.addColorStop(0, 'rgba(160, 60, 255, 0.16)');
            grad.addColorStop(0.5, 'rgba(60, 160, 255, 0.07)');
            grad.addColorStop(1, 'transparent');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
            this.stars.forEach(s => {
                ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * 0.7})`;
                ctx.fillRect(s.x * width, s.y * height, s.size, s.size);
            });
        } else if (theme === 'cherry-blossom') {
            const grad = ctx.createLinearGradient(0, 0, 0, height);
            grad.addColorStop(0, '#1a0614');
            grad.addColorStop(1, '#080206');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
            this.blossoms.forEach(b => {
                b.y += b.speedY * 0.016 * 0.01;
                b.x += b.speedX * 0.016 * 0.005;
                if (b.y > 1) b.y = -0.05;
                if (b.x < 0) b.x = 1;
                if (b.x > 1) b.x = 0;
                ctx.save();
                ctx.translate(b.x * width, b.y * height);
                ctx.rotate(b.rot + time * 0.5);
                ctx.fillStyle = 'rgba(255, 170, 210, 0.3)';
                ctx.beginPath();
                ctx.ellipse(0, 0, b.size, b.size * 0.5, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });
        } else if (theme === 'dream') {
            const grad = ctx.createLinearGradient(0, 0, width, height);
            grad.addColorStop(0, '#0a1a2b');
            grad.addColorStop(1, '#2b0a25');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
        } else if (theme === 'neon') {
            ctx.fillStyle = '#020307';
            ctx.fillRect(0, 0, width, height);
            ctx.strokeStyle = 'rgba(112, 243, 255, 0.04)';
            ctx.lineWidth = 1;
            const step = 60;
            for (let x = 0; x < width; x += step) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            for (let y = 0; y < height; y += step) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }
        ctx.restore();
    }
}

// FLOWER OBJECT
class Flower {
    constructor(options = {}) {
        this.id = crypto.randomUUID?.() || Math.random().toString(16).slice(2);
        this.x = options.x || (sceneCanvas ? sceneCanvas.clientWidth / 2 : 400);
        this.y = options.y || (sceneCanvas ? sceneCanvas.clientHeight / 2 : 300);
        this.targetX = this.x;
        this.targetY = this.y;
        this.type = options.type || state.flowerType;
        this.palette = options.palette || state.palette;
        this.petals = options.petals || state.petals;
        this.size = options.size || state.size;
        this.complexity = options.complexity || state.complexity;
        this.symmetry = options.symmetry || state.symmetry;
        this.rotation = options.rotation || 0;
        this.animRotation = Math.random() * Math.PI * 2;
        this.speed = options.speed || state.speed;
        this.glow = options.glow || state.glow;
        this.particleDensity = options.particleDensity || state.particleDensity;
        this.trails = options.trails || state.trails;
        this.physics = options.physics || state.physics;

        this.currentParams = { ...(petalPresets[this.type] || petalPresets.rose) };
        this.targetParams = { ...this.currentParams };

        this.bloomProgress = 1.0;
        this.age = 0;
        this.lifeStage = 'bloom';
        this.motion = { vx: 0, vy: 0, stretch: 1 };
        this.magicState = 'none';
        this.magicTimer = 0;
        this.magicScale = 1.0;

        this.legacy = new LegacyFlowerLayer();
        this.colorShift = Math.random() * 360;
    }

    setType(newType) {
        this.type = newType;
        this.targetParams = { ...(petalPresets[newType] || petalPresets.rose) };
    }

    update(dt) {
        ['curve', 'twist', 'roundness', 'petalWidth', 'detail'].forEach(key => {
            this.currentParams[key] = lerp(this.currentParams[key], this.targetParams[key], Math.min(1, dt * 5));
        });

        if (state.lifeCycleEnabled) {
            this.age += dt * (0.3 + this.speed * 0.4);
            if (this.age < 1.0) {
                this.lifeStage = 'seed';
                this.bloomProgress = lerp(this.bloomProgress, 0.1, dt * 3);
            } else if (this.age < 3.0) {
                this.lifeStage = 'growth';
                this.bloomProgress = lerp(this.bloomProgress, 0.5, dt * 2);
            } else if (this.age < 5.0) {
                this.lifeStage = 'bud';
                this.bloomProgress = lerp(this.bloomProgress, 0.8, dt * 2);
            } else if (this.age < 15.0) {
                this.lifeStage = 'bloom';
                this.bloomProgress = lerp(this.bloomProgress, 1.0, dt * 2);
            } else if (this.age < 25.0) {
                this.lifeStage = 'full';
                this.bloomProgress = 1.0;
            } else if (this.age < 30.0) {
                this.lifeStage = 'wither';
                this.bloomProgress = lerp(this.bloomProgress, 0.4, dt * 0.8);
            } else if (this.age < 34.0) {
                this.lifeStage = 'dissolve';
                this.bloomProgress = lerp(this.bloomProgress, 0, dt * 1.2);
            } else {
                this.lifeStage = 'rebirth';
                this.age = 0;
                this.colorShift = Math.random() * 360;
            }
        } else {
            this.lifeStage = 'bloom';
            this.bloomProgress = lerp(this.bloomProgress, 1.0, Math.min(1, dt * 4));
        }

        if (this.magicState !== 'none') {
            this.magicTimer += dt;
            if (this.magicState === 'contract') {
                this.magicScale = lerp(this.magicScale, 0.65, dt * 8);
                if (this.magicTimer > 0.35) {
                    this.magicState = 'glow';
                    this.magicTimer = 0;
                    particleEngine.spawn(this.x, this.y, 8, this.colorShift, 1.1, 'sparkle');
                }
            } else if (this.magicState === 'glow') {
                this.magicScale = lerp(this.magicScale, 0.8, dt * 6);
                if (this.magicTimer > 0.25) {
                    this.magicState = 'expand';
                    this.magicTimer = 0;
                }
            } else if (this.magicState === 'expand') {
                this.magicScale = lerp(this.magicScale, 1.35, dt * 10);
                if (this.magicTimer > 0.3) {
                    this.magicState = 'reform';
                    this.magicTimer = 0;
                    particleEngine.spawn(this.x, this.y, 14, this.colorShift, 1.4, 'petal');
                }
            } else if (this.magicState === 'reform') {
                this.magicScale = lerp(this.magicScale, 1.0, dt * 5);
                if (this.magicTimer > 0.35) {
                    this.magicState = 'none';
                    this.magicScale = 1.0;
                    this.magicTimer = 0;
                }
            }
        } else {
            this.magicScale = 1.0;
        }

        if (audioEngine.enabled && !state.audioMuted) {
            this.colorShift += audioEngine.treble * 30 * dt;
            if (audioEngine.beat) {
                particleEngine.spawn(this.x, this.y, Math.round(audioEngine.volume * 4 + 1), this.colorShift, 1.0, 'sparkle');
            }
        }

        const dx = state.pointer.x - this.x;
        const dy = state.pointer.y - this.y;
        const dist = Math.hypot(dx, dy) || 1;

        let desiredX = this.targetX;
        let desiredY = this.targetY;

        if (state.mode !== 'draw') {
            const interactRadius = this.size * 1.2;
            if (dist < interactRadius) {
                const strength = Math.max(0.1, state.physics);
                if (state.pointer.down) {
                    const pullFactor = 0.55 * strength;
                    desiredX = lerp(this.targetX, state.pointer.x, pullFactor);
                    desiredY = lerp(this.targetY, state.pointer.y, pullFactor);
                } else {
                    const pullFactor = 0.25 * (1 - dist / interactRadius) * strength;
                    desiredX = lerp(this.targetX, state.pointer.x, pullFactor);
                    desiredY = lerp(this.targetY, state.pointer.y, pullFactor);
                }
            }
        }

        const springStiffness = 30 * (0.2 + state.physics * 0.8);
        const springDamping = 12;

        const forceX = (desiredX - this.x) * springStiffness;
        const forceY = (desiredY - this.y) * springStiffness;

        this.motion.vx = (this.motion.vx + forceX * dt) * Math.exp(-springDamping * dt);
        this.motion.vy = (this.motion.vy + forceY * dt) * Math.exp(-springDamping * dt);

        const maxSpeed = 350;
        const currentSpeed = Math.hypot(this.motion.vx, this.motion.vy);
        if (currentSpeed > maxSpeed) {
            this.motion.vx = (this.motion.vx / currentSpeed) * maxSpeed;
            this.motion.vy = (this.motion.vy / currentSpeed) * maxSpeed;
        }

        this.x += this.motion.vx * dt;
        this.y += this.motion.vy * dt;

        const canvasWidth = sceneCanvas ? (sceneCanvas.clientWidth || window.innerWidth) : window.innerWidth;
        const canvasHeight = sceneCanvas ? (sceneCanvas.clientHeight || window.innerHeight) : window.innerHeight;
        const margin = Math.min(100, Math.max(40, this.size * 0.4));

        if (this.x < margin) {
            this.x = margin;
            this.motion.vx = Math.abs(this.motion.vx) * 0.2;
        } else if (this.x > canvasWidth - margin) {
            this.x = canvasWidth - margin;
            this.motion.vx = -Math.abs(this.motion.vx) * 0.2;
        }

        if (this.y < margin) {
            this.y = margin;
            this.motion.vy = Math.abs(this.motion.vy) * 0.2;
        } else if (this.y > canvasHeight - margin) {
            this.y = canvasHeight - margin;
            this.motion.vy = -Math.abs(this.motion.vy) * 0.2;
        }

        const pointerSpeed = Math.hypot(state.pointer.vx, state.pointer.vy);
        const targetStretch = 1 + clamp(pointerSpeed * 0.008, 0, 0.4) * state.physics;
        this.motion.stretch = lerp(this.motion.stretch, targetStretch, Math.min(1, dt * 6));

        if (!reducedMotion) {
            this.animRotation += (0.4 + this.speed * 1.2) * dt;
        }
    }

    draw(ctx, time) {
        if (!ctx) return;
        const audioOffset = audioEngine.enabled ? audioEngine.audioScaleOffset : 0;
        const effectiveSize = this.size * (1 + audioOffset);
        const width = effectiveSize * this.bloomProgress * this.magicScale;
        if (width <= 2) return;

        const paletteColors = palettes[this.palette] || palettes.neon;
        const baseHue = (this.colorShift + time * 10) % 360;
        const petals = Math.max(3, Math.round(this.petals));
        const spread = this.symmetry * 0.9 + 0.1;
        const params = this.currentParams;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation || 0) * rad + this.animRotation);
        ctx.scale(1, this.motion.stretch);

        // Core Ambient Neon Glow Behind Flower
        const glowVal = clamp(this.glow, 0, 1);
        if (glowVal > 0.02) {
            const ambientGrad = ctx.createRadialGradient(0, 0, width * 0.1, 0, 0, width * 1.1);
            ambientGrad.addColorStop(0, `hsla(${baseHue}, 100%, 65%, ${0.35 * glowVal})`);
            ambientGrad.addColorStop(0.5, `hsla(${(baseHue + 40) % 360}, 90%, 55%, ${0.15 * glowVal})`);
            ambientGrad.addColorStop(1, 'transparent');
            ctx.fillStyle = ambientGrad;
            ctx.beginPath();
            ctx.arc(0, 0, width * 1.1, 0, Math.PI * 2);
            ctx.fill();
        }

        const animTime = time * (1.0 + this.speed * 1.2);

        // 3-LAYER OVERLAPPING PETALS (Outer, Middle, Inner)
        const layers = [
            { scale: 1.0, alpha: 0.85, rotOffset: 0, shadowBlur: glowVal * 25 + 5 },
            { scale: 0.72, alpha: 0.92, rotOffset: Math.PI / petals, shadowBlur: glowVal * 15 + 3 },
            { scale: 0.45, alpha: 0.98, rotOffset: 0, shadowBlur: glowVal * 10 }
        ];

        layers.forEach((layer, layerIdx) => {
            const layerWidth = width * layer.scale;
            const layerHue = (baseHue + layerIdx * 25) % 360;

            if (glowVal > 0.05) {
                ctx.shadowColor = `hsla(${layerHue}, 100%, 75%, ${0.3 * glowVal})`;
                ctx.shadowBlur = layer.shadowBlur;
            } else {
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
            }

            ctx.globalAlpha = layer.alpha * this.bloomProgress;

            for (let i = 0; i < petals; i++) {
                const angle = (i / petals) * Math.PI * 2 + layer.rotOffset;
                const waveOffset = Math.sin(animTime * 1.5 + i * 0.7 + layerIdx) * 0.08 * (1 + this.complexity);
                const rot = angle + waveOffset;
                const length = layerWidth * (0.85 + 0.12 * Math.sin(i * 2.4 + animTime + layerIdx));
                const inner = layerWidth * 0.12;
                const outer = length;
                const control = length * (params.curve * 0.8 + 0.5) * spread;
                const twist = params.twist * 0.6;
                const back = length * (0.08 + params.roundness * 0.24);

                ctx.save();
                ctx.rotate(rot);

                const pGrad = ctx.createLinearGradient(0, 0, outer, -back);
                const colorA = paletteColors[layerIdx % paletteColors.length] || `hsla(${layerHue}, 95%, 65%, 0.9)`;
                const colorB = paletteColors[(layerIdx + 1) % paletteColors.length] || `hsla(${(layerHue + 40) % 360}, 90%, 58%, 0.8)`;
                const colorC = paletteColors[(layerIdx + 2) % paletteColors.length] || `hsla(${(layerHue + 80) % 360}, 85%, 75%, 0.9)`;

                pGrad.addColorStop(0.0, `hsla(${(layerHue + 10) % 360}, 100%, 85%, 0.95)`);
                pGrad.addColorStop(0.3, colorA);
                pGrad.addColorStop(0.7, colorB);
                pGrad.addColorStop(1.0, colorC);

                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.bezierCurveTo(
                    inner * twist, inner * 0.2,
                    outer * 0.15, -control,
                    outer, -back
                );
                ctx.bezierCurveTo(
                    outer * 1.12, -back * params.curve,
                    outer * 0.9, control * 0.92,
                    0, 0
                );

                ctx.fillStyle = pGrad;
                ctx.fill();

                ctx.strokeStyle = `hsla(${(layerHue + 160) % 360}, 100%, 85%, 0.45)`;
                ctx.lineWidth = 1.1;
                ctx.stroke();

                if (this.complexity > 0.25) {
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.quadraticCurveTo(outer * 0.4, -control * 0.4, outer * 0.8, -back * 0.6);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.18 * (1 + this.complexity)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }

                ctx.restore();
            }
        });

        // Glowing Center Core & Stamen Pistils
        ctx.save();
        ctx.shadowColor = `hsla(${baseHue}, 100%, 80%, 0.6)`;
        ctx.shadowBlur = 15;

        const centerGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, width * 0.18);
        centerGrad.addColorStop(0, '#ffffff');
        centerGrad.addColorStop(0.3, `hsla(${baseHue}, 100%, 85%, 0.95)`);
        centerGrad.addColorStop(0.7, `hsla(${(baseHue + 50) % 360}, 95%, 65%, 0.8)`);
        centerGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = centerGrad;
        ctx.beginPath();
        ctx.arc(0, 0, width * 0.18, 0, Math.PI * 2);
        ctx.fill();

        const stamenCount = Math.min(16, petals * 2);
        const stamenRadius = width * 0.14;
        ctx.fillStyle = `hsla(${(baseHue + 60) % 360}, 100%, 90%, 0.9)`;
        for (let s = 0; s < stamenCount; s++) {
            const stamenAngle = (s / stamenCount) * Math.PI * 2 + animTime * 0.5;
            const sx = Math.cos(stamenAngle) * stamenRadius;
            const sy = Math.sin(stamenAngle) * stamenRadius;
            const dotSize = 2.0 + Math.sin(animTime * 2 + s) * 0.8;
            ctx.beginPath();
            ctx.arc(sx, sy, dotSize, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        const legacyCanvas = this.legacy.render(time * 24, petals, width * 0.7, baseHue);
        ctx.save();
        ctx.globalAlpha = 0.3 * this.bloomProgress;
        ctx.drawImage(legacyCanvas, -width * 0.7, -width * 0.7, width * 1.4, width * 1.4);
        ctx.restore();

        if (this.type === 'galaxy' || state.theme === 'galaxy') {
            for (let i = 0; i < 4; i++) {
                const orbit = width * (0.35 + i * 0.14);
                ctx.save();
                ctx.rotate(animTime * 0.3 + i * 0.8);
                ctx.strokeStyle = `hsla(${(baseHue + i * 40) % 360}, 95%, 85%, ${0.22 * this.bloomProgress})`;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.ellipse(0, 0, orbit, orbit * 0.45, Math.PI / 4, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }
        }

        ctx.restore();
    }

    isInside(px, py) {
        return Math.hypot(px - this.x, py - this.y) < this.size * 0.85;
    }

    triggerMagic() {
        if (this.magicState !== 'none') return;
        this.magicState = 'contract';
        this.magicTimer = 0;
        particleEngine.spawn(this.x, this.y, 8, this.colorShift, 1.1, 'sparkle');
    }

    explode() {
        particleEngine.spawn(this.x, this.y, 22, this.colorShift, 1.8, 'petal');
    }
}

// DRAW ENGINE (With Brush Styles, Eraser, Undo/Redo Capped at 100)
class DrawEngine {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.strokes = [];
        this.redoStack = [];
        this.currentStroke = null;
        this.pointerDown = false;
        this.maxHistory = 100;
        this.bindEvents();
    }
    bindEvents() {
        if (!this.canvas) return;
        this.canvas.addEventListener('pointerdown', this.onDown.bind(this));
        this.canvas.addEventListener('pointermove', this.onMove.bind(this));
        window.addEventListener('pointerup', this.onUp.bind(this));
        window.addEventListener('pointercancel', this.onUp.bind(this));
    }
    onDown(e) {
        if (state.mode !== 'draw') return;
        this.pointerDown = true;
        this.canvas.setPointerCapture(e.pointerId);
        const pt = this.getPoint(e);
        this.currentStroke = {
            tool: state.drawTool,
            style: state.brushStyle,
            color: state.drawColor,
            size: state.brushSize,
            points: [pt]
        };
        this.strokes.push(this.currentStroke);
        if (this.strokes.length > this.maxHistory) {
            this.strokes.shift();
        }
        this.redoStack.length = 0;
        this.redraw();
    }
    onMove(e) {
        if (!this.pointerDown || !this.currentStroke) return;
        const pt = this.getPoint(e);
        const last = this.currentStroke.points[this.currentStroke.points.length - 1];
        if (Math.hypot(pt.x - last.x, pt.y - last.y) < 1.5) return;
        this.currentStroke.points.push(pt);
        this.redraw();
    }
    onUp() {
        this.pointerDown = false;
        this.currentStroke = null;
    }
    redraw() {
        if (!this.ctx || !this.canvas) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        for (const stroke of this.strokes) {
            if (!stroke.points.length) continue;
            this.ctx.save();
            this.ctx.lineCap = 'round';
            this.ctx.lineJoin = 'round';
            this.ctx.lineWidth = stroke.size;
            this.ctx.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
            this.ctx.strokeStyle = stroke.color;

            if (stroke.tool === 'brush') {
                if (stroke.style === 'glow') {
                    this.ctx.shadowColor = stroke.color;
                    this.ctx.shadowBlur = 12;
                    this.ctx.globalAlpha = 0.95;
                } else if (stroke.style === 'neon') {
                    this.ctx.shadowColor = stroke.color;
                    this.ctx.shadowBlur = 20;
                    this.ctx.globalAlpha = 1.0;
                } else if (stroke.style === 'soft') {
                    this.ctx.shadowColor = stroke.color;
                    this.ctx.shadowBlur = 8;
                    this.ctx.globalAlpha = 0.8;
                } else if (stroke.style === 'pencil') {
                    this.ctx.shadowColor = 'transparent';
                    this.ctx.shadowBlur = 0;
                    this.ctx.globalAlpha = 0.6;
                } else {
                    this.ctx.shadowColor = 'transparent';
                    this.ctx.shadowBlur = 0;
                    this.ctx.globalAlpha = 1.0;
                }
            } else {
                this.ctx.shadowColor = 'transparent';
                this.ctx.shadowBlur = 0;
                this.ctx.globalAlpha = 1.0;
            }

            this.ctx.beginPath();
            const pts = stroke.points;
            this.ctx.moveTo(pts[0].x, pts[0].y);
            if (pts.length === 1) {
                this.ctx.lineTo(pts[0].x + 0.1, pts[0].y + 0.1);
            } else {
                for (let i = 1; i < pts.length; i++) {
                    const midX = (pts[i - 1].x + pts[i].x) / 2;
                    const midY = (pts[i - 1].y + pts[i].y) / 2;
                    this.ctx.quadraticCurveTo(pts[i - 1].x, pts[i - 1].y, midX, midY);
                }
                this.ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
            }
            this.ctx.stroke();
            this.ctx.restore();
        }
    }
    undo() {
        if (this.strokes.length) {
            this.redoStack.push(this.strokes.pop());
            this.redraw();
        }
    }
    redo() {
        if (this.redoStack.length) {
            this.strokes.push(this.redoStack.pop());
            this.redraw();
        }
    }
    clear() {
        this.strokes = [];
        this.redoStack = [];
        if (this.ctx && this.canvas) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
    getPoint(e) {
        const rect = this.canvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }
}

// INITIALIZE ENGINES
const particleEngine = new ParticleEngine(180);
const audioEngine = new AudioEngine();
const backgroundEngine = new BackgroundEngine();
const drawEngine = new DrawEngine(drawCanvas, drawCtx);

function addFlower(x, y, customProps = {}) {
    if (state.flowers.length >= MAX_GARDEN_FLOWERS) {
        showToast('Garden limit reached (Max 12)');
        return null;
    }
    const flower = new Flower({ x, y, ...customProps });
    if (state.lockShape) flower.setType(state.flowerType);
    if (state.lockColor) flower.palette = state.palette;
    if (state.lockPetals) flower.petals = state.petals;
    state.flowers.push(flower);
    return flower;
}

function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    [sceneCanvas, drawCanvas].forEach(canvas => {
        if (!canvas) return;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    });

    drawEngine.redraw();

    state.flowers.forEach(f => {
        f.targetX = clamp(f.targetX, 40, width - 40);
        f.targetY = clamp(f.targetY, 40, height - 40);
        f.x = clamp(f.x, 40, width - 40);
        f.y = clamp(f.y, 40, height - 40);
    });
}

function setMode(mode) {
    state.mode = mode;
    ui.modeButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.mode === mode));
    if (ui.flowerControls) ui.flowerControls.classList.toggle('hidden', mode !== 'flower');
    if (ui.drawControls) ui.drawControls.classList.toggle('hidden', mode !== 'draw');
    if (ui.colorControls) ui.colorControls.classList.toggle('hidden', mode !== 'color');
    if (ui.generateControls) ui.generateControls.classList.toggle('hidden', mode !== 'generate');
    if (ui.audioControls) ui.audioControls.classList.toggle('hidden', mode !== 'audio');

    const isDraw = (mode === 'draw');
    if (ui.drawHeaderBar) ui.drawHeaderBar.classList.toggle('hidden', !isDraw);

    if (drawCanvas) drawCanvas.style.pointerEvents = isDraw ? 'auto' : 'none';
    if (sceneCanvas) sceneCanvas.style.pointerEvents = isDraw ? 'none' : 'auto';

    cancelEyeDropper();
}

function renderPaletteButtons(container, paletteList, callback) {
    if (!container) return;
    container.innerHTML = '';
    Object.keys(paletteList).forEach(name => {
        const pal = paletteList[name];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'palette-button';
        btn.style.background = `linear-gradient(135deg, ${pal.slice(0, 2).join(', ')})`;
        btn.title = name;
        btn.addEventListener('click', () => callback(name));
        container.appendChild(btn);
    });
}

function setupQuickSwatches() {
    if (!ui.quickColorSwatches) return;
    ui.quickColorSwatches.innerHTML = '';
    quickColors.forEach(color => {
        const swatch = document.createElement('button');
        swatch.type = 'button';
        swatch.className = 'color-swatch' + (state.drawColor.toLowerCase() === color.toLowerCase() ? ' active' : '');
        swatch.style.backgroundColor = color;
        swatch.title = color;
        swatch.addEventListener('click', () => {
            state.drawColor = color;
            if (ui.drawColorPicker) ui.drawColorPicker.value = color;
            document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
        });
        ui.quickColorSwatches.appendChild(swatch);
    });
}

function cancelEyeDropper() {
    if (!state.eyeDropperActive) return;
    state.eyeDropperActive = false;
    if (ui.eyeDropperBtn) {
        ui.eyeDropperBtn.textContent = 'Pick Canvas Color';
        ui.eyeDropperBtn.classList.remove('active');
    }
    if (state.eyeDropperHandler) {
        window.removeEventListener('pointerdown', state.eyeDropperHandler);
        state.eyeDropperHandler = null;
    }
}

function saveDrawing() {
    if (!drawCanvas) return;
    try {
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = drawCanvas.width;
        exportCanvas.height = drawCanvas.height;
        const exportCtx = exportCanvas.getContext('2d');

        if (state.drawBg === 'white') {
            exportCtx.fillStyle = '#ffffff';
            exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
        } else if (state.drawBg === 'dark') {
            exportCtx.fillStyle = '#040509';
            exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
        } // if transparent, leave canvas clear

        exportCtx.drawImage(drawCanvas, 0, 0);

        const link = document.createElement('a');
        link.href = exportCanvas.toDataURL('image/png');
        link.download = 'bloomverse-drawing.png';
        link.click();
        showToast('Drawing PNG saved!');
    } catch (err) {
        console.warn('Drawing export failed:', err);
    }
}

function setupUI() {
    flowerTypes.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t.id;
        opt.textContent = t.label;
        if (ui.flowerTypeSelect) ui.flowerTypeSelect.appendChild(opt);
    });

    Object.keys(palettes).forEach(p => {
        const opt = document.createElement('option');
        opt.value = p;
        opt.textContent = p.charAt(0).toUpperCase() + p.slice(1);
        if (ui.paletteSelect) ui.paletteSelect.appendChild(opt);
    });

    renderPaletteButtons(ui.colorPaletteButtons, palettes, name => {
        state.palette = name;
        if (ui.paletteSelect) ui.paletteSelect.value = name;
        state.flowers.forEach(f => f.palette = name);
    });

    setupQuickSwatches();

    // Panel Collapse
    if (ui.togglePanelBtn) {
        ui.togglePanelBtn.addEventListener('click', () => {
            state.panelCollapsed = true;
            if (ui.uiShell) ui.uiShell.classList.add('collapsed');
            if (ui.floatingExpandBtn) ui.floatingExpandBtn.classList.remove('hidden');
        });
    }

    if (ui.floatingExpandBtn) {
        ui.floatingExpandBtn.addEventListener('click', () => {
            state.panelCollapsed = false;
            if (ui.uiShell) ui.uiShell.classList.remove('collapsed');
            if (ui.floatingExpandBtn) ui.floatingExpandBtn.classList.add('hidden');
        });
    }

    // Mode Pills
    ui.modeButtons.forEach(btn => {
        btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    // Life Cycle Toggle
    if (ui.lifeCycleToggle) {
        ui.lifeCycleToggle.checked = state.lifeCycleEnabled;
        ui.lifeCycleToggle.addEventListener('change', e => {
            state.lifeCycleEnabled = e.target.checked;
        });
    }

    // Sliders & Selects
    if (ui.flowerTypeSelect) {
        ui.flowerTypeSelect.addEventListener('change', e => {
            state.flowerType = e.target.value;
            state.flowers.forEach(f => f.setType(state.flowerType));
        });
    }
    if (ui.paletteSelect) {
        ui.paletteSelect.addEventListener('change', e => {
            state.palette = e.target.value;
            state.flowers.forEach(f => f.palette = state.palette);
        });
    }
    if (ui.petalsRange) {
        ui.petalsRange.addEventListener('input', e => {
            state.petals = +e.target.value;
            if (ui.petalsValue) ui.petalsValue.textContent = state.petals;
            state.flowers.forEach(f => f.petals = state.petals);
        });
    }
    if (ui.sizeRange) {
        ui.sizeRange.addEventListener('input', e => {
            state.size = +e.target.value;
            if (ui.sizeValue) ui.sizeValue.textContent = state.size;
            state.flowers.forEach(f => f.size = state.size);
        });
    }
    if (ui.complexityRange) {
        ui.complexityRange.addEventListener('input', e => {
            state.complexity = +e.target.value;
            if (ui.complexityValue) ui.complexityValue.textContent = state.complexity.toFixed(2);
            state.flowers.forEach(f => f.complexity = state.complexity);
        });
    }
    if (ui.symmetryRange) {
        ui.symmetryRange.addEventListener('input', e => {
            state.symmetry = +e.target.value;
            if (ui.symmetryValue) ui.symmetryValue.textContent = state.symmetry.toFixed(2);
            state.flowers.forEach(f => f.symmetry = state.symmetry);
        });
    }
    if (ui.speedRange) {
        ui.speedRange.addEventListener('input', e => {
            state.speed = +e.target.value;
            if (ui.speedValue) ui.speedValue.textContent = state.speed.toFixed(2);
            state.flowers.forEach(f => f.speed = state.speed);
        });
    }
    if (ui.rotationRange) {
        ui.rotationRange.addEventListener('input', e => {
            state.rotation = +e.target.value;
            if (ui.rotationValue) ui.rotationValue.textContent = state.rotation;
            state.flowers.forEach(f => f.rotation = state.rotation);
        });
    }
    if (ui.glowRange) {
        ui.glowRange.addEventListener('input', e => {
            state.glow = +e.target.value;
            if (ui.glowValue) ui.glowValue.textContent = state.glow.toFixed(2);
            state.flowers.forEach(f => f.glow = state.glow);
        });
    }
    if (ui.particleRange) {
        ui.particleRange.addEventListener('input', e => {
            state.particleDensity = +e.target.value;
            if (ui.particleValue) ui.particleValue.textContent = state.particleDensity.toFixed(2);
            state.flowers.forEach(f => f.particleDensity = state.particleDensity);
        });
    }
    if (ui.trailsRange) {
        ui.trailsRange.addEventListener('input', e => {
            state.trails = +e.target.value;
            if (ui.trailsValue) ui.trailsValue.textContent = state.trails.toFixed(2);
            state.flowers.forEach(f => f.trails = state.trails);
        });
    }
    if (ui.physicsRange) {
        ui.physicsRange.addEventListener('input', e => {
            state.physics = +e.target.value;
            if (ui.physicsValue) ui.physicsValue.textContent = state.physics.toFixed(2);
            state.flowers.forEach(f => f.physics = state.physics);
        });
    }

    // DRAW WORKSPACE ACTIONS & TOOLBAR
    const setDrawTool = (tool) => {
        state.drawTool = tool;
        const isBrush = (tool === 'brush');
        if (ui.drawToolBrush) ui.drawToolBrush.classList.toggle('active', isBrush);
        if (ui.drawToolEraser) ui.drawToolEraser.classList.toggle('active', !isBrush);
    };

    if (ui.drawToolBrush) ui.drawToolBrush.addEventListener('click', () => setDrawTool('brush'));
    if (ui.drawToolEraser) ui.drawToolEraser.addEventListener('click', () => setDrawTool('eraser'));
    if (ui.drawToolUndo) ui.drawToolUndo.addEventListener('click', () => drawEngine.undo());
    if (ui.drawToolRedo) ui.drawToolRedo.addEventListener('click', () => drawEngine.redo());
    if (ui.drawToolClear) ui.drawToolClear.addEventListener('click', () => {
        if (ui.clearConfirmModal) ui.clearConfirmModal.classList.remove('hidden');
    });
    if (ui.drawSavePngBtn) ui.drawSavePngBtn.addEventListener('click', saveDrawing);
    if (ui.drawFullscreenBtn) {
        ui.drawFullscreenBtn.addEventListener('click', () => {
            try {
                if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen?.();
                } else {
                    document.exitFullscreen?.();
                }
            } catch(e){}
        });
    }

    if (ui.drawBackBtn) ui.drawBackBtn.addEventListener('click', () => setMode('flower'));
    if (ui.drawBackPanelBtn) ui.drawBackPanelBtn.addEventListener('click', () => setMode('flower'));

    // Clear Modal Buttons
    if (ui.cancelClearBtn) {
        ui.cancelClearBtn.addEventListener('click', () => {
            if (ui.clearConfirmModal) ui.clearConfirmModal.classList.add('hidden');
        });
    }
    if (ui.confirmClearBtn) {
        ui.confirmClearBtn.addEventListener('click', () => {
            drawEngine.clear();
            if (ui.clearConfirmModal) ui.clearConfirmModal.classList.add('hidden');
            showToast('Drawing cleared');
        });
    }

    // Brush Styles
    const styleButtons = document.querySelectorAll('#brushStyleButtons .style-pill');
    styleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            styleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.brushStyle = btn.dataset.style;
        });
    });

    // Size Presets
    const presetButtons = document.querySelectorAll('#sizePresetButtons .preset-btn');
    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            presetButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const sz = +btn.dataset.size;
            state.brushSize = sz;
            if (ui.brushSizeRange) ui.brushSizeRange.value = sz;
            if (ui.brushSizeValue) ui.brushSizeValue.textContent = sz;
        });
    });

    if (ui.brushSizeRange) {
        ui.brushSizeRange.addEventListener('input', e => {
            state.brushSize = +e.target.value;
            if (ui.brushSizeValue) ui.brushSizeValue.textContent = state.brushSize;
        });
    }

    if (ui.drawColorPicker) {
        ui.drawColorPicker.addEventListener('input', e => {
            state.drawColor = e.target.value;
            document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        });
    }

    if (ui.drawBgSelect) {
        ui.drawBgSelect.addEventListener('change', e => {
            state.drawBg = e.target.value;
        });
    }

    if (ui.flowerColorPicker) {
        ui.flowerColorPicker.addEventListener('input', e => {
            state.drawColor = e.target.value;
            palettes.solid = [e.target.value, e.target.value, e.target.value, e.target.value];
            state.palette = 'solid';
            if (ui.paletteSelect) ui.paletteSelect.value = 'solid';
            state.flowers.forEach(f => f.palette = 'solid');
        });
    }
    if (ui.accentColorPicker) ui.accentColorPicker.addEventListener('input', e => state.accentColor = e.target.value);

    // Generative Studio
    if (ui.generateBtn) {
        ui.generateBtn.addEventListener('click', () => {
            if (!state.lockShape) state.flowerType = choose(flowerTypes).id;
            if (!state.lockColor) state.palette = choose(Object.keys(palettes));
            if (!state.lockPetals) state.petals = 4 + Math.floor(Math.random() * 18);
            state.size = 120 + Math.floor(Math.random() * 160);
            state.complexity = +(Math.random().toFixed(2));
            state.symmetry = +(0.4 + Math.random() * 0.6).toFixed(2);
            state.speed = +(0.4 + Math.random() * 1.4).toFixed(2);
            state.glow = +(Math.random().toFixed(2));
            state.particleDensity = +(Math.random().toFixed(2));

            if (!state.flowers.length) {
                addFlower(window.innerWidth / 2, window.innerHeight / 2);
            } else {
                state.flowers.forEach(f => {
                    if (!state.lockShape) f.setType(state.flowerType);
                    if (!state.lockColor) f.palette = state.palette;
                    if (!state.lockPetals) f.petals = state.petals;
                    f.size = state.size;
                    f.complexity = state.complexity;
                    f.symmetry = state.symmetry;
                    f.speed = state.speed;
                    f.glow = state.glow;
                    f.particleDensity = state.particleDensity;
                });
            }
            updateUIValues();
        });
    }

    if (ui.gardenBtn) {
        ui.gardenBtn.addEventListener('click', () => {
            addFlower(
                window.innerWidth * (0.2 + Math.random() * 0.6),
                window.innerHeight * (0.2 + Math.random() * 0.6)
            );
        });
    }

    if (ui.lockShape) ui.lockShape.addEventListener('change', e => state.lockShape = e.target.checked);
    if (ui.lockColor) ui.lockColor.addEventListener('change', e => state.lockColor = e.target.checked);
    if (ui.lockPetals) ui.lockPetals.addEventListener('change', e => state.lockPetals = e.target.checked);

    // Audio Engine
    if (ui.audioBtn) {
        ui.audioBtn.addEventListener('click', async () => {
            if (audioEngine.enabled) {
                audioEngine.stop();
                state.audioEnabled = false;
                ui.audioBtn.textContent = 'Enable Mic';
            } else {
                const started = await audioEngine.start();
                if (started) {
                    state.audioEnabled = true;
                    ui.audioBtn.textContent = 'Disable Mic';
                }
            }
        });
    }
    if (ui.muteBtn) {
        ui.muteBtn.addEventListener('click', () => {
            state.audioMuted = !state.audioMuted;
            ui.muteBtn.textContent = state.audioMuted ? 'Unmute' : 'Mute';
        });
    }
    if (ui.audioSensitivityRange) ui.audioSensitivityRange.addEventListener('input', e => state.audioSensitivity = +e.target.value);
    if (ui.backgroundSelect) ui.backgroundSelect.addEventListener('change', e => state.theme = e.target.value);

    // Header Actions
    if (ui.fullscreenBtn) {
        ui.fullscreenBtn.addEventListener('click', () => {
            try {
                if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen?.();
                } else {
                    document.exitFullscreen?.();
                }
            } catch (err) {
                console.warn('Fullscreen error:', err);
            }
        });
    }
    if (ui.saveBtn) ui.saveBtn.addEventListener('click', saveArtwork);
    if (ui.resetBtn) ui.resetBtn.addEventListener('click', resetScene);
    if (ui.copyBtn) ui.copyBtn.addEventListener('click', copySettings);

    // Eyedropper Clean One-Time Interaction
    if (ui.eyeDropperBtn) {
        ui.eyeDropperBtn.addEventListener('click', () => {
            if (state.eyeDropperActive) {
                cancelEyeDropper();
                return;
            }
            state.eyeDropperActive = true;
            ui.eyeDropperBtn.textContent = 'Click Canvas...';
            ui.eyeDropperBtn.classList.add('active');

            state.eyeDropperHandler = (e) => {
                if (!sceneCanvas || !sceneCtx) return;
                const rect = sceneCanvas.getBoundingClientRect();
                const ratio = window.devicePixelRatio || 1;
                const x = Math.floor((e.clientX - rect.left) * ratio);
                const y = Math.floor((e.clientY - rect.top) * ratio);

                try {
                    const data = sceneCtx.getImageData(x, y, 1, 1).data;
                    const hex = '#' + [data[0], data[1], data[2]].map(v => v.toString(16).padStart(2, '0')).join('');
                    state.drawColor = hex;
                    if (ui.drawColorPicker) ui.drawColorPicker.value = hex;
                } catch (err) {
                    console.warn('Eyedropper fetch failed:', err);
                }
                cancelEyeDropper();
            };

            setTimeout(() => {
                window.addEventListener('pointerdown', state.eyeDropperHandler, { once: true });
            }, 50);
        });
    }

    // Pointer Interaction & Click Disambiguation State Machine
    if (sceneCanvas) {
        sceneCanvas.addEventListener('pointerdown', event => {
            if (state.mode === 'draw') return;

            const rect = sceneCanvas.getBoundingClientRect();
            const sceneX = event.clientX - rect.left;
            const sceneY = event.clientY - rect.top;

            state.pointer.x = sceneX;
            state.pointer.y = sceneY;
            state.pointer.down = true;

            if (state.ripples.length < 8) {
                state.ripples.push({ x: sceneX, y: sceneY, radius: 8, alpha: 1.0 });
            }

            if (state.clickTimeout !== null) {
                // DOUBLE CLICK DETECTED!
                clearTimeout(state.clickTimeout);
                state.clickTimeout = null;

                const clickedFlower = state.flowers.find(f => f.isInside(sceneX, sceneY));
                if (clickedFlower) {
                    clickedFlower.explode();
                } else {
                    particleEngine.spawn(sceneX, sceneY, 18, Math.random() * 360, 1.6, 'sparkle');
                }
            } else {
                // SINGLE CLICK TIMER
                state.clickTimeout = setTimeout(() => {
                    state.clickTimeout = null;

                    const clickedFlower = state.flowers.find(f => f.isInside(sceneX, sceneY));
                    if (clickedFlower) {
                        clickedFlower.triggerMagic();
                    } else if (state.mode === 'generate' || state.flowers.length < MAX_GARDEN_FLOWERS) {
                        addFlower(sceneX, sceneY);
                    } else if (state.flowers.length >= MAX_GARDEN_FLOWERS) {
                        showToast('Garden limit reached (Max 12)');
                    }
                }, 250);
            }
        });

        sceneCanvas.addEventListener('pointermove', event => {
            const rect = sceneCanvas.getBoundingClientRect();
            const currentX = event.clientX - rect.left;
            const currentY = event.clientY - rect.top;

            state.pointer.vx = currentX - state.pointer.lastX;
            state.pointer.vy = currentY - state.pointer.lastY;
            state.pointer.x = currentX;
            state.pointer.y = currentY;

            state.pointer.lastX = currentX;
            state.pointer.lastY = currentY;
        });

        window.addEventListener('pointerup', () => state.pointer.down = false);
        window.addEventListener('pointercancel', () => state.pointer.down = false);
    }
}

function updateUIValues() {
    if (ui.petalsValue) ui.petalsValue.textContent = state.petals;
    if (ui.sizeValue) ui.sizeValue.textContent = state.size;
    if (ui.complexityValue) ui.complexityValue.textContent = state.complexity.toFixed(2);
    if (ui.symmetryValue) ui.symmetryValue.textContent = state.symmetry.toFixed(2);
    if (ui.speedValue) ui.speedValue.textContent = state.speed.toFixed(2);
    if (ui.rotationValue) ui.rotationValue.textContent = state.rotation;
    if (ui.glowValue) ui.glowValue.textContent = state.glow.toFixed(2);
    if (ui.particleValue) ui.particleValue.textContent = state.particleDensity.toFixed(2);
    if (ui.trailsValue) ui.trailsValue.textContent = state.trails.toFixed(2);
    if (ui.physicsValue) ui.physicsValue.textContent = state.physics.toFixed(2);

    if (ui.flowerTypeSelect) ui.flowerTypeSelect.value = state.flowerType;
    if (ui.paletteSelect) ui.paletteSelect.value = state.palette;
    if (ui.petalsRange) ui.petalsRange.value = state.petals;
    if (ui.sizeRange) ui.sizeRange.value = state.size;
    if (ui.complexityRange) ui.complexityRange.value = state.complexity;
    if (ui.symmetryRange) ui.symmetryRange.value = state.symmetry;
    if (ui.speedRange) ui.speedRange.value = state.speed;
    if (ui.rotationRange) ui.rotationRange.value = state.rotation;
    if (ui.glowRange) ui.glowRange.value = state.glow;
    if (ui.particleRange) ui.particleRange.value = state.particleDensity;
    if (ui.trailsRange) ui.trailsRange.value = state.trails;
    if (ui.physicsRange) ui.physicsRange.value = state.physics;

    if (ui.lifeStageBadge && state.flowers.length) {
        ui.lifeStageBadge.textContent = state.flowers[0].lifeStage;
    }
}

function saveArtwork() {
    if (!sceneCanvas) return;
    try {
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = sceneCanvas.width;
        exportCanvas.height = sceneCanvas.height;
        const exportCtx = exportCanvas.getContext('2d');

        backgroundEngine.render(exportCtx, exportCanvas.width, exportCanvas.height, state.theme, performance.now() * 0.001);
        exportCtx.drawImage(sceneCanvas, 0, 0);
        if (drawCanvas) exportCtx.drawImage(drawCanvas, 0, 0);

        const link = document.createElement('a');
        link.href = exportCanvas.toDataURL('image/png');
        link.download = 'bloomverse-artwork.png';
        link.click();
    } catch (err) {
        console.warn('PNG Export failed:', err);
    }
}

function copySettings() {
    const settings = {
        mode: state.mode,
        flowerType: state.flowerType,
        palette: state.palette,
        petals: state.petals,
        size: state.size,
        complexity: state.complexity,
        symmetry: state.symmetry,
        speed: state.speed,
        rotation: state.rotation,
        glow: state.glow,
        particleDensity: state.particleDensity,
        theme: state.theme,
        lifeCycleEnabled: state.lifeCycleEnabled
    };
    if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(JSON.stringify(settings, null, 2)).then(() => {
            if (ui.copyBtn) {
                ui.copyBtn.textContent = 'Copied!';
                setTimeout(() => ui.copyBtn.textContent = 'Copy Settings', 1200);
            }
        }).catch(err => console.warn('Clipboard write failed:', err));
    }
}

function resetScene() {
    state.flowerType = 'rose';
    state.palette = 'neon';
    state.petals = 8;
    state.size = 180;
    state.complexity = 0.45;
    state.symmetry = 0.92;
    state.speed = 0.9;
    state.rotation = 0;
    state.glow = 0.55;
    state.particleDensity = 0.34;
    state.trails = 0.45;
    state.physics = 0.52;
    state.lifeCycleEnabled = false;
    state.theme = 'black';
    state.drawTool = 'brush';
    state.brushStyle = 'normal';
    state.brushSize = 18;
    state.drawColor = '#ff6ec7';
    state.drawBg = 'dark';
    state.lockShape = false;
    state.lockColor = false;
    state.lockPetals = false;
    state.flowers = [];

    particleEngine.clear();
    drawEngine.clear();
    addFlower(window.innerWidth / 2, window.innerHeight / 2);
    setMode('flower');
    updateUIValues();
}

// MAIN ANIMATION LOOP (Strict Draw Mode Isolation)
function animate(time) {
    const dt = reducedMotion ? 0.016 : Math.min(0.032, Math.max(0.001, (time - lastFrameTime) / 1000));
    lastFrameTime = time;

    const width = sceneCanvas ? (sceneCanvas.clientWidth || window.innerWidth) : window.innerWidth;
    const height = sceneCanvas ? (sceneCanvas.clientHeight || window.innerHeight) : window.innerHeight;

    if (sceneCtx) {
        if (state.mode === 'draw') {
            // DRAW MODE ISOLATION: Completely skip flowers, particles, physics, and audio!
            if (state.drawBg === 'white') {
                sceneCtx.fillStyle = '#ffffff';
                sceneCtx.fillRect(0, 0, width, height);
            } else if (state.drawBg === 'transparent') {
                sceneCtx.clearRect(0, 0, width, height);
            } else {
                sceneCtx.fillStyle = '#040509';
                sceneCtx.fillRect(0, 0, width, height);
            }
        } else {
            // NORMAL BLOOMVERSE ANIMATED SCENE
            backgroundEngine.render(sceneCtx, width, height, state.theme, time * 0.001);

            if (audioEngine.enabled) {
                audioEngine.update(dt);
                if (ui.audioMeterFill) {
                    ui.audioMeterFill.style.width = `${Math.min(100, audioEngine.volume * 200)}%`;
                }
                if (ui.audioLevel) {
                    ui.audioLevel.textContent = audioEngine.volume.toFixed(2);
                }
            }

            // Render Ripples
            state.ripples = state.ripples.filter(r => {
                r.radius += dt * 300;
                r.alpha -= dt * 2.0;
                if (r.alpha <= 0) return false;
                sceneCtx.save();
                sceneCtx.strokeStyle = `rgba(112, 243, 255, ${r.alpha})`;
                sceneCtx.lineWidth = 1.8;
                sceneCtx.beginPath();
                sceneCtx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
                sceneCtx.stroke();
                sceneCtx.restore();
                return true;
            });

            // Update & Draw Flowers
            const now = time * 0.001;
            if (!state.flowers.length) {
                addFlower(width / 2, height / 2);
            }

            state.flowers.forEach(flower => {
                flower.update(dt);
                flower.draw(sceneCtx, now);
            });

            // Update & Draw Particles
            particleEngine.update(dt);
            particleEngine.draw(sceneCtx);
        }
    }

    updateUIValues();
    animationFrameId = window.requestAnimationFrame(animate);
}

function init() {
    resizeCanvas();
    setupUI();
    addFlower(window.innerWidth / 2, window.innerHeight / 2);
    setMode('flower');
    updateUIValues();
    animate(performance.now());
}

window.addEventListener('load', init);

window.addEventListener('resize', () => {
    resizeCanvas();
});

document.addEventListener('visibilitychange', () => {
    lastFrameTime = performance.now();
});
