// ==========================================
// 1. FICHAS TÉCNICAS Y CÁMARAS DEL RECORRIDO
// ==========================================
const STATIONS = {
    overview: {
        badge: "Layout en \"U\" Invertida",
        dims: "22.0m × 14.0m",
        title: "Recorrido Perimetral y Seguridad",
        desc: "Distribución en \"U\" invertida delimitada por franjas amarillas de 0.10m con flechas direccionales blancas, zona achurada de precaución WIP frente a N3, extintores en muro y portones inferiores con rampas.",
        metrics: [
            "Zona achurada amarilla/negra de congestión WIP",
            "Transpaleta hidráulica, carrito plataforma y carrito rack",
            "Extintores PQS en muros, botiquín y topes de portón"
        ],
        camPos: { x: -3.2, y: 15.2, z: 17.5 },
        target: { x: 0, y: 0.8, z: 0 }
    },
    n1: {
        badge: "Estación N1 • Brazo Izquierdo",
        dims: "Mesa 4.0m × 1.2m × 0.9m",
        title: "Recepción, Selección y Transpaleta",
        desc: "Ingreso por portón inferior izquierdo. Parihuelas con pilas de jabas naranjas y verdes, mesa de selección vertical con canaletas laterales hacia tachos de 120L, mesa auxiliar norte y transpaleta hidráulica amarilla.",
        metrics: [
            "Transpaleta hidráulica amarilla cargando pallet",
            "Mesa inox con canaletas y tachos 120L con ruedas",
            "Extintor de seguridad y señalización en muro oeste"
        ],
        camPos: { x: -6.2, y: 4.5, z: 7.8 },
        target: { x: -6.8, y: 0.8, z: 2.2 }
    },
    n2: {
        badge: "Estación N2 • Esquina Norte-Oeste",
        dims: "Túnel 4.5m + Rodillos 1.0m",
        title: "Túnel de Lavado y Carrito Plataforma",
        desc: "Túnel de aspersión girado 90° en la esquina superior izquierda con tiras PVC, manifold con válvulas rojas y manómetros, tanque dosificador azul/blanco y mesa de rodillos por gravedad hacia el carrito plataforma.",
        metrics: [
            "Manifold superior con manómetros y válvulas rojas",
            "Bandeja colectora inclinada con drenaje a rejilla",
            "Carrito plataforma metálico de 4 ruedas en pasillo"
        ],
        camPos: { x: -5.2, y: 4.5, z: -0.2 },
        target: { x: -5.5, y: 1.0, z: -4.4 }
    },
    n3: {
        badge: "Estación N3 • Cuello de Botella",
        dims: "Zona Achurada + Tolva 2.2m",
        title: "Congestión WIP, Balanza y Tolva Cónica",
        desc: "Sobre el área achurada de seguridad amarilla/negra se acumulan 18 jabas en 4 columnas desordenadas. Incluye balanza digital de plataforma en piso con visor, tolva cónica con escalera y dosificador de 1 boquilla.",
        metrics: [
            "Zona achurada amarilla/negra de precaución WIP",
            "18 jabas apiladas en 4 columnas + balanza de piso",
            "Tolva cónica inox con escalera y estantes de insumos"
        ],
        camPos: { x: 4.8, y: 4.8, z: 0.2 },
        target: { x: 5.8, y: 1.1, z: -3.8 }
    },
    n4: {
        badge: "Estación N4 • Brazo Derecho",
        dims: "Selladora + Embalaje + Despacho",
        title: "Carrito de Bandejas, Sellado y Salida",
        desc: "Carrito multi-nivel con bandejas de frascos sin sellar bajando por el pasillo derecho. Mesa con selladora de pedal, mesa de embalaje con dispensador de cinta, cajas corrugadas, rollo de film stretch y portón de salida.",
        metrics: [
            "Carrito inox de 3 niveles con bandejas y frascos",
            "Selladora térmica, dispensador de cinta y cajas",
            "Parihuelas de despacho + rollo de film stretch"
        ],
        camPos: { x: 5.8, y: 4.5, z: 7.8 },
        target: { x: 6.5, y: 0.8, z: 2.2 }
    }
};

// ==========================================
// 2. ESCENA, CÁMARA Y RENDERIZADO
// ==========================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xECEAE4);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(STATIONS.overview.camPos.x, STATIONS.overview.camPos.y, STATIONS.overview.camPos.z);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
container.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2 - 0.04;
controls.minDistance = 1.8;
controls.maxDistance = 32;
controls.target.set(0, 0.8, 0);

// ==========================================
// 3. ILUMINACIÓN ARQUITECTÓNICA (SOL 45°)
// ==========================================
scene.add(new THREE.AmbientLight(0xffffff, 0.58));

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x64748b, 0.4);
hemiLight.position.set(0, 20, 0);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.05);
sunLight.position.set(-15, 19, 13);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 48;
const d = 15;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
sunLight.shadow.bias = -0.0004;
scene.add(sunLight);

// ==========================================
// 4. TEXTURAS PROCEDURALES (CONCRETO Y ZONA DE SEGURIDAD)
// ==========================================
function createConcreteTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#c4c9ce';
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 6500; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
        ctx.fillRect(x, y, 2, 2);
    }
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.48)';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, 512, 512);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(11, 7);
    return tex;
}

// Textura procedural de alta definición para la zona achurada amarilla y negra
function createHazardZoneTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Fondo amarillo seguridad
    ctx.fillStyle = '#eab308';
    ctx.fillRect(0, 0, 512, 512);

    // Franjas diagonales negras
    ctx.fillStyle = '#1e293b';
    const stripeW = 42;
    for (let i = -512; i < 1024; i += stripeW * 2) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + stripeW, 0);
        ctx.lineTo(i + stripeW - 512, 512);
        ctx.lineTo(i - 512, 512);
        ctx.closePath();
        ctx.fill();
    }

    // Borde perimetral amarillo grueso
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 24;
    ctx.strokeRect(0, 0, 512, 512);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
}

const mats = {
    floor: new THREE.MeshStandardMaterial({ map: createConcreteTexture(), roughness: 0.62, metalness: 0.05 }),
    hazardZone: new THREE.MeshBasicMaterial({ map: createHazardZoneTexture() }),
    concreteWall: new THREE.MeshStandardMaterial({ color: 0xd4d8dd, roughness: 0.82 }),
    concreteCut: new THREE.MeshStandardMaterial({ color: 0xb8bec6, roughness: 0.85 }),
    plinthGreen: new THREE.MeshStandardMaterial({ color: 0x4b6352, roughness: 0.72 }),
    yellowLine: new THREE.MeshBasicMaterial({ color: 0xeab308 }),
    whiteArrow: new THREE.MeshBasicMaterial({ color: 0xf8fafc }),
    stainless: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.82, roughness: 0.22 }),
    stainlessDark: new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.32 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.92, roughness: 0.12 }),
    conveyorBelt: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78 }),
    palletJackYellow: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.3 }),
    motorBlue: new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.5, roughness: 0.4 }),
    valveRed: new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 }),
    wood: new THREE.MeshStandardMaterial({ color: 0xb87d44, roughness: 0.82 }),
    woodDark: new THREE.MeshStandardMaterial({ color: 0x8f5d2e, roughness: 0.88 }),
    crateOrange: new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.55 }),
    crateGreen: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.55 }),
    fruitGreen: new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.45 }),
    fruitOrange: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.45 }),
    binRed: new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.48 }),
    binGrey: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.48 }),
    tankWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 }),
    hoseBlue: new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 }),
    cardboard: new THREE.MeshStandardMaterial({ color: 0xc49a6c, roughness: 0.82 }),
    cardboardTape: new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 }),
    stretchFilm: new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.52, roughness: 0.15 }),
    pvcStrip: new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42, roughness: 0.1 }),
    windowGlass: new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.5, roughness: 0.08 }),
    screenGlow: new THREE.MeshBasicMaterial({ color: 0x10b981 }),
    blackRubber: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 }),
    alertRust: new THREE.MeshStandardMaterial({ color: 0xA8432A, emissive: 0xA8432A, emissiveIntensity: 0.5, roughness: 0.45, metalness: 0.15 }),
    hmiFrame: new THREE.MeshStandardMaterial({ color: 0x2b2f36, roughness: 0.55, metalness: 0.35 })
};

// ==========================================
// 4b. PANTALLAS HMI CON DATOS EN VIVO (fondo sólido, sin degradados)
// ==========================================
const liveScreens = [];

function createHMIScreenMaterial(w, h) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    const tex = new THREE.CanvasTexture(canvas);
    const mat = new THREE.MeshBasicMaterial({ map: tex });
    return { canvas, ctx, tex, mat };
}

