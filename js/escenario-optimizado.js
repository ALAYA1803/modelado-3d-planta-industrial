// ==========================================
// 1. CONFIGURACIÓN DE CÁMARAS Y FICHAS TÉCNICAS
// ==========================================
const STATIONS = {
    overview: {
        badge: "Layout General",
        dims: "22.0m × 14.0m",
        title: "Línea Continua Eje Central (Y=0)",
        desc: "Arquitectura industrial optimizada de ingreso directo por portón oeste y despacho por portón este. Todas las estaciones operan a 0.90 m de altura conectadas por 3 fajas transportadoras motorizadas.",
        metrics: [
            "3 fajas modulares con motorreductor lateral",
            "Ventanas altas en muros norte y oeste",
            "Portones enrollables de 3.0m × 2.8m con rampas"
        ],
        camPos: { x: -2.5, y: 14.5, z: 17.5 },
        target: { x: 0, y: 0.9, z: 0 }
    },
    n1: {
        badge: "Estación N1 • Recepción",
        dims: "Mesa 4.0m × 1.2m × 0.9m",
        title: "Mesa de Selección y Canaletas",
        desc: "Parihuelas de madera con tacos de soporte y jabas caladas naranjas/verdes llenas de fruta. La mesa inox cuenta con bordes elevados de 0.10m y dos canaletas laterales que descargan directo a tachos industriales de 120L.",
        metrics: [
            "Parihuelas 1.20×1.00m con jabas 0.60×0.40m",
            "Canaletas laterales de descarte en acero inox",
            "Tachos de 120L (rojo/gris) con ruedas y asas"
        ],
        camPos: { x: -7.8, y: 3.4, z: 4.6 },
        target: { x: -7.8, y: 0.8, z: 0.1 }
    },
    n2: {
        badge: "Estación N2 • Lavado",
        dims: "Túnel 4.5m + Balanza 1.2m",
        title: "Túnel de Aspersión y Checkweigher",
        desc: "Cabina inox sobre patas tubulares con cortinas de tiras PVC, manifold superior con manómetros y válvulas, tanque dosificador graduado con bomba azul y bandeja colectora drenando a rejilla de piso. A la salida: balanza dinámica de rodillos.",
        metrics: [
            "Manifold superior con 2 manómetros y válvulas",
            "Tanque dosificador + bomba centrífuga azul",
            "Checkweigher de rodillos con visor digital"
        ],
        camPos: { x: -1.4, y: 3.6, z: 4.8 },
        target: { x: -1.4, y: 1.1, z: 0.1 }
    },
    n3: {
        badge: "Estación N3 • Dosificado",
        dims: "Tolva 2.2m + Doble Boquilla",
        title: "Volcador Inclinado y Llenado",
        desc: "Elevador inclinado con cadenas de arrastre que vuelca las jabas dentro de la tolva cónica con escalera lateral de inspección. El cabezal de doble boquilla con guías rápidas llena frascos abastecidos desde la estantería posterior.",
        metrics: [
            "Volcador inclinado con transmisión por cadena",
            "Tolva cónica inox con escalera y baranda",
            "Dosificador de doble boquilla + estante de insumos"
        ],
        camPos: { x: 4.8, y: 3.6, z: 4.8 },
        target: { x: 5.3, y: 1.2, z: -0.1 }
    },
    n4: {
        badge: "Estación N4 • Empaque",
        dims: "Selladora 2.5m + Embalaje 2.0m",
        title: "Selladora Continua y Paletizado",
        desc: "La Faja 3 alimenta directo la selladora de banda continua con cabezal térmico y panel digital. En la mesa contigua hay dispensador de cinta, cajas plegadas y cajas abiertas. Al frente, parihuelas con cajas cerradas y rollo de film stretch.",
        metrics: [
            "Selladora de banda continua con cabezal térmico",
            "Mesa de embalaje con dispensador de cinta adhesiva",
            "3 parihuelas de despacho + rollo de film stretch"
        ],
        camPos: { x: 9.0, y: 3.6, z: 4.9 },
        target: { x: 9.3, y: 0.9, z: -0.2 }
    }
};

// ==========================================
// 2. ESCENA, CÁMARA Y RENDERER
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
renderer.toneMappingExposure = 1.05;
container.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2 - 0.04;
controls.minDistance = 1.8;
controls.maxDistance = 32;
controls.target.set(0, 0.9, 0);

// ==========================================
// 3. ILUMINACIÓN ARQUITECTÓNICA REALISTA
// ==========================================
const ambientLight = new THREE.AmbientLight(0xffffff, 0.58);
scene.add(ambientLight);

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
// 4. TEXTURAS PROCEDURALES Y MATERIALES
// ==========================================
// Textura procedural para piso de concreto pulido con juntas
function createConcreteTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#c2c7cc';
    ctx.fillRect(0, 0, 512, 512);

    // Ruido sutil de concreto
    for (let i = 0; i < 6000; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
        ctx.fillRect(x, y, 2, 2);
    }
    // Juntas de dilatación
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, 512, 512);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(11, 7);
    return tex;
}

const mats = {
    floor: new THREE.MeshStandardMaterial({ map: createConcreteTexture(), roughness: 0.62, metalness: 0.05 }),
    concreteWall: new THREE.MeshStandardMaterial({ color: 0xd4d8dd, roughness: 0.82 }),
    concreteCut: new THREE.MeshStandardMaterial({ color: 0xb8bec6, roughness: 0.85 }),
    plinthGreen: new THREE.MeshStandardMaterial({ color: 0x4b6352, roughness: 0.72 }),
    yellowLine: new THREE.MeshBasicMaterial({ color: 0xeab308 }),
    stainless: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.82, roughness: 0.22 }),
    stainlessDark: new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.32 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.92, roughness: 0.12 }),
    conveyorBelt: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78 }),
    beltGuide: new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 }),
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
    tankWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, transparent: true, opacity: 0.92 }),
    hoseBlue: new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 }),
    cardboard: new THREE.MeshStandardMaterial({ color: 0xc49a6c, roughness: 0.82 }),
    cardboardTape: new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 }),
    stretchFilm: new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.52, roughness: 0.15 }),
    pvcStrip: new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42, roughness: 0.1 }),
    windowGlass: new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.5, roughness: 0.08 }),
    screenGlow: new THREE.MeshBasicMaterial({ color: 0x10b981 }),
    blackRubber: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 }),
    okGreen: new THREE.MeshStandardMaterial({ color: 0x2F6B4A, emissive: 0x2F6B4A, emissiveIntensity: 0.55, roughness: 0.45, metalness: 0.15 }),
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

