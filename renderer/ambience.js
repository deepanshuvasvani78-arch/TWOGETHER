(() => {
  let ctx = null;
  let noiseBuffer = null;
  const volumes = {
    rain: 0,
    fireplace: 0,
    chimes: 0,
    ocean: 0,
    pad: 0,
    crickets: 0
  };
  const nodes = {};

  function ensureContext() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (!noiseBuffer) {
      const length = ctx.sampleRate * 4;
      noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
        b6 = white * 0.115926;
      }
    }
  }

  function startNoiseChannel(key, filterType, freq, gainScale, lfoHz = 0) {
    ensureContext();
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;

    const masterGain = ctx.createGain();
    masterGain.gain.value = (volumes[key] / 100) * gainScale;

    src.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);
    src.start();

    let lfo = null;
    if (lfoHz > 0) {
      lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = lfoHz;
      lfoGain.gain.value = freq * 0.45;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
    }

    let timer = null;
    if (key === 'fireplace') {
      timer = setInterval(() => {
        if (!volumes.fireplace || !ctx) return;
        if (Math.random() > 0.45) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = 180 + Math.random() * 900;
          const now = ctx.currentTime;
          const amp = (volumes.fireplace / 100) * (0.015 + Math.random() * 0.03);
          g.gain.setValueAtTime(amp, now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.04);
        }
      }, 170);
    }

    nodes[key] = {
      gain: masterGain,
      gainScale,
      stop: () => {
        if (timer) clearInterval(timer);
        try { src.stop(); } catch {}
        if (lfo) try { lfo.stop(); } catch {}
      }
    };
  }

  function startChimes() {
    ensureContext();
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const masterGain = ctx.createGain();
    masterGain.gain.value = (volumes.chimes / 100) * 0.25;
    masterGain.connect(ctx.destination);

    const playNote = () => {
      if (!volumes.chimes || !ctx) return;
      const freq = scale[Math.floor(Math.random() * scale.length)];
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const now = ctx.currentTime;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.22, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + 2.15);
    };

    playNote();
    const timer = setInterval(() => {
      if (Math.random() > 0.28) playNote();
    }, 1700);

    nodes.chimes = {
      gain: masterGain,
      gainScale: 0.25,
      stop: () => clearInterval(timer)
    };
  }

  function startPad() {
    ensureContext();
    const freqs = [261.63, 329.63, 392.0, 493.88]; // Cmaj7 cozy warm chord
    const masterGain = ctx.createGain();
    masterGain.gain.value = (volumes.pad / 100) * 0.06;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 620;
    masterGain.connect(lp);
    lp.connect(ctx.destination);

    const oscs = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (idx - 1.5) * 4;
      osc.connect(masterGain);
      osc.start();
      return osc;
    });

    nodes.pad = {
      gain: masterGain,
      gainScale: 0.06,
      stop: () => oscs.forEach((o) => { try { o.stop(); } catch {} })
    };
  }

  function startCrickets() {
    ensureContext();
    const masterGain = ctx.createGain();
    masterGain.gain.value = (volumes.crickets / 100) * 0.032;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 3950;
    bp.Q.value = 4.5;
    masterGain.connect(bp);
    bp.connect(ctx.destination);

    const playChirp = () => {
      if (!volumes.crickets || !ctx) return;
      const now = ctx.currentTime;
      const burstCount = Math.random() > 0.35 ? 3 : 2;
      for (let i = 0; i < burstCount; i++) {
        const t0 = now + i * 0.075;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 3850 + (Math.random() - 0.5) * 260;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.55, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.055);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(t0);
        osc.stop(t0 + 0.06);
      }
    };

    playChirp();
    const timer = setInterval(() => {
      if (Math.random() > 0.22) playChirp();
    }, 1150);

    nodes.crickets = {
      gain: masterGain,
      gainScale: 0.032,
      stop: () => clearInterval(timer)
    };
  }

  const listeners = new Set();

  function notify() {
    const snapshot = { ...volumes };
    listeners.forEach((fn) => {
      try { fn(snapshot); } catch {}
    });
  }

  function setVolume(key, val) {
    const num = Math.max(0, Math.min(100, Number(val || 0)));
    volumes[key] = num;

    if (num === 0) {
      if (nodes[key]) {
        nodes[key].stop();
        delete nodes[key];
      }
      notify();
      return;
    }

    if (!nodes[key]) {
      if (key === 'rain') startNoiseChannel('rain', 'bandpass', 1200, 0.55);
      else if (key === 'fireplace') startNoiseChannel('fireplace', 'lowpass', 360, 0.72);
      else if (key === 'ocean') startNoiseChannel('ocean', 'lowpass', 540, 0.65, 0.12);
      else if (key === 'chimes') startChimes();
      else if (key === 'pad') startPad();
      else if (key === 'crickets') startCrickets();
    } else if (nodes[key].gain && ctx) {
      nodes[key].gain.gain.setTargetAtTime((num / 100) * nodes[key].gainScale, ctx.currentTime, 0.08);
    }
    notify();
  }

  function stopAll() {
    for (const k of Object.keys(volumes)) {
      setVolume(k, 0);
    }
    notify();
  }

  function getState() {
    return { ...volumes };
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  window.UsAmbience = { setVolume, stopAll, getState, subscribe };
})();