// Dibuja una pantalla tipo HMI industrial: fondo sólido oscuro, borde fino, texto plano
function paintHMIScreen(screen, lines) {
    const { ctx, canvas } = screen;
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = '#1b2430';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(201, 198, 189, 0.4)';
    ctx.lineWidth = Math.max(2, w * 0.015);
    ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, w - ctx.lineWidth, h - ctx.lineWidth);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    lines.forEach(ln => {
        ctx.fillStyle = ln.color;
        ctx.font = ln.font;
        ctx.fillText(ln.text, w * (ln.x !== undefined ? ln.x : 0.09), ln.y);
    });
    screen.tex.needsUpdate = true;
}

function registerLiveScreen(updateFn, periodSec) {
    liveScreens.push({ updateFn, periodSec, nextAt: Math.random() * periodSec });
}

function tickLiveScreens(elapsed) {
    liveScreens.forEach(s => {
        if (elapsed >= s.nextAt) {
            s.updateFn();
            s.nextAt = elapsed + s.periodSec * (0.85 + Math.random() * 0.3);
        }
    });
}

// ==========================================
// 5. ARQUITECTURA DE LA NAVE (22m × 14m)
// ==========================================
const facility = new THREE.Group();
scene.add(facility);

// Piso 22m x 14m
const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(22.6, 0.32, 14.6), mats.floor);
floorMesh.position.y = -0.16;
floorMesh.receiveShadow = true;
facility.add(floorMesh);

function addWallBlock(w, h, d, x, y, z) {
    const g = new THREE.Group();
    const plinthH = Math.min(h, 1.2);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w, plinthH, d), mats.plinthGreen);
    plinth.position.y = plinthH / 2;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    g.add(plinth);

    if (h > 1.2) {
        const upperH = h - 1.2;
        const upper = new THREE.Mesh(new THREE.BoxGeometry(w, upperH, d), mats.concreteWall);
        upper.position.y = 1.2 + upperH / 2;
        upper.castShadow = true;
        upper.receiveShadow = true;
        g.add(upper);
    }
    g.position.set(x, y, z);
    facility.add(g);
}

// Muro Norte (Z = -7.15) con 4 ventanas altas rectangulares y columnas estructurales
addWallBlock(22.6, 2.1, 0.3, 0, 0, -7.15);
addWallBlock(22.6, 0.4, 0.3, 0, 2.8, -7.15);
[-11.15, -5.5, 0, 5.5, 11.15].forEach(px => {
    addWallBlock(0.45, 3.2, 0.42, px, 0, -7.12);
});
[-8.3, -2.75, 2.75, 8.3].forEach(wx => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.85, 0.72, 0.14), mats.stainlessDark);
    frame.position.set(wx, 2.45, -7.15);
    facility.add(frame);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(4.75, 0.64, 0.06), mats.windowGlass);
    glass.position.set(wx, 2.45, -7.15);
    facility.add(glass);
});

// Muro Sur (corte arquitectónico bajo frontal, Z = 7.15)
addWallBlock(22.6, 0.72, 0.32, 0, 0, 7.15);

// Muro Oeste (Izquierdo, X = -11.15) con portón enrollable en esquina INFERIOR izquierda (Z: 2.8 a 5.8)
addWallBlock(0.3, 2.1, 9.8, -11.15, 0, -2.1);
addWallBlock(0.3, 0.4, 9.8, -11.15, 2.8, -2.1);
// 2 Ventanas altas en muro oeste
[-4.5, -0.2].forEach(wz => {
    const wFrame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.70, 3.6), mats.stainlessDark);
    wFrame.position.set(-11.15, 2.45, wz);
    facility.add(wFrame);
    const wGlass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.62, 3.5), mats.windowGlass);
    wGlass.position.set(-11.15, 2.45, wz);
    facility.add(wGlass);
});
addWallBlock(0.3, 3.2, 1.3, -11.15, 0, 6.45);
addWallBlock(0.3, 0.4, 3.0, -11.15, 2.8, 4.3);

// Portón enrollable izquierdo inferior + rampa
const rollLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 3.1, 18), mats.stainlessDark);
rollLeft.rotation.x = Math.PI / 2;
rollLeft.position.set(-11.35, 2.76, 4.3);
facility.add(rollLeft);

const rampLeft = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 3.0), mats.concreteCut);
rampLeft.position.set(-12.05, -0.07, 4.3);
rampLeft.rotation.z = 0.08;
rampLeft.receiveShadow = true;
facility.add(rampLeft);

// Muro Este (Derecho, X = 11.15) con portón enrollable en esquina INFERIOR derecha (Z: 2.8 a 5.8)
addWallBlock(0.3, 3.2, 9.8, 11.15, 0, -2.1);
addWallBlock(0.3, 3.2, 1.3, 11.15, 0, 6.45);
addWallBlock(0.3, 0.4, 3.0, 11.15, 2.8, 4.3);

const rollRight = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 3.1, 18), mats.stainlessDark);
rollRight.rotation.x = Math.PI / 2;
rollRight.position.set(11.35, 2.76, 4.3);
facility.add(rollRight);

const rampRight = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 3.0), mats.concreteCut);
rampRight.position.set(12.05, -0.07, 4.3);
rampRight.rotation.z = -0.08;
rampRight.receiveShadow = true;
facility.add(rampRight);

// ==========================================
// 6. SEÑALIZACIÓN DE SEGURIDAD Y CORREDOR EN "U"
// ==========================================
function addYellowFloorLine(w, d, x, z) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mats.yellowLine);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.004, z);
    facility.add(m);
}

// Líneas amarillas dibujando el corredor en "U" invertida
// Borde exterior de la U
addYellowFloorLine(0.11, 8.2, -5.8, 2.5);   // Subida izquierda exterior
addYellowFloorLine(9.2, 0.11, -1.25, -1.55); // Tramo superior exterior
addYellowFloorLine(0.11, 8.2, 3.3, 2.5);    // Bajada derecha exterior

// Borde interior de la U (isla central vacía)
addYellowFloorLine(0.11, 6.4, -4.0, 3.4);   // Subida izquierda interior
addYellowFloorLine(5.6, 0.11, -1.25, 0.25); // Tramo superior interior
addYellowFloorLine(0.11, 6.4, 1.5, 3.4);    // Bajada derecha interior

// Flechas direccionales blancas en el piso indicando el sentido en "U"
function addFloorArrow(x, z, rotY) {
    const arrowGroup = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.55), mats.whiteArrow);
    shaft.rotation.x = -Math.PI / 2;
    arrowGroup.add(shaft);

    const head = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.32, 3), mats.whiteArrow);
    head.rotation.x = -Math.PI / 2;
    head.scale.set(1, 0.01, 1);
    head.position.z = -0.40;
    arrowGroup.add(head);

    arrowGroup.position.set(x, 0.005, z);
    arrowGroup.rotation.y = rotY;
    facility.add(arrowGroup);
}

addFloorArrow(-4.9, 4.2, 0);             // Subiendo por izquierda
addFloorArrow(-4.9, 0.8, 0);             // Subiendo hacia N2
addFloorArrow(-2.6, -0.65, -Math.PI / 2); // Girando a derecha
addFloorArrow(0.2, -0.65, -Math.PI / 2);  // Cruzando tramo superior
addFloorArrow(2.4, 1.2, Math.PI);        // Bajando por derecha
addFloorArrow(2.4, 4.4, Math.PI);        // Bajando hacia despacho N4

// ZONA ACHURADA AMARILLA/NEGRA DE CONGESTIÓN WIP FRENTE A N3 (3.4m x 2.8m)
const hazardMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.7), mats.hazardZone);
hazardMesh.rotation.x = -Math.PI / 2;
hazardMesh.position.set(5.0, 0.005, -1.65);
facility.add(hazardMesh);

// Marco de alerta pulsante (rojo-ladrillo apagado) alrededor de la zona de cuello de botella
const hazardOutlineGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(3.52, 2.82));
const hazardOutlineMat = new THREE.LineBasicMaterial({ color: 0xA8432A, transparent: true, opacity: 0.55 });
const hazardOutline = new THREE.LineSegments(hazardOutlineGeo, hazardOutlineMat);
hazardOutline.rotation.x = -Math.PI / 2;
hazardOutline.position.set(5.0, 0.03, -1.65);
facility.add(hazardOutline);