// Losa de piso 22m x 14m
const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(22.6, 0.32, 14.6), mats.floor);
floorMesh.position.y = -0.16;
floorMesh.receiveShadow = true;
facility.add(floorMesh);

// Franja central delimitada por líneas amarillas de 0.10m de ancho
[-1.65, 1.65].forEach(zPos => {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(21.8, 0.11), mats.yellowLine);
    line.rotation.x = -Math.PI / 2;
    line.position.set(0, 0.004, zPos);
    facility.add(line);
});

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

// Muro Norte (fondo, Z = -7.15) con 4 ventanas altas rectangulares y columnas
addWallBlock(22.6, 2.1, 0.3, 0, 0, -7.15);
addWallBlock(22.6, 0.4, 0.3, 0, 2.8, -7.15);
[-11.15, -5.5, 0, 5.5, 11.15].forEach(px => {
    addWallBlock(0.45, 3.2, 0.42, px, 0, -7.12);
});
[-8.3, -2.75, 2.75, 8.3].forEach(wx => {
    // Marco ventana
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.85, 0.72, 0.14), mats.stainlessDark);
    frame.position.set(wx, 2.45, -7.15);
    facility.add(frame);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(4.75, 0.64, 0.06), mats.windowGlass);
    glass.position.set(wx, 2.45, -7.15);
    facility.add(glass);
});

// Muro Sur (corte arquitectónico bajo frontal, Z = 7.15)
addWallBlock(22.6, 0.72, 0.32, 0, 0, 7.15);

// Muro Oeste (Izquierdo, X = -11.15) con portón central (Z: -1.5 a 1.5) + ventana alta norte
addWallBlock(0.3, 2.1, 5.5, -11.15, 0, -4.25);
addWallBlock(0.3, 0.4, 5.5, -11.15, 2.8, -4.25);
const westGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.65, 4.2), mats.windowGlass);
westGlass.position.set(-11.15, 2.45, -4.25);
facility.add(westGlass);

addWallBlock(0.3, 3.2, 5.5, -11.15, 0, 4.25);
addWallBlock(0.3, 0.4, 3.0, -11.15, 2.8, 0);

// Portón enrollable izquierdo + rampa
const rollLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 3.1, 18), mats.stainlessDark);
rollLeft.rotation.x = Math.PI / 2;
rollLeft.position.set(-11.35, 2.76, 0);
facility.add(rollLeft);

const rampLeft = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 3.0), mats.concreteCut);
rampLeft.position.set(-12.05, -0.07, 0);
rampLeft.rotation.z = 0.08;
rampLeft.receiveShadow = true;
facility.add(rampLeft);

// Muro Este (Derecho, X = 11.15) con portón central de despacho + rampa
addWallBlock(0.3, 3.2, 5.5, 11.15, 0, -4.25);
addWallBlock(0.3, 3.2, 5.5, 11.15, 0, 4.25);
addWallBlock(0.3, 0.4, 3.0, 11.15, 2.8, 0);

const rollRight = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 3.1, 18), mats.stainlessDark);
rollRight.rotation.x = Math.PI / 2;
rollRight.position.set(11.35, 2.76, 0);
facility.add(rollRight);

const rampRight = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 3.0), mats.concreteCut);
rampRight.position.set(12.05, -0.07, 0);
rampRight.rotation.z = -0.08;
rampRight.receiveShadow = true;
facility.add(rampRight);

// ==========================================
// 6. GENERADORES DE HERRAMIENTAS Y COMPONENTES DETALLADOS
// ==========================================

// Parihuela de madera realista (1.20 x 1.00 x 0.15 m) con tacos y tablas
function createDetailedPallet(x, z, rotY = 0) {
    const p = new THREE.Group();
    // 3 largueros inferiores
    [-0.42, 0, 0.42].forEach(lz => {
        const runner = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.03, 0.10), mats.woodDark);
        runner.position.set(0, 0.015, lz);
        runner.castShadow = true;
        runner.receiveShadow = true;
        p.add(runner);
    });
    // 9 tacos de soporte
    [-0.50, 0, 0.50].forEach(bx => {
        [-0.42, 0, 0.42].forEach(bz => {
            const block = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.10), mats.woodDark);
            block.position.set(bx, 0.075, bz);
            block.castShadow = true;
            p.add(block);
        });
    });
    // 6 tablas superiores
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

// Jaba agrícola calada (0.60 x 0.40 x 0.30 m) con frutas individuales adentro
function createDetailedCrate(x, y, z, colorType = 'orange', filled = true) {
    const c = new THREE.Group();
    const mat = colorType === 'orange' ? mats.crateOrange : mats.crateGreen;

    // Base
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.025, 0.38), mat);
    base.position.y = -0.13;
    base.castShadow = true;
    c.add(base);

    // Paredes laterales con nervaduras
    const wallLong1 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.28, 0.025), mat);
    wallLong1.position.set(0, 0, 0.18);
    wallLong1.castShadow = true;
    c.add(wallLong1);

    const wallLong2 = wallLong1.clone();
    wallLong2.position.z = -0.18;
    c.add(wallLong2);

    const wallShort1 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.28, 0.38), mat);
    wallShort1.position.set(0.28, 0, 0);
    wallShort1.castShadow = true;
    c.add(wallShort1);

    const wallShort2 = wallShort1.clone();
    wallShort2.position.x = -0.28;
    c.add(wallShort2);

    // Frutas esféricas apiladas dentro de la jaba
    if (filled) {
        const fruitMat = colorType === 'orange' ? mats.fruitOrange : mats.fruitGreen;
        const fruitGeo = new THREE.SphereGeometry(0.045, 8, 8);
        for (let fx = -0.20; fx <= 0.20; fx += 0.10) {
            for (let fz = -0.11; fz <= 0.11; fz += 0.11) {
                const fruit = new THREE.Mesh(fruitGeo, fruitMat);
                fruit.position.set(fx + (Math.random() - 0.5) * 0.02, 0.06, fz + (Math.random() - 0.5) * 0.02);
                c.add(fruit);
            }
        }
    }

    c.position.set(x, y, z);
    scene.add(c);
    return c;
}

