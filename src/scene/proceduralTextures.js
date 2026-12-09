import * as THREE from 'three';

/**
 * Generates a pale milky-white moon texture with soft craters,
 * echoing the giant daytime moon in Photo 1.
 */
export function createMilkyMoonTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Base milky off-white fill
  const baseGrad = ctx.createRadialGradient(
    size * 0.38,
    size * 0.35,
    size * 0.05,
    size * 0.5,
    size * 0.5,
    size * 0.65
  );
  baseGrad.addColorStop(0, '#faf8f3');
  baseGrad.addColorStop(0.55, '#ebe7dc');
  baseGrad.addColorStop(1, '#cfdbe2');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // Soft maria / cloud patches
  for (let i = 0; i < 28; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 24 + Math.random() * 75;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    grad.addColorStop(0, 'rgba(182, 201, 214, 0.24)');
    grad.addColorStop(1, 'rgba(182, 201, 214, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle craters
  for (let i = 0; i < 55; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 4 + Math.random() * 18;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(168, 189, 204, 0.14)';
    ctx.beginPath();
    ctx.arc(x + 1.5, y + 1.5, r * 0.88, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a soft wispy mist/fog cloud texture for mysterious 3D depth.
 */
export function createMistCloudTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Layered overlapping soft puffs
  const puffs = [
    { x: 0.5, y: 0.5, r: 0.48, a: 0.24 },
    { x: 0.36, y: 0.48, r: 0.34, a: 0.18 },
    { x: 0.64, y: 0.54, r: 0.34, a: 0.18 },
    { x: 0.5, y: 0.38, r: 0.3, a: 0.16 }
  ];

  for (const puff of puffs) {
    const px = puff.x * size;
    const py = puff.y * size;
    const pr = puff.r * size;
    const grad = ctx.createRadialGradient(px, py, 2, px, py, pr);
    grad.addColorStop(0, `rgba(232, 241, 247, ${puff.a})`);
    grad.addColorStop(0.55, `rgba(176, 206, 224, ${puff.a * 0.45})`);
    grad.addColorStop(1, 'rgba(176, 206, 224, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a soft radial glow sprite texture for daytime halos.
 */
export function createSoftGlowTexture(innerHex = '#faf8f3', midHex = '#cfe2ee') {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    4,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.35, midHex);
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a soft wispy mist/fog cloud texture for mysterious 3D depth.
 */
export function createMistCloudTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Layered overlapping soft puffs
  const puffs = [
    { x: 0.5, y: 0.5, r: 0.48, a: 0.24 },
    { x: 0.36, y: 0.48, r: 0.34, a: 0.18 },
    { x: 0.64, y: 0.54, r: 0.34, a: 0.18 },
    { x: 0.5, y: 0.38, r: 0.3, a: 0.16 }
  ];

  for (const puff of puffs) {
    const px = puff.x * size;
    const py = puff.y * size;
    const pr = puff.r * size;
    const grad = ctx.createRadialGradient(px, py, 2, px, py, pr);
    grad.addColorStop(0, `rgba(232, 241, 247, ${puff.a})`);
    grad.addColorStop(0.55, `rgba(176, 206, 224, ${puff.a * 0.45})`);
    grad.addColorStop(1, 'rgba(176, 206, 224, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a pearlescent marbled texture for each orbiting planet.
 */
export function createPlanetSurfaceTexture(baseHex, accentHex) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, baseHex);
  grad.addColorStop(0.55, accentHex);
  grad.addColorStop(1, baseHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Soft dreamy bands
  for (let i = 0; i < 12; i++) {
    const y = (i / 12) * size;
    ctx.fillStyle =
      i % 2 === 0 ? 'rgba(255, 255, 255, 0.18)' : 'rgba(155, 185, 205, 0.14)';
    ctx.fillRect(0, y, size, size / 18);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a soft wispy mist/fog cloud texture for mysterious 3D depth.
 */
export function createMistCloudTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Layered overlapping soft puffs
  const puffs = [
    { x: 0.5, y: 0.5, r: 0.48, a: 0.24 },
    { x: 0.36, y: 0.48, r: 0.34, a: 0.18 },
    { x: 0.64, y: 0.54, r: 0.34, a: 0.18 },
    { x: 0.5, y: 0.38, r: 0.3, a: 0.16 }
  ];

  for (const puff of puffs) {
    const px = puff.x * size;
    const py = puff.y * size;
    const pr = puff.r * size;
    const grad = ctx.createRadialGradient(px, py, 2, px, py, pr);
    grad.addColorStop(0, `rgba(232, 241, 247, ${puff.a})`);
    grad.addColorStop(0.55, `rgba(176, 206, 224, ${puff.a * 0.45})`);
    grad.addColorStop(1, 'rgba(176, 206, 224, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