// Extintores contra incendios PQS en muros con placa roja de seguridad
function addWallExtinguisher(x, z, rotY) {
    const extGroup = new THREE.Group();
    // Placa señalética roja en muro
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.45), mats.valveRed);
    sign.position.set(0, 1.65, 0.01);
    extGroup.add(sign);

    // Cilindro extintor rojo
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.52, 14), mats.valveRed);
    cyl.position.set(0, 1.15, 0.11);
    cyl.castShadow = true;
    extGroup.add(cyl);

    // Válvula y manguera negra
    const nozzle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.12), mats.blackRubber);
    nozzle.position.set(0, 1.44, 0.11);
    extGroup.add(nozzle);

    extGroup.position.set(x, 0, z);
    extGroup.rotation.y = rotY;
    scene.add(extGroup);
}

addWallExtinguisher(-10.98, 1.8, Math.PI / 2);  // Extintor junto a portón N1
addWallExtinguisher(0, -6.90, 0);               // Extintor central muro norte
addWallExtinguisher(10.98, 1.8, -Math.PI / 2);  // Extintor junto a portón N4

// Topes de seguridad amarillos/negros en los marcos de ambos portones
[-10.95, 10.95].forEach(bx => {
    [2.72, 5.88].forEach(bz => {
        const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.95, 12), mats.palletJackYellow);
        bollard.position.set(bx, 0.475, bz);
        bollard.castShadow = true;
        scene.add(bollard);
    });
});

// ==========================================
// 7. GENERADORES DE EQUIPOS Y HERRAMIENTAS DE LUJO
// ==========================================
function createDetailedPallet(x, z, rotY = 0) {
    const p = new THREE.Group();
    [-0.42, 0, 0.42].forEach(lz => {
        const runner = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.03, 0.10), mats.woodDark);
        runner.position.set(0, 0.015, lz);
        runner.castShadow = true;
        p.add(runner);
    });
    [-0.50, 0, 0.50].forEach(bx => {
        [-0.42, 0, 0.42].forEach(bz => {
            const block = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.10), mats.woodDark);
            block.position.set(bx, 0.075, bz);
            p.add(block);
        });
    });
    for (let i = 0; i < 6; i++) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 1.00), mats.wood);
        slat.position.set(-0.50 + i * 0.20, 0.135, 0);
        slat.castShadow = true;
        slat.receiveShadow = true;
        p.add(slat);
    }
    p.position.set(x, 0, z);
    p.rotation.y = rotY;
    scene.add(p);
    return p;
}

function createDetailedCrate(x, y, z, colorType = 'orange', filled = true, rotY = 0) {
    const c = new THREE.Group();
    const mat = colorType === 'orange' ? mats.crateOrange : mats.crateGreen;

    const base = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.025, 0.38), mat);
    base.position.y = -0.13;
    base.castShadow = true;
    c.add(base);

    const wallL1 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.28, 0.025), mat);
    wallL1.position.set(0, 0, 0.18);
    wallL1.castShadow = true;
    c.add(wallL1);

    const wallL2 = wallL1.clone();
    wallL2.position.z = -0.18;
    c.add(wallL2);

    const wallS1 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.28, 0.38), mat);
    wallS1.position.set(0.28, 0, 0);
    wallS1.castShadow = true;
    c.add(wallS1);

    const wallS2 = wallS1.clone();
    wallS2.position.x = -0.28;
    c.add(wallS2);

    if (filled) {
        const fruitMat = colorType === 'orange' ? mats.fruitOrange : mats.fruitGreen;
        const fruitGeo = new THREE.SphereGeometry(0.044, 8, 8);
        for (let fx = -0.20; fx <= 0.20; fx += 0.10) {
            for (let fz = -0.11; fz <= 0.11; fz += 0.11) {
                const fruit = new THREE.Mesh(fruitGeo, fruitMat);
                fruit.position.set(fx + (Math.random() - 0.5) * 0.02, 0.05, fz + (Math.random() - 0.5) * 0.02);
                c.add(fruit);
            }
        }
    }

    c.position.set(x, y, z);
    c.rotation.y = rotY;
    scene.add(c);
    return c;
}

function createIndustrialBin(x, z, colorMat) {
    const b = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.76, 18), colorMat);
    body.position.y = 0.42;
    body.castShadow = true;
    b.add(body);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.02, 8, 20), colorMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.80;
    b.add(rim);

    [-0.18, 0.18].forEach(wx => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 12), mats.blackRubber);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wx, 0.05, -0.22);
        b.add(wheel);
    });

    const waste = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.05, 16), mats.fruitGreen);
    waste.position.y = 0.68;
    b.add(waste);

    b.position.set(x, 0, z);
    scene.add(b);
}

// ==========================================
// 8. ESTACIÓN N1 Y TRANSPALETA HIDRÁULICA (ESQUINA INFERIOR IZQUIERDA)
// ==========================================
// Parihuelas junto al portón inferior izquierdo (Z = 5.4)
createDetailedPallet(-8.2, 5.4);
for (let i = 0; i < 4; i++) {
    createDetailedCrate(-8.48, 0.29 + i * 0.285, 5.4, i % 2 === 0 ? 'orange' : 'green');
    createDetailedCrate(-7.88, 0.29 + i * 0.285, 5.4, i % 2 === 0 ? 'green' : 'orange');
}
createDetailedPallet(-6.8, 5.4);
for (let i = 0; i < 2; i++) {
    createDetailedCrate(-7.08, 0.29 + i * 0.285, 5.4, 'green');
    createDetailedCrate(-6.48, 0.29 + i * 0.285, 5.4, 'orange');
}

// Parihuelas adicionales de recepción en muro oeste — más pilas como la referencia
createDetailedPallet(-9.9, 1.2);
for (let i = 0; i < 4; i++) {
    createDetailedCrate(-9.9, 0.29 + i * 0.285, 0.9, i % 2 === 0 ? 'orange' : 'green');
    createDetailedCrate(-9.9, 0.29 + i * 0.285, 1.5, i % 2 === 0 ? 'green' : 'orange');
}
// Segunda pila de recepción contra muro oeste (más abajo)
createDetailedPallet(-9.9, 3.2);
for (let i = 0; i < 3; i++) {
    createDetailedCrate(-9.9, 0.29 + i * 0.285, 3.0, 'green');
    createDetailedCrate(-9.9, 0.29 + i * 0.285, 3.5, 'orange');
}
// Tercera pila de recepción contra muro oeste (cerca del portón)
createDetailedPallet(-9.9, 5.4);
for (let i = 0; i < 3; i++) {
    createDetailedCrate(-10.1, 0.29 + i * 0.285, 5.4, 'orange');
    createDetailedCrate(-9.6, 0.29 + i * 0.285, 5.4, 'green');
}

// Mesa de selección vertical (orientada en Z, X = -7.8, Z = 2.4)
const tableN1 = new THREE.Group();
const topN1 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.05, 3.2), mats.stainless);
topN1.position.y = 0.875;
topN1.castShadow = true;
tableN1.add(topN1);

// Bordes elevados de 0.10m y canaletas laterales
[-0.56, 0.56].forEach(bx => {
    const border = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.10, 2.2), mats.stainlessDark);
    border.position.set(bx, 0.93, -0.3);
    tableN1.add(border);
});
[-0.65, 0.65].forEach(cx => {
    const chute = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.42), mats.stainless);
    chute.position.set(cx, 0.84, 1.15);
    chute.rotation.z = cx < 0 ? 0.35 : -0.35;
    tableN1.add(chute);
});
[-0.50, 0.50].forEach(lx => {
    [-1.45, 0, 1.45].forEach(lz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.86, 8), mats.stainlessDark);
        leg.position.set(lx, 0.43, lz);
        tableN1.add(leg);
    });
});
tableN1.position.set(-7.8, 0, 2.3);
scene.add(tableN1);

// Frutas sobre la mesa de selección N1
for (let fx = -8.15; fx <= -7.45; fx += 0.14) {
    for (let fz = 1.0; fz <= 3.5; fz += 0.14) {
        if (Math.random() > 0.25) {
            const f = new THREE.Mesh(new THREE.SphereGeometry(0.046, 8, 8), Math.random() > 0.45 ? mats.fruitOrange : mats.fruitGreen);
            f.position.set(fx, 0.93, fz);
            scene.add(f);
        }
    }
}

// Tachos industriales de 120L rojo y gris
createIndustrialBin(-8.65, 3.45, mats.binRed);
createIndustrialBin(-6.95, 3.45, mats.binGrey);

// Mesa auxiliar de salida al norte de N1 (Z = -0.2)
const auxTableN1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 0.85), mats.stainless);
auxTableN1.position.set(-7.6, 0.86, -0.2);
auxTableN1.castShadow = true;
scene.add(auxTableN1);
[-8.25, -6.95].forEach(lx => {
    [-0.55, 0.15].forEach(lz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.85, 8), mats.stainlessDark);
        leg.position.set(lx, 0.425, lz);
        scene.add(leg);
    });
});
createDetailedCrate(-7.95, 1.02, -0.2, 'orange');
createDetailedCrate(-7.95, 1.30, -0.2, 'green');
createDetailedCrate(-7.25, 1.02, -0.2, 'green');
createDetailedCrate(-7.25, 1.30, -0.2, 'orange');
createDetailedCrate(-7.25, 1.58, -0.2, 'green');