// Faja transportadora modular con motorreductor, guías laterales y rodillos
function createDetailedConveyor(x, z, length, width = 0.70, isRoller = false) {
    const g = new THREE.Group();

    // Chasis lateral en U de acero inox
    [-width / 2, width / 2].forEach(lz => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(length, 0.11, 0.03), mats.stainless);
        rail.position.set(0, 0.85, lz);
        rail.castShadow = true;
        g.add(rail);

        // Guía azul superior de alineación
        const guide = new THREE.Mesh(new THREE.BoxGeometry(length - 0.06, 0.035, 0.02), mats.beltGuide);
        guide.position.set(0, 0.93, lz - Math.sign(lz) * 0.025);
        g.add(guide);
    });

    if (isRoller) {
        // Rodillos cilíndricos metálicos individuales
        const rollerGeo = new THREE.CylinderGeometry(0.024, 0.024, width - 0.04, 10);
        rollerGeo.rotateX(Math.PI / 2);
        const count = Math.floor(length / 0.09);
        for (let i = 0; i < count; i++) {
            const rx = -length / 2 + 0.06 + i * 0.09;
            const roller = new THREE.Mesh(rollerGeo, mats.chrome);
            roller.position.set(rx, 0.88, 0);
            g.add(roller);
        }
    } else {
        // Banda modular oscura
        const belt = new THREE.Mesh(new THREE.BoxGeometry(length - 0.02, 0.03, width - 0.06), mats.conveyorBelt);
        belt.position.y = 0.885;
        belt.receiveShadow = true;
        g.add(belt);
    }

    // Motorreductor lateral azul
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 12), mats.motorBlue);
    motor.rotation.x = Math.PI / 2;
    motor.position.set(length / 2 - 0.22, 0.76, width / 2 + 0.12);
    motor.castShadow = true;
    g.add(motor);

    // Patas tubulares con niveladores
    const legX = [-length / 2 + 0.14, length / 2 - 0.14];
    if (length > 2.0) legX.push(0);
    legX.forEach(lx => {
        [-width / 2 + 0.03, width / 2 - 0.03].forEach(lz => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.82, 8), mats.stainlessDark);
            leg.position.set(lx, 0.41, lz);
            g.add(leg);
            const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 8), mats.blackRubber);
            foot.position.set(lx, 0.01, lz);
            g.add(foot);
        });
    });

    g.position.set(x, 0, z);
    scene.add(g);
}

// Tacho industrial de 120L con ruedas, asas y borde reforzado
function createIndustrialBin(x, z, colorMat) {
    const b = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.76, 18), colorMat);
    body.position.y = 0.42;
    body.castShadow = true;
    b.add(body);

    // Borde superior reforzado
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.02, 8, 20), colorMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.80;
    b.add(rim);

    // Ruedas inferiores
    [-0.18, 0.18].forEach(wx => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 12), mats.blackRubber);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wx, 0.05, -0.22);
        b.add(wheel);
    });

    // Contenido orgánico de merma visible en la parte superior
    const waste = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.05, 16), mats.fruitGreen);
    waste.position.y = 0.68;
    b.add(waste);

    b.position.set(x, 0, z);
    scene.add(b);
}

// ==========================================
// 7. CONSTRUCCIÓN DETALLADA DE LAS 4 ESTACIONES
// ==========================================

// --- ESTACIÓN N1: RECEPCIÓN Y SELECCIÓN MANUAL ---
// Parihuela 1 (Norte) con 2 columnas de jabas
createDetailedPallet(-9.6, -2.35);
for (let i = 0; i < 4; i++) {
    createDetailedCrate(-9.88, 0.29 + i * 0.285, -2.35, i % 2 === 0 ? 'orange' : 'green', true);
    createDetailedCrate(-9.28, 0.29 + i * 0.285, -2.35, i % 2 === 0 ? 'green' : 'orange', true);
}

// Parihuela 2 (Sur) con pila pequeña de espera (1 lote = 4 jabas)
createDetailedPallet(-9.6, 2.35);
for (let i = 0; i < 3; i++) {
    createDetailedCrate(-9.88, 0.29 + i * 0.285, 2.35, 'orange', true);
}
createDetailedCrate(-9.28, 0.29, 2.35, 'green', true);

// Mesa de selección manual inox (4.0m x 1.20m x 0.90m) en X = -7.6, Z = 0
const tableN1Group = new THREE.Group();
const surfaceN1 = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.05, 1.20), mats.stainless);
surfaceN1.position.y = 0.875;
surfaceN1.castShadow = true;
surfaceN1.receiveShadow = true;
tableN1Group.add(surfaceN1);

// Bordes elevados de 0.10m alrededor de la mesa
const rimLong1 = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.10, 0.03), mats.stainlessDark);
rimLong1.position.set(0, 0.93, -0.585);
tableN1Group.add(rimLong1);

// Borde frontal con 2 aberturas hacia las canaletas de descarte
[-1.65, 0, 1.65].forEach((rx, idx) => {
    const len = idx === 1 ? 0.9 : 0.7;
    const seg = new THREE.Mesh(new THREE.BoxGeometry(len, 0.10, 0.03), mats.stainlessDark);
    seg.position.set(rx, 0.93, 0.585);
    tableN1Group.add(seg);
});

// Dos canaletas inclinadas de descarte sobre los tachos
[-0.85, 0.85].forEach(cx => {
    const chute = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.35), mats.stainless);
    chute.position.set(cx, 0.84, 0.72);
    chute.rotation.x = 0.35;
    tableN1Group.add(chute);
});

