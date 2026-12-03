const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// PNG encoder helper
function createPng(width, height, pixelFn) {
  const rowSize = width * 4 + 1;
  const rawData = Buffer.alloc(rowSize * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * rowSize;
    rawData[rowOffset] = 0; // Filter type: None
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = pixelFn(x, y, width, height);
      const pixelOffset = rowOffset + 1 + x * 4;
      rawData[pixelOffset] = r;
      rawData[pixelOffset + 1] = g;
      rawData[pixelOffset + 2] = b;
      rawData[pixelOffset + 3] = a;
    }
  }

  const compressed = zlib.deflateSync(rawData, { level: 6 });

  // CRC32 table
  const crcTable = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    crcTable[n] = c;
  }
  function crc32(buf) {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff);
  }

  function chunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const body = Buffer.concat([typeBuf, data]);
    const crc = crc32(body);
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc >>> 0, 0);
    return Buffer.concat([len, body, crcBuf]);
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

const targetDir = path.join(__dirname, '..', 'public', 'images');
const projectsDir = path.join(targetDir, 'projects');

if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
if (!fs.existsSync(projectsDir)) fs.mkdirSync(projectsDir, { recursive: true });

console.log('Generating portrait cutout...');
// 800 x 1100 portrait cutout with head, neck, shoulders, torso
const portraitPng = createPng(800, 1100, (x, y, w, h) => {
  const nx = (x - w / 2) / (w / 2); // -1 to 1
  const ny = y / h; // 0 to 1

  // Head center at (0, 0.26), rx=0.23, ry=0.25
  const headDist = Math.pow(nx / 0.22, 2) + Math.pow((ny - 0.26) / 0.24, 2);
  
  // Neck between ny: 0.44 and 0.54, width 0.16
  const inNeck = ny >= 0.42 && ny <= 0.54 && Math.abs(nx) <= (0.13 + (ny - 0.42) * 0.1);

  // Shoulders and torso: from ny = 0.50 down to 1.0
  let inTorso = false;
  if (ny > 0.50) {
    // Shoulder curve expands out to width 0.85 at bottom
    const t = Math.min(1, (ny - 0.50) / 0.25);
    const shoulderWidth = 0.22 + 0.65 * Math.sin(t * Math.PI * 0.5);
    if (Math.abs(nx) <= shoulderWidth) {
      inTorso = true;
    }
  }

  const inSubject = (headDist <= 1.0) || inNeck || inTorso;

  if (!inSubject) {
    // 100% transparent outside subject
    return [0, 0, 0, 0];
  }

  // Calculate distance to boundary for soft rim lighting
  let edgeFactor = 0;
  if (headDist <= 1.0) {
    edgeFactor = Math.pow(headDist, 3);
  } else if (inTorso) {
    const t = Math.min(1, (ny - 0.50) / 0.25);
    const shoulderWidth = 0.22 + 0.65 * Math.sin(t * Math.PI * 0.5);
    edgeFactor = Math.pow(Math.abs(nx) / shoulderWidth, 2);
  }

  // Cinematic studio palette: deep charcoal garment, subtle skin tone on face, icy-cyan/silver rim light
  let r = 24, g = 26, b = 32, a = 255;

  if (headDist <= 1.0 && ny < 0.45) {
    // Face & hair subtle illumination
    const faceLight = Math.max(0, 1 - Math.hypot(nx, ny - 0.26) * 2.5);
    r = Math.floor(40 + faceLight * 50);
    g = Math.floor(44 + faceLight * 45);
    b = Math.floor(52 + faceLight * 55);
  } else {
    // Garment / jacket shading with vertical gradient
    const garmentShade = 18 + Math.floor((1 - ny) * 20);
    r = garmentShade;
    g = garmentShade + 2;
    b = garmentShade + 6;
  }

  // Edge rim light (icy blue / platinum accent)
  const rimLight = Math.pow(edgeFactor, 2.5) * 0.85;
  r = Math.min(255, Math.floor(r * (1 - rimLight) + 140 * rimLight));
  g = Math.min(255, Math.floor(g * (1 - rimLight) + 210 * rimLight));
  b = Math.min(255, Math.floor(b * (1 - rimLight) + 250 * rimLight));

  // Subtle bottom vignette/fade for ultra smooth transition into next section
  if (ny > 0.88) {
    const bottomFade = (1.0 - ny) / 0.12;
    a = Math.floor(255 * Math.max(0, Math.min(1, bottomFade)));
  }

  return [r, g, b, a];
});

