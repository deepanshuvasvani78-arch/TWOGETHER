(() => {
  // Offline MediaPipe Video Call AR, Hand Gesture Triggers, Camera Games & Secret-Word Heads Up!
  const HEADSUP_DECKS = {
    Movies: ['Harry Potter', 'Inception', 'DDLJ', 'Yeh Jawaani Hai Deewani', 'Spider-Man', '3 Idiots', 'Barbie', 'Interstellar', 'Jab We Met', 'The Lion King'],
    Food: ['Golgappa', 'Butter Chicken', 'Margherita Pizza', 'Momos', 'Chocolate Brownie', 'Masala Chai', 'Biryani', 'Ice Cream Sundae', 'Paneer Tikka', 'Maggi'],
    Actions: ['Dancing in Rain', 'Taking a Selfie', 'Cooking Dinner', 'Driving Car', 'Playing Guitar', 'Brushing Teeth', 'Sleeping in Class', 'Washing Dishes', 'Proposing', 'Yoga'],
    Animals: ['Penguin', 'Elephant', 'Cat', 'Flamingo', 'Kangaroo', 'Butterfly', 'Dolphin', 'Panda', 'Peacock', 'Puppy'],
    Couple: ['Late Night Call', 'First Date', 'Movie Marathon', 'Long Drive', 'Surprise Gift', 'Whisper Mode', 'Holding Hands', 'Video Call Polaroid', 'Monopoly Night', 'Coffee Date']
  };

  const state = {
    arEnabled: false,
    gesturesEnabled: true,
    sticker: 'none', // 'none' | 'cat' | 'bunny' | 'glasses' | 'crown' | 'hearts'
    loadingModels: false,
    modelsReady: false,
    faceLandmarker: null,
    handLandmarker: null,
    rawVideo: null,
    canvas: null,
    ctx: null,
    canvasStream: null,
    rawVideoTrack: null,
    rafId: null,
    lastDetectTs: 0,
    lastFace: null,
    lastHand: null,
    lastGesture: null,
    lastGestureFiredAt: 0,
    particles: [],
    // Falling hearts mini-game
    heartsGame: { active: false, score: 0, oppScore: 0, endsAt: 0, items: [], lastSpawn: 0 },
    // Camera Stone Paper Scissors
    vcSps: { active: false, phase: 'idle', count: 0, myPick: null, oppPick: null, scores: { me: 0, opp: 0 }, timer: null },
    // Heads Up! (ONLY clueGiver sees secret word!)
    headsUp: { active: false, deck: 'Couple', clueRole: 'mine', word: '', score: 0, skipped: 0, endsAt: 0, used: [], timer: null },
    hooks: null
  };

  async function ensureModels() {
    if (state.modelsReady) return true;
    if (state.loadingModels) return false;
    state.loadingModels = true;
    try {
      state.hooks?.toast?.('Loading AR & Hand Tracking...');
      const mp = await import('../assets/mediapipe/vision_bundle.mjs');
      const vision = await mp.FilesetResolver.forVisionTasks('../assets/mediapipe/wasm');
      state.faceLandmarker = await mp.FaceLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: '../assets/mediapipe/face_landmarker.task', delegate: 'GPU' },
        runningMode: 'VIDEO',
        numFaces: 1
      });
      state.handLandmarker = await mp.HandLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: '../assets/mediapipe/hand_landmarker.task', delegate: 'GPU' },
        runningMode: 'VIDEO',
        numHands: 1
      });
      state.modelsReady = true;
      state.hooks?.toast?.('✨ AR & Gestures ready!');
      return true;
    } catch (err) {
      // Fallback to CPU delegate if GPU fails
      try {
        const mp = await import('../assets/mediapipe/vision_bundle.mjs');
        const vision = await mp.FilesetResolver.forVisionTasks('../assets/mediapipe/wasm');
        state.faceLandmarker = await mp.FaceLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: '../assets/mediapipe/face_landmarker.task', delegate: 'CPU' },
          runningMode: 'VIDEO',
          numFaces: 1
        });
        state.handLandmarker = await mp.HandLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: '../assets/mediapipe/hand_landmarker.task', delegate: 'CPU' },
          runningMode: 'VIDEO',
          numHands: 1
        });
        state.modelsReady = true;
        return true;
      } catch (e2) {
        console.error('MediaPipe init failed:', e2 || err);
        state.hooks?.toast?.('Could not initialize AR models', 'error');
        return false;
      }
    } finally {
      state.loadingModels = false;
    }
  }

  function classifyHandGesture(lm) {
    if (!lm || lm.length < 21) return null;
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const wrist = lm[0];
    const indexUp = dist(lm[8], wrist) > dist(lm[6], wrist) * 1.1;
    const middleUp = dist(lm[12], wrist) > dist(lm[10], wrist) * 1.1;
    const ringUp = dist(lm[16], wrist) > dist(lm[14], wrist) * 1.1;
    const pinkyUp = dist(lm[20], wrist) > dist(lm[18], wrist) * 1.1;
    const thumbUp = dist(lm[4], lm[17]) > dist(lm[3], lm[17]) * 1.15;

    if (indexUp && middleUp && ringUp && pinkyUp) return 'palm';
    if (indexUp && middleUp && !ringUp && !pinkyUp) return 'peace';
    if (!indexUp && !middleUp && !ringUp && !pinkyUp && thumbUp && lm[4].y < lm[3].y) return 'thumbsup';
    if (!indexUp && !middleUp && !ringUp && !pinkyUp) return 'rock';
    return null;
  }

  function spawnParticles(emoji, count = 10) {
    const w = state.canvas?.width || 640;
    const h = state.canvas?.height || 480;
    for (let i = 0; i < count; i++) {
      state.particles.push({
        emoji,
        x: w * (0.15 + Math.random() * 0.7),
        y: h * (0.65 + Math.random() * 0.25),
        vx: (Math.random() - 0.5) * 2.4,
        vy: -(2.2 + Math.random() * 2.6),
        life: 1
      });
    }
  }

  function drawFaceSticker(ctx, lm, w, h) {
    if (!lm || lm.length < 400 || state.sticker === 'none') return;
    const leftEye = lm[33];
    const rightEye = lm[263];
    const forehead = lm[10];
    const nose = lm[1];
    const leftCheek = lm[234];
    const rightCheek = lm[454];
    if (!leftEye || !rightEye || !forehead || !nose) return;

    const ex1 = leftEye.x * w, ey1 = leftEye.y * h;
    const ex2 = rightEye.x * w, ey2 = rightEye.y * h;
    const eyeDist = Math.hypot(ex2 - ex1, ey2 - ey1);
    const angle = Math.atan2(ey2 - ey1, ex2 - ex1);
    const cx = (ex1 + ex2) / 2;
    const cy = (ey1 + ey2) / 2;
    const fx = forehead.x * w, fy = forehead.y * h;
    const nx = nose.x * w, ny = nose.y * h;

    ctx.save();
    if (state.sticker === 'glasses') {
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      const gw = eyeDist * 0.72;
      const gh = eyeDist * 0.44;
      const gap = eyeDist * 0.14;
      ctx.fillStyle = 'rgba(14, 14, 22, 0.86)';
      ctx.strokeStyle = '#f49ac2';
      ctx.lineWidth = Math.max(2, eyeDist * 0.045);
      // Left lens
      ctx.beginPath();
      ctx.roundRect(-gw - gap, -gh * 0.5, gw, gh, 8);
      ctx.fill();
      ctx.stroke();
      // Right lens
      ctx.beginPath();
      ctx.roundRect(gap, -gh * 0.5, gw, gh, 8);
      ctx.fill();
      ctx.stroke();
      // Bridge
      ctx.beginPath();
      ctx.moveTo(-gap, -gh * 0.1);
      ctx.lineTo(gap, -gh * 0.1);
      ctx.stroke();
    } else if (state.sticker === 'cat') {
      ctx.translate(fx, fy - eyeDist * 0.35);
      ctx.rotate(angle);
      const s = eyeDist * 0.58;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * s * 0.45, s * 0.2);
        ctx.lineTo(dir * s * 1.15, -s * 0.95);
        ctx.lineTo(dir * s * 1.45, s * 0.35);
        ctx.closePath();
        ctx.fillStyle = '#24172b';
        ctx.fill();
        ctx.strokeStyle = '#f49ac2';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.restore();
      ctx.save();
      ctx.font = `${Math.round(eyeDist * 0.42)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('🩷', nx, ny + eyeDist * 0.08);
    } else if (state.sticker === 'bunny') {
      ctx.translate(fx, fy - eyeDist * 0.4);
      ctx.rotate(angle);
      const s = eyeDist * 0.48;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(dir * s * 0.9, -s * 1.2, s * 0.38, s * 1.25, dir * 0.12, 0, Math.PI * 2);
        ctx.fillStyle = '#fdf2f7';
        ctx.fill();
        ctx.strokeStyle = '#f49ac2';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(dir * s * 0.9, -s * 1.15, s * 0.18, s * 0.85, dir * 0.12, 0, Math.PI * 2);
        ctx.fillStyle = '#f9a8d4';
        ctx.fill();
      }
    } else if (state.sticker === 'crown') {
      ctx.translate(fx, fy - eyeDist * 0.32);
      ctx.rotate(angle);
      ctx.font = `${Math.round(eyeDist * 0.7)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('🌸', 0, 0);
      ctx.font = `${Math.round(eyeDist * 0.52)}px sans-serif`;
      ctx.fillText('🌸', -eyeDist * 0.7, eyeDist * 0.16);
      ctx.fillText('🌸', eyeDist * 0.7, eyeDist * 0.16);
    } else if (state.sticker === 'hearts') {
      const sz = Math.round(eyeDist * 0.36);
      ctx.font = `${sz}px sans-serif`;
      ctx.textAlign = 'center';
      if (leftCheek && rightCheek) {
        ctx.fillText('💖', (leftCheek.x * 0.4 + nose.x * 0.6) * w, (leftCheek.y * 0.4 + nose.y * 0.6) * h + sz * 0.4);
        ctx.fillText('💖', (rightCheek.x * 0.4 + nose.x * 0.6) * w, (rightCheek.y * 0.4 + nose.y * 0.6) * h + sz * 0.4);
      }
    }
    ctx.restore();
  }

  function stepHeartsMiniGame(ctx, handLm, w, h) {
    const g = state.heartsGame;
    if (!g.active) return;
    const now = Date.now();
    if (now >= g.endsAt) {
      g.active = false;
      state.hooks?.sendSignal?.({ type: 'vc_hearts_end', score: g.score });
      renderVcGameHud();
      return;
    }
    if (now - g.lastSpawn > 650) {
      g.lastSpawn = now;
      g.items.push({ x: 40 + Math.random() * (w - 80), y: -20, vy: 2.2 + Math.random() * 2.0, icon: Math.random() < 0.75 ? '💖' : '⭐' });
    }
    const palmX = handLm?.[9] ? handLm[9].x * w : -999;
    const palmY = handLm?.[9] ? handLm[9].y * h : -999;
    ctx.save();
    ctx.font = '28px sans-serif';
    ctx.textAlign = 'center';
    for (let i = g.items.length - 1; i >= 0; i--) {
      const it = g.items[i];
      it.y += it.vy;
      ctx.fillText(it.icon, it.x, it.y);
      if (Math.hypot(it.x - palmX, it.y - palmY) < 48) {
        g.score += it.icon === '⭐' ? 2 : 1;
        g.items.splice(i, 1);
        spawnParticles('✨', 4);
        state.hooks?.sendSignal?.({ type: 'vc_hearts_score', score: g.score });
        renderVcGameHud();
      } else if (it.y > h + 30) {
        g.items.splice(i, 1);
      }
    }
    if (palmX > 0) {
      ctx.beginPath();
      ctx.arc(palmX, palmY, 26, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(244, 154, 194, 0.85)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderFrame() {
    if (!state.arEnabled || !state.rawVideo || !state.ctx || !state.canvas) return;
    const v = state.rawVideo;
    const ctx = state.ctx;
    const w = state.canvas.width;
    const h = state.canvas.height;
    if (v.readyState >= 2) {
      ctx.drawImage(v, 0, 0, w, h);
      const now = performance.now();
      if (state.modelsReady && now - state.lastDetectTs > 65) {
        state.lastDetectTs = now;
        try {
          if (state.sticker !== 'none' && state.faceLandmarker) {
            const fRes = state.faceLandmarker.detectForVideo(v, now);
            state.lastFace = fRes?.faceLandmarks?.[0] || null;
          }
          if ((state.gesturesEnabled || state.heartsGame.active || state.vcSps.active) && state.handLandmarker) {
            const hRes = state.handLandmarker.detectForVideo(v, now);
            state.lastHand = hRes?.handLandmarks?.[0] || null;
            const g = classifyHandGesture(state.lastHand);
            state.lastGesture = g;
            if (g && state.gesturesEnabled && !state.vcSps.active && Date.now() - state.lastGestureFiredAt > 2400) {
              if (g === 'palm') {
                state.lastGestureFiredAt = Date.now();
                spawnParticles('✨', 12);
                state.hooks?.sendSignal?.({ type: 'vc_gesture', gesture: 'palm', emoji: '🎉' });
              } else if (g === 'peace') {
                state.lastGestureFiredAt = Date.now();
                spawnParticles('💖', 12);
                state.hooks?.sendSignal?.({ type: 'vc_gesture', gesture: 'peace', emoji: '💖' });
              } else if (g === 'thumbsup') {
                state.lastGestureFiredAt = Date.now();
                spawnParticles('👍', 8);
                state.hooks?.sendSignal?.({ type: 'vc_gesture', gesture: 'thumbsup', emoji: '👍' });
              }
            }
          }
        } catch {}
      }
      drawFaceSticker(ctx, state.lastFace, w, h);
      stepHeartsMiniGame(ctx, state.lastHand, w, h);

      // Draw local particle bursts (also visible to partner over video!)
      ctx.save();
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        if (p.life <= 0) { state.particles.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.font = '24px sans-serif';
        ctx.fillText(p.emoji, p.x, p.y);
      }
      ctx.restore();
    }
    state.rafId = requestAnimationFrame(renderFrame);
  }

  async function replaceSenderVideoTrack(newTrack) {
    const pc = state.hooks?.getPc?.();
    if (!pc || !newTrack) return;
    const sender = pc.getSenders().find((s) => s.track && s.track.kind === 'video');
    if (sender) await sender.replaceTrack(newTrack).catch(() => {});
  }

  async function setArActive(enabled) {
    if (enabled === state.arEnabled) return;
    if (enabled) {
      const localStream = state.hooks?.getLocalStream?.();
      const rawTrack = localStream?.getVideoTracks?.()[0];
      if (!rawTrack) {
        state.hooks?.toast?.('Turn on camera first to use AR & Games', 'error');
        return;
      }
      const ok = await ensureModels();
      if (!ok) return;
      state.rawVideoTrack = rawTrack;
      if (!state.rawVideo) {
        state.rawVideo = document.createElement('video');
        state.rawVideo.muted = true;
        state.rawVideo.playsInline = true;
      }
      state.rawVideo.srcObject = new MediaStream([rawTrack]);
      await state.rawVideo.play().catch(() => {});
      if (!state.canvas) {
        state.canvas = document.createElement('canvas');
        state.canvas.width = 640;
        state.canvas.height = 480;
        state.ctx = state.canvas.getContext('2d');
      }
      state.canvasStream = state.canvas.captureStream(25);
      const canvasTrack = state.canvasStream.getVideoTracks()[0];
      const localVid = document.getElementById('local-video');
      if (localVid) { localVid.srcObject = state.canvasStream; localVid.play().catch(() => {}); }
      await replaceSenderVideoTrack(canvasTrack);
      state.arEnabled = true;
      state.rafId = requestAnimationFrame(renderFrame);
      document.getElementById('btn-call-ar')?.classList.add('active');
    } else {
      state.arEnabled = false;
      if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = null; }
      const localStream = state.hooks?.getLocalStream?.();
      const rawTrack = state.rawVideoTrack || localStream?.getVideoTracks?.()[0];
      if (rawTrack) {
        const localVid = document.getElementById('local-video');
        if (localVid && localStream) { localVid.srcObject = localStream; localVid.play().catch(() => {}); }
        await replaceSenderVideoTrack(rawTrack);
      }
      document.getElementById('btn-call-ar')?.classList.remove('active');
    }
    renderArBar();
  }

  function renderArBar() {
    const bar = document.getElementById('vc-ar-bar');
    if (!bar) return;
    const stickers = [
      ['none', 'Off'],
      ['cat', '🐱 Cat'],
      ['bunny', '🐰 Bunny'],
      ['glasses', '🕶️ Shades'],
      ['crown', '🌸 Crown'],
      ['hearts', '💖 Cheeks']
    ];
    bar.innerHTML = `
      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;justify-content:center;">
        ${stickers.map(([id, lbl]) => `<button type="button" class="pill-btn ${state.sticker === id ? 'active' : ''}" data-vc-stk="${id}" style="padding:3px 9px;font-size:11px;">${lbl}</button>`).join('')}
        <button type="button" class="pill-btn ${state.gesturesEnabled ? 'active' : ''}" id="btn-vc-gestures" style="padding:3px 9px;font-size:11px;">✋ Gestures: ${state.gesturesEnabled ? 'ON' : 'OFF'}</button>
      </div>
    `;
    bar.querySelectorAll('[data-vc-stk]').forEach((b) => {
      b.onclick = async () => {
        state.sticker = b.dataset.vcStk;
        if (state.sticker !== 'none' && !state.arEnabled) await setArActive(true);
        else if (state.sticker === 'none' && !state.gesturesEnabled && !state.heartsGame.active && !state.vcSps.active) await setArActive(false);
        renderArBar();
      };
    });
    bar.querySelector('#btn-vc-gestures')?.addEventListener('click', async () => {
      state.gesturesEnabled = !state.gesturesEnabled;
      if (state.gesturesEnabled && !state.arEnabled) await setArActive(true);
      else if (!state.gesturesEnabled && state.sticker === 'none' && !state.heartsGame.active && !state.vcSps.active) await setArActive(false);
      renderArBar();
    });
  }

  function renderVcGameHud() {
    const hud = document.getElementById('vc-game-hud');
    if (!hud) return;
    const me = state.hooks?.getMyRole?.() || 'mine';
    const partnerName = state.hooks?.getPartnerName?.() || 'Partner';

    if (state.headsUp.active) {
      const hu = state.headsUp;
      const isClueGiver = hu.clueRole === me;
      const remSec = Math.max(0, Math.ceil((hu.endsAt - Date.now()) / 1000));
      hud.classList.add('open');
      hud.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <strong style="font-size:12px;">🎭 Heads Up! • ${hu.deck}</strong>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="badge tabular">${remSec}s</span>
            <span class="badge accent tabular">Score: ${hu.score}</span>
            <button type="button" id="btn-vcg-close" class="btn btn-sm btn-ghost" style="padding:1px 6px;">✕</button>
          </div>
        </div>
        ${
          remSec <= 0
            ? `<div style="text-align:center;padding:6px 0;">
                 <div style="font-weight:700;font-size:14px;margin-bottom:6px;">Time's Up! Score: ${hu.score} (Skipped: ${hu.skipped})</div>
                 <button type="button" id="btn-hu-swap" class="btn btn-sm btn-primary">Swap Roles &amp; Play Again</button>
               </div>`
            : isClueGiver
            ? `<div style="text-align:center;padding:6px 8px;border-radius:10px;background:rgba(244,154,194,0.16);border:1px solid rgba(244,154,194,0.38);">
                 <div class="muted" style="font-size:10.5px;">ONLY YOU SEE THIS — Act / describe without saying it!</div>
                 <div class="editorial-serif" style="font-size:22px;font-weight:800;color:#fff;margin:4px 0;">${escapeHtml(hu.word)}</div>
                 <div style="display:flex;gap:6px;justify-content:center;margin-top:6px;">
                   <button type="button" id="btn-hu-gotit" class="btn btn-sm btn-primary">Got It! (+1)</button>
                   <button type="button" id="btn-hu-skip" class="btn btn-sm">Skip</button>
                 </div>
               </div>`
            : `<div style="text-align:center;padding:10px 8px;border-radius:10px;background:rgba(255,255,255,0.05);border:1px solid var(--border-hairline);">
                 <div style="font-size:18px;font-weight:800;letter-spacing:2px;">? ? ?</div>
                 <div class="muted" style="font-size:11.5px;margin-top:2px;">${escapeHtml(partnerName)} sees the secret word — guess it!</div>
               </div>`
        }
      `;
      hud.querySelector('#btn-vcg-close').onclick = () => {
        clearInterval(hu.timer);
        hu.active = false;
        hud.classList.remove('open');
        state.hooks?.sendSignal?.({ type: 'vc_headsup', action: 'stop' });
      };
      hud.querySelector('#btn-hu-gotit')?.addEventListener('click', () => {
        hu.score += 1;
        hu.word = pickHeadsUpWord(hu.deck, hu.used);
        state.hooks?.sendSignal?.({ type: 'vc_headsup', action: 'next', score: hu.score, skipped: hu.skipped });
        renderVcGameHud();
      });
      hud.querySelector('#btn-hu-skip')?.addEventListener('click', () => {
        hu.skipped += 1;
        hu.word = pickHeadsUpWord(hu.deck, hu.used);
        state.hooks?.sendSignal?.({ type: 'vc_headsup', action: 'next', score: hu.score, skipped: hu.skipped });
        renderVcGameHud();
      });
      hud.querySelector('#btn-hu-swap')?.addEventListener('click', () => startHeadsUp(hu.deck, hu.clueRole === 'mine' ? 'princess' : 'mine'));
      return;
    }

    if (state.heartsGame.active) {
      const rem = Math.max(0, Math.ceil((state.heartsGame.endsAt - Date.now()) / 1000));
      hud.classList.add('open');
      hud.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong style="font-size:12px;">💖 Catch the Hearts! Wave palm on camera</strong>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="badge tabular">${rem}s</span>
            <span class="badge accent tabular">You: ${state.heartsGame.score} • ${escapeHtml(partnerName)}: ${state.heartsGame.oppScore}</span>
            <button type="button" id="btn-vcg-close" class="btn btn-sm btn-ghost" style="padding:1px 6px;">✕</button>
          </div>
        </div>
      `;
      hud.querySelector('#btn-vcg-close').onclick = () => {
        state.heartsGame.active = false;
        hud.classList.remove('open');
      };
      return;
    }

    if (state.vcSps.active) {
      const s = state.vcSps;
      hud.classList.add('open');
      const mapIcon = { rock: '✊ Stone', palm: '✋ Paper', peace: '✌️ Scissors' };
      hud.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <strong style="font-size:12px;">✊✋✌️ Camera Stone-Paper-Scissors</strong>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="badge tabular">You ${s.scores.me} – ${s.scores.opp} ${escapeHtml(partnerName)}</span>
            <button type="button" id="btn-vcg-close" class="btn btn-sm btn-ghost" style="padding:1px 6px;">✕</button>
          </div>
        </div>
        ${
          s.phase === 'countdown'
            ? `<div style="text-align:center;font-size:18px;font-weight:800;">Show hand on camera in ${s.count}... <span class="muted" style="font-size:11px;">(${s.lastDetected ? mapIcon[s.lastDetected] || '' : 'Hold ✊ / ✋ / ✌️'})</span></div>`
            : `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                 <span>You: <strong>${mapIcon[s.myPick] || '?'}</strong> vs ${escapeHtml(partnerName)}: <strong>${mapIcon[s.oppPick] || '?'}</strong></span>
                 <button type="button" id="btn-vc-sps-again" class="btn btn-sm btn-primary">Play Again</button>
               </div>`
        }
      `;
      hud.querySelector('#btn-vcg-close').onclick = () => { clearInterval(s.timer); s.active = false; hud.classList.remove('open'); };
      hud.querySelector('#btn-vc-sps-again')?.addEventListener('click', () => startCameraSps(true));
    }
  }

  function pickHeadsUpWord(deck, used) {
    const pool = (HEADSUP_DECKS[deck] || HEADSUP_DECKS.Couple).filter((w) => !used.includes(w));
    const list = pool.length ? pool : HEADSUP_DECKS[deck] || HEADSUP_DECKS.Couple;
    const pick = list[Math.floor(Math.random() * list.length)];
    used.push(pick);
    return pick;
  }

  function startHeadsUp(deck = 'Couple', clueRole = null, broadcast = true) {
    const hu = state.headsUp;
    clearInterval(hu.timer);
    const me = state.hooks?.getMyRole?.() || 'mine';
    hu.active = true;
    hu.deck = deck;
    hu.clueRole = clueRole || me;
    hu.score = 0;
    hu.skipped = 0;
    hu.used = [];
    hu.endsAt = Date.now() + 60000;
    // IMPORTANT: ONLY clueRole generates/sees the secret word! Guesser gets zero word!
    hu.word = hu.clueRole === me ? pickHeadsUpWord(deck, hu.used) : '';
    if (broadcast) {
      state.hooks?.sendSignal?.({ type: 'vc_headsup', action: 'start', deck, clueRole: hu.clueRole, endsAt: hu.endsAt });
    }
    hu.timer = setInterval(() => {
      if (!hu.active) { clearInterval(hu.timer); return; }
      renderVcGameHud();
      if (Date.now() >= hu.endsAt) clearInterval(hu.timer);
    }, 1000);
    renderVcGameHud();
  }

  async function startHeartsGame(broadcast = true) {
    if (!state.arEnabled) await setArActive(true);
    state.heartsGame = { active: true, score: 0, oppScore: 0, endsAt: Date.now() + 20000, items: [], lastSpawn: 0 };
    if (broadcast) state.hooks?.sendSignal?.({ type: 'vc_hearts_start', endsAt: state.heartsGame.endsAt });
    renderVcGameHud();
  }

  async function startCameraSps(broadcast = true) {
    if (!state.arEnabled) await setArActive(true);
    const s = state.vcSps;
    clearInterval(s.timer);
    s.active = true;
    s.phase = 'countdown';
    s.count = 3;
    s.myPick = null;
    s.oppPick = null;
    if (broadcast) state.hooks?.sendSignal?.({ type: 'vc_sps', action: 'start' });
    renderVcGameHud();
    s.timer = setInterval(() => {
      if (['rock', 'palm', 'peace'].includes(state.lastGesture)) s.lastDetected = state.lastGesture;
      s.count -= 1;
      if (s.count <= 0) {
        clearInterval(s.timer);
        s.phase = 'locked';
        s.myPick = s.lastDetected || ['rock', 'palm', 'peace'][Math.floor(Math.random() * 3)];
        state.hooks?.sendSignal?.({ type: 'vc_sps', action: 'pick', pick: s.myPick });
        if (s.oppPick) finishSpsRound();
      }
      renderVcGameHud();
    }, 1000);
  }

  function finishSpsRound() {
    const s = state.vcSps;
    s.phase = 'result';
    const a = s.myPick, b = s.oppPick;
    if (a !== b) {
      const win = (a === 'rock' && b === 'peace') || (a === 'palm' && b === 'rock') || (a === 'peace' && b === 'palm');
      if (win) s.scores.me += 1;
      else s.scores.opp += 1;
    }
    renderVcGameHud();
  }

  function handleIncomingSignal(payload) {
    if (!payload) return false;
    if (payload.type === 'vc_gesture') {
      state.hooks?.toast?.(`${payload.emoji || '✨'} Partner waved!`);
      return true;
    }
    if (payload.type === 'vc_hearts_start') {
      startHeartsGame(false);
      return true;
    }
    if (payload.type === 'vc_hearts_score') {
      state.heartsGame.oppScore = Number(payload.score || 0);
      renderVcGameHud();
      return true;
    }
    if (payload.type === 'vc_hearts_end') {
      state.heartsGame.oppScore = Number(payload.score || 0);
      state.heartsGame.active = false;
      renderVcGameHud();
      return true;
    }
    if (payload.type === 'vc_sps') {
      if (payload.action === 'start') {
        startCameraSps(false);
      } else if (payload.action === 'pick') {
        state.vcSps.oppPick = payload.pick;
        if (state.vcSps.myPick) finishSpsRound();
        else renderVcGameHud();
      }
      return true;
    }
    if (payload.type === 'vc_headsup') {
      const hu = state.headsUp;
      if (payload.action === 'start') {
        startHeadsUp(payload.deck, payload.clueRole, false);
      } else if (payload.action === 'next') {
        hu.score = Number(payload.score || 0);
        hu.skipped = Number(payload.skipped || 0);
        renderVcGameHud();
      } else if (payload.action === 'stop') {
        clearInterval(hu.timer);
        hu.active = false;
        document.getElementById('vc-game-hud')?.classList.remove('open');
      }
      return true;
    }
    return false;
  }

  function openGamesMenu() {
    const me = state.hooks?.getMyRole?.() || 'mine';
    const opp = me === 'mine' ? 'princess' : 'mine';
    state.hooks?.openModal?.(`
      <div class="card-header">
        <div class="card-title">🎮 Video Call Games</div>
        <button class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div class="list-row" style="flex-direction:column;align-items:stretch;gap:8px;">
          <strong>🎭 Heads Up! (Secret Word)</strong>
          <div class="muted" style="font-size:11.5px;">Only ONE person sees the secret word — act/describe it on camera!</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${Object.keys(HEADSUP_DECKS).map((d) => `<button type="button" class="btn btn-sm" data-hu-deck="${d}">${d}</button>`).join('')}
          </div>
        </div>
        <button type="button" id="btn-vc-start-sps" class="btn btn-primary">✊✋✌️ Camera Stone-Paper-Scissors</button>
        <button type="button" id="btn-vc-start-hearts" class="btn">💖 Catch the Falling Hearts (Hand Game)</button>
      </div>
    `, '420px');
    document.getElementById('modal-close-btn').onclick = () => state.hooks?.closeModal?.();
    document.querySelectorAll('[data-hu-deck]').forEach((b) => {
      b.onclick = () => {
        state.hooks?.closeModal?.();
        startHeadsUp(b.dataset.huDeck, opp, true); // Partner sees secret word, you guess (or swap anytime!)
      };
    });
    document.getElementById('btn-vc-start-sps').onclick = () => {
      state.hooks?.closeModal?.();
      startCameraSps(true);
    };
    document.getElementById('btn-vc-start-hearts').onclick = () => {
      state.hooks?.closeModal?.();
      startHeartsGame(true);
    };
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function cleanup() {
    if (state.arEnabled) setArActive(false);
    clearInterval(state.headsUp.timer);
    clearInterval(state.vcSps.timer);
    state.headsUp.active = false;
    state.heartsGame.active = false;
    state.vcSps.active = false;
    document.getElementById('vc-ar-bar')?.classList.remove('open');
    document.getElementById('vc-game-hud')?.classList.remove('open');
  }

  window.UsVcAr = {
    init(hooks) {
      state.hooks = hooks;
      document.getElementById('btn-call-ar')?.addEventListener('click', () => {
        const bar = document.getElementById('vc-ar-bar');
        if (!bar) return;
        bar.classList.toggle('open');
        if (bar.classList.contains('open')) renderArBar();
      });
      document.getElementById('btn-call-vcgames')?.addEventListener('click', openGamesMenu);
    },
    handleIncomingSignal,
    cleanup
  };
})();