// Patas y travesaños inferiores de mesa N1
[-1.85, 0, 1.85].forEach(lx => {
    [-0.54, 0.54].forEach(lz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.86, 10), mats.stainlessDark);
        leg.position.set(lx, 0.43, lz);
        tableN1Group.add(leg);
    });
});
tableN1Group.position.set(-7.6, 0, 0);
scene.add(tableN1Group);

// Producto agrícola distribuido sobre la mesa N1 para selección
for (let px = -9.2; px <= -6.0; px += 0.14) {
    for (let pz = -0.35; pz <= 0.35; pz += 0.14) {
        if (Math.random() > 0.25) {
            const isOr = Math.random() > 0.45;
            const item = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), isOr ? mats.fruitOrange : mats.fruitGreen);
            item.position.set(px, 0.93, pz);
            item.castShadow = true;
            scene.add(item);
        }
    }
}

// Tachos industriales de 120L debajo de las canaletas
createIndustrialBin(-8.45, 0.92, mats.binRed);
createIndustrialBin(-6.75, 0.92, mats.binGrey);

// --- FAJA TRANSPORTADORA 1 (N1 -> N2, 1.8m) ---
createDetailedConveyor(-4.7, 0, 1.8, 0.70, false);

// --- ESTACIÓN N2: TÚNEL DE ASPERSIÓN Y CHECKWEIGHER ---
const tunnelGroup = new THREE.Group();
// Cabina principal de acero inox (4.5m x 1.40m x 1.25m sobre patas)
const cabin = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.18, 1.40), mats.stainless);
cabin.position.y = 1.48;
cabin.castShadow = true;
cabin.receiveShadow = true;
tunnelGroup.add(cabin);

// Patas tubulares a 0.85m
[-2.05, -0.65, 0.75, 2.05].forEach(tx => {
    [-0.62, 0.62].forEach(tz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.90, 10), mats.stainlessDark);
        leg.position.set(tx, 0.45, tz);
        tunnelGroup.add(leg);
    });
});

// Cortinas de tiras verticales de PVC transparente en entrada y salida
[-2.26, 2.26].forEach(cx => {
    for (let sz = -0.45; sz <= 0.45; sz += 0.11) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.78, 0.095), mats.pvcStrip);
        strip.position.set(cx, 1.32, sz);
        tunnelGroup.add(strip);
    }
});

// Manifold de tuberías superiores con manómetros y válvulas rojas
const mainPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.8, 14), mats.chrome);
mainPipe.rotation.z = Math.PI / 2;
mainPipe.position.set(-0.2, 2.32, 0);
tunnelGroup.add(mainPipe);

[-1.3, 0, 1.3].forEach((vx, i) => {
    // Bajante al túnel
    const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 12), mats.chrome);
    drop.position.set(vx, 2.18, 0);
    tunnelGroup.add(drop);

    // Volante de válvula rojo
    const valve = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 8, 16), mats.valveRed);
    valve.position.set(vx, 2.24, 0.08);
    tunnelGroup.add(valve);

    // Manómetro circular en los extremos
    if (i !== 1) {
        const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 16), mats.tankWhite);
        gauge.rotation.x = Math.PI / 2;
        gauge.position.set(vx + 0.25, 2.42, 0);
        tunnelGroup.add(gauge);
    }
});

// Bandeja colectora inclinada inferior + tubería de drenaje a rejilla de piso
const dripPan = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 1.25), mats.stainlessDark);
dripPan.position.set(1.3, 0.82, 0);
dripPan.rotation.z = -0.05;
tunnelGroup.add(dripPan);

const drainPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.80, 10), mats.stainlessDark);
drainPipe.position.set(1.85, 0.40, 0.45);
tunnelGroup.add(drainPipe);

const floorGrate = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.01, 0.35), mats.conveyorBelt);
floorGrate.position.set(1.85, 0.005, 0.45);
tunnelGroup.add(floorGrate);

// Panel de control lateral en entrada del túnel
const ctrlBox = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.45, 0.18), mats.stainless);
ctrlBox.position.set(-2.35, 1.35, 0.65);
tunnelGroup.add(ctrlBox);
const ctrlScreenHMI = createHMIScreenMaterial(220, 140);
const ctrlScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), ctrlScreenHMI.mat);
ctrlScreen.position.set(-2.35, 1.42, 0.745);
tunnelGroup.add(ctrlScreen);
function updateCtrlScreen() {
    const temp = (41 + Math.random() * 3).toFixed(0);
    const pres = (2.2 + Math.random() * 0.2).toFixed(1);
    const flujo = (14 + Math.random() * 1.5).toFixed(1);
    paintHMIScreen(ctrlScreenHMI, [
        { text: 'TÚNEL N2', color: '#8b92a0', font: '13px Arial', x: 0.1, y: 26 },
        { text: temp + ' °C', color: '#ECEAE4', font: 'bold 24px Arial', x: 0.1, y: 64 },
        { text: pres + ' bar · ' + flujo + ' L/min', color: '#ECEAE4', font: '15px Arial', x: 0.1, y: 92 },
        { text: 'ESTABLE', color: '#2F6B4A', font: '12px Arial', x: 0.1, y: 124 }
    ]);
}
updateCtrlScreen();
registerLiveScreen(updateCtrlScreen, 2.4);

tunnelGroup.position.set(-1.55, 0, 0);
scene.add(tunnelGroup);

// Tanque cilíndrico dosificador blanco + bomba azul lateral
const tankGroup = new THREE.Group();
const tankCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.88, 20), mats.tankWhite);
tankCyl.position.y = 0.44;
tankCyl.castShadow = true;
tankGroup.add(tankCyl);

const tankCap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 14), mats.motorBlue);
tankCap.position.y = 0.90;
tankGroup.add(tankCap);

const pumpUnit = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.32, 0.28), mats.motorBlue);
pumpUnit.position.set(-0.42, 0.16, 0);
pumpUnit.castShadow = true;
tankGroup.add(pumpUnit);

// Manguera azul conectando tanque -> bomba -> túnel
const hose = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.35, 8), mats.hoseBlue);
hose.position.set(-0.42, 0.85, -0.22);
hose.rotation.x = -0.35;
tankGroup.add(hose);