fs.writeFileSync(path.join(targetDir, 'portrait.png'), portraitPng);
console.log('Saved portrait.png (size:', portraitPng.length, 'bytes)');

// Project 1: Aura (Spatial Nebula)
console.log('Generating project-aura.png...');
const auraPng = createPng(640, 400, (x, y, w, h) => {
  const nx = (x - w / 2) / (w / 2);
  const ny = (y - h / 2) / (h / 2);
  const d = Math.hypot(nx, ny);
  const angle = Math.atan2(ny, nx);
  const swirl = Math.sin(d * 8 - angle * 3);

  const core = Math.max(0, 1 - d * 1.2);
  const r = Math.floor(15 + core * 50 + swirl * 20);
  const g = Math.floor(25 + core * 140 + swirl * 40);
  const b = Math.floor(45 + core * 220 + swirl * 60);
  return [Math.max(0, Math.min(255, r)), Math.max(0, Math.min(255, g)), Math.max(0, Math.min(255, b)), 255];
});
fs.writeFileSync(path.join(projectsDir, 'project-aura.jpg'), auraPng);

// Project 2: Lumina (Editorial OS)
console.log('Generating project-lumina.png...');
const luminaPng = createPng(640, 400, (x, y, w, h) => {
  const nx = x / w;
  const ny = y / h;
  // Sleek dark minimal card layout
  let r = 16, g = 18, b = 24;
  if (nx > 0.1 && nx < 0.9 && ny > 0.15 && ny < 0.85) {
    r = 24; g = 27; b = 36;
    if (Math.abs(ny - 0.3) < 0.005 || Math.abs(nx - 0.35) < 0.003) {
      r = 94; g = 234; b = 212; // accent line
    }
  }
  return [r, g, b, 255];
});
fs.writeFileSync(path.join(projectsDir, 'project-lumina.jpg'), luminaPng);

// Project 3: Nexus (Telemetry Visualizer)
console.log('Generating project-nexus.png...');
const nexusPng = createPng(640, 400, (x, y, w, h) => {
  const gx = (x % 40 < 2);
  const gy = (y % 40 < 2);
  const nx = (x - w / 2) / (w / 2);
  const ny = (y - h / 2) / (h / 2);
  const glow = Math.max(0, 1 - Math.hypot(nx, ny) * 1.5);

  let r = 12, g = 14, b = 20;
  if (gx || gy) {
    r = Math.floor(30 + glow * 40);
    g = Math.floor(50 + glow * 80);
    b = Math.floor(90 + glow * 150);
  }
  return [r, g, b, 255];
});
fs.writeFileSync(path.join(projectsDir, 'project-nexus.jpg'), nexusPng);

// Project 4: Hyperion (Audio Synthesizer)
console.log('Generating project-hyperion.png...');
const hyperionPng = createPng(640, 400, (x, y, w, h) => {
  const nx = x / w;
  const wave = 0.5 + 0.25 * Math.sin(nx * 14) * Math.cos(nx * 6);
  const dist = Math.abs(y / h - wave);

  let r = 14, g = 16, b = 22;
  if (dist < 0.02) {
    const intensity = 1 - dist / 0.02;
    r = Math.floor(167 * intensity);
    g = Math.floor(139 * intensity);
    b = Math.floor(250 * intensity); // subtle violet
  }
  return [r, g, b, 255];
});
fs.writeFileSync(path.join(projectsDir, 'project-hyperion.jpg'), hyperionPng);

console.log('All image assets successfully generated!');
