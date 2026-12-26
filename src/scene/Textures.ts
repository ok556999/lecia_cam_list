import * as THREE from 'three';

export type LeatherStyle =
  | 'diamond-gray'
  | 'diamond-black'
  | 'diamond-stone'
  | 'pebbled-black'
  | 'microvelour-black';

function createCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to acquire 2D canvas context for procedural texture.');
  }
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeatX > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeatY > 1 ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (repeatX > 1 || repeatY > 1) {
    tex.repeat.set(repeatX, repeatY);
  }
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 程式化生成 5 種 Leica Q3 專屬覆皮貼圖（菱格灰／菱格黑／石灰菱格／黑白版荔枝紋／F1 微絨布）
 */
export function createLeatherTextures(style: LeatherStyle): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 512;

  const [cColor, ctxC] = createCanvas(w, h);
  const [cBump, ctxB] = createCanvas(w, h);
  const [cRough, ctxR] = createCanvas(w, h);

  if (style === 'microvelour-black') {
    // Formula 1 Edition: ultra-fine matte black suede/microvelour
    ctxC.fillStyle = '#1b1c20';
    ctxC.fillRect(0, 0, w, h);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, w, h);
    ctxR.fillStyle = '#e8e8e8';
    ctxR.fillRect(0, 0, w, h);

    for (let i = 0; i < 16000; i++) {
      const x = (i * 73) % w;
      const y = ((i * 197) + Math.floor(i / 7)) % h;
      const v = 22 + (i % 18);
      ctxC.fillStyle = `rgb(${v},${v},${v + 2})`;
      ctxC.fillRect(x, y, 2, 2);
      const bv = 100 + (i % 55);
      ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxB.fillRect(x, y, 2, 2);
    }

    return {
      map: configureTexture(cColor, 4, 3, true),
      bumpMap: configureTexture(cBump, 4, 3, false),
      roughnessMap: configureTexture(cRough, 4, 3, false)
    };
  }

  if (style === 'pebbled-black') {
    // Monochrom Editions: organic pebbled leatherette grain
    ctxC.fillStyle = '#151618';
    ctxC.fillRect(0, 0, w, h);
    ctxB.fillStyle = '#141414';
    ctxB.fillRect(0, 0, w, h);
    ctxR.fillStyle = '#d4d4d4';
    ctxR.fillRect(0, 0, w, h);

    // Deterministic organic pebble grid with jitter
    const step = 22;
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let gy = -step; gy <= h + step; gy += step) {
      for (let gx = -step; gx <= w + step; gx += step) {
        const cx = gx + (rand() - 0.5) * 10;
        const cy = gy + (rand() - 0.5) * 10;
        const rx = 7.5 + rand() * 4.5;
        const ry = 6.5 + rand() * 4.5;
        const rot = rand() * Math.PI;

        const gC = ctxC.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, rx * 1.15);
        gC.addColorStop(0, '#3e4146');
        gC.addColorStop(0.65, '#24262a');
        gC.addColorStop(1, '#101113');
        ctxC.fillStyle = gC;
        ctxC.beginPath();
        ctxC.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
        ctxC.fill();

        const gB = ctxB.createRadialGradient(cx, cy, 1, cx, cy, rx * 1.1);
        gB.addColorStop(0, '#f5f5f5');
        gB.addColorStop(0.72, '#9a9a9a');
        gB.addColorStop(1, '#101010');
        ctxB.fillStyle = gB;
        ctxB.beginPath();
        ctxB.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
        ctxB.fill();

        ctxR.fillStyle = '#909090';
        ctxR.beginPath();
        ctxR.ellipse(cx, cy, rx * 0.5, ry * 0.5, rot, 0, Math.PI * 2);
        ctxR.fill();
      }
    }

    return {
      map: configureTexture(cColor, 4.5, 3.2, true),
      bumpMap: configureTexture(cBump, 4.5, 3.2, false),
      roughnessMap: configureTexture(cRough, 4.5, 3.2, false)
    };
  }

  // Diamond leatherettes: gray (Q3 43), black (Q3 / Metal Gray), stone (Daniel Arsham)
  const palette =
    style === 'diamond-stone'
      ? { bg: '#7d838c', hi: '#bcc2ca', mid: '#9da3ab', lo: '#7f858e', val: '#5e636b' }
      : style === 'diamond-black'
        ? { bg: '#151619', hi: '#42454b', mid: '#26282c', lo: '#17181b', val: '#0d0e10' }
        : { bg: '#2d3034', hi: '#6c7077', mid: '#4b4f55', lo: '#323539', val: '#1d1f22' };

  const cellW = 32;
  const cellH = 20;

  ctxC.fillStyle = palette.bg;
  ctxC.fillRect(0, 0, w, h);

  ctxB.fillStyle = '#0d0d0d';
  ctxB.fillRect(0, 0, w, h);

  ctxR.fillStyle = '#dedede';
  ctxR.fillRect(0, 0, w, h);

  for (let row = -1; row <= h / (cellH / 2) + 2; row++) {
    const cy = row * (cellH / 2);
    const shiftX = row % 2 === 0 ? 0 : cellW / 2;
    for (let col = -1; col <= w / cellW + 2; col++) {
      const cx = col * cellW + shiftX;
      const rx = cellW * 0.43;
      const ry = cellH * 0.42;

      const gC = ctxC.createRadialGradient(cx - 2, cy - 2.2, 1, cx, cy, rx * 1.1);
      gC.addColorStop(0, palette.hi);
      gC.addColorStop(0.55, palette.mid);
      gC.addColorStop(0.88, palette.lo);
      gC.addColorStop(1, palette.val);
      ctxC.fillStyle = gC;
      ctxC.beginPath();
      ctxC.moveTo(cx, cy - ry);
      ctxC.lineTo(cx + rx, cy);
      ctxC.lineTo(cx, cy + ry);
      ctxC.lineTo(cx - rx, cy);
      ctxC.closePath();
      ctxC.fill();

      const gB = ctxB.createRadialGradient(cx, cy - 1, 0.5, cx, cy, rx * 1.05);
      gB.addColorStop(0, '#ffffff');
      gB.addColorStop(0.65, '#b8b8b8');
      gB.addColorStop(0.92, '#3a3a3a');
      gB.addColorStop(1, '#080808');
      ctxB.fillStyle = gB;
      ctxB.beginPath();
      ctxB.moveTo(cx, cy - ry);
      ctxB.lineTo(cx + rx, cy);
      ctxB.lineTo(cx, cy + ry);
      ctxB.lineTo(cx - rx, cy);
      ctxB.closePath();
      ctxB.fill();

      ctxR.fillStyle = '#929292';
      ctxR.beginPath();
      ctxR.ellipse(cx, cy, rx * 0.45, ry * 0.45, 0, 0, Math.PI * 2);
      ctxR.fill();
    }
  }

  return {
    map: configureTexture(cColor, 6, 4.2, true),
    bumpMap: configureTexture(cBump, 6, 4.2, false),
    roughnessMap: configureTexture(cRough, 6, 4.2, false)
  };
}