tankGroup.position.set(-1.1, 0, 1.05);
scene.add(tankGroup);

// Módulo integrado de pre-pesado (Checkweigher de rodillos 1.2m) en X = 1.3
createDetailedConveyor(1.3, 0, 1.2, 0.78, true);
const cwPost = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.72, 10), mats.chrome);
cwPost.position.set(1.3, 0.86, -0.48);
scene.add(cwPost);
const cwHead = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.10), mats.stainlessDark);
cwHead.position.set(1.3, 1.72, -0.48);
scene.add(cwHead);
const cwDisplayHMI = createHMIScreenMaterial(280, 140);
const cwDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.14), cwDisplayHMI.mat);
cwDisplay.position.set(1.3, 1.72, -0.428);
scene.add(cwDisplay);
function updateCwDisplay() {
    const peso = (19.6 + Math.random() * 0.8).toFixed(2);
    paintHMIScreen(cwDisplayHMI, [
        { text: 'PESO NETO', color: '#8b92a0', font: '13px Arial', x: 0.08, y: 30 },
        { text: peso + ' kg', color: '#ECEAE4', font: 'bold 30px Arial', x: 0.08, y: 76 },
        { text: 'OK', color: '#2F6B4A', font: 'bold 18px Arial', x: 0.08, y: 118 }
    ]);
}
updateCwDisplay();
registerLiveScreen(updateCwDisplay, 1.8);

// --- FAJA TRANSPORTADORA 2 (N2 -> N3, 2.2m) ---
createDetailedConveyor(3.0, 0, 2.2, 0.70, false);

// --- ESTACIÓN N3: VOLCADOR INCLINADO, TOLVA Y DOBLE BOQUILLA ---
const stationN3 = new THREE.Group();

// Estructura elevador/volcador inclinado (X: 4.1 a 5.2)
const elevTrack = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 0.74), mats.stainlessDark);
elevTrack.position.set(4.55, 1.38, 0);
elevTrack.rotation.z = 0.68;
elevTrack.castShadow = true;
stationN3.add(elevTrack);

// Soportes verticales del elevador
[4.15, 4.95].forEach((ex, idx) => {
    [-0.36, 0.36].forEach(ez => {
        const h = idx === 0 ? 1.05 : 1.75;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, h, 8), mats.stainlessDark);
        post.position.set(ex, h / 2, ez);
        stationN3.add(post);
    });
});

// Tolva receptora cónica inox (altura 2.20m) en X = 5.45
const hopperTop = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.25, 24), mats.stainless);
hopperTop.position.set(5.45, 2.08, 0);
hopperTop.castShadow = true;
stationN3.add(hopperTop);

const hopperCone = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.16, 0.95, 24), mats.stainless);
hopperCone.position.set(5.45, 1.48, 0);
hopperCone.castShadow = true;
stationN3.add(hopperCone);

// Marco estructural de soporte de tolva (4 columnas)
[5.0, 5.9].forEach(hx => {
    [-0.45, 0.45].forEach(hz => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.85, 8), mats.stainlessDark);
        col.position.set(hx, 0.925, hz);
        stationN3.add(col);
    });
});

// Escalera lateral de acceso con peldaños y pasamanos (en Z = 0.65)
[-0.18, 0.18].forEach(lx => {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.15, 8), mats.chrome);
    rail.position.set(5.45 + lx, 1.075, 0.62);
    rail.rotation.x = -0.15;
    stationN3.add(rail);
});
for (let sy = 0.30; sy <= 1.80; sy += 0.30) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.08), mats.stainlessDark);
    step.position.set(5.45, sy, 0.62 - (sy * 0.14));
    stationN3.add(step);
}

// Mesa de dosificado de doble boquilla (2.2m x 1.2m)
const tableN3 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 1.15), mats.stainless);
tableN3.position.set(6.35, 0.86, 0);
tableN3.castShadow = true;
stationN3.add(tableN3);

// Cabezal dosificador de DOBLE BOQUILLA y guías rápidas
const manifoldN3 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.14, 0.55), mats.stainlessDark);
manifoldN3.position.set(5.65, 1.26, 0);
stationN3.add(manifoldN3);

[-0.18, 0.18].forEach(nz => {
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.016, 0.22, 12), mats.chrome);
    nozzle.position.set(5.65, 1.10, nz);
    stationN3.add(nozzle);

    // Guías de posicionamiento rápido en mesa
    const guideBar = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.03, 0.02), mats.beltGuide);
    guideBar.position.set(6.05, 0.915, nz * 1.45);
    stationN3.add(guideBar);
});

scene.add(stationN3);

// Indicador de flujo (aro en el piso + baliza giratoria tipo sirena)
// reemplaza el cartel de texto. mode: 'alert' | 'flow'.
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

const flowSign = createFlowIndicator(0x2F6B4A, 0.9, 'flow');
flowSign.position.set(5.45, 0, -1.55);
scene.add(flowSign);

// Estantería lateral de envases vacíos e insumos (Z = -1.22)
const rackGroup = new THREE.Group();
[0.25, 0.85, 1.45].forEach((ry, idx) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.03, 0.48), mats.stainlessDark);
    shelf.position.y = ry;
    shelf.castShadow = true;
    rackGroup.add(shelf);

    // Envases vacíos (frascos blancos y bandejas) en repisas
    if (idx > 0) {
        for (let jx = -0.55; jx <= 0.55; jx += 0.22) {
            const emptyJar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.17, 12), mats.tankWhite);
            emptyJar.position.set(jx, ry + 0.10, 0);
            rackGroup.add(emptyJar);
        }
    } else {
        const supplyBox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.35, 0.38), mats.cardboard);
        supplyBox.position.set(-0.3, ry + 0.19, 0);
        rackGroup.add(supplyBox);
    }
});
[-0.70, 0.70].forEach(rx => {
    [-0.22, 0.22].forEach(rz => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.65, 8), mats.stainlessDark);
        post.position.set(rx, 0.825, rz);
        rackGroup.add(post);
    });
});
rackGroup.position.set(6.35, 0, -1.22);
scene.add(rackGroup);

