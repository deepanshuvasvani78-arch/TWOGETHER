(() => {
  const canvas = document.getElementById('sakura-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let petals = [];
  let sparks = [];
  let raindrops = [];
  let rafId = null;
  let reducedMotionUser = false;
  let ambientIntensity = 0.65; // 0..1 from settings slider

  let themePalette = {
    scene: 'sakura',
    hasWallpaper: false,
    isLight: false,
    sky0: '#0b0a12',
    sky1: '#100c1a',
    sky2: '#181126',
    sky3: '#1e132c',
    petal: '#f49ac2',
    petalSoft: '#f9c6df',
    petalPale: '#fde2ee'
  };

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function isReducedMotion() {
    return reducedMotionUser || mediaQuery.matches;
  }

  function hexToRgba(hex, alpha) {
    if (!hex || typeof hex !== 'string') return `rgba(244,154,194,${alpha})`;
    const clean = hex.trim().replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    if (full.length !== 6) return `rgba(244,154,194,${alpha})`;
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return `rgba(244,154,194,${alpha})`;
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
  }

  function ensureDprCap() {
    const cap = Math.min(window.devicePixelRatio || 1, 1.25);
    width = window.innerWidth;
    height = window.innerHeight;
    const targetW = Math.max(1, Math.round(width * cap));
    const targetH = Math.max(1, Math.round(height * cap));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(cap, 0, 0, cap, 0, 0);
    }
  }

  function createPetal(randomY) {
    const colors = [themePalette.petal, themePalette.petalSoft, themePalette.petalPale];
    return {
      x: Math.random() * (width + 140) - 70,
      y: randomY ? Math.random() * height : -18 - Math.random() * 40,
      size: 3 + Math.random() * 4.5,
      vx: -0.22 - Math.random() * 0.34,
      vy: 0.28 + Math.random() * 0.42,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.018,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  function createSpark() {
    const colors = [themePalette.petal, themePalette.petalSoft, themePalette.petalPale];
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: 8 + Math.random() * 20,
      vy: -(0.14 + Math.random() * 0.28),
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 0.7,
      alpha: 0.03 + Math.random() * 0.045,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  function initEntities() {
    petals = Array.from({ length: 16 }, () => createPetal(true));
    sparks = Array.from({ length: 12 }, () => createSpark());
    raindrops = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 18 + Math.random() * 28,
      speed: 5.5 + Math.random() * 4.5,
      alpha: 0.06 + Math.random() * 0.1
    }));
  }

  function drawAmbientMesh(t) {
    if (themePalette.hasWallpaper) {
      ctx.clearRect(0, 0, width, height);
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, width * 0.4, height);
    grad.addColorStop(0, themePalette.sky0 || '#0b0a12');
    grad.addColorStop(0.5, themePalette.sky1 || '#100c1a');
    grad.addColorStop(1, themePalette.sky3 || '#181126');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const k = Math.max(0.15, Math.min(1.4, ambientIntensity * (themePalette.isLight ? 0.85 : 1)));
    const phase = isReducedMotion() ? 0 : t * 0.00018;

    // 3 ultra-soft large blurred gradient blobs (zero crisp circles or rings!)
    const blobs = [
      {
        x: width * (0.18 + Math.sin(phase) * 0.06),
        y: height * (0.18 + Math.cos(phase * 0.8) * 0.05),
        r: Math.max(width, height) * 0.56,
        color: themePalette.petal,
        alpha: 0.095 * k
      },
      {
        x: width * (0.84 + Math.cos(phase * 0.9) * 0.05),
        y: height * (0.76 + Math.sin(phase * 0.7) * 0.06),
        r: Math.max(width, height) * 0.52,
        color: themePalette.petalSoft || themePalette.petal,
        alpha: 0.075 * k
      },
      {
        x: width * (0.52 + Math.sin(phase * 0.6 + 1.4) * 0.08),
        y: height * (0.48 + Math.cos(phase * 0.55 + 0.8) * 0.05),
        r: Math.max(width, height) * 0.44,
        color: themePalette.petalPale || themePalette.petal,
        alpha: 0.04 * k
      }
    ];

    for (const b of blobs) {
      const rg = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      rg.addColorStop(0, hexToRgba(b.color, b.alpha));
      rg.addColorStop(0.45, hexToRgba(b.color, b.alpha * 0.42));
      rg.addColorStop(1, hexToRgba(b.color, 0));
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, width, height);
    }
  }

  function drawSoftBokeh(t, dtFactor, warmTint = false) {
    if (ambientIntensity <= 0.02) return;
    ctx.save();
    for (const sp of sparks) {
      if (!isReducedMotion()) {
        sp.y += sp.vy * dtFactor * (0.5 + ambientIntensity * 0.6);
        sp.x += Math.sin(t * 0.0007 + sp.phase) * 0.18 * dtFactor;
        if (sp.y < -sp.r * 2) {
          sp.y = height + sp.r * 2;
          sp.x = Math.random() * width;
        }
      }
      const breathe = isReducedMotion() ? 0.75 : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.0009 * sp.speed + sp.phase));
      const a = sp.alpha * breathe * ambientIntensity * (warmTint ? 1.15 : 0.9);
      const rg = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.r);
      rg.addColorStop(0, hexToRgba(sp.color, a));
      rg.addColorStop(0.5, hexToRgba(sp.color, a * 0.32));
      rg.addColorStop(1, hexToRgba(sp.color, 0));
      ctx.fillStyle = rg;
      ctx.fillRect(sp.x - sp.r, sp.y - sp.r, sp.r * 2, sp.r * 2);
    }
    ctx.restore();
  }

  function drawPetals(t, dtFactor) {
    if (ambientIntensity <= 0.02) return;
    const count = Math.max(4, Math.round(petals.length * Math.min(1, ambientIntensity * 1.1)));
    for (let i = 0; i < count; i++) {
      const p = petals[i];
      if (!isReducedMotion()) {
        p.x += (p.vx + Math.sin(t * 0.0009 + p.swayPhase) * 0.24) * dtFactor;
        p.y += p.vy * dtFactor;
        p.rot += p.vRot * dtFactor;
        if (p.y > height + 22 || p.x < -50) {
          petals[i] = createPetal(false);
        }
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha * Math.min(1, ambientIntensity * 1.1);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.6);
      ctx.bezierCurveTo(p.size * 0.72, -p.size * 0.45, p.size * 0.72, p.size * 0.45, 0, p.size * 0.65);
      ctx.bezierCurveTo(-p.size * 0.72, p.size * 0.45, -p.size * 0.72, -p.size * 0.45, 0, -p.size * 0.6);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawAuroraRibbons(t) {
    if (themePalette.hasWallpaper || ambientIntensity <= 0.02) return;
    const wave = isReducedMotion() ? 0 : t * 0.00032;
    ctx.save();
    for (let band = 0; band < 2; band++) {
      const yBase = height * (0.24 + band * 0.14);
      const rg = ctx.createLinearGradient(0, yBase - 120, 0, yBase + 160);
      const c = band === 0 ? (themePalette.petal || '#38bdf8') : (themePalette.petalSoft || '#c084fc');
      rg.addColorStop(0, hexToRgba(c, 0));
      rg.addColorStop(0.5, hexToRgba(c, 0.065 * ambientIntensity));
      rg.addColorStop(1, hexToRgba(c, 0));
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(0, yBase - 90);
      for (let x = 0; x <= width; x += 90) {
        const y = yBase + Math.sin(x * 0.0038 + wave + band * 1.8) * 44;
        ctx.lineTo(x, y - 60);
      }
      ctx.lineTo(width, yBase + 160);
      ctx.lineTo(0, yBase + 160);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRainStreaks(dtFactor) {
    if (ambientIntensity <= 0.02) return;
    ctx.save();
    ctx.strokeStyle = hexToRgba(themePalette.petalSoft || '#cbd5e1', 0.14 * ambientIntensity);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const r of raindrops) {
      if (!isReducedMotion()) {
        r.y += r.speed * dtFactor;
        r.x -= r.speed * 0.14 * dtFactor;
        if (r.y > height + 24) {
          r.y = -24;
          r.x = Math.random() * (width + 90);
        }
      }
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - r.len * 0.14, r.y + r.len);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawNeonHorizon() {
    if (themePalette.hasWallpaper || ambientIntensity <= 0.02) return;
    const horizon = height * 0.68;
    ctx.save();
    ctx.strokeStyle = hexToRgba(themePalette.petal || '#f472b6', 0.08 * ambientIntensity);
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
      const y = horizon + Math.pow(i / 7, 1.8) * (height - horizon);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    for (let i = -5; i <= 5; i++) {
      ctx.beginPath();
      ctx.moveTo(width / 2 + i * 32, horizon);
      ctx.lineTo(width / 2 + i * 240, height);
      ctx.stroke();
    }
    ctx.restore();
  }

  const FRAME_INTERVAL_MS = 45;
  let lastFrameTs = 0;

  function drawFrame(t, dtFactor = 1) {
    ensureDprCap();
    drawAmbientMesh(t);
    const scene = themePalette.scene || 'sakura';
    if (scene === 'none') return;

    if (scene === 'sakura') {
      drawPetals(t, dtFactor);
    } else if (scene === 'aurora') {
      drawAuroraRibbons(t);
      drawSoftBokeh(t, dtFactor, false);
    } else if (scene === 'neon') {
      drawNeonHorizon();
    } else if (scene === 'rain') {
      drawRainStreaks(dtFactor);
    } else if (scene === 'fireplace' || scene === 'fireflies') {
      drawSoftBokeh(t, dtFactor, true);
    } else if (scene === 'clouds' || scene === 'sparkles') {
      drawSoftBokeh(t, dtFactor, false);
    }
  }

  function loop(t) {
    if (document.hidden || isReducedMotion()) {
      rafId = null;
      return;
    }
    if (!lastFrameTs || (t - lastFrameTs) >= FRAME_INTERVAL_MS) {
      const dtFactor = lastFrameTs ? Math.min(3, (t - lastFrameTs) / 16.67) : 1;
      lastFrameTs = t;
      drawFrame(t, dtFactor);
    }
    rafId = requestAnimationFrame(loop);
  }

  function syncAnimationState() {
    if (document.hidden || isReducedMotion()) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      if (!document.hidden) drawFrame(0, 1);
    } else if (!rafId) {
      lastFrameTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  document.addEventListener('visibilitychange', syncAnimationState);

  window.setSakuraReducedMotion = (val) => {
    reducedMotionUser = Boolean(val);
    syncAnimationState();
  };

  window.setSakuraIntensity = (pct) => {
    const num = Number(pct);
    ambientIntensity = Number.isFinite(num) ? Math.max(0, Math.min(1, num / 100)) : 0.65;
    if (isReducedMotion()) drawFrame(0, 1);
  };

  window.setSakuraThemePalette = (pal) => {
    if (!pal) return;
    themePalette = { ...themePalette, ...pal };
    const colors = [themePalette.petal, themePalette.petalSoft, themePalette.petalPale];
    petals.forEach((p, i) => { p.color = colors[i % colors.length]; });
    sparks.forEach((s, i) => { s.color = colors[i % colors.length]; });
    drawFrame(0, 1);
  };

  window.addEventListener('resize', () => {
    ensureDprCap();
    initEntities();
    drawFrame(0, 1);
  });
  mediaQuery.addEventListener('change', syncAnimationState);
  ensureDprCap();
  initEntities();
  drawFrame(0, 1);
  syncAnimationState();
})();