/**
 * Formula 1® 特別版專屬 2×2 斜紋碳纖維貼圖（Carbon-Fiber Weave）
 */
export function createCarbonFiberTexture(repeatX = 4, repeatY = 6): THREE.CanvasTexture {
  const size = 128;
  const [canvas, ctx] = createCanvas(size, size);
  ctx.fillStyle = '#121316';
  ctx.fillRect(0, 0, size, size);

  const cell = 16;
  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const diag = ((x / cell) + (y / cell)) % 4;
      const isLight = diag === 0 || diag === 1;
      const g = ctx.createLinearGradient(x, y, x + cell, y + cell);
      if (isLight) {
        g.addColorStop(0, '#5a5f68');
        g.addColorStop(0.5, '#3b3f47');
        g.addColorStop(1, '#23262b');
      } else {
        g.addColorStop(0, '#22242a');
        g.addColorStop(0.5, '#141519');
        g.addColorStop(1, '#0c0d10');
      }
      ctx.fillStyle = g;
      ctx.fillRect(x, y, cell - 1, cell - 1);
    }
  }

  return configureTexture(canvas, repeatX, repeatY, true);
}

/**
 * 鏡頭正面壓環刻印（支援 43mm APO-Summicron 與 28mm Summilux）
 */
export function createLensFrontTextTexture(bottomText: string): THREE.CanvasTexture {
  const size = 1024;
  const [canvas, ctx] = createCanvas(size, size);
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#101114';
  ctx.fillRect(0, 0, size, size);

  for (let r = 215; r < 508; r += 3) {
    ctx.strokeStyle = r % 6 === 0 ? 'rgba(255,255,255,0.032)' : 'rgba(0,0,0,0.28)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  [272, 466].forEach((r) => {
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  const drawArcText = (
    text: string,
    radius: number,
    centerAngle: number,
    stepAngle: number,
    bottom = false
  ) => {
    ctx.save();
    ctx.font = '500 34px "Inter", "Helvetica Neue", sans-serif';
    ctx.fillStyle = '#e5e7eb';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const total = (text.length - 1) * stepAngle;
    const start = centerAngle - total / 2;
    for (let i = 0; i < text.length; i++) {
      const a = start + i * stepAngle;
      ctx.save();
      ctx.translate(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
      ctx.rotate(a + (bottom ? -Math.PI / 2 : Math.PI / 2));
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  };

  drawArcText('LEICA', 392, -Math.PI / 2, 0.068, false);
  drawArcText(bottomText, 392, Math.PI / 2, -0.064, true);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 鏡頭光圈環刻度貼圖（支援 28mm f/1.7 與 43mm f/2，及各種配色）
 */
export function createApertureRingTexture(opts: {
  focalLength: '28' | '43';
  bgHex: string;
  textHex: string;
  autoColor: string;
}): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(2048, 192);
  ctx.fillStyle = opts.bgHex;
  ctx.fillRect(0, 0, 2048, 192);

  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 8, 2048, 3);
  ctx.fillRect(0, 180, 2048, 3);

  const stops =
    opts.focalLength === '28'
      ? ['A', '1.7', '2', '2.8', '4', '5.6', '8', '11', '16']
      : ['A', '2', '2.8', '4', '5.6', '8', '11', '16'];

  ctx.font = '500 50px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const step = opts.focalLength === '28' ? 72 : 78;
  stops.forEach((label, idx) => {
    const x = 885 + idx * step;
    ctx.fillStyle = label === 'A' ? opts.autoColor : opts.textHex;
    ctx.fillText(label, x, 102);
  });

  ctx.fillStyle = opts.textHex;
  ctx.beginPath();
  ctx.arc(885, 34, 8, 0, Math.PI * 2);
  ctx.fill();

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 鏡身焦距、焦段數字（28/43）、景深刻度與 MACRO 標示貼圖
 */
export function createFocusScaleTexture(opts: {
  focalLength: '28' | '43';
  bgHex: string;
  primaryColor: string;
  accentColor: string;
  grooveColor: string;
}): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(2048, 440);
  ctx.fillStyle = opts.bgHex;
  ctx.fillRect(0, 0, 2048, 440);

  ctx.fillStyle = opts.grooveColor;
  ctx.fillRect(0, 178, 2048, 7);
  ctx.fillRect(0, 322, 2048, 7);

  const feet =
    opts.focalLength === '28'
      ? ['1', '1.2', '1.5', '2', '3', '6', '∞']
      : ['2', '2.5', '3', '4.2', '7', '14', '∞'];
  const meters =
    opts.focalLength === '28'
      ? ['0.3', '0.4', '0.5', '0.7', '1', '2', '∞']
      : ['0.6', '0.8', '1', '1.3', '2', '4', '∞'];

  ctx.font = '600 40px "JetBrains Mono", monospace';
  ctx.fillStyle = opts.accentColor;
  ctx.textAlign = 'center';
  feet.forEach((v, i) => {
    ctx.fillText(v, 540 + i * 74, 72);
  });
  ctx.font = '500 36px "Inter", sans-serif';
  ctx.fillText('feet', 1150, 72);

  ctx.font = '600 40px "JetBrains Mono", monospace';
  ctx.fillStyle = opts.primaryColor;
  meters.forEach((v, i) => {
    ctx.fillText(v, 540 + i * 74, 138);
  });
  ctx.font = '600 38px "Inter", sans-serif';
  ctx.fillText('AF', 1052, 138);
  ctx.fillText('m', 1148, 138);

  // Focal length signature mark (28 or 43)
  ctx.font = '700 68px "JetBrains Mono", monospace';
  ctx.fillStyle = opts.accentColor;
  ctx.fillText(opts.focalLength, 770, 266);

  // DOF fan
  const cx = 1024;
  ctx.strokeStyle = opts.primaryColor;
  ctx.lineWidth = 3.2;
  const fanOffsets = [-128, -90, -54, -24, 0, 24, 54, 90, 128];
  fanOffsets.forEach((dx) => {
    ctx.beginPath();
    ctx.moveTo(cx + dx * 0.34, 190);
    ctx.lineTo(cx + dx, 246);
    ctx.stroke();
  });

  ctx.font = '600 32px "JetBrains Mono", monospace';
  ctx.fillStyle = opts.primaryColor;
  const dofMarks: Array<[number, string]> = [
    [-128, '16'],
    [-90, '11'],
    [-54, '8'],
    [-24, '4'],
    [24, '4'],
    [54, '8'],
    [90, '11'],
    [128, '16']
  ];
  dofMarks.forEach(([dx, txt]) => {
    ctx.fillText(txt, cx + dx, 286);
  });

  ctx.font = '500 38px "Inter", sans-serif';
  ctx.fillStyle = opts.primaryColor;
  ctx.fillText('MACRO', 835, 388);
  ctx.beginPath();
  ctx.arc(cx, 386, 8, 0, Math.PI * 2);
  ctx.fill();

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 機頂快門速度轉盤刻度貼圖
 */
export function createShutterDialTexture(opts: {
  bgHex: string;
  innerHex: string;
  textHex: string;
  autoColor: string;
}): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = createCanvas(size, size);
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = opts.bgHex;
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createRadialGradient(cx, cy, 18, cx, cy, 248);
  grad.addColorStop(0, opts.innerHex);
  grad.addColorStop(0.84, opts.bgHex);
  grad.addColorStop(1, opts.bgHex);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 248, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 128, 0, Math.PI * 2);
  ctx.stroke();

  const speeds = ['A', '2000', '1000', '500', '250', '125', '60', '30', '15', '8', '4', '2', '1+'];
  ctx.font = '600 31px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  speeds.forEach((s, i) => {
    const angle = (i / speeds.length) * Math.PI * 2 - Math.PI * 0.95;
    const r = 186;
    ctx.save();
    ctx.translate(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillStyle = s === 'A' ? opts.autoColor : opts.textHex;
    ctx.fillText(s, 0, 0);
    ctx.restore();
  });

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 經典徠卡圓標貼圖（支援經典紅點與 Daniel Arsham 同色調石灰圓標）
 */
export function createLeicaLogoTexture(variant: 'red' | 'stone'): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = createCanvas(size, size);
  const cx = size / 2;
  const cy = size / 2;

  const grad = ctx.createRadialGradient(cx - 48, cy - 58, 22, cx, cy, 250);
  if (variant === 'stone') {
    grad.addColorStop(0, '#b5bbc3');
    grad.addColorStop(0.6, '#969ca4');
    grad.addColorStop(1, '#797f87');
  } else {
    grad.addColorStop(0, '#f72430');
    grad.addColorStop(0.55, '#dc0612');
    grad.addColorStop(1, '#92040c');
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 248, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = variant === 'stone' ? 'rgba(40,44,50,0.32)' : 'rgba(255,255,255,0.24)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 243, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = variant === 'stone' ? '#4a4f57' : '#ffffff';
  ctx.font = 'italic 600 146px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Leica', cx, cy + 8);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 通用雷射刻印貼圖
 */
export function createEngravingTexture(
  lines: string[],
  width = 512,
  height = 128,
  fontSize = 30,
  align: CanvasTextAlign = 'center',
  color = '#e5e7eb'
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(width, height);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = color;
  ctx.font = `600 ${fontSize}px "Inter", sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';

  const lineHeight = fontSize * 1.28;
  const startY = height / 2 - ((lines.length - 1) * lineHeight) / 2;
  const x = align === 'left' ? 16 : width / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, x, startY + idx * lineHeight);
  });

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 機背 PLAY / MENU 按鍵貼圖
 */
export function createRearButtonTexture(
  label: string,
  bgHex = '#18191d',
  textHex = '#f1f3f5'
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256, 160);
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 160);

  ctx.strokeStyle = 'rgba(255,255,255,0.26)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(14, 14, 228, 132, 18);
  ctx.stroke();

  ctx.fillStyle = textHex;
  ctx.font = '600 44px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 82);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 機背 4 向十字方向鍵貼圖
 */
export function createDpadTexture(bgHex = '#16171b', textHex = '#f1f3f5'): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = createCanvas(size, size);
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(255,255,255,0.26)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 56, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = textHex;
  const drawTri = (angle: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, -100);
    ctx.lineTo(-12, -80);
    ctx.lineTo(12, -80);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  drawTri(0);
  drawTri(Math.PI / 2);
  drawTri(Math.PI);
  drawTri(-Math.PI / 2);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 機底底座細節貼圖
 */
export function createBottomPlateTexture(textColor = '#8b909a'): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 340);
  ctx.clearRect(0, 0, 1024, 340);

  ctx.fillStyle = textColor;
  ctx.font = '500 18px "Inter", sans-serif';
  ctx.fillText('LEICA CAMERA AG TYPE NO.6506', 142, 272);
  ctx.font = '400 14px "Inter", sans-serif';
  ctx.fillText('Am Leitz-Park 5 / 35578 Wetzlar / Germany   Digital Camera', 142, 296);

  ctx.font = '500 17px "Inter", sans-serif';
  ctx.fillText('MADE IN GERMANY', 536, 294);
  ctx.font = '400 14px "JetBrains Mono", monospace';
  ctx.fillText('7.2V ⎓ 2.3A   IP52', 536, 48);
  ctx.fillText('5/9V ⎓ 3/2.5A (USB)', 536, 68);

  ctx.font = '600 32px "Inter", sans-serif';
  ctx.fillText('CE', 376, 256);
  ctx.font = '600 22px "Inter", sans-serif';
  ctx.fillText('UK', 442, 56);
  ctx.fillText('CA', 442, 78);

  ctx.save();
  ctx.translate(128, 165);
  ctx.rotate(-Math.PI / 2);
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('5971192', 0, 0);
  ctx.restore();

  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(652, 74, 306, 194, 52);
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(156, 56, 200, 174, 16);
  ctx.stroke();

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 機背觸控 LCD 螢幕待機資訊貼圖（依型號顯示 28mm / 43mm 與彩色 / B&W 模式）
 */
export function createLcdScreenTexture(opts: {
  hudName: string;
  lensBadge: string;
  minStopLabel: string;
  isMonochrome: boolean;
  accentHex: string;
}): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 680);

  const bg = ctx.createLinearGradient(0, 0, 1024, 680);
  bg.addColorStop(0, '#2a2c31');
  bg.addColorStop(0.45, '#1d1f24');
  bg.addColorStop(1, '#26282e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 680);

  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(341, 64);
  ctx.lineTo(341, 616);
  ctx.moveTo(682, 64);
  ctx.lineTo(682, 616);
  ctx.moveTo(56, 238);
  ctx.lineTo(968, 238);
  ctx.moveTo(56, 442);
  ctx.lineTo(968, 442);
  ctx.stroke();

  ctx.strokeStyle = opts.isMonochrome ? 'rgba(230,232,236,0.75)' : opts.accentHex;
  ctx.lineWidth = 2.5;
  const bx = 512;
  const by = 340;
  const s = 32;
  const arm = 10;
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1]
  ].forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(bx + sx * s, by + sy * (s - arm));
    ctx.lineTo(bx + sx * s, by + sy * s);
    ctx.lineTo(bx + sx * (s - arm), by + sy * s);
    ctx.stroke();
  });

  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.fillRect(0, 0, 1024, 56);
  ctx.fillRect(0, 624, 1024, 56);

  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(232,234,238,0.88)';
  ctx.fillText(opts.isMonochrome ? 'B&W DNG 60MP' : 'DNG 60MP', 32, 36);
  ctx.fillStyle = opts.accentHex;
  ctx.fillText(opts.lensBadge, 232, 36);
  ctx.fillStyle = 'rgba(232,234,238,0.8)';
  ctx.fillText('AF-S  OIS', 735, 36);
  ctx.fillText('94%', 934, 36);

  ctx.fillStyle = '#f2f3f5';
  ctx.fillText('1/500', 40, 660);
  ctx.fillStyle = opts.accentHex;
  ctx.fillText(opts.minStopLabel, 186, 660);
  ctx.fillStyle = '#f2f3f5';
  ctx.fillText('ISO 100', 316, 660);
  ctx.fillText('±0.0 EV', 506, 660);
  ctx.fillStyle = '#9ca3af';
  ctx.fillText(opts.hudName, 760, 660);

  return configureTexture(canvas, 1, 1, true);
}