// --- FAJA TRANSPORTADORA 3 (N3 -> N4, 1.6m) ---
createDetailedConveyor(8.1, 0, 1.6, 0.70, false);

// --- ESTACIÓN N4: SELLADORA DE BANDA CONTINUA, EMBALAJE Y PALETIZADO ---
const stationN4 = new THREE.Group();
// Selladora continua de acero inox
const sealerBody = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.86, 0.95), mats.stainless);
sealerBody.position.set(9.7, 0.43, 0);
sealerBody.castShadow = true;
stationN4.add(sealerBody);

const sealerBelt = new THREE.Mesh(new THREE.BoxGeometry(1.70, 0.04, 0.45), mats.conveyorBelt);
sealerBelt.position.set(9.7, 0.88, 0);
stationN4.add(sealerBelt);

// Cabezal térmico superior con visor digital
const sealerHead = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.42, 0.42), mats.stainlessDark);
sealerHead.position.set(9.7, 1.26, 0);
sealerHead.castShadow = true;
stationN4.add(sealerHead);

const sealerScreenHMI = createHMIScreenMaterial(320, 140);
const sealerScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.14), sealerScreenHMI.mat);
sealerScreen.position.set(9.7, 1.32, 0.215);
stationN4.add(sealerScreen);
let sealedUnits = 1280;
function updateSealerScreen() {
    sealedUnits += Math.round(6 + Math.random() * 6);
    const temp = (176 + Math.random() * 4).toFixed(0);
    paintHMIScreen(sealerScreenHMI, [
        { text: 'SELLADO CONTINUO', color: '#8b92a0', font: '13px Arial', x: 0.07, y: 28 },
        { text: temp + ' °C', color: '#ECEAE4', font: 'bold 24px Arial', x: 0.07, y: 66 },
        { text: sealedUnits + ' u. selladas', color: '#ECEAE4', font: '16px Arial', x: 0.07, y: 96 },
        { text: 'EN RITMO', color: '#2F6B4A', font: '12px Arial', x: 0.07, y: 122 }
    ]);
}
updateSealerScreen();
registerLiveScreen(updateSealerScreen, 2.0);

scene.add(stationN4);

// Mesa contigua de embalaje (2.0m x 1.10m en Z = -2.35) con herramientas
const packGroup = new THREE.Group();
const packTop = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.06, 1.05), mats.stainless);
packTop.position.y = 0.87;
packTop.castShadow = true;
packGroup.add(packTop);

[-0.90, 0.90].forEach(px => {
    [-0.46, 0.46].forEach(pz => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.86, 8), mats.stainlessDark);
        leg.position.set(px, 0.43, pz);
        packGroup.add(leg);
    });
});

// Pila de cajas de cartón corrugado plegadas
for (let i = 0; i < 6; i++) {
    const flatBox = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.025, 0.55), mats.cardboard);
    flatBox.position.set(-0.52, 0.915 + i * 0.028, 0);
    packGroup.add(flatBox);
}

// Dispensador manual de cinta adhesiva (herramienta)
const tapeDispenser = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.025, 8, 16), mats.cardboardTape);
tapeDispenser.position.set(0.05, 0.97, 0.22);
packGroup.add(tapeDispenser);

// Caja armada abierta lista para llenar
const openCarton = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.34, 0.40), mats.cardboard);
openCarton.position.set(0.55, 1.07, -0.05);
openCarton.castShadow = true;
packGroup.add(openCarton);

packGroup.position.set(8.4, 0, -2.35);
scene.add(packGroup);

// Zona de despacho: 3 Parihuelas con cajas cerradas y emplayadas
const dispatchPallets = [
    { x: 10.1, z: -2.35, layers: 3 },
    { x: 10.1, z: 2.25, layers: 3 },
    { x: 8.5, z: 2.25, layers: 2 }
];
dispatchPallets.forEach(dp => {
    createDetailedPallet(dp.x, dp.z);
    for (let l = 0; l < dp.layers; l++) {
        // 4 cajas por nivel en cada parihuela
        [-0.27, 0.27].forEach(bx => {
            [-0.22, 0.22].forEach(bz => {
                const cBox = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.32, 0.40), mats.cardboard);
                cBox.position.set(dp.x + bx, 0.31 + l * 0.33, dp.z + bz);
                cBox.castShadow = true;
                cBox.receiveShadow = true;
                scene.add(cBox);

                // Cinta de sellado superior
                const tape = new THREE.Mesh(new THREE.BoxGeometry(0.505, 0.005, 0.05), mats.cardboardTape);
                tape.position.set(dp.x + bx, 0.472 + l * 0.33, dp.z + bz);
                scene.add(tape);
            });
        });
    }
    // Envoltura semitransparente de film stretch alrededor de la carga
    const wrapH = dp.layers * 0.33;
    const wrap = new THREE.Mesh(new THREE.BoxGeometry(1.12, wrapH, 0.92), mats.stretchFilm);
    wrap.position.set(dp.x, 0.15 + wrapH / 2, dp.z);
    scene.add(wrap);
});

// Rollo de film stretch manual con mandril al costado de las parihuelas
const stretchRollGroup = new THREE.Group();
const filmCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.52, 16), mats.stretchFilm);
filmCyl.position.y = 0.32;
filmCyl.castShadow = true;
stretchRollGroup.add(filmCyl);

const coreTube = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.68, 12), mats.cardboard);
coreTube.position.y = 0.34;
stretchRollGroup.add(coreTube);
stretchRollGroup.position.set(9.35, 0, 2.35);
scene.add(stretchRollGroup);

// --- EXTINTORES EN MUROS ---
function addWallExtinguisher(x, z, rotY) {
    const extGroup = new THREE.Group();
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.45), mats.valveRed);
    sign.position.set(0, 1.65, 0.01);
    extGroup.add(sign);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.52, 14), mats.valveRed);
    cyl.position.set(0, 1.15, 0.11);
    cyl.castShadow = true;
    extGroup.add(cyl);
    const nozzle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.12), mats.blackRubber);
    nozzle.position.set(0, 1.44, 0.11);
    extGroup.add(nozzle);
    extGroup.position.set(x, 0, z);
    extGroup.rotation.y = rotY;
    scene.add(extGroup);
}
addWallExtinguisher(-10.98, -4.25, Math.PI / 2);  // Extintor muro oeste (seccion norte, donde hay pared)
addWallExtinguisher(0, -6.90, 0);                 // Extintor central muro norte
addWallExtinguisher(10.98, -4.25, -Math.PI / 2);  // Extintor muro este (seccion norte, donde hay pared)

