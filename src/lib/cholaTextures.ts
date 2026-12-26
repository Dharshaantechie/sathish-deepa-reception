import * as THREE from 'three';

export interface DoorTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/**
 * Draws an intricate symmetric Chola lotus rosette onto a 2D canvas context.
 */
function drawLotusMedallion(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  fillMode: 'albedo' | 'bump' | 'rough'
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Outer carved ring
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  if (fillMode === 'albedo') {
    const g = ctx.createRadialGradient(0, 0, radius * 0.15, 0, 0, radius);
    g.addColorStop(0, '#E4BE6F');
    g.addColorStop(0.55, '#9F7438');
    g.addColorStop(1, '#3A2311');
    ctx.fillStyle = g;
  } else if (fillMode === 'bump') {
    ctx.fillStyle = '#B8B8B8';
  } else {
    ctx.fillStyle = '#585858';
  }
  ctx.fill();

  // Petals (outer 12, inner 8)
  const layers = [
    { count: 12, innerR: radius * 0.42, outerR: radius * 0.92, spread: 0.24, rot: 0 },
    { count: 8, innerR: radius * 0.24, outerR: radius * 0.65, spread: 0.34, rot: Math.PI / 8 },
  ];

  layers.forEach((layer, li) => {
    for (let i = 0; i < layer.count; i++) {
      const a = (i / layer.count) * Math.PI * 2 + layer.rot;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, -layer.innerR);
      ctx.quadraticCurveTo(radius * layer.spread, -layer.outerR * 0.72, 0, -layer.outerR);
      ctx.quadraticCurveTo(-radius * layer.spread, -layer.outerR * 0.72, 0, -layer.innerR);
      ctx.closePath();

      if (fillMode === 'albedo') {
        const pg = ctx.createLinearGradient(0, -layer.innerR, 0, -layer.outerR);
        pg.addColorStop(0, li === 0 ? '#7D5424' : '#B58842');
        pg.addColorStop(0.55, li === 0 ? '#C99E4E' : '#E8C675');
        pg.addColorStop(1, '#5A3A18');
        ctx.fillStyle = pg;
        ctx.strokeStyle = '#2B180B';
        ctx.lineWidth = 2;
      } else if (fillMode === 'bump') {
        ctx.fillStyle = li === 0 ? '#DCDCDC' : '#F2F2F2';
        ctx.strokeStyle = '#404040';
        ctx.lineWidth = 2;
      } else {
        ctx.fillStyle = '#4A4A4A';
        ctx.strokeStyle = '#888888';
        ctx.lineWidth = 2;
      }
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  });

  // Central protruding bronze boss stud
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.2, 0, Math.PI * 2);
  if (fillMode === 'albedo') {
    const cg = ctx.createRadialGradient(-radius * 0.06, -radius * 0.06, 2, 0, 0, radius * 0.22);
    cg.addColorStop(0, '#FFF0B8');
    cg.addColorStop(0.45, '#D4AF62');
    cg.addColorStop(1, '#68451B');
    ctx.fillStyle = cg;
  } else if (fillMode === 'bump') {
    ctx.fillStyle = '#FFFFFF';
  } else {
    ctx.fillStyle = '#2A2A2A';
  }
  ctx.fill();

  ctx.restore();
}