// TRANSPALETA HIDRÁULICA MANUAL AMARILLA CON PALLET CARGADO (Tramo N1 -> N2)
const palletJack = new THREE.Group();
// Horquillas amarillas
[-0.22, 0.22].forEach(fx => {
    const fork = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.06, 1.15), mats.palletJackYellow);
    fork.position.set(fx, 0.06, 0);
    fork.castShadow = true;
    palletJack.add(fork);
});
// Bomba hidráulica y timón de dirección
const pumpBody = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.38, 12), mats.palletJackYellow);
pumpBody.position.set(0, 0.25, 0.65);
palletJack.add(pumpBody);

const tiller = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.85, 8), mats.stainlessDark);
tiller.position.set(0, 0.72, 0.72);
tiller.rotation.x = 0.22;
palletJack.add(tiller);

const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.04), mats.blackRubber);
handle.position.set(0, 1.12, 0.82);
palletJack.add(handle);

// Pallet y 4 jabas encima de la transpaleta
const pjPallet = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 1.15), mats.wood);
pjPallet.position.set(0, 0.15, -0.05);
palletJack.add(pjPallet);

palletJack.position.set(-4.9, 0, 3.6);
scene.add(palletJack);

// Jabas sobre la transpaleta (se animan suavemente)
const pjCratesGroup = new THREE.Group();
for (let i = 0; i < 3; i++) {
    const c1 = createDetailedCrate(-4.9, 0.35 + i * 0.285, 3.32, i % 2 === 0 ? 'green' : 'orange');
    const c2 = createDetailedCrate(-4.9, 0.35 + i * 0.285, 3.88, i % 2 === 0 ? 'orange' : 'green');
    pjCratesGroup.add(c1, c2);
}
scene.add(pjCratesGroup);

// ==========================================
// 9. ESTACIÓN N2 Y CARRITO PLATAFORMA (ESQUINA SUPERIOR IZQUIERDA)
// ==========================================
const stationN2 = new THREE.Group();
// Túnel de aspersión (4.2m x 1.35m) en X = -6.8, Z = -4.6
const cabinN2 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.15, 1.35), mats.stainless);
cabinN2.position.set(-6.8, 1.48, -4.6);
cabinN2.castShadow = true;
stationN2.add(cabinN2);

[-8.5, -6.8, -5.1].forEach(tx => {
    [-5.2, -4.0].forEach(tz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.90, 8), mats.stainlessDark);
        leg.position.set(tx, 0.45, tz);
        stationN2.add(leg);
    });
});

// Cortinas de tiras PVC
[-8.71, -4.89].forEach(cx => {
    for (let sz = -5.05; sz <= -4.15; sz += 0.11) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.78, 0.095), mats.pvcStrip);
        strip.position.set(cx, 1.32, sz);
        stationN2.add(strip);
    }
});

// Manifold de tuberías con válvulas rojas y manómetros
const pipeN2 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.4, 14), mats.chrome);
pipeN2.rotation.z = Math.PI / 2;
pipeN2.position.set(-6.9, 2.30, -4.6);
stationN2.add(pipeN2);

[-7.9, -6.8, -5.7].forEach((vx, idx) => {
    const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.25, 10), mats.chrome);
    drop.position.set(vx, 2.16, -4.6);
    stationN2.add(drop);

    const valve = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.015, 8, 14), mats.valveRed);
    valve.position.set(vx, 2.22, -4.52);
    stationN2.add(valve);

    if (idx !== 1) {
        const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 14), mats.tankWhite);
        gauge.rotation.x = Math.PI / 2;
        gauge.position.set(vx + 0.22, 2.40, -4.6);
        stationN2.add(gauge);
    }
});

// Tanque dosificador blanco + bomba azul + drenaje a rejilla
const tankN2 = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.85, 18), mats.tankWhite);
tankN2.position.set(-6.2, 0.425, -3.55);
tankN2.castShadow = true;
stationN2.add(tankN2);

const pumpN2 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.30, 0.28), mats.motorBlue);
pumpN2.position.set(-6.65, 0.15, -3.55);
stationN2.add(pumpN2);

const floorDrain = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.01, 0.35), mats.conveyorBelt);
floorDrain.position.set(-5.0, 0.005, -4.0);
stationN2.add(floorDrain);

// Caja de control del túnel con pantalla de datos (T°, presión)
const tunnelCtrlBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 0.16), mats.hmiFrame);
tunnelCtrlBox.position.set(-8.3, 1.9, -3.9);
stationN2.add(tunnelCtrlBox);
const tunnelScreenHMI = createHMIScreenMaterial(220, 140);
const tunnelScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), tunnelScreenHMI.mat);
tunnelScreen.position.set(-8.3, 1.96, -3.815);
stationN2.add(tunnelScreen);
function updateTunnelScreen() {
    const temp = (38 + Math.random() * 6).toFixed(0);
    const pres = (1.8 + Math.random() * 0.6).toFixed(1);
    paintHMIScreen(tunnelScreenHMI, [
        { text: 'TÚNEL N2', color: '#8b92a0', font: '13px Arial', x: 0.1, y: 26 },
        { text: temp + ' °C', color: '#ECEAE4', font: 'bold 26px Arial', x: 0.1, y: 68 },
        { text: pres + ' bar', color: '#ECEAE4', font: '20px Arial', x: 0.1, y: 100 },
        { text: 'FLUJO LENTO', color: '#A8432A', font: '12px Arial', x: 0.1, y: 124 }
    ]);
}
updateTunnelScreen();
registerLiveScreen(updateTunnelScreen, 2.6);

// Mesa de entrada y mesa de rodillos a la salida + PATAS
const inTableN2 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.85), mats.stainless);
inTableN2.position.set(-9.3, 0.86, -4.6);
stationN2.add(inTableN2);
[-9.75, -8.85].forEach(lx => {
    [-4.95, -4.25].forEach(lz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.83, 8), mats.stainlessDark);
        leg.position.set(lx, 0.43, lz);
        stationN2.add(leg);
    });
});

const outRollerN2 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.85), mats.stainless);
outRollerN2.position.set(-3.9, 0.86, -4.6);
stationN2.add(outRollerN2);
[-4.7, -3.1].forEach(lx => {
    [-4.95, -4.25].forEach(lz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.83, 8), mats.stainlessDark);
        leg.position.set(lx, 0.43, lz);
        stationN2.add(leg);
    });
});

scene.add(stationN2);
createDetailedCrate(-9.3, 1.02, -4.6, 'orange');
createDetailedCrate(-4.2, 1.02, -4.6, 'green', true);
createDetailedCrate(-3.3, 1.02, -4.6, 'green', true);

// CARRITO PLATAFORMA METÁLICO DE 4 RUEDAS CON BARANDA (Tramo N2 -> N3)
const platformCart = new THREE.Group();
const deck = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.05, 0.72), mats.stainlessDark);
deck.position.y = 0.22;
deck.castShadow = true;
platformCart.add(deck);

// Baranda tubular de empuje
[-0.32, 0.32].forEach(bz => {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.85, 8), mats.chrome);
    bar.position.set(-0.58, 0.64, bz);
    platformCart.add(bar);
});
const topHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.66, 8), mats.chrome);
topHandle.rotation.x = Math.PI / 2;
topHandle.position.set(-0.58, 1.05, 0);
platformCart.add(topHandle);

// 4 ruedas giratorias
[-0.48, 0.48].forEach(wx => {
    [-0.28, 0.28].forEach(wz => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.04, 14), mats.blackRubber);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, 0.08, wz);
        platformCart.add(wheel);
    });
});
platformCart.position.set(-0.6, 0, -4.2);
scene.add(platformCart);