// Topes de seguridad amarillos en portones
[-10.95, 10.95].forEach(bx => {
    [-2.0, 2.0].forEach(bz => {
        const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.95, 12), mats.yellowLine);
        bollard.position.set(bx, 0.475, bz);
        bollard.castShadow = true;
        scene.add(bollard);
    });
});

// ==========================================
// 8. ANIMACIÓN CONTINUA DE PRODUCTO EN LÍNEA
// ==========================================
const movingCrates = [];
[-5.3, -4.3, 0.9, 2.1, 3.2].forEach((posX, idx) => {
    const c = createDetailedCrate(posX, 1.05, 0, idx % 2 === 0 ? 'orange' : 'green', true);
    movingCrates.push(c);
});

// Jaba subiendo por el volcador inclinado hacia la tolva N3
const tiltingCrate = createDetailedCrate(4.45, 1.35, 0, 'orange', true);
tiltingCrate.rotation.z = 0.68;

// Envases llenos viajando de N3 a la selladora N4
const movingJars = [];
for (let i = 0; i < 9; i++) {
    const jarGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 12), mats.tankWhite);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.025, 12), mats.valveRed);
    lid.position.y = 0.09;
    jarGroup.add(body);
    jarGroup.add(lid);
    jarGroup.position.set(6.1 + i * 0.44, 0.99, 0);
    jarGroup.castShadow = true;
    scene.add(jarGroup);
    movingJars.push(jarGroup);
}

// ==========================================
// 9. CONTROL DE NAVEGACIÓN Y RECORRIDO GUIADO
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
        `<li class="flex items-start gap-2"><span class="text-emerald-400 mt-0.5">-</span><span>${m}</span></li>`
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
    text.textContent = "Iniciar Recorrido Técnico";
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
// 10. BUCLE PRINCIPAL DE RENDERIZADO
// ==========================================
const clock = new THREE.Clock();

const HOVER_ACCENT = '#2F6B4A';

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


function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();
    const elapsed = clock.getElapsedTime();

    // Avance continuo de jabas en fajas con ocultamiento en tunel
    movingCrates.forEach(crate => {
        crate.position.x += delta * 0.48;
        const insideTunnel = (crate.position.x > -3.7 && crate.position.x < 0.6);
        crate.visible = !insideTunnel;
        if (crate.position.x > 4.2) {
            crate.position.x = -5.8;
            crate.visible = true;
        }
    });

    // Ciclo continuo del volcador inclinado hacia tolva N3
    const tiltCycle = (elapsed * 0.3) % 1;
    if (tiltCycle < 0.6) {
        // Subida suave
        const t = tiltCycle / 0.6;
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        tiltingCrate.position.x = 4.15 + eased * 0.72;
        tiltingCrate.position.y = 1.15 + eased * 0.58;
        tiltingCrate.rotation.z = 0.68;
        tiltingCrate.visible = true;
    } else if (tiltCycle < 0.8) {
        // Volcado
        const t = (tiltCycle - 0.6) / 0.2;
        tiltingCrate.position.x = 4.87;
        tiltingCrate.position.y = 1.73;
        tiltingCrate.rotation.z = 0.68 - t * 2.0;
        tiltingCrate.visible = true;
    } else {
        // Ocultar y resetear
        tiltingCrate.visible = false;
        tiltingCrate.position.x = 4.15;
        tiltingCrate.position.y = 1.15;
        tiltingCrate.rotation.z = 0.68;
    }

    // Avance de envases hacia selladora N4
    movingJars.forEach(jar => {
        jar.position.x += delta * 0.42;
        if (jar.position.x > 10.35) {
            jar.position.x = 6.05;
        }
    });

    updateFlowIndicator(flowSign, elapsed);

    tickLiveScreens(elapsed);
    if (hoverActive && (hoverFrame++ % 3 === 0)) updateHover();

    if (isTransitioning) {
        camera.position.lerp(targetCamPos, 0.045);
        controls.target.lerp(targetLookAt, 0.055);
        if (camera.position.distanceTo(targetCamPos) < 0.04) {
            isTransitioning = false;
        }
    }

    controls.update();
    renderer.render(scene, camera);
}

// ==========================================
// 11. PERSONAL — SPRITES BILLBOARD (siempre miran a la cámara)
// Imagen: refrencias/operario_greenscreen.jpg (fondo VERDE chroma key)
// ==========================================
let workerTextureReady = null;
const pendingWorkers = [];