function drawDoorCanvas(side: 'left' | 'right', mode: 'albedo' | 'bump' | 'rough'): HTMLCanvasElement {
  const w = 512;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Base aged teak wood / maroon-brown patina
  if (mode === 'albedo') {
    const base = ctx.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0, '#1D0F09');
    base.addColorStop(0.25, '#331B11');
    base.addColorStop(0.5, '#3B1E12');
    base.addColorStop(0.8, '#2C150C');
    base.addColorStop(1, '#1A0B06');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Rich teak vertical grain lines
    for (let i = 0; i < 240; i++) {
      const x = Math.random() * w;
      const alpha = 0.05 + Math.random() * 0.1;
      ctx.strokeStyle = i % 2 === 0 ? `rgba(18, 7, 4, ${alpha})` : `rgba(110, 65, 32, ${alpha})`;
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(
        x + (Math.random() - 0.5) * 14,
        h * 0.33,
        x + (Math.random() - 0.5) * 14,
        h * 0.66,
        x + (Math.random() - 0.5) * 8,
        h
      );
      ctx.stroke();
    }
  } else if (mode === 'bump') {
    ctx.fillStyle = '#555555';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) {
      const x = Math.random() * w;
      ctx.strokeStyle = i % 2 === 0 ? '#444444' : '#686868';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#C8C8C8';
    ctx.fillRect(0, 0, w, h);
  }

  // Heavy bronze-trimmed outer stile & rail frame
  const pad = 28;
  ctx.lineWidth = 18;
  if (mode === 'albedo') {
    ctx.strokeStyle = '#7C5727';
  } else if (mode === 'bump') {
    ctx.strokeStyle = '#C8C8C8';
  } else {
    ctx.strokeStyle = '#606060';
  }
  ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

  // Inner gilded hairline border
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'albedo' ? '#D4AF62' : mode === 'bump' ? '#EAEAEA' : '#424242';
  ctx.strokeRect(pad + 18, pad + 18, w - (pad + 18) * 2, h - (pad + 18) * 2);

  // 4 stacked carved coffer panels
  const panelMarginX = 68;
  const panelW = w - panelMarginX * 2;
  const panelTops = [72, 304, 536, 768];
  const panelH = 198;

  panelTops.forEach((y, idx) => {
    // Deep recessed coffer
    if (mode === 'albedo') {
      const pg = ctx.createLinearGradient(panelMarginX, y, panelMarginX + panelW, y + panelH);
      pg.addColorStop(0, '#190A06');
      pg.addColorStop(0.5, '#2A120A');
      pg.addColorStop(1, '#120604');
      ctx.fillStyle = pg;
    } else if (mode === 'bump') {
      ctx.fillStyle = '#2A2A2A';
    } else {
      ctx.fillStyle = '#D5D5D5';
    }
    ctx.fillRect(panelMarginX, y, panelW, panelH);

    // Carved gold border molding around coffer
    ctx.lineWidth = 6;
    ctx.strokeStyle = mode === 'albedo' ? '#98713C' : mode === 'bump' ? '#BDBDBD' : '#666666';
    ctx.strokeRect(panelMarginX, y, panelW, panelH);
    ctx.lineWidth = 2;
    ctx.strokeStyle = mode === 'albedo' ? '#D4AF62' : mode === 'bump' ? '#E4E4E4' : '#484848';
    ctx.strokeRect(panelMarginX + 10, y + 10, panelW - 20, panelH - 20);

    // Corner small brass studs in each panel
    const inset = 22;
    const corners = [
      [panelMarginX + inset, y + inset],
      [panelMarginX + panelW - inset, y + inset],
      [panelMarginX + inset, y + panelH - inset],
      [panelMarginX + panelW - inset, y + panelH - inset],
    ];
    corners.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = mode === 'albedo' ? '#D4AF62' : mode === 'bump' ? '#FFFFFF' : '#333333';
      ctx.fill();
      if (mode === 'albedo') {
        ctx.beginPath();
        ctx.arc(cx - 2, cy - 2, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF2C2';
        ctx.fill();
      }
    });

    // Centerpiece lotus medallion
    const cy = y + panelH / 2;
    const cx = w / 2;
    if (idx === 1 || idx === 2) {
      drawLotusMedallion(ctx, cx, cy, 68, mode);
    } else {
      drawLotusMedallion(ctx, cx, cy, 56, mode);
    }
  });

  // Perimeter antique brass nail studs along outer door frame
  const studPositions: [number, number][] = [];
  for (let y = 60; y <= h - 60; y += 92) {
    studPositions.push([38, y], [w - 38, y]);
  }
  for (let x = 90; x <= w - 90; x += 82) {
    studPositions.push([x, 38], [x, h - 38]);
  }
  studPositions.forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.arc(sx, sy, 9.5, 0, Math.PI * 2);
    if (mode === 'albedo') {
      const sg = ctx.createRadialGradient(sx - 3, sy - 3, 1, sx, sy, 10);
      sg.addColorStop(0, '#FFF1BE');
      sg.addColorStop(0.5, '#C89B49');
      sg.addColorStop(1, '#583A18');
      ctx.fillStyle = sg;
    } else if (mode === 'bump') {
      ctx.fillStyle = '#F5F5F5';
    } else {
      ctx.fillStyle = '#303030';
    }
    ctx.fill();
  });

  // Heavy decorative vertical meeting-stile strip on the inner opening edge
  const edgeX = side === 'left' ? w - 18 : 0;
  if (mode === 'albedo') {
    const eg = ctx.createLinearGradient(edgeX, 0, edgeX + 18, 0);
    eg.addColorStop(0, '#6B481F');
    eg.addColorStop(0.5, '#D4AF62');
    eg.addColorStop(1, '#5A3B18');
    ctx.fillStyle = eg;
  } else if (mode === 'bump') {
    ctx.fillStyle = '#E0E0E0';
  } else {
    ctx.fillStyle = '#3A3A3A';
  }
  ctx.fillRect(edgeX, 0, 18, h);

  // Ornamental sculpted ring knocker on the inner center
  const kx = side === 'left' ? w - 102 : 102;
  const ky = h * 0.52;
  ctx.save();
  ctx.translate(kx, ky);
  // Plate
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 2);
  ctx.fillStyle = mode === 'albedo' ? '#98713C' : mode === 'bump' ? '#D6D6D6' : '#404040';
  ctx.fill();
  ctx.strokeStyle = mode === 'albedo' ? '#EED290' : mode === 'bump' ? '#FFFFFF' : '#282828';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Ring
  ctx.beginPath();
  ctx.arc(0, 26, 26, 0, Math.PI * 2);
  ctx.lineWidth = 9;
  ctx.strokeStyle = mode === 'albedo' ? '#D4AF62' : mode === 'bump' ? '#FFFFFF' : '#282828';
  ctx.stroke();
  ctx.restore();

  return canvas;
}