// Jabas DENTRO del carrito (posiciones relativas al grupo para que se muevan juntas)
// Se crean como meshes dentro del grupo del carrito
function addCrateToCart(localX, localY, localZ, color) {
    const mat = color === 'orange' ? mats.crateOrange : mats.crateGreen;
    const c = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.025, 0.38), mat);
    base.position.y = -0.13;
    c.add(base);
    const wallL1 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.28, 0.025), mat);
    wallL1.position.set(0, 0, 0.18);
    c.add(wallL1);
    const wallL2 = wallL1.clone();
    wallL2.position.z = -0.18;
    c.add(wallL2);
    const wallS1 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.28, 0.38), mat);
    wallS1.position.set(0.28, 0, 0);
    c.add(wallS1);
    const wallS2 = wallS1.clone();
    wallS2.position.x = -0.28;
    c.add(wallS2);
    // Fruta dentro
    const fruitMat = color === 'orange' ? mats.fruitOrange : mats.fruitGreen;
    const fruitGeo = new THREE.SphereGeometry(0.044, 8, 8);
    for (let fx = -0.20; fx <= 0.20; fx += 0.10) {
        for (let fz = -0.11; fz <= 0.11; fz += 0.11) {
            const fruit = new THREE.Mesh(fruitGeo, fruitMat);
            fruit.position.set(fx, 0.05, fz);
            c.add(fruit);
        }
    }
    c.position.set(localX, localY, localZ);
    platformCart.add(c);
}
addCrateToCart(-0.25, 0.38, 0, 'green');
addCrateToCart(-0.25, 0.66, 0, 'green');
addCrateToCart(0.35, 0.38, 0, 'green');

// ==========================================
// 10. ESTACIÓN N3: MONTAÑA WIP, BALANZA Y TOLVA (ESQUINA SUPERIOR DERECHA)
// ==========================================
// Gran acumulación WIP (18 jabas en 4 columnas sobre parihuelas junto a la zona achurada)
createDetailedPallet(3.9, -4.8);
createDetailedPallet(5.2, -4.8);

const wipColumns = [
    { x: 3.62, z: -5.05, count: 5 },
    { x: 4.18, z: -4.55, count: 4 },
    { x: 4.92, z: -5.05, count: 5 },
    { x: 5.48, z: -4.55, count: 4 }
];
wipColumns.forEach((col, cIdx) => {
    for (let h = 0; h < col.count; h++) {
        const type = (cIdx + h) % 2 === 0 ? 'orange' : 'green';
        const jitterRot = (Math.random() - 0.5) * 0.08;
        createDetailedCrate(col.x, 0.29 + h * 0.285, col.z, type, true, jitterRot);
    }
});

// BALANZA DE PLATAFORMA DIGITAL EN EL PISO (1.0m x 1.0m) con poste indicador
const floorScale = new THREE.Group();
const scaleBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.95), mats.stainlessDark);
scaleBase.position.y = 0.04;
scaleBase.castShadow = true;
floorScale.add(scaleBase);

const scalePlate = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.02, 0.88), mats.stainless);
scalePlate.position.y = 0.09;
floorScale.add(scalePlate);

const scalePole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.35, 10), mats.chrome);
scalePole.position.set(0, 0.68, -0.45);
floorScale.add(scalePole);

const scaleIndicator = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.08), mats.stainlessDark);
scaleIndicator.position.set(0, 1.36, -0.45);
floorScale.add(scaleIndicator);

const scaleScreenHMI = createHMIScreenMaterial(220, 110);
const scaleScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.11), scaleScreenHMI.mat);
scaleScreen.position.set(0, 1.36, -0.408);
floorScale.add(scaleScreen);
function updateScaleScreen() {
    const peso = (17.5 + Math.random() * 8.0).toFixed(1);
    paintHMIScreen(scaleScreenHMI, [
        { text: 'PESO', color: '#8b92a0', font: '14px Arial', x: 0.1, y: 28 },
        { text: peso + ' kg', color: '#ECEAE4', font: 'bold 32px Arial', x: 0.1, y: 72 },
        { text: 'EN ESPERA', color: '#A8432A', font: '12px Arial', x: 0.1, y: 98 }
    ]);
}
updateScaleScreen();
registerLiveScreen(updateScaleScreen, 2.2);

floorScale.position.set(6.8, 0, -4.7);
scene.add(floorScale);

// TOLVA RECEPTORA CÓNICA INOX (2.20m) CON ESCALERA LATERAL DE ACCESO
const stationN3 = new THREE.Group();
const hopperRing = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.25, 24), mats.stainless);
hopperRing.position.set(8.4, 2.08, -4.6);
hopperRing.castShadow = true;
stationN3.add(hopperRing);

const hopperCone = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.16, 0.95, 24), mats.stainless);
hopperCone.position.set(8.4, 1.48, -4.6);
hopperCone.castShadow = true;
stationN3.add(hopperCone);

[7.95, 8.85].forEach(hx => {
    [-5.05, -4.15].forEach(hz => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.85, 8), mats.stainlessDark);
        col.position.set(hx, 0.925, hz);
        stationN3.add(col);
    });
});

// Escalera lateral de acceso con peldaños y baranda
[-4.78, -4.42].forEach(lz => {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.15, 8), mats.chrome);
    rail.position.set(9.15, 1.075, lz);
    rail.rotation.z = 0.18;
    stationN3.add(rail);
});
for (let sy = 0.30; sy <= 1.80; sy += 0.30) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.36), mats.stainlessDark);
    step.position.set(9.28 - (sy * 0.16), sy, -4.6);
    stationN3.add(step);
}

// Mesa de dosificado con cabezal de UNA SOLA BOQUILLA (cuello de botella) + PATAS
const tableN3 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 1.15), mats.stainless);
tableN3.position.set(8.2, 0.86, -2.5);
tableN3.castShadow = true;
stationN3.add(tableN3);
[7.2, 9.2].forEach(lx => {
    [-3.0, -2.0].forEach(lz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.83, 8), mats.stainlessDark);
        leg.position.set(lx, 0.415, lz);
        stationN3.add(leg);
    });
});

const singleNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.016, 0.25, 12), mats.chrome);
singleNozzle.position.set(8.2, 1.12, -2.65);
stationN3.add(singleNozzle);

scene.add(stationN3);

// Estanterías laterales con botellas/frascos grandes e insumos en muro este
const rackN3 = new THREE.Group();
// Postes verticales del rack
[-0.22, 0.22].forEach(rx => {
    [-0.70, 0.70].forEach(rz => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.65, 8), mats.stainlessDark);
        post.position.set(rx, 0.825, rz);
        rackN3.add(post);
    });
});
// 3 estantes
[0.25, 0.85, 1.45].forEach((ry, idx) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 1.55), mats.stainlessDark);
    shelf.position.y = ry;
    rackN3.add(shelf);
    // Botellas/frascos grandes tipo galón blanco en estantes superiores
    if (idx > 0) {
        for (let jz = -0.55; jz <= 0.55; jz += 0.22) {
            const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.065, 0.32, 12), mats.tankWhite);
            bottle.position.set(0, ry + 0.19, jz);
            bottle.castShadow = true;
            rackN3.add(bottle);
            // Tapa
            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.04, 10), mats.stainlessDark);
            cap.position.set(0, ry + 0.37, jz);
            rackN3.add(cap);
        }
    }
    // Estante inferior: cajas de insumos
    if (idx === 0) {
        for (let bz = -0.50; bz <= 0.50; bz += 0.38) {
            const box = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.22, 0.32), mats.cardboard);
            box.position.set(0, ry + 0.14, bz);
            rackN3.add(box);
        }
    }
});
rackN3.position.set(10.55, 0, -2.8);
scene.add(rackN3);

// ==========================================
// 11. TRAMO N3 -> N4 Y ESTACIÓN N4 (ESQUINA INFERIOR DERECHA)
// ==========================================
// CARRITO MULTI-NIVEL DE BANDEJAS CON ENVASES ABIERTOS/SIN SELLAR
const trayCart = new THREE.Group();
[0.25, 0.65, 1.05].forEach(ty => {
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.03, 0.95), mats.stainless);
    tray.position.y = ty;
    tray.castShadow = true;
    trayCart.add(tray);

    for (let jx = -0.20; jx <= 0.20; jx += 0.20) {
        for (let jz = -0.32; jz <= 0.32; jz += 0.21) {
            const openJar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.15, 10), mats.tankWhite);
            openJar.position.set(jx, ty + 0.09, jz);
            trayCart.add(openJar);
        }
    }
});
[-0.30, 0.30].forEach(cx => {
    [-0.45, 0.45].forEach(cz => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.25, 8), mats.chrome);
        post.position.set(cx, 0.625, cz);
        trayCart.add(post);
    });
});
trayCart.position.set(8.6, 0, 0.3);
scene.add(trayCart);

// Mesa de sellado N4 (Z = 1.6) + PATAS
const sealTableN4 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 1.05), mats.stainless);
sealTableN4.position.set(6.5, 0.86, 1.6);
sealTableN4.castShadow = true;
scene.add(sealTableN4);
[5.5, 7.5].forEach(lx => {
    [1.15, 2.05].forEach(lz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.83, 8), mats.stainlessDark);
        leg.position.set(lx, 0.415, lz);
        scene.add(leg);
    });
});

const sealerMachine = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.38, 0.45), mats.stainlessDark);
sealerMachine.position.set(6.5, 1.08, 1.6);
sealerMachine.castShadow = true;
scene.add(sealerMachine);