const workerImg = new Image();
workerImg.crossOrigin = 'anonymous';
workerImg.onload = function () {
    const frameW = Math.floor(workerImg.width / 3);
    const frameH = workerImg.height;
    const cvs = document.createElement('canvas');
    cvs.width = frameW;
    cvs.height = frameH;
    const ctx = cvs.getContext('2d');
    ctx.drawImage(workerImg, 0, 0, frameW, frameH, 0, 0, frameW, frameH);

    // CHROMA KEY: eliminar fondo verde
    const imgData = ctx.getImageData(0, 0, frameW, frameH);
    const dd = imgData.data;
    for (let i = 0; i < dd.length; i += 4) {
        const r = dd[i], g = dd[i + 1], b = dd[i + 2];
        const greenDom = g - Math.max(r, b);
        if (greenDom > 40 && g > 100) {
            dd[i + 3] = 0;
        } else if (greenDom > 15 && g > 80) {
            const fade = 1 - (greenDom - 15) / 25;
            dd[i + 3] = Math.floor(255 * Math.max(0, Math.min(1, fade)));
            dd[i] = Math.min(255, r + 12);
            dd[i + 2] = Math.min(255, b + 12);
        }
    }
    ctx.putImageData(imgData, 0, 0);

    workerTextureReady = new THREE.CanvasTexture(cvs);
    workerTextureReady.magFilter = THREE.LinearFilter;
    workerTextureReady.minFilter = THREE.LinearFilter;
    workerTextureReady.needsUpdate = true;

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

// Operarios en línea de producción lineal — posiciones que NO traspasan equipos
const workersOpt = [
    createWorkerSprite(-8.5, 1.3),     // N1 selección lado norte
    createWorkerSprite(-7.0, -1.5),    // N1 selección lado sur
    createWorkerSprite(-2.2, 1.6),     // N2 entrada túnel
    createWorkerSprite(0.9, -1.5),     // N2 salida checkweigher
    createWorkerSprite(4.0, 1.5),      // N3 volcador
    createWorkerSprite(5.8, -1.8),     // N3 dosificador
    createWorkerSprite(9.2, 1.5),      // N4 selladora
    createWorkerSprite(8.0, -3.4),     // N4 embalaje
    createWorkerSprite(10.5, -3.0),    // Despacho parihuelas
];

// ==========================================
// 12. CARTEL OEE (Eficacia General de los Equipos)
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
const oeePanelBack = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), createOEESign());
oeePanelBack.position.set(0, 1.45, -0.05);
oeePanelBack.rotation.y = Math.PI;
oeeBoard.add(oeePanelBack);
[-0.95, 0.95].forEach(px => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 8), mats.stainlessDark);
    leg.position.set(px, 0.425, 0);
    oeeBoard.add(leg);
});
oeeBoard.position.set(2.0, 0, 5.2);
scene.add(oeeBoard);

// ==========================================
// 13. SEÑALIZACIÓN "ZONA DE SEGURIDAD"
// ==========================================
function createSafetyZoneSign() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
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
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 42px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('ZONA DE SEGURIDAD', 256, 148);
    ctx.font = '24px Arial';
    ctx.fillText('Usar EPP obligatorio', 256, 195);
    ctx.font = '20px Arial';
    ctx.fillText('Línea de producción activa', 256, 230);
    const tex = new THREE.CanvasTexture(canvas);
    return new THREE.MeshBasicMaterial({ map: tex });
}

// Señal de seguridad cerca de N1 (entrada)
const safetySign1 = new THREE.Group();
const safetyPanel1 = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), createSafetyZoneSign());
safetyPanel1.position.set(0, 1.8, 0.05);
safetySign1.add(safetyPanel1);
const safetyPanel1Back = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), createSafetyZoneSign());
safetyPanel1Back.position.set(0, 1.8, -0.05);
safetyPanel1Back.rotation.y = Math.PI;
safetySign1.add(safetyPanel1Back);
const safetyPole1 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0xeab308 }));
safetyPole1.position.set(0, 1.1, 0);
safetySign1.add(safetyPole1);
safetySign1.position.set(-9.0, 0, 3.5);
scene.add(safetySign1);

// Señal de seguridad cerca de N4 (despacho)
const safetySign2 = new THREE.Group();
const safetyPanel2 = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), createSafetyZoneSign());
safetyPanel2.position.set(0, 1.8, 0.05);
safetySign2.add(safetyPanel2);
const safetyPanel2Back = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8), createSafetyZoneSign());
safetyPanel2Back.position.set(0, 1.8, -0.05);
safetyPanel2Back.rotation.y = Math.PI;
safetySign2.add(safetyPanel2Back);
const safetyPole2 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0xeab308 }));
safetyPole2.position.set(0, 1.1, 0);
safetySign2.add(safetyPole2);
safetySign2.position.set(9.5, 0, 3.5);
scene.add(safetySign2);

// Texto en el piso "ZONA SEGURA" cerca de entrada
function createFloorLabel(text) {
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
const floorLabel1 = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.6), createFloorLabel('EPP'));
floorLabel1.rotation.x = -Math.PI / 2;
floorLabel1.position.set(-9.5, 0.008, 2.5);
scene.add(floorLabel1);

const floorLabel2 = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), createFloorLabel('DESPACHO'));
floorLabel2.rotation.x = -Math.PI / 2;
floorLabel2.position.set(10.5, 0.008, 2.5);
scene.add(floorLabel2);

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
    document.getElementById('theme-icon').textContent = isDark ? 'Sol' : 'Luna';
    document.getElementById('theme-label').textContent = isDark ? 'Claro' : 'Oscuro';
}

window.onload = function () {
    animate();
};

// Equipos y carteles con información (se agregan aquí, al final de la construcción de la escena)
tagHover(tableN1Group, 'Mesa de selección N1', 'Separa la fruta en una línea continua, sin acumulación de jabas.');
tagHover(tunnelGroup, 'Túnel de aspersión', 'Lava la fruta en línea. Su pantalla muestra temperatura, presión y flujo.');
tagHover(tankGroup, 'Tanque dosificador', 'Almacena la solución y la bombea hacia el túnel por la manguera azul.');
tagHover(cwDisplay, 'Checkweigher', 'Pesa cada jaba sobre los rodillos y valida el peso en su pantalla.');
tagHover(stationN3, 'Volcador y tolva N3', 'Vuelca las jabas en la tolva y dosifica con doble boquilla, sin cuellos de botella.');
tagHover(rackGroup, 'Estante de insumos', 'Abastece frascos e insumos al dosificador de doble boquilla.');
tagHover(stationN4, 'Selladora continua', 'Sella los frascos en banda continua. Su pantalla cuenta las unidades selladas.');
tagHover(packGroup, 'Mesa de embalaje', 'Arma las cajas con cinta adhesiva y film stretch para despacho.');
tagHover(flowSign, 'Flujo continuo', 'La línea opera sin cuellos de botella en la estación N3.');
tagHover(oeeBoard, 'Panel OEE', 'Muestra la eficacia general de los equipos y la fórmula de cálculo.');
tagHover(safetySign1, 'Señalética de seguridad', 'Zona de seguridad. Uso de EPP obligatorio.');
tagHover(safetySign2, 'Señalética de seguridad', 'Zona de seguridad. Uso de EPP obligatorio.');