export function createCholaDoorTextures(side: 'left' | 'right'): DoorTextureSet {
  const map = new THREE.CanvasTexture(drawDoorCanvas(side, 'albedo'));
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(drawDoorCanvas(side, 'bump'));
  const roughnessMap = new THREE.CanvasTexture(drawDoorCanvas(side, 'rough'));

  return { map, bumpMap, roughnessMap };
}

export interface StoneTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

export function createGraniteStoneTextures(): StoneTextureSet {
  const size = 512;
  const albedo = document.createElement('canvas');
  albedo.width = size;
  albedo.height = size;
  const actx = albedo.getContext('2d')!;

  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;
  const bctx = bump.getContext('2d')!;

  // Warm Thanjavur carved granite tone darkened for royal mood
  actx.fillStyle = '#2B1F18';
  actx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#7A7A7A';
  bctx.fillRect(0, 0, size, size);

  // Subtle carved ashlar stone courses
  const rows = 8;
  const rowH = size / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    const offset = r % 2 === 0 ? 0 : 64;
    for (let x = -64; x < size + 64; x += 128) {
      const shade = (Math.random() - 0.5) * 16;
      const baseR = Math.min(255, Math.max(0, 48 + shade));
      const baseG = Math.min(255, Math.max(0, 33 + shade * 0.7));
      const baseB = Math.min(255, Math.max(0, 24 + shade * 0.5));
      actx.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
      actx.fillRect(x + offset + 2, y + 2, 124, rowH - 4);

      actx.strokeStyle = 'rgba(20, 10, 6, 0.75)';
      actx.lineWidth = 3;
      actx.strokeRect(x + offset, y, 128, rowH);

      bctx.fillStyle = `rgb(${115 + shade},${115 + shade},${115 + shade})`;
      bctx.fillRect(x + offset + 2, y + 2, 124, rowH - 4);
      bctx.strokeStyle = '#303030';
      bctx.lineWidth = 3;
      bctx.strokeRect(x + offset, y, 128, rowH);
    }
  }

  // Granite mineral speckles & subtle gold-ochre dust patina
  for (let i = 0; i < 3500; i++) {
    const px = Math.random() * size;
    const py = Math.random() * size;
    const warm = Math.random() > 0.78;
    actx.fillStyle = warm
      ? `rgba(212, 175, 98, ${Math.random() * 0.12})`
      : `rgba(18, 12, 8, ${Math.random() * 0.35})`;
    actx.fillRect(px, py, 2, 2);

    bctx.fillStyle = Math.random() > 0.5 ? 'rgba(200,200,200,0.2)' : 'rgba(60,60,60,0.2)';
    bctx.fillRect(px, py, 2, 2);
  }

  // Subtle carved lotus frieze border across the middle
  actx.strokeStyle = 'rgba(212, 175, 98, 0.25)';
  actx.lineWidth = 2;
  actx.beginPath();
  actx.moveTo(0, size * 0.5);
  actx.lineTo(size, size * 0.5);
  actx.stroke();

  const map = new THREE.CanvasTexture(albedo);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 2);

  const bumpMap = new THREE.CanvasTexture(bump);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(1, 2);

  return { map, bumpMap };
}