// Mesa contigua de embalaje con dispensador de cinta, cajas plegadas y abiertas (Z = 3.2) + PATAS
const packTableN4 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 1.05), mats.stainless);
packTableN4.position.set(6.5, 0.86, 3.2);
packTableN4.castShadow = true;
scene.add(packTableN4);
[5.5, 7.5].forEach(lx => {
    [2.75, 3.65].forEach(lz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.83, 8), mats.stainlessDark);
        leg.position.set(lx, 0.415, lz);
        scene.add(leg);
    });
});

const tapeDisp = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.025, 8, 16), mats.cardboardTape);
tapeDisp.position.set(5.6, 0.96, 3.2);
scene.add(tapeDisp);

// Caja abierta siendo llenada
const openCartonN4 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.34, 0.40), mats.cardboard);
openCartonN4.position.set(6.4, 1.06, 3.2);
openCartonN4.castShadow = true;
scene.add(openCartonN4);

// Pilas de cajas de cartón corrugado PLEGADAS al extremo de la mesa de embalaje
for (let i = 0; i < 4; i++) {
    const flatBox = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.03, 0.42), mats.cardboard);
    flatBox.position.set(7.2, 0.93 + i * 0.035, 3.2);
    flatBox.castShadow = true;
    scene.add(flatBox);
}
// Segunda pila de cajas plegadas
for (let i = 0; i < 3; i++) {
    const flatBox2 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.03, 0.42), mats.cardboard);
    flatBox2.position.set(7.2, 0.93 + i * 0.035, 2.7);
    flatBox2.castShadow = true;
    scene.add(flatBox2);
}

// Mesa de recepción con 1 jaba verde antes de la selladora (referencia muestra esto)
const receptionTableN4 = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.05, 0.75), mats.stainless);
receptionTableN4.position.set(5.0, 0.86, 0.3);
receptionTableN4.castShadow = true;
scene.add(receptionTableN4);
[-5.35, -4.65].forEach(lx => {
    [-0.0, 0.3].forEach(lz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.85, 8), mats.stainlessDark);
        leg.position.set(-lx, 0.425, lz);
        scene.add(leg);
    });
});
createDetailedCrate(5.0, 1.02, 0.3, 'green');

// Zona de paletizado final con 2 parihuelas y rollo de film stretch manual (Z = 5.4)
[6.1, 7.6].forEach((px, idx) => {
    createDetailedPallet(px, 5.4);
    const layers = idx === 0 ? 2 : 3;
    for (let l = 0; l < layers; l++) {
        [-0.27, 0.27].forEach(bx => {
            [-0.22, 0.22].forEach(bz => {
                const cBox = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.32, 0.40), mats.cardboard);
                cBox.position.set(px + bx, 0.31 + l * 0.33, 5.4 + bz);
                cBox.castShadow = true;
                scene.add(cBox);
            });
        });
    }
});

// Rollo de film stretch manual junto a despacho
const filmCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.52, 16), mats.stretchFilm);
filmCyl.position.set(8.6, 0.28, 5.4);
scene.add(filmCyl);

// ==========================================
// 11a-bis. SEÑALIZACIÓN "ZONA DE SEGURIDAD" EN ZONA ACHURADA
// ==========================================
function createSafetyZoneSign() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Fondo amarillo seguridad con borde negro
    ctx.fillStyle = '#eab308';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, 500, 244);

    // Triángulo de advertencia
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(256, 28);
    ctx.lineTo(216, 90);
    ctx.lineTo(296, 90);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.moveTo(256, 40);
    ctx.lineTo(224, 85);
    ctx.lineTo(288, 85);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('!', 256, 82);

    // Texto
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 42px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('ZONA DE SEGURIDAD', 256, 148);
    ctx.font = '24px Arial';
    ctx.fillText('Precaución — Congestión WIP', 256, 195);
    ctx.font = '20px Arial';
    ctx.fillText('Usar EPP obligatorio', 256, 230);

    const tex = new THREE.CanvasTexture(canvas);
    return new THREE.MeshBasicMaterial({ map: tex });
}

// Panel señalético vertical junto a la zona achurada
const safetySign = new THREE.Group();
const safetyPanel = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), createSafetyZoneSign());
safetyPanel.position.set(0, 1.8, 0.05);
safetySign.add(safetyPanel);
// Reverso
const safetyPanelBack = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), createSafetyZoneSign());
safetyPanelBack.position.set(0, 1.8, -0.05);
safetyPanelBack.rotation.y = Math.PI;
safetySign.add(safetyPanelBack);
// Poste
const safetyPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 8), mats.palletJackYellow);
safetyPole.position.set(0, 1.1, 0);
safetySign.add(safetyPole);

// Baliza de alerta (roja-ladrillo, pulso de intensidad) en la punta del poste
const beaconBase = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.08, 12), mats.hmiFrame);
beaconBase.position.set(0, 2.26, 0);
safetySign.add(beaconBase);
const alertBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 12), mats.alertRust);
alertBeacon.position.set(0, 2.36, 0);
safetySign.add(alertBeacon);

safetySign.position.set(3.3, 0, -1.65);
scene.add(safetySign);

// Indicador de flujo (aro en el piso + baliza giratoria tipo sirena)
// junto a la estación N3 — reemplaza el cartel de texto. mode: 'alert' | 'flow'.
// Nota: se usa mezcla normal (no aditiva) para que el color se vea fiel sobre
// el piso claro; la mezcla aditiva sumaba luz sobre el fondo y lo lavaba a blanco.
function createFlowIndicator(color, radius, mode) {
    const group = new THREE.Group();

    // Aro sólido en el piso — color real, saturado
    // Material sin sombreado: muestra el hex exacto y no se apaga con la iluminación
    const ringMat = new THREE.MeshBasicMaterial({
        color: color, side: THREE.DoubleSide, toneMapped: false
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.06, 16, 56), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.03;
    group.add(ring);

    // Halo suave alrededor del aro (transparencia normal, no aditiva)
    const haloMat = new THREE.MeshBasicMaterial({
        color: color, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false
    });
    const halo = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.17, 16, 56), haloMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 0.022;
    group.add(halo);

    // Baliza tipo sirena: cuerpo + foco luminoso + luz real que proyecta un cono de color en el piso
    const beaconBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.14, 16), mats.hmiFrame);
    beaconBody.position.y = 0.32;
    group.add(beaconBody);
    const bulbMat = new THREE.MeshBasicMaterial({ color: color, toneMapped: false });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), bulbMat);
    bulb.position.y = 0.42;
    group.add(bulb);

    const beamLight = new THREE.SpotLight(color, mode === 'alert' ? 2.4 : 1.0, 5.5, Math.PI / 7, 0.45, 1.4);
    beamLight.position.set(0, 0.5, 0);
    group.add(beamLight);
    const beamTarget = new THREE.Object3D();
    beamTarget.position.set(radius * 1.5, 0, 0);
    group.add(beamTarget);
    beamLight.target = beamTarget;

    // Luz ambiental de apoyo — tiñe levemente el piso y máquinas cercanas
    const light = new THREE.PointLight(color, 1.0, 6, 2);
    light.position.y = 0.6;
    group.add(light);

    const baseColor = new THREE.Color(color);
    const data = { ringMat, haloMat, bulbMat, beamLight, beamTarget, light, mode, radius, baseColor };

    if (mode === 'alert') {
        // Ondas de choque en el piso (color real, sin aditivo) — refuerzan la alerta sin texto
        data.ripples = [];
        const rippleGeo = new THREE.RingGeometry(0.85, 1.0, 48);
        for (let i = 0; i < 3; i++) {
            const m = new THREE.MeshBasicMaterial({
                color: color, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false
            });
            const mesh = new THREE.Mesh(rippleGeo, m);
            mesh.rotation.x = -Math.PI / 2;
            mesh.position.y = 0.02;
            group.add(mesh);
            data.ripples.push({ mesh: mesh, mat: m, phase: i / 3 });
        }
    }

    group.userData = data;
    return group;
}

// Actualiza el pulso, la baliza y las ondas del indicador cada frame
function updateFlowIndicator(ind, elapsed) {
    const d = ind.userData;
    if (d.mode === 'alert') {
        // Patrón de alarma: dos destellos cortos y una pausa — más urgente que un seno simple
        const t = (elapsed * 1.15) % 2.4;
        const beat = t < 1.4 ? Math.pow(Math.abs(Math.sin(t * Math.PI * 1.6)), 2) : 0;
        const pulse = 0.2 + beat * 0.8;
        d.ringMat.color.copy(d.baseColor).multiplyScalar(0.75 + pulse * 0.6);
        d.haloMat.opacity = 0.45 + pulse * 0.4;
        d.bulbMat.color.copy(d.baseColor).multiplyScalar(0.8 + pulse * 0.7);
        d.light.intensity = 0.6 + pulse * 1.4;
        d.beamLight.intensity = 1.5 + pulse * 3.0;

        // Baliza giratoria: el cono de luz recorre el piso alrededor del anillo
        const angle = elapsed * 2.3;
        d.beamTarget.position.set(Math.cos(angle) * d.radius * 1.5, 0, Math.sin(angle) * d.radius * 1.5);

        d.ripples.forEach(function (r) {
            const phase = ((elapsed / 1.9) + r.phase) % 1;
            const scale = d.radius * (1.0 + phase * 1.6);
            r.mesh.scale.set(scale, scale, scale);
            r.mat.opacity = (1 - phase) * 0.8;
        });
    } else {
        const breathe = 0.5 + Math.sin(elapsed * 0.8) * 0.5;
        d.ringMat.color.copy(d.baseColor).multiplyScalar(0.9 + breathe * 0.4);
        d.haloMat.opacity = 0.55 + breathe * 0.25;
        d.bulbMat.color.copy(d.baseColor).multiplyScalar(0.95 + breathe * 0.35);
        d.light.intensity = 0.7 + breathe * 0.3;
        d.beamLight.intensity = 0.8 + breathe * 0.25;
        // Baliza fija apuntando hacia abajo — sin giro, transmite estabilidad
        d.beamTarget.position.set(0, 0, 0.001);
    }
}

const bottleneckSign = createFlowIndicator(0xA8432A, 0.9, 'alert');
bottleneckSign.position.set(6.7, 0, -3.5);
scene.add(bottleneckSign);

// Texto en el piso de la zona achurada "ZONA WIP"
function createFloorLabel(text, w, h) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 256, 128);
    ctx.fillStyle = 'rgba(30,41,59,0.75)';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(text, 128, 78);
    const tex = new THREE.CanvasTexture(canvas);
    tex.premultiplyAlpha = true;
    return new THREE.MeshBasicMaterial({ map: tex, transparent: true });
}
const wipFloorLabel = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.6), createFloorLabel('ZONA WIP'));
wipFloorLabel.rotation.x = -Math.PI / 2;
wipFloorLabel.position.set(5.0, 0.008, -1.65);
scene.add(wipFloorLabel);

// ==========================================
// 11b. PERSONAL — SPRITES BILLBOARD (siempre miran a la cámara)
// Imagen: refrencias/operario_greenscreen.jpg (fondo VERDE chroma key)
// Se procesa con canvas: verde → transparente
// THREE.Sprite siempre enfrenta la cámara automáticamente
// ==========================================
let workerTextureReady = null;
const pendingWorkers = [];

const workerImg = new Image();
workerImg.crossOrigin = 'anonymous';
workerImg.onload = function () {
    // Recortar solo el primer tercio (vista frontal)
    const frameW = Math.floor(workerImg.width / 3);
    const frameH = workerImg.height;

    const cvs = document.createElement('canvas');
    cvs.width = frameW;
    cvs.height = frameH;
    const ctx = cvs.getContext('2d');
    ctx.drawImage(workerImg, 0, 0, frameW, frameH, 0, 0, frameW, frameH);

    // CHROMA KEY: eliminar fondo verde
    const imgData = ctx.getImageData(0, 0, frameW, frameH);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        // Verde puro chroma: g dominante y mucho mayor que r y b
        const greenDom = g - Math.max(r, b);
        if (greenDom > 40 && g > 100) {
            d[i + 3] = 0; // totalmente transparente
        }
        // Bordes semi-verdes: suavizar transición
        else if (greenDom > 15 && g > 80) {
            const fade = 1 - (greenDom - 15) / 25;
            d[i + 3] = Math.floor(255 * Math.max(0, Math.min(1, fade)));
            // Desaturar restos de verde del borde
            d[i] = Math.min(255, r + 12);
            d[i + 2] = Math.min(255, b + 12);
        }
    }
    ctx.putImageData(imgData, 0, 0);

    workerTextureReady = new THREE.CanvasTexture(cvs);
    workerTextureReady.magFilter = THREE.LinearFilter;
    workerTextureReady.minFilter = THREE.LinearFilter;
    workerTextureReady.needsUpdate = true;

    // Aplicar textura a todos los sprites en espera
    pendingWorkers.forEach(function (sp) {
        sp.material.map = workerTextureReady;
        sp.material.needsUpdate = true;
    });
};
workerImg.src = 'refrencias/operario_greenscreen.jpg';

function createWorkerSprite(x, z) {
    const mat = new THREE.SpriteMaterial({
        map: workerTextureReady,
        transparent: true,
        alphaTest: 0.15,
        depthWrite: false,
        sizeAttenuation: true
    });

    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(0.85, 1.65, 1);
    sprite.position.set(x, 0.83, z);
    sprite.renderOrder = 1;
    scene.add(sprite);

    if (!workerTextureReady) {
        pendingWorkers.push(sprite);
    }
    return { mesh: sprite, baseX: x, baseZ: z };
}

// Operarios — posiciones ajustadas para NO traspasar mesas ni equipos
const workers = [
    createWorkerSprite(-8.75, 0.8),    // N1 izq mesa selección (adelante, sin traspasar)
    createWorkerSprite(-6.85, 3.6),    // N1 der mesa selección (alejado)
    createWorkerSprite(-9.1, -3.6),    // N2 junto al túnel (no dentro del equipo)
    createWorkerSprite(6.75, -3.8),    // N3 pesando (delante de báscula)
    createWorkerSprite(7.6, -0.6),     // N3 dosificando (delante, sin traspasar mesa)
    createWorkerSprite(5.6, 2.4),      // N4 sellado (delante de selladora)
    createWorkerSprite(8.5, 4.4)       // N4 embalaje (delante de mesa, sin traspasar)
];

// Operario empujando la transpaleta
const pjWorker = createWorkerSprite(-4.9, 4.4);
// Operario empujando el carrito plataforma
const cartWorker = createWorkerSprite(-1.3, -4.2);

// ==========================================
// 11c. CARTEL OEE (Eficacia General de los Equipos)
// ==========================================
function createOEESign() {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 384;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 56px Inter, sans-serif';
    ctx.fillText('OEE', 36, 80);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '26px Inter, sans-serif';
    ctx.fillText('Eficacia General de los Equipos', 36, 128);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '24px Inter, sans-serif';
    ctx.fillText('OEE = Disponibilidad × Rendimiento × Calidad', 36, 200);
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText('Mide el uso real de cada equipo', 36, 270);
    const tex = new THREE.CanvasTexture(canvas);
    return new THREE.MeshBasicMaterial({ map: tex });
}

const oeeBoard = new THREE.Group();
const oeePanel = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), createOEESign());
oeePanel.position.set(0, 1.45, 0.05);
oeeBoard.add(oeePanel);
[-0.95, 0.95].forEach(px => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 8), mats.stainlessDark);
    leg.position.set(px, 0.425, 0);
    oeeBoard.add(leg);
});
oeeBoard.position.set(1.0, 0, 3.0);
scene.add(oeeBoard);

// ==========================================
// 12. CONTROL DE NAVEGACIÓN Y RECORRIDO EN "U"
// ==========================================
let targetCamPos = new THREE.Vector3(STATIONS.overview.camPos.x, STATIONS.overview.camPos.y, STATIONS.overview.camPos.z);
let targetLookAt = new THREE.Vector3(STATIONS.overview.target.x, STATIONS.overview.target.y, STATIONS.overview.target.z);
let isTransitioning = false;
let autoTourActive = false;
let tourInterval = null;
const stationKeys = ['overview', 'n1', 'n2', 'n3', 'n4'];
let currentTourIndex = 0;

function goToStation(key, fromTour = false) {
    if (!fromTour && autoTourActive) stopAutoTour();
    const data = STATIONS[key];
    if (!data) return;

    targetCamPos.set(data.camPos.x, data.camPos.y, data.camPos.z);
    targetLookAt.set(data.target.x, data.target.y, data.target.z);
    isTransitioning = true;

    document.getElementById('station-badge').textContent = data.badge;
    document.getElementById('station-dims').textContent = data.dims;
    document.getElementById('station-title').textContent = data.title;
    document.getElementById('station-desc').textContent = data.desc;

    const metricsList = document.getElementById('station-metrics');
    metricsList.innerHTML = data.metrics.map(m =>
        `<li class="flex items-start gap-2"><span class="text-amber-400 mt-0.5">▸</span><span>${m}</span></li>`
    ).join('');

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active-station'));
    const activeBtn = document.getElementById('nav-' + key);
    if (activeBtn) activeBtn.classList.add('active-station');
}

function toggleAutoTour() {
    if (autoTourActive) stopAutoTour();
    else startAutoTour();
}

function startAutoTour() {
    autoTourActive = true;
    currentTourIndex = 1;
    goToStation(stationKeys[currentTourIndex], true);

    const btn = document.getElementById('btn-tour');
    const text = document.getElementById('tour-text');
    btn.classList.remove('bg-amber-500', 'hover:bg-amber-400', 'text-slate-950');
    btn.classList.add('bg-rose-500', 'hover:bg-rose-400', 'text-white');
    text.textContent = "Detener Recorrido";

    tourInterval = setInterval(() => {
        currentTourIndex = (currentTourIndex + 1) % stationKeys.length;
        goToStation(stationKeys[currentTourIndex], true);
    }, 6000);
}

function stopAutoTour() {
    autoTourActive = false;
    clearInterval(tourInterval);
    const btn = document.getElementById('btn-tour');
    const text = document.getElementById('tour-text');
    btn.classList.remove('bg-rose-500', 'hover:bg-rose-400', 'text-white');
    btn.classList.add('bg-amber-500', 'hover:bg-amber-400', 'text-slate-950');
    text.textContent = "Iniciar Recorrido en \"U\"";
}

controls.addEventListener('start', () => {
    isTransitioning = false;
    if (autoTourActive) stopAutoTour();
});

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// 13. BUCLE PRINCIPAL DE ANIMACIÓN
// ==========================================
const clock = new THREE.Clock();

const HOVER_ACCENT = '#A8432A';

// ==========================================
// 12b. TARJETA INFORMATIVA AL PASAR EL MOUSE SOBRE LOS EQUIPOS
// ==========================================
const hoverTip = document.createElement('div');
hoverTip.style.cssText = 'position:fixed;display:none;pointer-events:none;z-index:60;max-width:250px;padding:8px 11px;background:#ffffff;color:#1B1F24;border:1px solid #C9C6BD;border-left:3px solid ' + HOVER_ACCENT + ';box-shadow:0 2px 8px rgba(0,0,0,0.12);font-family:Inter,Arial,sans-serif;';
hoverTip.innerHTML = '<div class="ht-title" style="font-size:12px;font-weight:600;margin-bottom:3px;"></div><div class="ht-text" style="font-size:11px;line-height:1.4;color:#4A5058;"></div>';
document.body.appendChild(hoverTip);
const hoverTipTitle = hoverTip.querySelector('.ht-title');
const hoverTipText = hoverTip.querySelector('.ht-text');

const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
let hoverActive = false;
let hoverDragging = false;
let hoverClientX = 0, hoverClientY = 0;
let hoverFrame = 0;

function tagHover(obj, title, text) {
    obj.userData.tip = { title: title, text: text };
}
function findHoverTip(obj) {
    while (obj) {
        if (obj.userData && obj.userData.tip) return obj.userData.tip;
        obj = obj.parent;
    }
    return null;
}

renderer.domElement.addEventListener('pointermove', e => {
    const r = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    hoverClientX = e.clientX;
    hoverClientY = e.clientY;
    hoverActive = true;
});
renderer.domElement.addEventListener('pointerdown', () => {
    hoverDragging = true;
    hoverTip.style.display = 'none';
});
window.addEventListener('pointerup', () => { hoverDragging = false; });
renderer.domElement.addEventListener('pointerleave', () => {
    hoverActive = false;
    hoverTip.style.display = 'none';
    renderer.domElement.style.cursor = '';
});

function updateHover() {
    const hideTip = () => {
        hoverTip.style.display = 'none';
        renderer.domElement.style.cursor = '';
    };
    if (hoverDragging) { hideTip(); return; }
    raycaster.setFromCamera(pointerNDC, camera);
    // Solo cuenta el primer objeto visible: un equipo tapado por un muro no muestra tarjeta
    const hits = raycaster.intersectObjects(scene.children, true);
    const tip = hits.length ? findHoverTip(hits[0].object) : null;
    if (!tip) { hideTip(); return; }

    hoverTipTitle.textContent = tip.title;
    hoverTipText.textContent = tip.text;
    const flip = hoverClientX > window.innerWidth - 270;
    hoverTip.style.left = (flip ? hoverClientX - 262 : hoverClientX + 16) + 'px';
    hoverTip.style.top = (hoverClientY + 16) + 'px';
    hoverTip.style.display = 'block';
    renderer.domElement.style.cursor = 'pointer';
}

// Equipos y carteles con información (se agregan aquí, al final de la construcción de la escena)
tagHover(tableN1, 'Mesa de selección N1', 'Recibe la fruta en jabas y separa la que no cumple. El descarte cae por las canaletas hacia los tachos.');
tagHover(palletJack, 'Transpaleta hidráulica', 'Mueve las parihuelas con jabas entre la recepción N1 y el túnel de lavado.');
tagHover(stationN2, 'Túnel de aspersión N2', 'Lava la fruta con aspersión de agua dosificada antes de pasar a la siguiente estación.');
tagHover(platformCart, 'Carrito plataforma', 'Transporta las jabas lavadas desde N2 hacia la tolva de N3.');
tagHover(floorScale, 'Balanza de piso', 'Pesa las jabas antes de dosificar. Su pantalla muestra el peso en kg.');
tagHover(stationN3, 'Tolva y dosificador N3', 'Recibe la fruta y la dosifica con una sola boquilla. Es el punto de cuello de botella.');
tagHover(rackN3, 'Estante de insumos', 'Guarda frascos vacíos e insumos cerca del dosificador.');
tagHover(trayCart, 'Carrito de bandejas', 'Lleva las bandejas de frascos sin sellar hacia la selladora en N4.');
tagHover(safetySign, 'Señalética de seguridad', 'Marca la zona achurada de precaución por congestión WIP. Uso de EPP obligatorio.');
tagHover(bottleneckSign, 'Cuello de botella', 'La estación N3 limita el flujo: una sola boquilla con acumulación de WIP.');
tagHover(oeeBoard, 'Panel OEE', 'Muestra la eficacia general de los equipos y la fórmula de cálculo.');

function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    // Ease in-out cúbico para movimiento más natural
    function easeInOut(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    // Transpaleta: recorrido ida-vuelta suave N1→N2
    const pjCycle = (elapsed * 0.3) % 1.0; // ciclo 0→1 cada ~3.3s
    const pjEased = easeInOut(pjCycle < 0.5 ? pjCycle * 2 : (1 - pjCycle) * 2);
    const pjOffset = (pjEased - 0.5) * 1.3;
    palletJack.position.z = 3.4 + pjOffset;
    pjCratesGroup.position.z = pjOffset - 0.2;
    pjWorker.mesh.position.z = 4.4 + pjOffset;

    // Carrito plataforma: recorrido ida-vuelta suave N2→N3
    const cartCycle = (elapsed * 0.22) % 1.0;
    const cartEased = easeInOut(cartCycle < 0.5 ? cartCycle * 2 : (1 - cartCycle) * 2);
    const cartOffset = (cartEased - 0.5) * 1.7;
    platformCart.position.x = -0.4 + cartOffset;
    cartWorker.mesh.position.x = -1.3 + cartOffset;

    // THREE.Sprite se orienta automáticamente hacia la cámara (billboard nativo)

    // Pulso suave de alerta (baliza y marco de la zona de cuello de botella)
    const alertPulse = 0.35 + Math.sin(elapsed * 2.6) * 0.25;
    mats.alertRust.emissiveIntensity = 0.5 + alertPulse;
    hazardOutlineMat.opacity = 0.3 + alertPulse * 0.5;
    updateFlowIndicator(bottleneckSign, elapsed);

    tickLiveScreens(elapsed);
    if (hoverActive && (hoverFrame++ % 3 === 0)) updateHover();

    if (isTransitioning) {
        camera.position.lerp(targetCamPos, 0.038);
        controls.target.lerp(targetLookAt, 0.048);
        if (camera.position.distanceTo(targetCamPos) < 0.04) {
            isTransitioning = false;
        }
    }

    controls.update();
    renderer.render(scene, camera);
}

// ==========================================
// 14. TEMA CLARO / OSCURO
// ==========================================
let isDark = false;
const darkBg = new THREE.Color(0x0b1120);
const lightBg = new THREE.Color(0xECEAE4);

function toggleTheme() {
    isDark = !isDark;
    document.body.classList.toggle('light-theme', !isDark);
    scene.background = isDark ? darkBg : lightBg;
    document.getElementById('theme-label').textContent = isDark ? 'Claro' : 'Oscuro';
}

window.onload = function () {
    animate();
};
