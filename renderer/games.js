(() => {
  const SPS_CHOICES = [
    { id: 'stone', label: 'Stone', icon: '🪨' },
    { id: 'paper', label: 'Paper', icon: '📄' },
    { id: 'scissors', label: 'Scissors', icon: '✂️' }
  ];

  const DRAW_WORDS = [
    'Sakura', 'Crescent Moon', 'Coffee Cup', 'Heart Balloon', 'Cat', 'Butterfly',
    'Sunset', 'Umbrella', 'Pizza', 'Starlight', 'Rainbow', 'Teddy Bear',
    'Birthday Cake', 'Ocean Wave', 'Campfire', 'Flower Bouquet', 'Eiffel Tower', 'Hot Air Balloon'
  ];

  const MEMORY_ICONS = ['🌸', '🌙', '💖', '🍓', '☕', '🎨', '💍', '🦋'];

  const MONOPOLY_TILES = [
    { idx: 0, name: 'GO', type: 'go', color: '#5e9d7d' },
    { idx: 1, name: 'Mediterranean Ave', type: 'prop', group: 'brown', color: '#8e6346', price: 60, rent: [2, 10, 30, 90, 160, 250], houseCost: 50 },
    { idx: 2, name: 'Community Chest', type: 'chest', color: '#5382a3' },
    { idx: 3, name: 'Baltic Ave', type: 'prop', group: 'brown', color: '#8e6346', price: 60, rent: [4, 20, 60, 180, 320, 450], houseCost: 50 },
    { idx: 4, name: 'Income Tax', type: 'tax', amount: 200, color: '#8b949e' },
    { idx: 5, name: 'Reading Railroad', type: 'rail', color: '#9ca5ad', price: 200 },
    { idx: 6, name: 'Oriental Ave', type: 'prop', group: 'lblue', color: '#78a5b8', price: 100, rent: [6, 30, 90, 270, 400, 550], houseCost: 50 },
    { idx: 7, name: 'Chance', type: 'chance', color: '#ba6c3f' },
    { idx: 8, name: 'Vermont Ave', type: 'prop', group: 'lblue', color: '#78a5b8', price: 100, rent: [6, 30, 90, 270, 400, 550], houseCost: 50 },
    { idx: 9, name: 'Connecticut Ave', type: 'prop', group: 'lblue', color: '#78a5b8', price: 120, rent: [8, 40, 100, 300, 450, 600], houseCost: 50 },
    { idx: 10, name: 'Jail / Visit', type: 'jail', color: '#968d91' },
    { idx: 11, name: 'St. Charles Pl', type: 'prop', group: 'pink', color: '#ae728f', price: 140, rent: [10, 50, 150, 450, 625, 750], houseCost: 100 },
    { idx: 12, name: 'Electric Co.', type: 'util', color: '#bcae6b', price: 150 },
    { idx: 13, name: 'States Ave', type: 'prop', group: 'pink', color: '#ae728f', price: 140, rent: [10, 50, 150, 450, 625, 750], houseCost: 100 },
    { idx: 14, name: 'Virginia Ave', type: 'prop', group: 'pink', color: '#ae728f', price: 160, rent: [12, 60, 180, 500, 700, 900], houseCost: 100 },
    { idx: 15, name: 'Penn. Railroad', type: 'rail', color: '#9ca5ad', price: 200 },
    { idx: 16, name: 'St. James Pl', type: 'prop', group: 'orange', color: '#c4834c', price: 180, rent: [14, 70, 200, 550, 750, 950], houseCost: 100 },
    { idx: 17, name: 'Community Chest', type: 'chest', color: '#5382a3' },
    { idx: 18, name: 'Tennessee Ave', type: 'prop', group: 'orange', color: '#c4834c', price: 180, rent: [14, 70, 200, 550, 750, 950], houseCost: 100 },
    { idx: 19, name: 'New York Ave', type: 'prop', group: 'orange', color: '#c4834c', price: 200, rent: [16, 80, 220, 600, 800, 1000], houseCost: 100 },
    { idx: 20, name: 'Free Parking', type: 'free', color: '#b07a91' },
    { idx: 21, name: 'Kentucky Ave', type: 'prop', group: 'red', color: '#ab5252', price: 220, rent: [18, 90, 250, 700, 875, 1050], houseCost: 150 },
    { idx: 22, name: 'Chance', type: 'chance', color: '#ba6c3f' },
    { idx: 23, name: 'Indiana Ave', type: 'prop', group: 'red', color: '#ab5252', price: 220, rent: [18, 90, 250, 700, 875, 1050], houseCost: 150 },
    { idx: 24, name: 'Illinois Ave', type: 'prop', group: 'red', color: '#ab5252', price: 240, rent: [20, 100, 300, 750, 925, 1100], houseCost: 150 },
    { idx: 25, name: 'B. & O. Railroad', type: 'rail', color: '#9ca5ad', price: 200 },
    { idx: 26, name: 'Atlantic Ave', type: 'prop', group: 'yellow', color: '#baa55a', price: 260, rent: [22, 110, 330, 800, 975, 1150], houseCost: 150 },
    { idx: 27, name: 'Ventnor Ave', type: 'prop', group: 'yellow', color: '#baa55a', price: 260, rent: [22, 110, 330, 800, 975, 1150], houseCost: 150 },
    { idx: 28, name: 'Water Works', type: 'util', color: '#bcae6b', price: 150 },
    { idx: 29, name: 'Marvin Gardens', type: 'prop', group: 'yellow', color: '#baa55a', price: 280, rent: [24, 120, 360, 850, 1025, 1200], houseCost: 150 },
    { idx: 30, name: 'Go To Jail', type: 'gotojail', color: '#b35c66' },
    { idx: 31, name: 'Pacific Ave', type: 'prop', group: 'green', color: '#4d8f6e', price: 300, rent: [26, 130, 390, 900, 1100, 1275], houseCost: 200 },
    { idx: 32, name: 'N. Carolina Ave', type: 'prop', group: 'green', color: '#4d8f6e', price: 300, rent: [26, 130, 390, 900, 1100, 1275], houseCost: 200 },
    { idx: 33, name: 'Community Chest', type: 'chest', color: '#5382a3' },
    { idx: 34, name: 'Pennsylvania Ave', type: 'prop', group: 'green', color: '#4d8f6e', price: 320, rent: [28, 150, 450, 1000, 1200, 1400], houseCost: 200 },
    { idx: 35, name: 'Short Line RR', type: 'rail', color: '#9ca5ad', price: 200 },
    { idx: 36, name: 'Chance', type: 'chance', color: '#ba6c3f' },
    { idx: 37, name: 'Park Place', type: 'prop', group: 'dblue', color: '#4e6c99', price: 350, rent: [35, 175, 500, 1100, 1300, 1500], houseCost: 200 },
    { idx: 38, name: 'Luxury Tax', type: 'tax', amount: 100, color: '#8b949e' },
    { idx: 39, name: 'Boardwalk', type: 'prop', group: 'dblue', color: '#4e6c99', price: 400, rent: [50, 200, 600, 1400, 1700, 2000], houseCost: 200 }
  ];

  const MONOPOLY_GROUPS = {
    brown: [1, 3],
    lblue: [6, 8, 9],
    pink: [11, 13, 14],
    orange: [16, 18, 19],
    red: [21, 23, 24],
    yellow: [26, 27, 29],
    green: [31, 32, 34],
    dblue: [37, 39]
  };

  const GROUP_COLORS = {
    brown: '#8e6346',
    lblue: '#78a5b8',
    pink: '#ae728f',
    orange: '#c4834c',
    red: '#ab5252',
    yellow: '#baa55a',
    green: '#4d8f6e',
    dblue: '#4e6c99'
  };

  const COUPLE_EDITION_NAMES = {
    0: 'GO (Our Day)',
    1: 'Cozy Corner',
    3: 'Chai Stall',
    5: 'First Train RR',
    6: 'Sunset Bench',
    8: 'Bookstore Lane',
    9: 'Pastry Shop',
    11: 'First Date Café',
    12: 'Phone Charger Co.',
    13: 'Late Call Blvd',
    14: 'Playlist Plaza',
    15: 'Midnight Drive RR',
    16: 'Movie Night Row',
    18: 'Popcorn Terrace',
    19: 'Blanket Fort Ave',
    20: 'Free Cuddles',
    21: 'Sakura Park',
    23: 'Lantern Walk',
    24: 'Rooftop Stars',
    25: 'City Express RR',
    26: 'Beach Sunset',
    27: 'Lighthouse Cove',
    28: 'Rainy Walk',
    29: 'Boardwalk Pier',
    30: 'Time-Out Corner',
    31: 'Mountain Cabin',
    32: 'Stargaze Hill',
    34: 'Snowflake Lodge',
    35: 'Honeymoon Express',
    37: 'Forever Terrace',
    39: 'Our Dream Home'
  };

  const MONO_FAVOR_PRESETS = [
    'Coffee date on me ☕',
    'You pick tonight\'s movie 🎬',
    '10-min massage 💆',
    'Cute voice note right now 🎤',
    'Waive rent — I owe you a hug 🫂'
  ];

  const MONO_TOKEN_CHOICES = ['🚗', '👑', '🐱', '🚀', '💖', '🌙', '💎', '🌸', '🧸', '🦊'];

  function monoTileName(tile, st) {
    if (!tile) return '';
    return (st?.customNames && st.customNames[tile.idx]) || tile.name;
  }

  function movePlayerTo(st, role, targetIdx, passGoBonus = true) {
    const prev = st.pos[role] || 0;
    if (passGoBonus && targetIdx < prev) {
      st.cash[role] += 200;
      st._goCollected = true;
    }
    st.pos[role] = targetIdx;
    st.lastMoved = targetIdx;
  }

  function computeHouseRepairFee(st, role, perHouse, perHotel) {
    let total = 0;
    for (const info of Object.values(st.owned || {})) {
      if (info.owner !== role) continue;
      const h = info.houses || 0;
      if (h === 5) total += perHotel;
      else total += h * perHouse;
    }
    return total;
  }

  const CHANCE_CARDS = [
    { text: 'Advance to GO! Collect $200', fn: (st, role) => { st.pos[role] = 0; st.lastMoved = 0; st.cash[role] += 200; return { note: '+$200 GO!' }; } },
    { text: 'Sakura Festival Dividend! Bank pays you $150', fn: (st, role) => { st.cash[role] += 150; return { delta: 150 }; } },
    { text: 'Romantic Date Night Out! Pay $75 to Free Parking', fn: (st, role) => { st.cash[role] -= 75; if (st.freeParkingJackpot !== false) st.freeParkingPot = (st.freeParkingPot || 0) + 75; return { delta: -75, toPot: 75 }; } },
    { text: 'Take a ride on Reading Railroad!', fn: (st, role) => { movePlayerTo(st, role, 5, true); return { landed: true }; } },
    { text: 'Go directly to Jail! Do not collect $200', fn: (st, role) => { st.pos[role] = 10; st.lastMoved = 10; st.inJail[role] = true; st.jailTurns[role] = 0; if (st.stats?.jailCount) st.stats.jailCount[role]++; return { jailed: true }; } },
    { text: 'Found $100 in your coat pocket!', fn: (st, role) => { st.cash[role] += 100; return { delta: 100 }; } },
    { text: 'Get Out of Jail Free! Keep this card for later', fn: (st, role) => { st.jailFreeCards = st.jailFreeCards || { mine: 0, princess: 0 }; st.jailFreeCards[role] = (st.jailFreeCards[role] || 0) + 1; return { note: 'Saved Jail-Free Card' }; } },
    { text: 'Advance to Boardwalk!', fn: (st, role) => { movePlayerTo(st, role, 39, true); return { landed: true }; } },
    { text: 'Advance to St. Charles Pl! Collect $200 if passing GO', fn: (st, role) => { movePlayerTo(st, role, 11, true); return { landed: true }; } },
    { text: 'Advance to nearest Railroad! Pay 2× rent if owned', fn: (st, role) => {
      const rails = [5, 15, 25, 35];
      const p = st.pos[role] || 0;
      const nextRail = rails.find((r) => r > p) ?? rails[0];
      movePlayerTo(st, role, nextRail, true);
      return { landed: true, doubleRent: true };
    } },
    { text: 'Late-night dessert run! Pay your partner $40', fn: (st, role) => { const opp = otherRole(role); st.cash[role] -= 40; st.cash[opp] += 40; return { delta: -40, owedTo: opp }; } },
    { text: 'Cozy Home Repairs! Pay $25 per house & $100 per hotel', fn: (st, role) => {
      const fee = computeHouseRepairFee(st, role, 25, 100);
      if (fee > 0) {
        st.cash[role] -= fee;
        if (st.freeParkingJackpot !== false) st.freeParkingPot = (st.freeParkingPot || 0) + fee;
      }
      return { delta: -fee, note: fee ? `-$${fee} repairs` : 'No houses — $0!' };
    } }
  ];

  const CHEST_CARDS = [
    { text: 'Bank error in your favor! Collect $200', fn: (st, role) => { st.cash[role] += 200; return { delta: 200 }; } },
    { text: 'Cozy Cafe Tab — Pay $50 to Free Parking', fn: (st, role) => { st.cash[role] -= 50; if (st.freeParkingJackpot !== false) st.freeParkingPot = (st.freeParkingPot || 0) + 50; return { delta: -50, toPot: 50 }; } },
    { text: 'Anniversary Gift from Bank! Collect $100', fn: (st, role) => { st.cash[role] += 100; return { delta: 100 }; } },
    { text: 'Second prize in Cutest Couple contest! Collect $50', fn: (st, role) => { st.cash[role] += 50; return { delta: 50 }; } },
    { text: 'Advance to GO! Collect $200', fn: (st, role) => { st.pos[role] = 0; st.lastMoved = 0; st.cash[role] += 200; return { delta: 200 }; } },
    { text: 'Get Out of Jail Free! Keep this card for later', fn: (st, role) => { st.jailFreeCards = st.jailFreeCards || { mine: 0, princess: 0 }; st.jailFreeCards[role] = (st.jailFreeCards[role] || 0) + 1; return { note: 'Saved Jail-Free Card' }; } },
    { text: 'Partner Treats You! Collect $50 from your partner', fn: (st, role) => { const opp = otherRole(role); st.cash[role] += 50; st.cash[opp] -= 50; return { delta: 50 }; } },
    { text: 'Movie Night Tickets — Pay $50 to Free Parking', fn: (st, role) => { st.cash[role] -= 50; if (st.freeParkingJackpot !== false) st.freeParkingPot = (st.freeParkingPot || 0) + 50; return { delta: -50, toPot: 50 }; } },
    { text: 'Sold handmade doodles online! Collect $120', fn: (st, role) => { st.cash[role] += 120; return { delta: 120 }; } },
    { text: 'Property upkeep! Pay $40 per house & $115 per hotel', fn: (st, role) => {
      const fee = computeHouseRepairFee(st, role, 40, 115);
      if (fee > 0) {
        st.cash[role] -= fee;
        if (st.freeParkingJackpot !== false) st.freeParkingPot = (st.freeParkingPot || 0) + fee;
      }
      return { delta: -fee, note: fee ? `-$${fee} upkeep` : 'No houses — $0!' };
    } }
  ];

  const SNAKE_LADDERS = {
    4: 14, 9: 31, 20: 38, 28: 84, 40: 59, 51: 67, 63: 81, 71: 91,
    17: 7, 54: 34, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 99: 78
  };

  const LUDO_PATH = [
    [6, 1], [6, 2], [6, 3], [6, 4], [6, 5],
    [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6],
    [0, 7], [0, 8],
    [1, 8], [2, 8], [3, 8], [4, 8], [5, 8],
    [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14],
    [7, 14], [8, 14],
    [8, 13], [8, 12], [8, 11], [8, 10], [8, 9],
    [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8],
    [14, 7], [14, 6],
    [13, 6], [12, 6], [11, 6], [10, 6], [9, 6],
    [8, 5], [8, 4], [8, 3], [8, 2], [8, 1], [8, 0],
    [7, 0], [6, 0]
  ];
  const LUDO_SAFE_INDICES = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
  const LUDO_HOME_PATH = {
    mine: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [7, 6]],
    princess: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9], [7, 8]]
  };

  const GAME_REACTIONS = ['😂', '😈', '🥹', '🔥', '👏', '😭'];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function otherRole(r) {
    return r === 'mine' ? 'princess' : 'mine';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tokenInfo(people, tokensOpt, role) {
    const fallbackIcon = role === 'mine' ? '🌙' : '🌸';
    const fallbackColor = role === 'mine' ? '#3b82f6' : '#f472b6';
    return {
      icon: tokensOpt?.[role] || people?.[role]?.avatar || fallbackIcon,
      color: tokensOpt?.[`${role}Color`] || fallbackColor,
      name: people?.[role]?.name || (role === 'mine' ? 'Mr Mine' : 'My Princess')
    };
  }

  function playerLabel(people, role, tokensOpt = null) {
    const info = tokenInfo(people, tokensOpt, role);
    return `${info.icon} ${info.name}`;
  }

  function renderDiceSvg(val, size = 56, accent = '#f49ac2', tumble = false) {
    const v = Number(val);
    const pips = {
      1: [[25, 25]],
      2: [[14, 14], [36, 36]],
      3: [[14, 14], [25, 25], [36, 36]],
      4: [[14, 14], [36, 14], [14, 36], [36, 36]],
      5: [[14, 14], [36, 14], [25, 25], [14, 36], [36, 36]],
      6: [[14, 12], [36, 12], [14, 25], [36, 25], [14, 38], [36, 38]]
    }[v] || [];
    const uid = `d${Math.random().toString(36).slice(2, 7)}`;
    const dots = pips.length
      ? pips.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4.1" fill="#231f24" />`).join('')
      : `<text x="25" y="32" text-anchor="middle" font-size="22" font-weight="800" fill="#231f24">?</text>`;
    return `
      <svg class="${tumble ? 'dice-tumbling' : ''}" width="${size}" height="${size}" viewBox="0 0 50 50" style="filter:drop-shadow(0 5px 10px rgba(0,0,0,0.42));flex-shrink:0;">
        <defs>
          <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f7f3ed" />
            <stop offset="100%" stop-color="#dcd4c9" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="46" height="46" rx="10" fill="url(#${uid})" stroke="rgba(40,32,28,0.28)" stroke-width="1.5" />
        <rect x="4" y="4" width="42" height="42" rx="8" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="0.9" />
        ${dots}
      </svg>
    `;
  }

  function renderPlayersStrip(people, activeTurn, mineMeta, princessMeta, tokensOpt = null) {
    const m = tokenInfo(people, tokensOpt, 'mine');
    const p = tokenInfo(people, tokensOpt, 'princess');
    return `
      <div class="arcade-players-strip">
        <div class="arcade-player-pill ${activeTurn === 'mine' ? 'active-mine' : ''}" style="${activeTurn === 'mine' ? `border-color:${m.color};` : ''}">
          <div style="display:flex;align-items:center;gap:9px;">
            <span class="arcade-token-chip" style="background:${m.color};">${escapeHtml(m.icon)}</span>
            <div>
              <div style="font-weight:800;font-size:13.5px;">${escapeHtml(m.name)}</div>
              <div class="muted" style="font-size:11px;">${activeTurn === 'mine' ? 'Your turn' : 'Waiting'}</div>
            </div>
          </div>
          <span class="badge tabular">${escapeHtml(mineMeta)}</span>
        </div>
        <div class="arcade-vs-badge">VS</div>
        <div class="arcade-player-pill ${activeTurn === 'princess' ? 'active-princess' : ''}" style="${activeTurn === 'princess' ? `border-color:${p.color};` : ''}">
          <div style="display:flex;align-items:center;gap:9px;">
            <span class="arcade-token-chip" style="background:${p.color};">${escapeHtml(p.icon)}</span>
            <div>
              <div style="font-weight:800;font-size:13.5px;">${escapeHtml(p.name)}</div>
              <div class="muted" style="font-size:11px;">${activeTurn === 'princess' ? 'Your turn' : 'Waiting'}</div>
            </div>
          </div>
          <span class="badge tabular">${escapeHtml(princessMeta)}</span>
        </div>
      </div>
    `;
  }

  function renderArcadeActionBar(st, gameKey) {
    const dareTxt = st.dare ? `<span class="badge accent" title="Match Stake">${escapeHtml(st.dare)}</span>` : '';
    const canNudge = !st.winner && gameKey !== 'sps' && gameKey !== 'monopoly';
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;padding:4px 0;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${dareTxt}
          <button type="button" class="btn btn-sm" id="btn-arcade-set-dare">${st.dare ? 'Edit Stake' : 'Set Stake'}</button>
          ${canNudge ? `<button type="button" class="btn btn-sm btn-ghost" data-arcade-nudge="${gameKey}" title="Send a gentle turn reminder">Nudge</button>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:4px;">
          ${GAME_REACTIONS.map((em) => `<button type="button" class="watch-react-btn" style="padding:2px 6px;font-size:13px;" data-game-react="${em}">${em}</button>`).join('')}
        </div>
      </div>
      <div id="arcade-react-layer" style="position:relative;height:0;overflow:visible;pointer-events:none;z-index:20;"></div>
    `;
  }

  function bindArcadeSharedBar(root, st, gameKey, saveFn, opts) {
    root.querySelectorAll('[data-arcade-nudge]').forEach((btn) => {
      btn.onclick = () => {
        opts?.sendNudge?.(btn.dataset.arcadeNudge);
        opts?.playSfx?.('card');
        btn.disabled = true;
        setTimeout(() => { if (btn.isConnected) btn.disabled = false; }, 10000);
      };
    });
    root.querySelectorAll('[data-game-react]').forEach((btn) => {
      btn.onclick = () => {
        const em = btn.dataset.gameReact;
        spawnArcadeReaction(root, em);
        opts?.sendReaction?.(em, gameKey);
      };
    });
    const dareBtn = root.querySelector('#btn-arcade-set-dare');
    if (dareBtn && opts?.openModalFn) {
      dareBtn.onclick = () => {
        const presets = ['Winner picks tonight\'s movie', 'Loser sends a cute selfie', 'Loser owes coffee date', 'Winner gets 10-min massage'];
        opts.openModalFn(`
          <div class="card-header">
            <div class="card-title">Set Match Dare / Prize</div>
            <button class="btn btn-sm" id="modal-close-btn">✕</button>
          </div>
          <div class="pill-row">
            ${presets.map((p) => `<button type="button" class="pill-btn" data-dare-pre="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join('')}
          </div>
          <div style="display:flex;gap:8px;">
            <input id="dare-inp" class="input" value="${escapeHtml(st.dare || '')}" placeholder="Type custom dare or clear..." />
            <button id="dare-save" class="btn btn-primary">Save</button>
          </div>
        `);
        document.getElementById('modal-close-btn').onclick = opts.closeModalFn;
        document.querySelectorAll('[data-dare-pre]').forEach((b) => {
          b.onclick = () => { document.getElementById('dare-inp').value = b.dataset.darePre; };
        });
        document.getElementById('dare-save').onclick = () => {
          const next = JSON.parse(JSON.stringify(st));
          next.dare = document.getElementById('dare-inp').value.trim();
          opts.closeModalFn();
          saveFn(gameKey, next);
        };
      };
    }
  }

  function spawnArcadeReaction(root, emoji) {
    const layer = root?.querySelector('#arcade-react-layer') || document.getElementById('arcade-react-layer');
    if (!layer) return;
    const span = document.createElement('span');
    span.className = 'watch-float-emoji';
    span.style.bottom = '0px';
    span.style.left = `${20 + Math.random() * 60}%`;
    span.textContent = emoji;
    layer.appendChild(span);
    setTimeout(() => span.remove(), 2450);
  }

  function renderWinnerOverlay(st, people, tokensOpt, subText, rematchBtnId = 'btn-game-rematch') {
    if (!st.winner) return '';
    const isDraw = st.winner === 'draw';
    const title = isDraw ? 'Draw Match!' : `${playerLabel(people, st.winner, tokensOpt)} Wins!`;
    return `
      <div class="arcade-winner-overlay">
        <div style="font-size:44px;">${isDraw ? '🤝' : '🏆'}</div>
        <div class="editorial-serif" style="font-size:26px;font-weight:700;color:#fff;">${escapeHtml(title)}</div>
        ${subText ? `<div class="muted" style="font-size:13.5px;">${escapeHtml(subText)}</div>` : ''}
        ${st.dare && !isDraw ? `<div class="badge accent" style="padding:5px 12px;">🎯 Dare: ${escapeHtml(st.dare)}</div>` : ''}
        <button type="button" id="${rematchBtnId}" class="btn btn-primary" style="padding:10px 22px;">Play Rematch →</button>
      </div>
    `;
  }

  function getMonopolyTileArt(tile, size = 22) {
    const s = size;
    if (tile.type === 'go') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13.5" fill="rgba(94,157,125,0.18)" stroke="#6ea889" stroke-width="1.6"/><path d="M8 16h14m0 0-4.5-4.5M22 16l-4.5 4.5" stroke="#d4b576" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="16" y="10.5" text-anchor="middle" font-size="6.2" font-weight="800" fill="#a8cfba">$200</text></svg>`;
    }
    if (tile.type === 'jail') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><rect x="5" y="5" width="22" height="22" rx="3.5" fill="#1b2321" stroke="#c48a5b" stroke-width="1.6"/><path d="M11 6v20M16 6v20M21 6v20" stroke="#9aa3a0" stroke-width="1.8"/><circle cx="16" cy="16" r="4" fill="#b87648"/><path d="M14 14.5a2 2 0 0 1 4 0v1.5h-4z" fill="#e8e2d8"/></svg>`;
    }
    if (tile.type === 'free') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><rect x="4" y="14" width="24" height="8" rx="3" fill="#9c4c52"/><path d="M9 14l3-6h8l3 6" fill="#c79598"/><circle cx="10" cy="23" r="2.8" fill="#18211e" stroke="#d4b576" stroke-width="1.3"/><circle cx="22" cy="23" r="2.8" fill="#18211e" stroke="#d4b576" stroke-width="1.3"/><text x="16" y="20" text-anchor="middle" font-size="5.8" font-weight="800" fill="#f3efe9">FREE</text></svg>`;
    }
    if (tile.type === 'gotojail') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><polygon points="16,3.5 19.8,10.2 27.5,11.2 22,16.8 23.6,24.5 16,20.8 8.4,24.5 10,16.8 4.5,11.2 12.2,10.2" fill="#4f6d91" stroke="#d4b576" stroke-width="1.4"/><circle cx="16" cy="15" r="3.6" fill="#d4b576"/><path d="M11 27l10-6" stroke="#b8656b" stroke-width="2.2" stroke-linecap="round"/></svg>`;
    }
    if (tile.type === 'rail') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><path d="M4 25h24" stroke="#8b9496" stroke-width="1.8" stroke-linecap="round"/><rect x="7" y="11" width="16" height="10" rx="2" fill="#b4bcc0"/><rect x="17" y="7" width="6" height="6" rx="1" fill="#4e585e"/><rect x="9" y="7" width="3" height="4" fill="#687379"/><circle cx="10" cy="5" r="1.8" fill="rgba(235,232,226,0.55)"/><circle cx="11" cy="22" r="2.5" fill="#18201e" stroke="#c8b07b" stroke-width="1.1"/><circle cx="19" cy="22" r="2.5" fill="#18201e" stroke="#c8b07b" stroke-width="1.1"/><circle cx="24" cy="15" r="1.8" fill="#d4b576"/></svg>`;
    }
    if (tile.type === 'util') {
      if (tile.name.includes('Electric')) {
        return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><path d="M16 4a8 8 0 0 0-5 14c1 1 2 2.5 2 4h6c0-1.5 1-3 2-4a8 8 0 0 0-5-14z" fill="#cbb66e" stroke="#9e8744" stroke-width="1.3"/><rect x="13" y="23" width="6" height="4" rx="1" fill="#8b9496"/><path d="M15 11l-2 4h3l-1 4 4-5h-3z" fill="#6e5420"/></svg>`;
      }
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><path d="M6 12h14v4H6z" fill="#8b9496"/><path d="M18 12c4 0 5 3 5 6h-4c0-1.5-.5-2-2-2" fill="#b4bcc0"/><rect x="10" y="7" width="6" height="3" rx="1" fill="#cbb66e"/><path d="M21 20c0 0 4 4.2 4 6.4a4 4 0 1 1-8 0C17 24.2 21 20 21 20z" fill="#6f9bb8"/></svg>`;
    }
    if (tile.type === 'chance') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="rgba(186,108,63,0.16)" stroke="#ba6c3f" stroke-width="1.6"/><text x="16" y="23" text-anchor="middle" font-size="19" font-weight="800" fill="#d49368">?</text></svg>`;
    }
    if (tile.type === 'chest') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><rect x="5" y="14" width="22" height="12" rx="2.5" fill="#3a6c8e" stroke="#c8b07b" stroke-width="1.3"/><path d="M6 14l2-6h16l2 6z" fill="#5e8fae" stroke="#c8b07b" stroke-width="1.3"/><circle cx="12" cy="11" r="2" fill="#d4b576"/><circle cx="16" cy="10" r="2.3" fill="#c9a864"/><circle cx="20" cy="11" r="2" fill="#d4b576"/><rect x="14" y="16" width="4" height="5" rx="1" fill="#d4b576"/></svg>`;
    }
    if (tile.type === 'tax') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><polygon points="16,4 26,12 16,27 6,12" fill="#9fb5c2" stroke="#6f8c9e" stroke-width="1.5"/><path d="M6 12h20M11 12l5 15 5-15M12 4l4 8 4-8" stroke="#425d6e" stroke-width="1.1" fill="none"/></svg>`;
    }
    const c = tile.color || '#ae728f';
    if (tile.group === 'dblue' || tile.group === 'green') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><rect x="6" y="8" width="9" height="19" rx="1" fill="#1d2b26" stroke="${c}" stroke-width="1.3"/><rect x="14" y="4" width="12" height="23" rx="1" fill="#15211d" stroke="${c}" stroke-width="1.3"/><rect x="17" y="8" width="2.5" height="3" fill="#d4b97c"/><rect x="21" y="8" width="2.5" height="3" fill="#d4b97c"/><rect x="17" y="13" width="2.5" height="3" fill="#d4b97c"/><rect x="21" y="13" width="2.5" height="3" fill="#d4b97c"/><rect x="8" y="12" width="2.5" height="3" fill="#9ab5c2"/><rect x="8" y="17" width="2.5" height="3" fill="#9ab5c2"/></svg>`;
    }
    if (tile.group === 'yellow' || tile.group === 'red') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><rect x="6" y="10" width="20" height="16" rx="2" fill="#1d2825" stroke="${c}" stroke-width="1.3"/><polygon points="5,11 16,4 27,11" fill="${c}"/><rect x="9" y="14" width="3.5" height="3.5" fill="#d4b97c"/><rect x="14.5" y="14" width="3.5" height="3.5" fill="#d4b97c"/><rect x="20" y="14" width="3.5" height="3.5" fill="#d4b97c"/><rect x="14" y="20" width="4" height="6" fill="#c79e9e"/></svg>`;
    }
    if (tile.group === 'pink' || tile.group === 'orange') {
      return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><rect x="7" y="12" width="18" height="14" rx="2" fill="#212328" stroke="${c}" stroke-width="1.3"/><path d="M5 13l11-7 11 7z" fill="${c}"/><rect x="10" y="16" width="4" height="4" rx="0.7" fill="#d4b97c"/><rect x="18" y="16" width="4" height="4" rx="0.7" fill="#d4b97c"/><rect x="14" y="20" width="4" height="6" fill="#e5dfd6"/></svg>`;
    }
    return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><rect x="8" y="14" width="16" height="12" rx="1.5" fill="#212422" stroke="${c}" stroke-width="1.3"/><polygon points="6,15 16,7 26,15" fill="${c}"/><rect x="14" y="19" width="4" height="7" fill="#d4b97c"/><rect x="10" y="17" width="3" height="3" fill="#9ab5c2"/></svg>`;
  }

  function buildUnoDeck() {
    const colors = ['red', 'yellow', 'green', 'blue'];
    const deck = [];
    for (const c of colors) {
      deck.push({ color: c, value: '0' });
      for (const v of ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'skip', 'reverse', 'draw2']) {
        deck.push({ color: c, value: v }, { color: c, value: v });
      }
    }
    for (let i = 0; i < 4; i++) {
      deck.push({ color: 'wild', value: 'wild' });
      deck.push({ color: 'wild', value: 'wild4' });
    }
    return shuffle(deck);
  }

  function initGameState(key) {
    if (key === 'sps') {
      return { round: 1, picks: { mine: null, princess: null }, scores: { mine: 0, princess: 0 }, seriesTarget: 1, seriesWins: { mine: 0, princess: 0 }, winner: null, lastResult: '', dare: '' };
    }
    if (key === 'connect4') {
      return {
        board: Array.from({ length: 6 }, () => Array(7).fill(null)),
        turn: 'mine',
        winner: null,
        winCells: [],
        lastCell: null,
        scores: { mine: 0, princess: 0 },
        seriesTarget: 1,
        seriesWins: { mine: 0, princess: 0 },
        dare: ''
      };
    }
    if (key === 'memorymatch') {
      const cards = shuffle([...MEMORY_ICONS, ...MEMORY_ICONS]).map((icon, idx) => ({
        idx,
        icon,
        matchedBy: null
      }));
      return {
        cards,
        flipped: [],
        turn: 'mine',
        scores: { mine: 0, princess: 0 },
        winner: null,
        pendingReset: false,
        seriesTarget: 1,
        seriesWins: { mine: 0, princess: 0 },
        dare: ''
      };
    }
    if (key === 'drawguess') {
      const picks = shuffle(DRAW_WORDS).slice(0, 3);
      return {
        drawer: 'mine',
        wordChoices: picks,
        word: '',
        revealedHints: 0,
        strokes: [],
        imgData: '',
        guesses: [],
        solved: false,
        scores: { mine: 0, princess: 0 },
        dare: ''
      };
    }
    if (key === 'uno') {
      const deck = buildUnoDeck();
      const mineHand = deck.splice(0, 7);
      const princessHand = deck.splice(0, 7);
      let topIdx = deck.findIndex((c) => c.color !== 'wild');
      if (topIdx < 0) topIdx = 0;
      const top = deck.splice(topIdx, 1)[0];
      return {
        deck,
        discard: [top],
        hands: { mine: mineHand, princess: princessHand },
        activeColor: top.color === 'wild' ? 'red' : top.color,
        turn: 'mine',
        unoCalled: { mine: false, princess: false },
        allowStack: false,
        winner: null,
        scores: { mine: 0, princess: 0 },
        seriesTarget: 1,
        seriesWins: { mine: 0, princess: 0 },
        log: '2-Player UNO started!',
        dare: ''
      };
    }
    if (key === 'ludo') {
      return {
        tokens: { mine: [-1, -1, -1, -1], princess: [-1, -1, -1, -1] },
        turn: 'mine',
        dice: null,
        phase: 'roll',
        winner: null,
        lastMoved: null,
        captures: { mine: 0, princess: 0 },
        log: 'Roll the dice to begin!',
        dare: ''
      };
    }
    if (key === 'snakes') {
      return {
        pos: { mine: 1, princess: 1 },
        turn: 'mine',
        dice: null,
        winner: null,
        skin: 'twilight',
        lastMoved: null,
        jumpCallout: '',
        log: 'Roll the dice to climb to 100!',
        dare: ''
      };
    }
    if (key === 'monopoly') {
      return {
        pos: { mine: 0, princess: 0 },
        cash: { mine: 1500, princess: 1500 },
        inJail: { mine: false, princess: false },
        jailTurns: { mine: 0, princess: 0 },
        jailFreeCards: { mine: 0, princess: 0 },
        owned: {},
        turn: 'mine',
        phase: 'roll',
        dice: [1, 1],
        rollSeq: 0,
        doublesCount: 0,
        lastMoved: null,
        tradeOffer: null,
        auction: null,
        debt: null,
        favorOffer: null,
        favors: [],
        lastRent: null,
        lastDelta: null,
        freeParkingPot: 0,
        freeParkingJackpot: true,
        evenBuild: true,
        started: false,
        awaitingStart: false,
        mode: 'classic',
        boardTheme: 'emerald',
        namePreset: 'classic',
        customNames: {},
        monoTokens: { mine: '', princess: '' },
        stats: {
          turns: 0,
          biggestRent: { amount: 0, by: '', tile: '' },
          jailCount: { mine: 0, princess: 0 },
          jackpots: { mine: 0, princess: 0 },
          housesBuilt: { mine: 0, princess: 0 }
        },
        pastMatches: [],
        history: ['Welcome to 40-Tile Couple Monopoly! Roll to start.'],
        winner: null,
        log: 'Welcome to 40-Tile Couple Monopoly! Roll to start.',
        dare: ''
      };
    }
    return {};
  }

  function getTurnOwner(key, st) {
    if (!st || st.winner) return null;
    if (key === 'sps') {
      if (!st.picks?.mine && st.picks?.princess) return 'mine';
      if (!st.picks?.princess && st.picks?.mine) return 'princess';
      return null;
    }
    if (key === 'drawguess') return st.solved ? null : otherRole(st.drawer || 'mine');
    if (key === 'monopoly') {
      if (st.auction?.activeBidder) return st.auction.activeBidder;
      if (st.favorOffer?.to) return st.favorOffer.to;
      if (st.tradeOffer?.from) return otherRole(st.tradeOffer.from);
      if (st.debt?.owedBy) return st.debt.owedBy;
    }
    return st.turn || null;
  }

  // --- 1. Stone Paper Scissors ---
  function renderSps(st, me, people, saveFn, opts) {
    const tokensOpt = opts?.tokens;
    const myPick = st.picks?.[me];
    const opp = otherRole(me);
    const oppPick = st.picks?.[opp];
    const bothPicked = Boolean(myPick && oppPick);
    const target = st.seriesTarget || 1;
    const sw = st.seriesWins || { mine: 0, princess: 0 };

    const html = `
      <div class="glass-card arcade-card" style="text-align:center;">
        <div class="card-header">
          <div>
            <div class="card-title">Stone Paper Scissors</div>
            <div class="muted">Round ${st.round} • ${target === 2 ? `Best of 3 (${sw.mine}–${sw.princess})` : 'Single Match Mode'}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <button class="btn btn-sm ${target === 2 ? 'btn-primary' : ''}" id="btn-sps-bo3">${target === 2 ? 'Mode: Best of 3' : 'Mode: Single'}</button>
            <button class="btn btn-sm" id="btn-sps-reset">New Game</button>
          </div>
        </div>
        ${renderArcadeActionBar(st, 'sps')}
        ${renderPlayersStrip(people, myPick ? opp : me, `${st.scores.mine > st.scores.princess ? '👑 ' : ''}${st.scores.mine}W${target === 2 ? ` (${sw.mine}/2)` : ''}`, `${st.scores.princess > st.scores.mine ? '👑 ' : ''}${st.scores.princess}W${target === 2 ? ` (${sw.princess}/2)` : ''}`, tokensOpt)}
        <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:16px;align-items:center;margin:14px 0;">
          <div class="arcade-dice-box">
            <div class="muted" style="font-weight:700;">You (${escapeHtml(people?.[me]?.name || me)})</div>
            <div style="font-size:58px;line-height:1.1;">${myPick ? SPS_CHOICES.find((c) => c.id === myPick)?.icon : '❔'}</div>
            <span class="badge">${myPick ? 'Locked in' : 'Pick your move'}</span>
          </div>
          <div class="arcade-vs-badge" style="font-size:16px;padding:10px 16px;">VS</div>
          <div class="arcade-dice-box">
            <div class="muted" style="font-weight:700;">${escapeHtml(people?.[opp]?.name || opp)}</div>
            <div style="font-size:58px;line-height:1.1;${!bothPicked && !oppPick ? 'animation:tokenPulse 2.2s infinite;border-radius:50%;' : ''}">${bothPicked ? SPS_CHOICES.find((c) => c.id === oppPick)?.icon : oppPick ? '🔒' : '⏳'}</div>
            <span class="badge">${bothPicked ? SPS_CHOICES.find((c) => c.id === oppPick)?.label : oppPick ? 'Locked in' : 'Picking...'}</span>
          </div>
        </div>
        ${st.lastResult ? `<div class="arcade-status-banner" style="justify-content:center;margin-bottom:12px;color:var(--sakura);"><span>🏆 ${escapeHtml(st.lastResult)}</span></div>` : ''}
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
          ${SPS_CHOICES.map(
            (c) => `<button class="btn ${myPick === c.id ? 'btn-primary' : ''}" style="padding:14px 26px;font-size:16px;border-radius:12px;" data-sps-pick="${c.id}" ${bothPicked ? 'disabled' : ''}>${c.icon} ${c.label}</button>`
          ).join('')}
          ${bothPicked && !st.winner ? `<button class="btn btn-primary" style="padding:14px 26px;font-size:15px;" id="btn-sps-next">Next Round →</button>` : ''}
        </div>
        ${Array.isArray(st.history5) && st.history5.length ? `<div style="display:flex;justify-content:center;align-items:center;gap:6px;margin-top:14px;"><span class="muted" style="font-size:11px;">Last 5:</span>${st.history5.slice(-5).map((h) => `<span class="badge" style="font-size:11px;">${escapeHtml(h)}</span>`).join('')}</div>` : ''}
        ${renderWinnerOverlay(st, people, tokensOpt, `Series ${sw.mine}–${sw.princess}`, 'btn-sps-rematch')}
      </div>
    `;
    return {
      html,
      bind: (root) => {
        bindArcadeSharedBar(root, st, 'sps', saveFn, opts);
        root.querySelector('#btn-sps-reset')?.addEventListener('click', () => saveFn('sps', initGameState('sps')));
        root.querySelector('#btn-sps-rematch')?.addEventListener('click', () => {
          const fresh = initGameState('sps');
          fresh.scores = st.scores || { mine: 0, princess: 0 };
          fresh.seriesTarget = st.seriesTarget || 1;
          fresh.dare = st.dare || '';
          saveFn('sps', fresh);
        });
        root.querySelector('#btn-sps-bo3')?.addEventListener('click', () => {
          const next = JSON.parse(JSON.stringify(st));
          next.seriesTarget = next.seriesTarget === 2 ? 1 : 2;
          next.seriesWins = { mine: 0, princess: 0 };
          saveFn('sps', next);
        });
        root.querySelectorAll('[data-sps-pick]').forEach((btn) => {
          btn.onclick = () => {
            opts?.playSfx?.('card');
            const next = JSON.parse(JSON.stringify(st));
            next.picks[me] = btn.dataset.spsPick;
            const pA = next.picks.mine;
            const pB = next.picks.princess;
            if (pA && pB) {
              next.seriesWins = next.seriesWins || { mine: 0, princess: 0 };
              next.history5 = Array.isArray(next.history5) ? next.history5 : [];
              const icA = SPS_CHOICES.find((c) => c.id === pA)?.icon || '';
              const icB = SPS_CHOICES.find((c) => c.id === pB)?.icon || '';
              next.history5.push(`${icA} vs ${icB}`);
              if (next.history5.length > 5) next.history5 = next.history5.slice(-5);
              if (pA === pB) {
                next.lastResult = "It's a tie!";
              } else if (
                (pA === 'stone' && pB === 'scissors') ||
                (pA === 'paper' && pB === 'stone') ||
                (pA === 'scissors' && pB === 'paper')
              ) {
                next.scores.mine += 1;
                next.seriesWins.mine += 1;
                next.lastResult = `${people.mine.name} wins this round!`;
              } else {
                next.scores.princess += 1;
                next.seriesWins.princess += 1;
                next.lastResult = `${people.princess.name} wins this round!`;
              }
              const tgt = next.seriesTarget || 1;
              if (tgt === 2 && (next.seriesWins.mine >= 2 || next.seriesWins.princess >= 2)) {
                next.winner = next.seriesWins.mine >= 2 ? 'mine' : 'princess';
                opts?.playSfx?.('win');
                opts?.fireConfetti?.();
              }
            }
            saveFn('sps', next);
          };
        });
        root.querySelector('#btn-sps-next')?.addEventListener('click', () => {
          const next = JSON.parse(JSON.stringify(st));
          next.round += 1;
          next.picks = { mine: null, princess: null };
          next.lastResult = '';
          saveFn('sps', next);
        });
      }
    };
  }

  // --- 2. Connect 4 ---
  function checkConnect4Win(board) {
    const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 7; c++) {
        const who = board[r][c];
        if (!who) continue;
        for (const [dr, dc] of dirs) {
          const cells = [[r, c]];
          for (let k = 1; k < 4; k++) {
            const nr = r + dr * k;
            const nc = c + dc * k;
            if (nr >= 0 && nr < 6 && nc >= 0 && nc < 7 && board[nr][nc] === who) cells.push([nr, nc]);
          }
          if (cells.length === 4) return { winner: who, cells };
        }
      }
    }
    if (board[0].every((x) => x !== null)) return { winner: 'draw', cells: [] };
    return null;
  }

  function renderConnect4(st, me, people, saveFn, opts) {
    const tokensOpt = opts?.tokens;
    const isMyTurn = st.turn === me && !st.winner;
    const winSet = new Set((st.winCells || []).map(([r, c]) => `${r},${c}`));
    const mTok = tokenInfo(people, tokensOpt, 'mine');
    const pTok = tokenInfo(people, tokensOpt, 'princess');
    const target = st.seriesTarget || 1;
    const sw = st.seriesWins || { mine: 0, princess: 0 };

    const html = `
      <div class="glass-card arcade-card" style="text-align:center;">
        <div class="card-header">
          <div>
            <div class="card-title">Connect 4</div>
            <div class="muted">${target === 2 ? `Best of 3 (${sw.mine}–${sw.princess})` : 'Drop 4 matching chips in a row'}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm ${target === 2 ? 'btn-primary' : ''}" id="btn-c4-bo3">${target === 2 ? 'Best of 3' : 'Single'}</button>
            <button class="btn btn-sm" id="btn-c4-reset">New Game</button>
          </div>
        </div>
        ${renderArcadeActionBar(st, 'connect4')}
        ${renderPlayersStrip(people, st.winner ? '' : st.turn, `● ${st.scores.mine}W`, `● ${st.scores.princess}W`, tokensOpt)}
        <div class="arcade-status-banner" style="justify-content:center;margin-bottom:14px;gap:14px;">
          ${st.winner
            ? st.winner === 'draw' ? '<span>Draw Game!</span>' : `<span>🎉 ${escapeHtml(playerLabel(people, st.winner, tokensOpt))} Wins!</span>`
            : isMyTurn ? `<span style="color:var(--sakura);">Your Turn — Click a column to drop!</span>` : `<span>Waiting for ${escapeHtml(playerLabel(people, st.turn, tokensOpt))}...</span>`}
          <span class="badge tabular">Moves: ${st.board.flat().filter(Boolean).length}</span>
        </div>
        <div class="c4-rack ${st.rackTheme === 'sakura' ? 'theme-sakura' : ''}">
          ${st.board
            .map((row, r) =>
              row
                .map((cell, c) => {
                  const bg = cell === 'mine'
                    ? `radial-gradient(circle at 30% 30%, #fff4, ${mTok.color})`
                    : cell === 'princess'
                    ? `radial-gradient(circle at 30% 30%, #fff4, ${pTok.color})`
                    : 'rgba(10, 5, 22, 0.72)';
                  const isLast = st.lastCell && st.lastCell[0] === r && st.lastCell[1] === c;
                  const isWin = winSet.has(`${r},${c}`);
                  return `<button type="button" class="c4-slot ${isLast ? 'filled c4-last-chip' : ''} ${isWin ? 'c4-win-glow' : ''}" data-c4-col="${c}" ${!isMyTurn ? 'disabled' : ''} style="background:${bg};cursor:${isMyTurn ? 'pointer' : 'default'};">${cell === 'mine' ? escapeHtml(mTok.icon) : cell === 'princess' ? escapeHtml(pTok.icon) : ''}</button>`;
                })
                .join('')
            )
            .join('')}
        </div>
        ${renderWinnerOverlay(st, people, tokensOpt, target === 2 ? `Series Score: ${sw.mine}–${sw.princess}` : '', 'btn-c4-rematch')}
      </div>
    `;
    return {
      html,
      bind: (root) => {
        bindArcadeSharedBar(root, st, 'connect4', saveFn, opts);
        const resetBoard = () => {
          const fresh = initGameState('connect4');
          fresh.scores = st.scores || { mine: 0, princess: 0 };
          fresh.seriesTarget = st.seriesTarget || 1;
          fresh.seriesWins = st.seriesWins || { mine: 0, princess: 0 };
          fresh.dare = st.dare || '';
          saveFn('connect4', fresh);
        };
        root.querySelector('#btn-c4-reset').onclick = resetBoard;
        root.querySelector('#btn-c4-rematch')?.addEventListener('click', resetBoard);
        root.querySelector('#btn-c4-bo3')?.addEventListener('click', () => {
          const next = JSON.parse(JSON.stringify(st));
          next.seriesTarget = next.seriesTarget === 2 ? 1 : 2;
          next.seriesWins = { mine: 0, princess: 0 };
          saveFn('connect4', next);
        });
        if (!isMyTurn) return;
        root.querySelectorAll('[data-c4-col]').forEach((btn) => {
          btn.onclick = () => {
            const col = Number(btn.dataset.c4Col);
            const next = JSON.parse(JSON.stringify(st));
            let placed = -1;
            for (let r = 5; r >= 0; r--) {
              if (!next.board[r][col]) {
                next.board[r][col] = me;
                placed = r;
                break;
              }
            }
            if (placed === -1) return;
            opts?.playSfx?.('drop');
            next.lastCell = [placed, col];
            const res = checkConnect4Win(next.board);
            if (res) {
              next.winner = res.winner;
              next.winCells = res.cells;
              if (res.winner === 'mine' || res.winner === 'princess') {
                next.scores[res.winner] += 1;
                next.seriesWins = next.seriesWins || { mine: 0, princess: 0 };
              next.history5 = Array.isArray(next.history5) ? next.history5 : [];
              const icA = SPS_CHOICES.find((c) => c.id === pA)?.icon || '';
              const icB = SPS_CHOICES.find((c) => c.id === pB)?.icon || '';
              next.history5.push(`${icA} vs ${icB}`);
              if (next.history5.length > 5) next.history5 = next.history5.slice(-5);
                next.seriesWins[res.winner] += 1;
              }
              opts?.playSfx?.('win');
              opts?.fireConfetti?.();
            } else {
              next.turn = otherRole(me);
            }
            saveFn('connect4', next);
          };
        });
      }
    };
  }

  // --- 3. Memory Match ---
  function renderMemoryMatch(st, me, people, saveFn, opts) {
    const tokensOpt = opts?.tokens;
    const isMyTurn = st.turn === me && !st.winner;
    const html = `
      <div class="glass-card arcade-card" style="text-align:center;">
        <div class="card-header">
          <div>
            <div class="card-title">Memory Match</div>
            <div class="muted">Find matching pairs together</div>
          </div>
          <button class="btn btn-sm" id="btn-mm-reset">New Game</button>
        </div>
        ${renderArcadeActionBar(st, 'memorymatch')}
        ${renderPlayersStrip(people, st.winner ? '' : st.turn, `${st.scores.mine} pairs`, `${st.scores.princess} pairs`, tokensOpt)}
        <div class="arcade-status-banner" style="justify-content:center;margin-bottom:14px;gap:12px;">
          ${st.winner
            ? st.winner === 'draw' ? '<span>Tie Match!</span>' : `<span>🎉 ${escapeHtml(playerLabel(people, st.winner, tokensOpt))} Wins!</span>`
            : st.pendingReset ? `<span>No match — ${isMyTurn ? 'Click Continue to flip back' : 'Partner flipping back...'}</span>`
            : isMyTurn ? `<span style="color:var(--sakura);">Your Turn — Flip two cards!</span>` : `<span>Waiting for ${escapeHtml(playerLabel(people, st.turn, tokensOpt))}...</span>`}
          <span class="badge tabular">Flips: ${st.flips || 0}</span>
        </div>
        <div class="mm-grid" style="grid-template-columns:repeat(${st.cards.length > 20 ? 6 : st.cards.length > 16 ? 5 : 4}, minmax(70px, 90px));">
          ${st.cards
            .map((card, i) => {
              const revealed = card.matchedBy || st.flipped.includes(i);
              const ownerBorder = card.matchedBy === 'mine' ? `2px solid ${tokenInfo(people, tokensOpt, 'mine').color}` : card.matchedBy === 'princess' ? `2px solid ${tokenInfo(people, tokensOpt, 'princess').color}` : revealed ? '2px solid #fde047' : '';
              const bg = card.matchedBy === 'mine' ? 'rgba(96,165,250,0.18)' : card.matchedBy === 'princess' ? 'rgba(244,154,194,0.22)' : revealed ? 'rgba(253,224,71,0.16)' : '';
              return `<button type="button" class="mm-card ${!revealed ? 'mm-face-down' : ''}" data-mm-idx="${i}" ${!(isMyTurn && !revealed && !st.pendingReset) ? 'disabled' : ''} style="${ownerBorder ? `border:${ownerBorder};` : ''}${bg ? `background:${bg};` : ''}cursor:${isMyTurn && !revealed && !st.pendingReset ? 'pointer' : 'default'};">${revealed ? card.icon : '<span style="color:var(--sakura);opacity:0.75;font-size:20px;">✦</span>'}</button>`;
            })
            .join('')}
        </div>
        ${st.pendingReset && isMyTurn ? `<div style="margin-top:14px;"><button id="btn-mm-cont" class="btn btn-primary">Flip Back &amp; Pass Turn →</button></div>` : ''}
        ${renderWinnerOverlay(st, people, tokensOpt, `${st.scores.mine} vs ${st.scores.princess} pairs`, 'btn-mm-rematch')}
      </div>
    `;
    return {
      html,
      bind: (root) => {
        bindArcadeSharedBar(root, st, 'memorymatch', saveFn, opts);
        const resetBoard = () => {
          const fresh = initGameState('memorymatch');
          fresh.dare = st.dare || '';
          saveFn('memorymatch', fresh);
        };
        root.querySelector('#btn-mm-reset').onclick = resetBoard;
        root.querySelector('#btn-mm-rematch')?.addEventListener('click', resetBoard);
        root.querySelector('#btn-mm-cont')?.addEventListener('click', () => {
          const next = JSON.parse(JSON.stringify(st));
          next.flipped = [];
          next.pendingReset = false;
          next.turn = otherRole(me);
          saveFn('memorymatch', next);
        });
        if (!isMyTurn || st.pendingReset) return;
        root.querySelectorAll('[data-mm-idx]').forEach((btn) => {
          btn.onclick = () => {
            const idx = Number(btn.dataset.mmIdx);
            if (st.cards[idx].matchedBy || st.flipped.includes(idx)) return;
            opts?.playSfx?.('card');
            const next = JSON.parse(JSON.stringify(st));
            next.flips = (next.flips || 0) + 1;
            next.flipped.push(idx);
            if (next.flipped.length === 2) {
              const [a, b] = next.flipped;
              if (next.cards[a].icon === next.cards[b].icon) {
                next.cards[a].matchedBy = me;
                next.cards[b].matchedBy = me;
                next.scores[me] += 1;
                next.flipped = [];
                opts?.playSfx?.('ladder');
                if (next.cards.every((c) => c.matchedBy)) {
                  next.winner = next.scores.mine === next.scores.princess ? 'draw' : next.scores.mine > next.scores.princess ? 'mine' : 'princess';
                  opts?.playSfx?.('win');
                  opts?.fireConfetti?.();
                }
              } else {
                next.pendingReset = true;
              }
            }
            saveFn('memorymatch', next);
          };
        });
      }
    };
  }

  // --- 4. Draw & Guess (3-Word Choice + Live Co-Draw Strokes + Letter Hint) ---
  function buildDrawHint(word, hintsCount) {
    const clean = String(word || '');
    let revealed = 0;
    return clean
      .split('')
      .map((ch) => {
        if (!/[a-zA-Z]/.test(ch)) return ch === ' ' ? '  ' : ch;
        if (revealed < hintsCount) {
          revealed += 1;
          return ch + ' ';
        }
        return '_ ';
      })
      .join('');
  }

  function renderDrawGuess(st, me, people, saveFn, opts) {
    const tokensOpt = opts?.tokens;
    const isDrawer = st.drawer === me;
    const choices = Array.isArray(st.wordChoices) && st.wordChoices.length ? st.wordChoices : shuffle(DRAW_WORDS).slice(0, 3);
    const hasWord = Boolean(st.word);
    const maskedWord = hasWord ? buildDrawHint(st.word, st.revealedHints || 0) : '...';
    const swatches = ['#f49ac2', '#fdf5f9', '#fde68a', '#60a5fa', '#34d399', '#fb7185', '#fb923c', '#c084fc'];

    const html = `
      <div class="glass-card arcade-card" style="padding:14px 16px;">
        <div class="card-header" style="margin-bottom:8px;flex-wrap:wrap;gap:8px;">
          <div>
            <div class="card-title">Draw &amp; Guess</div>
            <div class="muted" style="font-size:11.5px;">Live brushstrokes stream in real time as your partner sketches</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${isDrawer && hasWord && !st.solved ? `<button type="button" class="btn btn-sm btn-ghost" id="btn-dg-toggle-word" title="Hide or show secret word">Hide Word</button>` : ''}
            ${isDrawer && hasWord && !st.solved ? `<button type="button" class="btn btn-sm btn-ghost" id="btn-dg-skip" title="Skip to new word choices">Skip Word</button>` : ''}
            <button class="btn btn-sm" id="btn-dg-new">↻ New Round (Swap)</button>
          </div>
        </div>
        ${renderArcadeActionBar(st, 'drawguess')}
        ${renderPlayersStrip(people, st.solved ? '' : st.drawer, `${st.scores.mine} pts`, `${st.scores.princess} pts`, tokensOpt)}
        <div class="arcade-status-banner" style="margin-bottom:10px;padding:6px 12px;">
          <span>${
            !hasWord
              ? (isDrawer ? 'Pick one of the 3 secret words below to start sketching!' : `${escapeHtml(playerLabel(people, st.drawer, tokensOpt))} is choosing a secret word...`)
              : isDrawer
              ? `Secret Word: <strong id="dg-secret-word" style="color:var(--sakura);font-size:14.5px;">${escapeHtml(st.word)}</strong>`
              : `Guess (${st.word.replace(/[^a-z]/gi, '').length} letters): <strong style="letter-spacing:2.5px;">${escapeHtml(maskedWord)}</strong>`
          }</span>
          ${!isDrawer && hasWord && !st.solved ? `<button type="button" id="btn-dg-hint" class="btn btn-sm">Reveal Letter Hint</button>` : `<span class="badge">${isDrawer ? 'Artist' : 'Guesser'}</span>`}
        </div>
        ${
          !hasWord && isDrawer
            ? `<div style="padding:18px;border-radius:12px;background:rgba(255,255,255,0.035);border:1px solid var(--border-hairline);text-align:center;margin-bottom:10px;">
                 <div style="font-weight:700;margin-bottom:8px;">Choose Your Secret Prompt:</div>
                 <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                   ${choices.map((w) => `<button type="button" class="btn btn-primary" data-dg-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`).join('')}
                 </div>
               </div>`
            : ''
        }
        <div class="dg-layout">
          <div style="position:relative;min-width:0;">
            <div class="dg-canvas-shell">
              <div id="dg-partner-cursor" style="display:none;position:absolute;transform:translate(-50%,-50%);pointer-events:none;z-index:6;padding:2px 7px;border-radius:99px;background:rgba(12,12,18,0.85);border:1px solid var(--sakura);font-size:10.5px;font-weight:700;color:#fff;"></div>
              <canvas id="dg-canvas" width="600" height="340" style="cursor:${isDrawer && hasWord ? 'crosshair' : 'default'};"></canvas>
            </div>
            ${
              isDrawer && hasWord
                ? `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                     ${swatches.map((c) => `<button type="button" class="color-swatch" data-dg-swatch="${c}" style="background:${c};width:20px;height:20px;"></button>`).join('')}
                     <label class="color-wheel-wrap" style="width:22px;height:22px;" title="Custom color"><input id="dg-color" type="color" value="#f49ac2" /></label>
                     <input id="dg-size" type="range" min="2" max="22" value="5" style="width:60px;" title="Brush Size" />
                     <span id="dg-size-dot" style="width:6px;height:6px;border-radius:50%;background:var(--sakura);display:inline-block;"></span>
                     <button type="button" id="dg-eraser" class="btn btn-sm btn-ghost">Eraser</button>
                     <button type="button" id="dg-undo" class="btn btn-sm btn-ghost">Undo</button>
                     <button type="button" id="dg-clear" class="btn btn-sm btn-danger">Clear</button>
                     <button type="button" id="dg-send" class="btn btn-sm btn-primary" style="margin-left:auto;" title="Save snapshot onto the shared game board">Save Snapshot</button>
                   </div>`
                : `<div class="muted" style="font-size:11.5px;">${hasWord ? 'Live brushstrokes stream automatically as your partner draws.' : ''}</div>`
            }
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;min-width:0;">
            <div class="dg-guess-box">
              ${(st.guesses || [])
                .map((g, gi) => `<div class="list-row" style="padding:7px 10px;margin-bottom:5px;"><span><strong>${escapeHtml(g.by)}:</strong> ${escapeHtml(g.text)}</span><span style="display:inline-flex;align-items:center;gap:4px;">${g.hintTag ? `<span class="badge" style="font-size:10px;">${escapeHtml(g.hintTag)}</span>` : ''}${isDrawer && !g.correct ? `<button type="button" class="btn btn-sm btn-ghost" style="padding:1px 5px;font-size:11px;" data-dg-tag="${gi}:🔥 Close" title="Mark close">🔥</button><button type="button" class="btn btn-sm btn-ghost" style="padding:1px 5px;font-size:11px;" data-dg-tag="${gi}:❄️ Far" title="Mark far">❄️</button>` : ''}${g.correct ? '✅' : '❌'}</span></div>`)
                .join('') || `<div class="muted" style="text-align:center;padding:28px 10px;">${escapeHtml(people?.[otherRole(me)]?.name || 'Partner')}'s guesses will show up here.</div>`}
            </div>
            ${
              !isDrawer && hasWord && !st.solved
                ? `<form id="dg-guess-form" style="display:flex;gap:8px;">
                     <input id="dg-guess-input" class="input" placeholder="Type your guess..." />
                     <button type="submit" class="btn btn-primary">Guess</button>
                   </form>`
                : st.solved
                ? `<div class="badge accent" style="justify-content:center;padding:8px;">🎉 Solved! The word was "${escapeHtml(st.word)}"</div>`
                : ''
            }
          </div>
        </div>
      </div>
    `;

    return {
      html,
      bind: (root) => {
        bindArcadeSharedBar(root, st, 'drawguess', saveFn, opts);
        root.querySelector('#btn-dg-new').onclick = () => {
          const nextDrawer = otherRole(st.drawer);
          saveFn('drawguess', {
            drawer: nextDrawer,
            wordChoices: shuffle(DRAW_WORDS).slice(0, 3),
            word: '',
            revealedHints: 0,
            strokes: [],
            imgData: '',
            guesses: [],
            solved: false,
            scores: st.scores || { mine: 0, princess: 0 },
            dare: st.dare || ''
          });
        };

        root.querySelectorAll('[data-dg-word]').forEach((btn) => {
          btn.onclick = () => {
            const next = JSON.parse(JSON.stringify(st));
            next.word = btn.dataset.dgWord;
            saveFn('drawguess', next);
          };
        });

        root.querySelector('#btn-dg-toggle-word')?.addEventListener('click', (e) => {
          const wEl = root.querySelector('#dg-secret-word');
          if (!wEl) return;
          const hidden = wEl.dataset.hidden === '1';
          wEl.textContent = hidden ? st.word : '••••••';
          wEl.dataset.hidden = hidden ? '0' : '1';
          e.currentTarget.textContent = hidden ? 'Hide Word' : 'Show Word';
        });
        root.querySelector('#btn-dg-skip')?.addEventListener('click', () => {
          saveFn('drawguess', {
            ...st,
            wordChoices: shuffle(DRAW_WORDS).slice(0, 3),
            word: '',
            revealedHints: 0,
            strokes: [],
            imgData: '',
            guesses: [],
            solved: false
          });
        });
        root.querySelectorAll('[data-dg-tag]').forEach((b) => {
          b.onclick = () => {
            const [idxStr, tag] = b.dataset.dgTag.split(':');
            const next = JSON.parse(JSON.stringify(st));
            if (next.guesses?.[Number(idxStr)]) {
              next.guesses[Number(idxStr)].hintTag = tag;
              saveFn('drawguess', next);
            }
          };
        });
        root.querySelector('#btn-dg-hint')?.addEventListener('click', () => {
          const next = JSON.parse(JSON.stringify(st));
          next.revealedHints = (next.revealedHints || 0) + 1;
          saveFn('drawguess', next);
        });

        const canvas = root.querySelector('#dg-canvas');
        if (canvas) {
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#14111c';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          if (st.imgData) {
            const img = new Image();
            img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            img.src = st.imgData;
          }
          if (Array.isArray(st.strokes)) {
            for (const s of st.strokes) {
              ctx.beginPath();
              ctx.moveTo(s.px, s.py);
              ctx.lineTo(s.x, s.y);
              ctx.strokeStyle = s.color || '#f49ac2';
              ctx.lineWidth = s.size || 5;
              ctx.lineCap = 'round';
              ctx.stroke();
            }
          }

          if (isDrawer && hasWord) {
            let activeColor = '#f49ac2';
            let eraserOn = false;
            const dgHist = [];
            const colInp = root.querySelector('#dg-color');
            const sizeInp = root.querySelector('#dg-size');
            const sizeDot = root.querySelector('#dg-size-dot');
            const erBtn = root.querySelector('#dg-eraser');
            root.querySelectorAll('[data-dg-swatch]').forEach((sw) => {
              sw.onclick = () => {
                eraserOn = false;
                erBtn?.classList.remove('btn-primary');
                activeColor = sw.dataset.dgSwatch;
                if (colInp) colInp.value = activeColor;
              };
            });
            colInp?.addEventListener('input', (e) => { eraserOn = false; erBtn?.classList.remove('btn-primary'); activeColor = e.target.value; });
            sizeInp?.addEventListener('input', (e) => {
              const s = Math.max(4, Math.min(18, Number(e.target.value || 5)));
              if (sizeDot) { sizeDot.style.width = `${s}px`; sizeDot.style.height = `${s}px`; }
            });
            erBtn?.addEventListener('click', () => {
              eraserOn = !eraserOn;
              erBtn.classList.toggle('btn-primary', eraserOn);
            });
            root.querySelector('#dg-undo')?.addEventListener('click', () => {
              if (!dgHist.length) return;
              ctx.putImageData(dgHist.pop(), 0, 0);
            });

            let drawing = false;
            let lastPt = null;
            let lastEmit = 0;
            const pt = (e) => {
              const r = canvas.getBoundingClientRect();
              return { x: ((e.clientX - r.left) / r.width) * canvas.width, y: ((e.clientY - r.top) / r.height) * canvas.height };
            };
            canvas.onpointerdown = (e) => {
              if (dgHist.length > 20) dgHist.shift();
              dgHist.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
              drawing = true;
              lastPt = pt(e);
              canvas.setPointerCapture(e.pointerId);
            };
            canvas.onpointermove = (e) => {
              const p = pt(e);
              const now = Date.now();
              if (now - lastEmit > 35) {
                lastEmit = now;
                opts?.sendCoDrawCursor?.({ target: 'drawguess', x: p.x / canvas.width, y: p.y / canvas.height });
              }
              if (!drawing || !lastPt) return;
              const sz = Number(sizeInp?.value || 5);
              const strokeCol = eraserOn ? '#14111c' : activeColor;
              ctx.beginPath();
              ctx.moveTo(lastPt.x, lastPt.y);
              ctx.lineTo(p.x, p.y);
              ctx.strokeStyle = strokeCol;
              ctx.lineWidth = eraserOn ? sz * 2 : sz;
              ctx.lineCap = 'round';
              ctx.stroke();
              opts?.sendCoDrawStroke?.({
                target: 'drawguess',
                px: lastPt.x,
                py: lastPt.y,
                x: p.x,
                y: p.y,
                color: strokeCol,
                size: eraserOn ? sz * 2 : sz
              });
              lastPt = p;
            };
            canvas.onpointerup = () => { drawing = false; lastPt = null; };
            root.querySelector('#dg-clear').onclick = () => {
              if (dgHist.length > 20) dgHist.shift();
              dgHist.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
              ctx.fillStyle = '#14111c';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              opts?.sendCoDrawStroke?.({ target: 'drawguess', clear: true });
            };
            root.querySelector('#dg-send').onclick = () => {
              const next = JSON.parse(JSON.stringify(st));
              next.imgData = canvas.toDataURL('image/png');
              saveFn('drawguess', next);
            };
          }
        }

        const guessForm = root.querySelector('#dg-guess-form');
        if (guessForm) {
          guessForm.onsubmit = (e) => {
            e.preventDefault();
            const inp = root.querySelector('#dg-guess-input');
            const guess = inp.value.trim();
            if (!guess) return;
            const next = JSON.parse(JSON.stringify(st));
            const correct = guess.toLowerCase() === (st.word || '').toLowerCase();
            next.guesses.push({ by: people[me]?.name || me, text: guess, correct });
            if (correct) {
              next.solved = true;
              next.scores[me] += 1;
              opts?.playSfx?.('win');
              opts?.fireConfetti?.();
            }
            saveFn('drawguess', next);
          };
        }
      }
    };
  }

  // --- 5. UNO ---
  function unoCanPlay(card, top, activeColor) {
    return card.color === 'wild' || card.color === activeColor || card.value === top.value;
  }

  function unoDrawCards(next, role, count) {
    for (let i = 0; i < count; i++) {
      if (!next.deck.length && next.discard.length > 1) {
        const top = next.discard.pop();
        next.deck = shuffle(next.discard);
        next.discard = [top];
      }
      if (next.deck.length) next.hands[role].push(next.deck.pop());
    }
    next.unoCalled[role] = false;
  }

  function unoCardStyle(color) {
    return { red: '#e11d48', yellow: '#ca8a04', green: '#16a34a', blue: '#2563eb', wild: '#7c3aed' }[color] || '#475569';
  }

  function unoCardLabel(v) {
    if (v === 'skip') return '🚫';
    if (v === 'reverse') return '🔁';
    if (v === 'draw2') return '+2';
    if (v === 'wild') return '🎨';
    if (v === 'wild4') return '+4';
    return v;
  }

  function renderUno(st, me, people, saveFn, openModalFn, closeModalFn, opts) {
    const tokensOpt = opts?.tokens;
    const opp = otherRole(me);
    const myHand = st.hands?.[me] || [];
    const oppCount = (st.hands?.[opp] || []).length;
    const top = st.discard[st.discard.length - 1];
    const isMyTurn = st.turn === me && !st.winner;

    const html = `
      <div class="glass-card arcade-card">
        <div class="card-header">
          <div>
            <div class="card-title">UNO</div>
            <div class="muted">Match color or symbol — Skip &amp; +2 give extra turns!</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm" id="btn-uno-sort" title="Sort your hand by color and value">Sort Hand</button>
            <button class="btn btn-sm" id="btn-uno-reset">New Game</button>
          </div>
        </div>
        ${renderArcadeActionBar(st, 'uno')}
        ${renderPlayersStrip(people, st.winner ? '' : st.turn, `${st.hands?.mine?.length || 0} cards • ${st.scores.mine}W`, `${st.hands?.princess?.length || 0} cards • ${st.scores.princess}W`, tokensOpt)}

        <div class="arcade-status-banner">
          <div>${st.winner ? `🎉 ${escapeHtml(playerLabel(people, st.winner, tokensOpt))} Wins UNO!` : isMyTurn ? `<strong>Your Turn!</strong> — ${escapeHtml(st.log)}` : `Waiting for ${escapeHtml(playerLabel(people, opp, tokensOpt))} (${escapeHtml(st.log)})`}</div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="muted" style="font-size:11px;display:inline-flex;align-items:center;gap:3px;" title="Opponent cards">${'▮'.repeat(Math.min(7, oppCount))} ${oppCount}</span>
            ${oppCount === 1 && !st.unoCalled?.[opp] ? '<button class="btn btn-sm btn-danger" id="btn-uno-catch">Catch UNO! (+2)</button>' : ''}
            <div class="badge" style="background:${unoCardStyle(st.activeColor)};color:#fff;${top.color === 'wild' ? 'animation:tokenPulse 1.4s infinite;' : ''}">Color: ${st.activeColor.toUpperCase()}</div>
          </div>
        </div>

        <div class="uno-table" style="box-shadow:inset 0 0 42px ${unoCardStyle(st.activeColor)}38;">
          <button type="button" id="btn-uno-draw" class="uno-card-btn" ${!isMyTurn ? 'disabled' : ''} style="width:94px;height:132px;background:linear-gradient(145deg,#1e1b4b,#311042);border-color:${isMyTurn && !myHand.some((c) => unoCanPlay(c, top, st.activeColor)) ? '#fde047' : 'var(--sakura)'};${isMyTurn && !myHand.some((c) => unoCanPlay(c, top, st.activeColor)) ? 'box-shadow:0 0 22px rgba(253,224,71,0.55);' : ''}cursor:${isMyTurn ? 'pointer' : 'not-allowed'};flex-direction:column;gap:4px;">
            <span style="font-size:13px;letter-spacing:1px;">DRAW</span>
            <span style="font-size:10px;opacity:0.78;">SPACE</span>
            <span class="badge">${st.deck.length}</span>
          </button>
          <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
            <div class="uno-card-btn" style="width:94px;height:132px;background:${unoCardStyle(top.color)};border:3px solid #fff;box-shadow:0 12px 32px ${unoCardStyle(top.color)}77;">
              <div class="uno-card-oval" style="width:66px;height:94px;font-size:34px;">${unoCardLabel(top.value)}</div>
            </div>
            <span class="muted" style="font-size:11px;">Discard Top</span>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong>Your Hand (${myHand.length} cards)</strong>
          ${myHand.length <= 2 && !st.unoCalled?.[me] ? `<button id="btn-uno-shout" class="btn btn-sm btn-primary" style="animation:tokenPulse 1.2s infinite;">Call UNO!</button>` : ''}
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding-top:8px;">
          ${myHand
            .map((card, i) => {
              const playable = isMyTurn && unoCanPlay(card, top, st.activeColor);
              const overlap = myHand.length > 8 ? 'margin-left:-12px;' : '';
              return `<button type="button" class="uno-card-btn ${playable ? 'playable' : ''}" data-uno-idx="${i}" ${!playable ? 'disabled' : ''} style="${i > 0 ? overlap : ''}background:${unoCardStyle(card.color)};border-color:${playable ? '#fff' : 'rgba(255,255,255,0.28)'};cursor:${playable ? 'pointer' : 'not-allowed'};opacity:${playable || !isMyTurn ? 1 : 0.56};transform:${playable ? 'translateY(-4px)' : 'none'};">
                <span style="position:absolute;top:5px;left:7px;font-size:11px;">${unoCardLabel(card.value)}</span>
                <div class="uno-card-oval">${unoCardLabel(card.value)}</div>
                <span style="position:absolute;bottom:5px;right:7px;font-size:11px;">${unoCardLabel(card.value)}</span>
              </button>`;
            })
            .join('')}
        </div>
        ${renderWinnerOverlay(st, people, tokensOpt, `Match Score: ${st.scores.mine}–${st.scores.princess}`, 'btn-uno-rematch')}
      </div>
    `;

    return {
      html,
      bind: (root) => {
        bindArcadeSharedBar(root, st, 'uno', saveFn, opts);
        const resetUno = () => {
          const fresh = initGameState('uno');
          fresh.scores = st.scores || { mine: 0, princess: 0 };
          fresh.dare = st.dare || '';
          saveFn('uno', fresh);
        };
        root.querySelector('#btn-uno-reset').onclick = resetUno;
        root.querySelector('#btn-uno-rematch')?.addEventListener('click', resetUno);
        root.querySelector('#btn-uno-sort')?.addEventListener('click', () => {
          const order = { red: 0, yellow: 1, green: 2, blue: 3, wild: 4 };
          const next = JSON.parse(JSON.stringify(st));
          next.hands[me].sort((a, b) => (order[a.color] ?? 5) - (order[b.color] ?? 5) || String(a.value).localeCompare(String(b.value)));
          saveFn('uno', next);
        });
        root.querySelector('#btn-uno-shout')?.addEventListener('click', () => {
          const next = JSON.parse(JSON.stringify(st));
          next.unoCalled[me] = true;
          next.log = `${people[me]?.name} shouted UNO!`;
          opts?.playSfx?.('ladder');
          saveFn('uno', next);
        });
        root.querySelector('#btn-uno-catch')?.addEventListener('click', () => {
          const next = JSON.parse(JSON.stringify(st));
          unoDrawCards(next, opp, 2);
          next.log = `${people[me]?.name} caught ${people[opp]?.name} not saying UNO! +2 cards!`;
          saveFn('uno', next);
        });
        const drawBtn = root.querySelector('#btn-uno-draw');
        if (drawBtn && isMyTurn) {
          drawBtn.onclick = () => {
            opts?.playSfx?.('card');
            const next = JSON.parse(JSON.stringify(st));
            unoDrawCards(next, me, 1);
            next.turn = opp;
            next.log = `${people[me]?.name} drew a card`;
            saveFn('uno', next);
          };
        }
        if (!isMyTurn) return;
        root.querySelectorAll('[data-uno-idx]').forEach((btn) => {
          btn.onclick = () => {
            const idx = Number(btn.dataset.unoIdx);
            const card = myHand[idx];
            if (!card || !unoCanPlay(card, top, st.activeColor)) return;
            opts?.playSfx?.('card');

            const finalizePlay = (chosenColor) => {
              const next = JSON.parse(JSON.stringify(st));
              const played = next.hands[me].splice(idx, 1)[0];
              next.discard.push(played);
              next.activeColor = played.color === 'wild' ? chosenColor : played.color;

              if (next.hands[me].length === 0) {
                next.winner = me;
                next.scores[me] += 1;
                next.log = `${people[me]?.name} won!`;
                opts?.playSfx?.('win');
                opts?.fireConfetti?.();
                saveFn('uno', next);
                return;
              }

              if (played.value === 'skip' || played.value === 'reverse') {
                next.turn = me;
                next.log = `${people[me]?.name} played ${played.value} — play again!`;
              } else if (played.value === 'draw2') {
                unoDrawCards(next, opp, 2);
                next.turn = me;
                next.log = `${people[opp]?.name} drew +2!`;
              } else if (played.value === 'wild4') {
                unoDrawCards(next, opp, 4);
                next.turn = me;
                next.log = `${people[opp]?.name} drew +4 (${chosenColor})!`;
              } else {
                next.turn = opp;
                next.log = `${people[me]?.name} played ${played.color} ${played.value}`;
              }
              saveFn('uno', next);
            };

            if (card.color === 'wild') {
              openModalFn(`
                <div class="card-header"><div class="card-title">Choose Wild Color</div></div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                  ${['red', 'yellow', 'green', 'blue']
                    .map((c) => `<button class="btn" data-wild-col="${c}" style="height:64px;border-radius:14px;background:${unoCardStyle(c)};color:#fff;font-size:15px;font-weight:800;">${c.toUpperCase()}</button>`)
                    .join('')}
                </div>
              `);
              document.querySelectorAll('[data-wild-col]').forEach((cb) => {
                cb.onclick = () => {
                  const col = cb.dataset.wildCol;
                  closeModalFn();
                  finalizePlay(col);
                };
              });
            } else {
              finalizePlay(card.color);
            }
          };
        });
      }
    };
  }

  // --- 6. Snake & Ladder ---
  function buildSnakesAndLaddersSvg(map, numToXY, isEmeraldSkin) {
    const snakePalettes = [
      { body: '#fb7185', belly: '#ffe4e6' },
      { body: '#34d399', belly: '#d1fae5' },
      { body: '#c084fc', belly: '#f3e8ff' },
      { body: '#fb923c', belly: '#ffedd5' }
    ];
    let sIdx = 0;
    const ladders = [];
    const snakes = [];

    Object.entries(map).forEach(([fromStr, to]) => {
      const from = Number(fromStr);
      const a = numToXY(from);
      const b = numToXY(to);
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;

      if (to > from) {
        const off = 6.8;
        const steps = Math.max(3, Math.floor(len / 17));
        let rungs = '';
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const px = a.x + dx * t;
          const py = a.y + dy * t;
          rungs += `<line x1="${(px + nx * off).toFixed(1)}" y1="${(py + ny * off).toFixed(1)}" x2="${(px - nx * off).toFixed(1)}" y2="${(py - ny * off).toFixed(1)}" stroke="${isEmeraldSkin ? '#fef08a' : '#fde68a'}" stroke-width="2.6" stroke-linecap="round" />`;
        }
        ladders.push(`
          <g opacity="0.94" style="filter:drop-shadow(0 3px 5px rgba(0,0,0,0.65));">
            <line x1="${(a.x + nx * off).toFixed(1)}" y1="${(a.y + ny * off).toFixed(1)}" x2="${(b.x + nx * off).toFixed(1)}" y2="${(b.y + ny * off).toFixed(1)}" stroke="${isEmeraldSkin ? '#eab308' : '#f59e0b'}" stroke-width="3.6" stroke-linecap="round" />
            <line x1="${(a.x - nx * off).toFixed(1)}" y1="${(a.y - ny * off).toFixed(1)}" x2="${(b.x - nx * off).toFixed(1)}" y2="${(b.y - ny * off).toFixed(1)}" stroke="${isEmeraldSkin ? '#eab308' : '#f59e0b'}" stroke-width="3.6" stroke-linecap="round" />
            ${rungs}
          </g>
        `);
      } else {
        const pal = snakePalettes[sIdx % snakePalettes.length];
        sIdx += 1;
        const waves = Math.max(2.5, Math.min(4.5, len / 95));
        const amp = Math.min(24, Math.max(14, len * 0.085));
        const pts = [];
        const samples = 26;
        for (let i = 0; i <= samples; i++) {
          const t = i / samples;
          const wave = Math.sin(t * Math.PI * waves) * amp * Math.sin(t * Math.PI);
          const x = a.x + dx * t + nx * wave;
          const y = a.y + dy * t + ny * wave;
          pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
        }
        const dPath = pts.join(' ');
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        snakes.push(`
          <g opacity="0.95" style="filter:drop-shadow(0 4px 6px rgba(0,0,0,0.7));">
            <path d="${dPath}" fill="none" stroke="rgba(10,4,18,0.8)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
            <path d="${dPath}" fill="none" stroke="${pal.body}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
            <path d="${dPath}" fill="none" stroke="${pal.belly}" stroke-width="2.8" stroke-dasharray="3 7" stroke-linecap="round" stroke-linejoin="round" opacity="0.85" />
            <circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="3.2" fill="${pal.body}" />
            <g transform="translate(${a.x.toFixed(1)}, ${a.y.toFixed(1)}) rotate(${angle.toFixed(1)})">
              <path d="M-8 0 L-15 -3.2 M-8 0 L-15 3.2" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round" />
              <ellipse cx="0" cy="0" rx="8.5" ry="6.5" fill="${pal.body}" stroke="#120720" stroke-width="1.5" />
              <circle cx="-2.5" cy="-3.2" r="2.2" fill="#fff" />
              <circle cx="-2.5" cy="3.2" r="2.2" fill="#fff" />
              <circle cx="-3" cy="-3.2" r="1.1" fill="#0f172a" />
              <circle cx="-3" cy="3.2" r="1.1" fill="#0f172a" />
            </g>
          </g>
        `);
      }
    });

    return `${ladders.join('')}${snakes.join('')}`;
  }

  function renderSnakes(st, me, people, saveFn, opts) {
    const tokensOpt = opts?.tokens;
    const isMyTurn = st.turn === me && !st.winner;
    const isEmerald = st.skin === 'emerald';
    const mTok = tokenInfo(people, tokensOpt, 'mine');
    const pTok = tokenInfo(people, tokensOpt, 'princess');
    const cells = [];
    for (let row = 9; row >= 0; row--) {
      const cols = [];
      for (let c = 0; c < 10; c++) {
        const num = row % 2 === 0 ? row * 10 + (c + 1) : row * 10 + (10 - c);
        cols.push(num);
      }
      cells.push(...cols);
    }

    const numToXY = (n) => {
      const idx = n - 1;
      const rowFromBottom = Math.floor(idx / 10);
      const colInRow = idx % 10;
      const col = rowFromBottom % 2 === 0 ? colInRow : 9 - colInRow;
      const row = 9 - rowFromBottom;
      return { x: col * 50 + 25, y: row * 50 + 25 };
    };

    const jumpsSvg = buildSnakesAndLaddersSvg(SNAKE_LADDERS, numToXY, isEmerald);
    const ladderEntries = Object.entries(SNAKE_LADDERS).filter(([f, t]) => t > Number(f));
    const snakeEntries = Object.entries(SNAKE_LADDERS).filter(([f, t]) => t < Number(f));

    const html = `
      <div class="glass-card arcade-card">
        <div class="card-header">
          <div>
            <div class="card-title">Snake &amp; Ladder</div>
            <div class="muted">Space to roll • Exact roll hits 100 • Rolling 6 grants a bonus turn</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm" id="btn-sl-skin">${isEmerald ? 'Theme: Emerald' : 'Theme: Twilight'}</button>
            <button class="btn btn-sm" id="btn-sl-reset">New Game</button>
          </div>
        </div>

        ${renderArcadeActionBar(st, 'snakes')}
        ${renderPlayersStrip(people, st.winner ? '' : st.turn, `Tile ${st.pos.mine}/100`, `Tile ${st.pos.princess}/100`, tokensOpt)}

        <div class="snakes-layout">
          <div class="snakes-board-frame" style="${isEmerald ? 'background:linear-gradient(145deg,#134e4a,#06221c);border-color:rgba(52,211,153,0.45);' : ''}">
            <div class="snakes-board-inner" style="${isEmerald ? 'background:#071b16;' : ''}">
              <div class="snakes-grid">
                ${cells
                  .map((num) => {
                    const hasM = st.pos.mine === num;
                    const hasP = st.pos.princess === num;
                    const dest = SNAKE_LADDERS[num];
                    const cls = [
                      'snakes-cell',
                      num === 100 ? 'tile-finish' : num === 1 ? 'tile-start' : num % 3 === 0 ? 'alt-c' : num % 2 === 0 ? 'alt-a' : 'alt-b',
                      dest && dest > num ? 'has-ladder-base' : '',
                      dest && dest < num ? 'has-snake-head' : ''
                    ].join(' ');
                    const emeraldBg = isEmerald && num !== 100 && num !== 1 ? (num % 2 === 0 ? 'background:rgba(16,185,129,0.14);' : 'background:rgba(6,38,30,0.85);') : '';
                    const isLanded = st.lastMoved && st.lastMoved.to === num;
                    return `<div class="${cls}" style="${emeraldBg}${isLanded ? 'box-shadow:inset 0 0 14px #fde047;' : ''}">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span class="snakes-cell-num">${num === 100 ? '👑' : num === 1 ? '🌱' : num}</span>
                        ${dest ? `<span style="font-size:8.5px;opacity:0.85;">${dest > num ? '🪜' : '🐍'}</span>` : ''}
                      </div>
                      <div class="snakes-tokens-overlay">
                        ${hasM ? `<span class="arcade-token-chip" style="background:${mTok.color};${st.turn === 'mine' ? 'animation:tokenPulse 1.4s infinite;' : ''}">${escapeHtml(mTok.icon)}</span>` : ''}
                        ${hasP ? `<span class="arcade-token-chip" style="background:${pTok.color};${st.turn === 'princess' ? 'animation:tokenPulse 1.4s infinite;' : ''}">${escapeHtml(pTok.icon)}</span>` : ''}
                      </div>
                    </div>`;
                  })
                  .join('')}
              </div>
              <svg viewBox="0 0 500 500" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;">${jumpsSvg}</svg>
              ${st.jumpCallout ? `<div style="position:absolute;left:50%;top:14px;transform:translateX(-50%);z-index:8;padding:6px 14px;border-radius:99px;background:rgba(10,10,16,0.9);border:1px solid var(--sakura);font-weight:700;font-size:12.5px;color:#fff;">${escapeHtml(st.jumpCallout)}</div>` : ''}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="arcade-dice-box">
              ${renderDiceSvg(st.dice, 68, isMyTurn ? '#f49ac2' : '#64748b', Boolean(st.lastMoved))}
              <div style="font-weight:800;font-size:15px;text-align:center;">
                ${st.winner ? `🎉 ${escapeHtml(playerLabel(people, st.winner, tokensOpt))} Conquered 100!` : isMyTurn ? 'Your Turn — Roll or Press Space' : `Waiting for ${escapeHtml(playerLabel(people, st.turn, tokensOpt))}`}
              </div>
              <button id="btn-sl-roll" class="btn btn-primary" style="width:100%;justify-content:center;padding:11px;" ${!isMyTurn ? 'disabled' : ''}>Roll Dice (Space)</button>
            </div>

            <div class="arcade-status-banner"><span>${escapeHtml(st.log)}</span></div>

            <div style="padding:12px;border-radius:14px;background:rgba(12,12,18,0.62);border:1px solid var(--border-hairline);display:flex;flex-direction:column;gap:10px;">
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px;">
                  <span>${escapeHtml(mTok.icon)} ${escapeHtml(mTok.name)}</span><span class="tabular">${st.pos.mine}%</span>
                </div>
                <div style="height:8px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;">
                  <div style="height:100%;width:${st.pos.mine}%;background:${mTok.color};"></div>
                </div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px;">
                  <span>${escapeHtml(pTok.icon)} ${escapeHtml(pTok.name)}</span><span class="tabular">${st.pos.princess}%</span>
                </div>
                <div style="height:8px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;">
                  <div style="height:100%;width:${st.pos.princess}%;background:${pTok.color};"></div>
                </div>
              </div>
            </div>

            <div style="padding:12px;border-radius:14px;background:rgba(12,12,18,0.5);border:1px solid var(--border-hairline);font-size:11.5px;display:flex;flex-direction:column;gap:6px;">
              <div><strong style="color:#fbbf24;">🪜 Ladders:</strong> ${ladderEntries.map(([f, t]) => `${f}→${t}`).join(' • ')}</div>
              <div><strong style="color:#fb7185;">🐍 Snakes:</strong> ${snakeEntries.map(([f, t]) => `${f}→${t}`).join(' • ')}</div>
            </div>
          </div>
        </div>
        ${renderWinnerOverlay(st, people, tokensOpt, 'Reached Tile 100!', 'btn-sl-rematch')}
      </div>
    `;
    return {
      html,
      bind: (root) => {
        bindArcadeSharedBar(root, st, 'snakes', saveFn, opts);
        const resetSl = () => {
          const fresh = initGameState('snakes');
          fresh.skin = st.skin || 'twilight';
          fresh.dare = st.dare || '';
          saveFn('snakes', fresh);
        };
        root.querySelector('#btn-sl-reset').onclick = resetSl;
        root.querySelector('#btn-sl-rematch')?.addEventListener('click', resetSl);
        root.querySelector('#btn-sl-skin')?.addEventListener('click', () => {
          const next = JSON.parse(JSON.stringify(st));
          next.skin = next.skin === 'emerald' ? 'twilight' : 'emerald';
          saveFn('snakes', next);
        });
        const rollBtn = root.querySelector('#btn-sl-roll');
        if (rollBtn && isMyTurn) {
          rollBtn.onclick = () => {
            opts?.playSfx?.('dice');
            const next = JSON.parse(JSON.stringify(st));
            const roll = Math.floor(Math.random() * 6) + 1;
            next.dice = roll;
            next.jumpCallout = '';
            const from = next.pos[me];
            let pos = from + roll;
            if (pos > 100) {
              next.log = `${people[me]?.name} rolled ${roll} (need exact ${100 - from})`;
              next.lastMoved = { role: me, from, to: from };
              next.turn = otherRole(me);
            } else {
              let note = `${people[me]?.name} rolled ${roll} → ${pos}`;
              if (SNAKE_LADDERS[pos]) {
                const dest = SNAKE_LADDERS[pos];
                const isLad = dest > pos;
                note += isLad ? ` 🪜 climbed to ${dest}!` : ` 🐍 slid to ${dest}!`;
                next.jumpCallout = isLad ? `🪜 Ladder Boost! ${pos} → ${dest}` : `🐍 Slid Down! ${pos} → ${dest}`;
                opts?.playSfx?.(isLad ? 'ladder' : 'snake');
                pos = dest;
              }
              next.pos[me] = pos;
              next.lastMoved = { role: me, from, to: pos };
              next.log = note;
              if (pos === 100) {
                next.winner = me;
                opts?.playSfx?.('win');
                opts?.fireConfetti?.();
              } else if (roll !== 6) next.turn = otherRole(me);
              else next.log += ' (Bonus turn!)';
            }
            saveFn('snakes', next);
          };
        }
      }
    };
  }

  // --- 7. Ludo ---
  function ludoCanMoveToken(pos, roll) {
    if (pos === 58) return false;
    if (pos === -1) return roll === 6;
    return pos + roll <= 58;
  }

  function ludoGlobalIndex(role, relPos) {
    if (relPos < 0 || relPos > 51) return -1;
    const offset = role === 'mine' ? 0 : 26;
    return (relPos + offset) % 52;
  }

  function ludoDestCoord(role, curPos, roll) {
    const newPos = curPos === -1 ? 0 : curPos + roll;
    if (newPos <= 51) return LUDO_PATH[ludoGlobalIndex(role, newPos)];
    if (newPos <= 57) return LUDO_HOME_PATH[role][newPos - 52];
    return [7, 7];
  }

  function renderLudo(st, me, people, saveFn, opts) {
    const tokensOpt = opts?.tokens;
    const mTok = tokenInfo(people, tokensOpt, 'mine');
    const pTok = tokenInfo(people, tokensOpt, 'princess');
    const isMyTurn = st.turn === me && !st.winner;
    const movableIndices =
      isMyTurn && st.phase === 'move'
        ? st.tokens[me].map((p, idx) => (ludoCanMoveToken(p, st.dice) ? idx : -1)).filter((i) => i >= 0)
        : [];

    const cellTokens = new Map();
    for (const rKey of ['mine', 'princess']) {
      st.tokens[rKey].forEach((pos, tIdx) => {
        let rc = null;
        if (pos === -1) {
          const base = rKey === 'mine' ? [[1, 1], [1, 4], [4, 1], [4, 4]] : [[10, 10], [10, 13], [13, 10], [13, 13]];
          rc = base[tIdx];
        } else if (pos <= 51) {
          rc = LUDO_PATH[ludoGlobalIndex(rKey, pos)];
        } else if (pos <= 57) {
          rc = LUDO_HOME_PATH[rKey][pos - 52];
        } else {
          rc = rKey === 'mine' ? [7, 6] : [7, 8];
        }
        const key = `${rc[0]},${rc[1]}`;
        if (!cellTokens.has(key)) cellTokens.set(key, []);
        const destRc = rKey === me && movableIndices.includes(tIdx) ? ludoDestCoord(rKey, pos, st.dice) : null;
        cellTokens.get(key).push({ role: rKey, idx: tIdx, movable: Boolean(destRc), destKey: destRc ? `${destRc[0]},${destRc[1]}` : '' });
      });
    }

    const cellsHtml = [];
    const safeCoords = new Set(['6,1', '2,6', '1,8', '6,12', '8,13', '12,8', '13,6', '8,2']);
    const homeYardMine = new Set(['1,1', '1,4', '4,1', '4,4']);
    const homeYardPrincess = new Set(['10,10', '10,13', '13,10', '13,13']);
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        const key = `${r},${c}`;
        let bg = 'rgba(22, 14, 34, 0.8)';
        let mark = '';
        if (r < 6 && c < 6) {
          bg = homeYardMine.has(key) ? 'rgba(59, 130, 246, 0.45)' : 'rgba(30, 58, 138, 0.35)';
        } else if (r < 6 && c > 8) bg = 'rgba(202, 138, 4, 0.18)';
        else if (r > 8 && c < 6) bg = 'rgba(22, 163, 74, 0.18)';
        else if (r > 8 && c > 8) {
          bg = homeYardPrincess.has(key) ? 'rgba(244, 154, 194, 0.45)' : 'rgba(157, 23, 77, 0.35)';
        } else if (r >= 6 && r <= 8 && c >= 6 && c <= 8) {
          bg = 'rgba(18, 16, 28, 0.9)';
          if (r === 7 && c === 7) mark = '<span style="font-size:15px;">👑</span>';
          else if (r === 7 && c === 6) bg = 'rgba(59, 130, 246, 0.5)';
          else if (r === 7 && c === 8) bg = 'rgba(244, 154, 194, 0.5)';
          else if (r === 6 && c === 7) bg = 'rgba(250, 204, 21, 0.32)';
          else if (r === 8 && c === 7) bg = 'rgba(52, 211, 153, 0.32)';
        } else if (r === 7 && c >= 1 && c <= 5) bg = 'rgba(59, 130, 246, 0.4)';
        else if (r === 7 && c >= 9 && c <= 13) bg = 'rgba(244, 154, 194, 0.4)';
        else if (safeCoords.has(key)) {
          bg = 'rgba(250, 204, 21, 0.22)';
          mark = '<span style="font-size:11px;color:#fde047;">★</span>';
        }

        const isHomeYard = (r < 6 && c < 6) || (r < 6 && c > 8) || (r > 8 && c < 6) || (r > 8 && c > 8);
        const isStartPad = homeYardMine.has(key) || homeYardPrincess.has(key);
        const list = cellTokens.get(key) || [];
        const stackBadge = list.length > 1 ? `<span style="position:absolute;top:0;right:1px;font-size:8.5px;font-weight:900;background:#13091a;color:#fde047;border-radius:99px;padding:0 3px;line-height:1.2;">×${list.length}</span>` : '';
        const tokensHtml = list
          .map((t) => {
            const tk = t.role === 'mine' ? mTok : pTok;
            const ring = t.movable ? '2px solid #fde047' : '1.5px solid #fff';
            const anim = t.movable ? 'animation:tokenPulse 1.1s infinite;' : '';
            return `<button type="button" ${t.movable ? `data-ludo-tok="${t.idx}" data-ludo-dest="${t.destKey}"` : ''} style="width:19px;height:19px;border-radius:50%;background:${tk.color};border:${ring};font-size:10px;display:inline-grid;place-items:center;cursor:${t.movable ? 'pointer' : 'default'};${anim}">${escapeHtml(tk.icon)}</button>`;
          })
          .join('');

        cellsHtml.push(`<div data-ludo-cell="${key}" style="width:100%;height:100%;background:${bg};border:${isHomeYard ? 'none' : '1px solid rgba(255,255,255,0.08)'};${isStartPad ? 'border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,0.28);' : ''}display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:1px;position:relative;transition:box-shadow 0.14s;">${tokensHtml || mark}${stackBadge}</div>`);
      }
    }

    const mineDone = st.tokens.mine.filter((p) => p === 58).length;
    const princessDone = st.tokens.princess.filter((p) => p === 58).length;

    const html = `
      <div class="glass-card arcade-card">
        <div class="card-header">
          <div>
            <div class="card-title">Ludo</div>
            <div class="muted">Hover a glowing token to preview landing square • Space to roll dice</div>
          </div>
          <button class="btn btn-sm" id="btn-ludo-reset">New Game</button>
        </div>

        ${renderArcadeActionBar(st, 'ludo')}
        ${renderPlayersStrip(people, st.winner ? '' : st.turn, `${mineDone}/4 home • ${st.captures?.mine || 0} cap`, `${princessDone}/4 home • ${st.captures?.princess || 0} cap`, tokensOpt)}

        <div class="ludo-layout">
          <div class="ludo-board-grid">${cellsHtml.join('')}</div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="arcade-dice-box">
              ${renderDiceSvg(st.dice, 68, isMyTurn ? '#f49ac2' : '#64748b')}
              <div style="font-weight:800;font-size:14.5px;text-align:center;">
                ${st.winner ? `🎉 ${escapeHtml(playerLabel(people, st.winner, tokensOpt))} Wins!` : isMyTurn ? (st.phase === 'roll' ? 'Roll Dice (Space)' : 'Click a Glowing Token') : `Waiting for ${escapeHtml(playerLabel(people, st.turn, tokensOpt))}`}
              </div>
              <button id="btn-ludo-roll" class="btn btn-primary" style="width:100%;justify-content:center;padding:11px;" ${!isMyTurn || st.phase !== 'roll' ? 'disabled' : ''}>Roll Dice (Space)</button>
            </div>
            <div class="arcade-status-banner"><span>${escapeHtml(st.log)}</span></div>
          </div>
        </div>
        ${renderWinnerOverlay(st, people, tokensOpt, 'All 4 tokens reached Home!', 'btn-ludo-rematch')}
      </div>
    `;
    return {
      html,
      bind: (root) => {
        bindArcadeSharedBar(root, st, 'ludo', saveFn, opts);
        const resetLudo = () => {
          const fresh = initGameState('ludo');
          fresh.dare = st.dare || '';
          saveFn('ludo', fresh);
        };
        root.querySelector('#btn-ludo-reset').onclick = resetLudo;
        root.querySelector('#btn-ludo-rematch')?.addEventListener('click', resetLudo);

        root.querySelectorAll('[data-ludo-tok][data-ludo-dest]').forEach((tok) => {
          const destCell = root.querySelector(`[data-ludo-cell="${tok.dataset.ludoDest}"]`);
          if (!destCell) return;
          tok.addEventListener('mouseenter', () => {
            destCell.style.boxShadow = 'inset 0 0 0 2.5px #fde047, 0 0 12px #fde047';
          });
          tok.addEventListener('mouseleave', () => {
            destCell.style.boxShadow = '';
          });
        });

        const rollBtn = root.querySelector('#btn-ludo-roll');
        if (rollBtn && isMyTurn && st.phase === 'roll') {
          rollBtn.onclick = () => {
            opts?.playSfx?.('dice');
            const next = JSON.parse(JSON.stringify(st));
            const roll = Math.floor(Math.random() * 6) + 1;
            next.dice = roll;
            const anyValid = next.tokens[me].some((p) => ludoCanMoveToken(p, roll));
            if (!anyValid) {
              next.log = `${people[me]?.name} rolled ${roll} — no moves available.`;
              next.turn = otherRole(me);
              next.phase = 'roll';
            } else {
              next.phase = 'move';
              next.log = `${people[me]?.name} rolled ${roll}! Pick a token.`;
            }
            saveFn('ludo', next);
          };
        }
        root.querySelectorAll('[data-ludo-tok]').forEach((btn) => {
          btn.onclick = () => {
            const tIdx = Number(btn.dataset.ludoTok);
            const next = JSON.parse(JSON.stringify(st));
            const cur = next.tokens[me][tIdx];
            const roll = next.dice;
            if (!ludoCanMoveToken(cur, roll)) return;
            opts?.playSfx?.('drop');
            const newPos = cur === -1 ? 0 : cur + roll;
            next.tokens[me][tIdx] = newPos;

            let captured = false;
            if (newPos >= 0 && newPos <= 51) {
              const gIdx = ludoGlobalIndex(me, newPos);
              if (!LUDO_SAFE_INDICES.has(gIdx)) {
                const opp = otherRole(me);
                next.tokens[opp] = next.tokens[opp].map((op) => {
                  if (op >= 0 && op <= 51 && ludoGlobalIndex(opp, op) === gIdx) {
                    captured = true;
                    return -1;
                  }
                  return op;
                });
              }
            }
            if (captured) {
              next.captures = next.captures || { mine: 0, princess: 0 };
              next.captures[me] += 1;
              opts?.playSfx?.('snake');
            }

            if (next.tokens[me].every((p) => p === 58)) {
              next.winner = me;
              next.log = `${people[me]?.name} brought all 4 tokens home!`;
              opts?.playSfx?.('win');
              opts?.fireConfetti?.();
            } else if (roll === 6 || captured || newPos === 58) {
              next.phase = 'roll';
              next.log = `${people[me]?.name} ${captured ? 'captured a token! ' : ''}gets another roll!`;
            } else {
              next.turn = otherRole(me);
              next.phase = 'roll';
              next.log = `${people[me]?.name} moved token.`;
            }
            saveFn('ludo', next);
          };
        });
      }
    };
  }

  // --- 8. Monopoly (Illustrated 40-Tile Couple Edition + Auctions + Debt Recovery + Favors + Stats) ---
  let monoSelectedTileIdx = null;
  let monoLastRollSeqSeen = -1;
  let monoLastDeltaSeqSeen = -1;
  let monoLastKnownPos = { mine: null, princess: null };
  let monoNudgeCooldownUntil = 0;

  function monopolyGridPos(idx) {
    if (idx <= 10) return { row: 11, col: 11 - idx };
    if (idx <= 20) return { row: 11 - (idx - 10), col: 1 };
    if (idx <= 30) return { row: 1, col: 1 + (idx - 20) };
    return { row: 1 + (idx - 30), col: 11 };
  }

  function ensureMonoState(raw) {
    const base = initGameState('monopoly');
    const st = raw ? JSON.parse(JSON.stringify(raw)) : base;
    st.pos = { mine: st.pos?.mine ?? 0, princess: st.pos?.princess ?? 0 };
    st.cash = { mine: st.cash?.mine ?? 1500, princess: st.cash?.princess ?? 1500 };
    st.inJail = { mine: Boolean(st.inJail?.mine), princess: Boolean(st.inJail?.princess) };
    st.jailTurns = { mine: st.jailTurns?.mine || 0, princess: st.jailTurns?.princess || 0 };
    st.jailFreeCards = { mine: st.jailFreeCards?.mine || 0, princess: st.jailFreeCards?.princess || 0 };
    st.owned = st.owned || {};
    st.dice = Array.isArray(st.dice) && st.dice.length === 2 ? st.dice : [1, 1];
    st.rollSeq = st.rollSeq || 0;
    st.doublesCount = st.doublesCount || 0;
    st.freeParkingPot = st.freeParkingPot || 0;
    if (st.freeParkingJackpot === undefined) st.freeParkingJackpot = true;
    if (st.evenBuild === undefined) st.evenBuild = true;
    st.started = Boolean(st.started);
    st.awaitingStart = Boolean(st.awaitingStart);
    st.mode = st.mode || 'classic';
    st.boardTheme = st.boardTheme || 'emerald';
    st.namePreset = st.namePreset || 'classic';
    st.customNames = st.customNames || {};
    st.monoTokens = st.monoTokens || { mine: '', princess: '' };
    st.favors = Array.isArray(st.favors) ? st.favors : [];
    st.history = Array.isArray(st.history) && st.history.length ? st.history : [st.log || 'Welcome to 40-Tile Couple Monopoly!'];
    st.pastMatches = Array.isArray(st.pastMatches) ? st.pastMatches : [];
    st.stats = {
      turns: st.stats?.turns || 0,
      biggestRent: st.stats?.biggestRent || { amount: 0, by: '', tile: '' },
      jailCount: { mine: st.stats?.jailCount?.mine || 0, princess: st.stats?.jailCount?.princess || 0 },
      jackpots: { mine: st.stats?.jackpots?.mine || 0, princess: st.stats?.jackpots?.princess || 0 },
      housesBuilt: { mine: st.stats?.housesBuilt?.mine || 0, princess: st.stats?.housesBuilt?.princess || 0 }
    };
    return st;
  }

  function monoPushLog(st, msg) {
    st.log = msg;
    st.history = Array.isArray(st.history) ? [msg, ...st.history].slice(0, 6) : [msg];
  }

  function monoSetDelta(st, text, color, role, tileIdx, big = false) {
    const prevSeq = st.lastDelta?.seq || 0;
    st.lastDelta = { text, color, role, tileIdx, big: Boolean(big), seq: prevSeq + 1 };
  }

  function monopolyOwnsGroup(st, role, group) {
    const idxs = MONOPOLY_GROUPS[group] || [];
    return idxs.length > 0 && idxs.every((i) => st.owned[i]?.owner === role && !st.owned[i]?.mortgaged);
  }

  function monoGroupHasHouses(st, group) {
    const idxs = MONOPOLY_GROUPS[group] || [];
    return idxs.some((i) => (st.owned[i]?.houses || 0) > 0);
  }

  function monoCanBuildOn(st, role, idx) {
    const t = MONOPOLY_TILES[idx];
    const info = st.owned[idx];
    if (!t || t.type !== 'prop' || !info || info.owner !== role || info.mortgaged) return false;
    if (!monopolyOwnsGroup(st, role, t.group)) return false;
    const h = info.houses || 0;
    if (h >= 5) return false;
    if (st.cash[role] < t.houseCost) return false;
    if (st.evenBuild !== false) {
      const minH = Math.min(...MONOPOLY_GROUPS[t.group].map((i) => st.owned[i]?.houses || 0));
      if (h > minH) return false;
    }
    return true;
  }

  function monoCanSellOn(st, role, idx) {
    const t = MONOPOLY_TILES[idx];
    const info = st.owned[idx];
    if (!t || t.type !== 'prop' || !info || info.owner !== role) return false;
    const h = info.houses || 0;
    if (h <= 0) return false;
    if (st.evenBuild !== false) {
      const maxH = Math.max(...MONOPOLY_GROUPS[t.group].map((i) => st.owned[i]?.houses || 0));
      if (h < maxH) return false;
    }
    return true;
  }

  function monoCanMortgageOn(st, role, idx) {
    const t = MONOPOLY_TILES[idx];
    const info = st.owned[idx];
    if (!t || !info || info.owner !== role || info.mortgaged) return false;
    if (t.type === 'prop' && monoGroupHasHouses(st, t.group)) return false;
    return !info.houses;
  }

  function monoComputeNetWorth(st, role) {
    let total = st.cash[role] || 0;
    for (const [idxStr, info] of Object.entries(st.owned || {})) {
      if (info.owner !== role) continue;
      const t = MONOPOLY_TILES[Number(idxStr)];
      if (!t) continue;
      total += info.mortgaged ? Math.round((t.price || 0) * 0.5) : (t.price || 0);
      total += (info.houses || 0) * (t.houseCost || 0);
    }
    return total;
  }

  function monoClosestSetHint(st, role) {
    let best = null;
    for (const [grp, idxs] of Object.entries(MONOPOLY_GROUPS)) {
      const ownedByMe = idxs.filter((i) => st.owned[i]?.owner === role);
      const ownedByOpp = idxs.filter((i) => st.owned[i]?.owner === otherRole(role));
      if (ownedByMe.length === 0 || ownedByMe.length === idxs.length) continue;
      const remaining = idxs.filter((i) => st.owned[i]?.owner !== role);
      const score = ownedByMe.length / idxs.length + (ownedByOpp.length === 0 ? 0.25 : 0);
      if (!best || score > best.score) {
        best = { grp, color: GROUP_COLORS[grp], owned: ownedByMe.length, total: idxs.length, remaining, oppBlocking: ownedByOpp.length > 0, score };
      }
    }
    return best;
  }

  function monoEstimatedRent(st, idx, diceSum = 7) {
    const t = MONOPOLY_TILES[idx];
    const own = st.owned[idx];
    if (!t || !own || own.mortgaged) return 0;
    if (t.type === 'prop') {
      const h = own.houses || 0;
      let r = t.rent[h];
      if (h === 0 && monopolyOwnsGroup(st, own.owner, t.group)) r *= 2;
      return r;
    }
    if (t.type === 'rail') {
      const rrCount = [5, 15, 25, 35].filter((i) => st.owned[i]?.owner === own.owner && !st.owned[i]?.mortgaged).length;
      return 25 * Math.pow(2, Math.max(0, rrCount - 1));
    }
    if (t.type === 'util') {
      const uCount = [12, 28].filter((i) => st.owned[i]?.owner === own.owner && !st.owned[i]?.mortgaged).length;
      return diceSum * (uCount === 2 ? 10 : 4);
    }
    return 0;
  }

  function monoHasLiquidatableAssets(st, role) {
    for (const [idxStr, info] of Object.entries(st.owned || {})) {
      if (info.owner !== role) continue;
      if ((info.houses || 0) > 0) return true;
      if (!info.mortgaged) return true;
    }
    return false;
  }

  function monoMaxRecoverableCash(st, role) {
    let extra = 0;
    for (const [idxStr, info] of Object.entries(st.owned || {})) {
      if (info.owner !== role) continue;
      const t = MONOPOLY_TILES[Number(idxStr)];
      if (!t) continue;
      if ((info.houses || 0) > 0) extra += info.houses * Math.floor((t.houseCost || 0) * 0.5);
      if (!info.mortgaged) extra += Math.round((t.price || 100) * 0.5);
    }
    return extra;
  }

  function monoArchiveMatch(st, winner) {
    const summary = {
      at: new Date().toISOString(),
      winner,
      mode: st.mode || 'classic',
      mineNW: monoComputeNetWorth(st, 'mine'),
      prinNW: monoComputeNetWorth(st, 'princess'),
      turns: st.stats?.turns || 0,
      biggestRent: st.stats?.biggestRent?.amount || 0
    };
    st.pastMatches = [summary, ...(st.pastMatches || [])].slice(0, 10);
  }

  function monoDeclareBankruptcy(st, loser, creditor, people, opts) {
    const win = otherRole(loser);
    if (creditor && creditor !== loser) {
      for (const info of Object.values(st.owned || {})) {
        if (info.owner === loser) info.owner = creditor;
      }
      st.jailFreeCards[creditor] = (st.jailFreeCards[creditor] || 0) + (st.jailFreeCards[loser] || 0);
      st.jailFreeCards[loser] = 0;
    }
    st.cash[loser] = 0;
    st.debt = null;
    st.auction = null;
    st.favorOffer = null;
    st.winner = win;
    monoArchiveMatch(st, win);
    monoPushLog(st, `${people[loser]?.name || loser} declared bankruptcy — ${people[win]?.name || win} wins!`);
    opts?.playSfx?.('win');
    opts?.fireConfetti?.();
  }

  function monoCheckDebt(st, role, owedTo, reason, tileIdx, people, opts) {
    if (st.cash[role] >= 0) {
      if (st.debt?.owedBy === role) {
        st.debt = null;
        st.phase = 'action';
        monoPushLog(st, `${people[role]?.name || role} cleared their debt and stays in the game!`);
      }
      return;
    }
    const maxRec = monoMaxRecoverableCash(st, role);
    if (!monoHasLiquidatableAssets(st, role) || (st.cash[role] + maxRec < 0 && !owedTo)) {
      monoDeclareBankruptcy(st, role, owedTo || otherRole(role), people, opts);
      return;
    }
    st.phase = 'debt';
    st.debt = { owedBy: role, owedTo: owedTo || null, reason: reason || 'Payment due', tileIdx: tileIdx ?? st.pos[role] };
  }

  function monoBuildHousePips(houses) {
    if (!houses) return '';
    if (houses === 5) return '<span class="mono-pip-hotel" title="Hotel">H</span>';
    return `<span class="mono-pips-row">${'<span class="mono-pip-house"></span>'.repeat(houses)}</span>`;
  }

  function monoPlayerToken(people, tokensOpt, st, role) {
    const base = tokenInfo(people, tokensOpt, role);
    const custom = st?.monoTokens?.[role];
    return custom ? { ...base, icon: custom } : base;
  }

  function buildMonopolyDeedHtml(tile, st, me, people, tokensOpt, includeActions = false) {
    if (!tile) return '';
    const own = st.owned[tile.idx];
    const tName = monoTileName(tile, st);
    const mTok = monoPlayerToken(people, tokensOpt, st, own?.owner || 'mine');
    const isFull = own && tile.type === 'prop' && monopolyOwnsGroup(st, own.owner, tile.group);
    const ownerText = own
      ? `${own.mortgaged ? 'MORTGAGED • ' : ''}${mTok.icon} ${people?.[own.owner]?.name || own.owner}${isFull ? ' ★ Full Set' : ''}`
      : tile.price
      ? `Unowned • Buy for $${tile.price} • Mortgage $${Math.round(tile.price * 0.5)}`
      : tile.type === 'tax'
      ? `Tax Due: $${tile.amount}${st.freeParkingJackpot !== false ? ' (goes to Free Parking pot!)' : ''}`
      : tile.type === 'free'
      ? (st.freeParkingJackpot !== false ? `Jackpot Pot: $${st.freeParkingPot || 0}` : 'Safe Rest Space')
      : tile.type === 'go'
      ? 'Collect $200 every time you pass GO'
      : 'Special Board Space';

    let rentTableHtml = '';
    if (tile.type === 'prop') {
      const h = own?.houses || 0;
      const rows = [
        ['Base', `$${tile.rent[0]}`, own && h === 0 && !isFull],
        ['1 House', `$${tile.rent[1]}`, h === 1],
        ['2 Houses', `$${tile.rent[2]}`, h === 2],
        ['3 Houses', `$${tile.rent[3]}`, h === 3],
        ['4 Houses', `$${tile.rent[4]}`, h === 4],
        ['Hotel', `$${tile.rent[5]}`, h === 5]
      ];
      rentTableHtml = `
        <div class="mono-deed-rows">
          <div style="font-size:9.5px;text-transform:uppercase;letter-spacing:0.06em;color:rgba(235,232,228,0.52);margin-bottom:2px;grid-column:1 / -1;">Rent Schedule</div>
          ${rows.map(([lbl, val, active]) => `<div class="mono-deed-row ${active ? 'active' : ''}"><span>${lbl}</span><strong class="tabular">${val}</strong></div>`).join('')}
          <div class="mono-deed-row" style="grid-column:1 / -1;margin-top:3px;padding-top:4px;border-top:1px solid rgba(255,255,255,0.1);"><span>Mortgage Value</span><strong class="tabular">$${Math.round(tile.price * 0.5)}</strong></div>
        </div>
      `;
    } else if (tile.type === 'rail') {
      rentTableHtml = `<div class="mono-deed-rows"><div class="mono-deed-row"><span>1 Railroad</span><strong>$25</strong></div><div class="mono-deed-row"><span>2 Railroads</span><strong>$50</strong></div><div class="mono-deed-row"><span>3 Railroads</span><strong>$100</strong></div><div class="mono-deed-row"><span>4 Railroads</span><strong>$200</strong></div><div class="mono-deed-row" style="border-top:1px solid rgba(255,255,255,0.1);padding-top:4px;"><span>Mortgage</span><strong>$100</strong></div></div>`;
    } else if (tile.type === 'util') {
      rentTableHtml = `<div class="mono-deed-rows"><div class="mono-deed-row"><span>1 owned</span><strong>4× dice</strong></div><div class="mono-deed-row"><span>Both owned</span><strong>10× dice</strong></div><div class="mono-deed-row" style="border-top:1px solid rgba(255,255,255,0.1);padding-top:4px;"><span>Mortgage</span><strong>$75</strong></div></div>`;
    } else {
      rentTableHtml = `<div class="mono-deed-rows"><div class="muted">${escapeHtml(ownerText)}</div></div>`;
    }

    let actionHtml = '';
    if (includeActions && own && own.owner === me && !st.winner && !st.auction) {
      const canB = monoCanBuildOn(st, me, tile.idx);
      const canS = monoCanSellOn(st, me, tile.idx);
      const canM = monoCanMortgageOn(st, me, tile.idx);
      const mVal = Math.round((tile.price || 100) * 0.5);
      const redeemCost = Math.round(mVal * 1.1);
      actionHtml = `
        <div style="display:flex;gap:5px;flex-wrap:wrap;padding:0 12px 10px;">
          ${tile.type === 'prop' && canB ? `<button type="button" class="btn btn-sm mono-btn-primary" data-deed-build="${tile.idx}" style="flex:1;font-size:10.5px;">+House $${tile.houseCost}</button>` : ''}
          ${tile.type === 'prop' && (own.houses || 0) > 0 && canS ? `<button type="button" class="btn btn-sm mono-btn-muted" data-deed-sell="${tile.idx}" style="flex:1;font-size:10.5px;">-House +$${Math.floor(tile.houseCost * 0.5)}</button>` : ''}
          ${own.mortgaged
            ? `<button type="button" class="btn btn-sm mono-btn-muted" data-deed-mort="${tile.idx}" ${st.cash[me] >= redeemCost ? '' : 'disabled'} style="width:100%;font-size:10.5px;">Redeem -$${redeemCost}</button>`
            : `<button type="button" class="btn btn-sm mono-btn-muted" data-deed-mort="${tile.idx}" ${canM ? '' : 'disabled'} style="width:100%;font-size:10.5px;">Mortgage +$${mVal}</button>`}
        </div>
      `;
    }

    return `
      <div class="mono-deed-card-inner">
        <div class="mono-deed-head" style="background:${tile.color};color:#f8f5ef;">
          <strong style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(tName)}</strong>
          <button type="button" id="btn-mono-deed-close" style="background:none;border:none;color:rgba(255,255,255,0.85);cursor:pointer;font-size:12px;padding:0 2px;" title="Close">✕</button>
        </div>
        ${own?.houses ? `<div style="padding:4px 12px 0;">${monoBuildHousePips(own.houses)}</div>` : ''}
        ${rentTableHtml}
        ${actionHtml}
      </div>
    `;
  }

  function monoResolveTileLanding(next, me, sum, people, opts, doubleRent = false) {
    const pos = next.pos[me];
    const tile = MONOPOLY_TILES[pos];
    const tName = monoTileName(tile, next);
    let logSuffix = '';
    let drawnCard = null;
    next.lastRent = null;

    if (tile.type === 'gotojail') {
      next.pos[me] = 10;
      next.lastMoved = 10;
      next.inJail[me] = true;
      next.jailTurns[me] = 0;
      next.doublesCount = 0;
      if (next.stats?.jailCount) next.stats.jailCount[me]++;
      opts?.playSfx?.('snake');
      monoSetDelta(next, 'Sent to Jail!', '#fb7185', me, 10);
      return { logSuffix: ' → Sent to Jail!', drawnCard };
    }

    if (tile.type === 'free') {
      const pot = next.freeParkingPot || 0;
      if (next.freeParkingJackpot !== false && pot > 0) {
        next.cash[me] += pot;
        next.freeParkingPot = 0;
        if (next.stats?.jackpots) next.stats.jackpots[me]++;
        opts?.playSfx?.('win');
        opts?.fireConfetti?.();
        monoSetDelta(next, `JACKPOT +$${pot}!`, '#fde047', me, pos, true);
        return { logSuffix: ` — Free Parking JACKPOT +$${pot}!`, drawnCard };
      }
      return { logSuffix: ' — Free Parking rest.', drawnCard };
    }

    if (tile.type === 'tax') {
      next.cash[me] -= tile.amount;
      if (next.freeParkingJackpot !== false) next.freeParkingPot = (next.freeParkingPot || 0) + tile.amount;
      opts?.playSfx?.('snake');
      monoSetDelta(next, `-$${tile.amount} Tax`, '#fbbf24', me, pos);
      monoCheckDebt(next, me, null, `${tName} ($${tile.amount})`, pos, people, opts);
      return { logSuffix: ` (Paid $${tile.amount} tax${next.freeParkingJackpot !== false ? ' to pot' : ''})`, drawnCard };
    }

    if (tile.type === 'chance' || tile.type === 'chest') {
      const isChance = tile.type === 'chance';
      const deck = isChance ? CHANCE_CARDS : CHEST_CARDS;
      const card = deck[Math.floor(Math.random() * deck.length)];
      const cardTitle = isChance ? '❓ Chance Card' : '💰 Community Chest';
      const cardColor = isChance ? '#ea580c' : '#0284c7';
      delete next._goCollected;
      const res = card.fn(next, me) || {};
      drawnCard = { title: cardTitle, text: card.text, color: cardColor };
      logSuffix = ` — ${isChance ? 'Chance' : 'Chest'}: ${card.text}`;
      if (next._goCollected) {
        delete next._goCollected;
        logSuffix += ' (+$200 GO!)';
        opts?.playSfx?.('ladder');
      }
      if (res.delta) {
        monoSetDelta(next, res.delta > 0 ? `+$${res.delta}` : `-$${Math.abs(res.delta)}`, res.delta > 0 ? '#6ee7b7' : '#fb7185', me, next.pos[me], Math.abs(res.delta) >= 200);
      } else if (res.note) {
        monoSetDelta(next, res.note, '#fde047', me, next.pos[me]);
      }
      if (res.landed) {
        const sub = monoResolveTileLanding(next, me, sum, people, opts, Boolean(res.doubleRent));
        logSuffix += ` → ${monoTileName(MONOPOLY_TILES[next.pos[me]], next)}${sub.logSuffix}`;
      } else if (next.cash[me] < 0) {
        monoCheckDebt(next, me, res.owedTo || null, card.text, next.pos[me], people, opts);
      }
      return { logSuffix, drawnCard };
    }

    if ((tile.type === 'prop' || tile.type === 'rail' || tile.type === 'util') && next.owned[pos]) {
      const own = next.owned[pos];
      if (own.owner !== me && !own.mortgaged) {
        let rent = monoEstimatedRent(next, pos, sum);
        if (doubleRent && tile.type === 'rail') rent *= 2;
        next.cash[me] -= rent;
        next.cash[own.owner] += rent;
        next.lastRent = { amount: rent, from: me, to: own.owner, tileIdx: pos, tileName: tName, refunded: false };
        if (rent > (next.stats?.biggestRent?.amount || 0)) {
          next.stats.biggestRent = { amount: rent, by: people[own.owner]?.name || own.owner, tile: tName };
        }
        const isBig = rent >= 300;
        opts?.playSfx?.(isBig ? 'snake' : 'card');
        monoSetDelta(next, `-$${rent} Rent!`, '#fb7185', me, pos, isBig);
        monoCheckDebt(next, me, own.owner, `$${rent} rent on ${tName}`, pos, people, opts);
        return { logSuffix: ` (Paid $${rent}${doubleRent ? ' 2×' : ''} rent to ${people[own.owner]?.name || own.owner})`, drawnCard };
      }
    }

    return { logSuffix, drawnCard };
  }

  function monoRunPawnHop(root, role, fromPos, toPos, tokenObj) {
    if (fromPos === null || fromPos === undefined || fromPos === toPos) return;
    const dist = (toPos - fromPos + 40) % 40;
    if (dist <= 0 || dist > 14) return;
    let step = 1;
    const timer = setInterval(() => {
      if (!root.isConnected) { clearInterval(timer); return; }
      const idx = (fromPos + step) % 40;
      root.querySelectorAll(`.mono-hop-ghost-${role}`).forEach((n) => n.remove());
      const tileEl = root.querySelector(`[data-mono-tile="${idx}"]`);
      if (tileEl && step < dist) {
        const ghost = document.createElement('span');
        ghost.className = `mono-hop-ghost mono-hop-ghost-${role}`;
        ghost.style.background = tokenObj.color;
        ghost.textContent = tokenObj.icon;
        tileEl.appendChild(ghost);
      }
      step++;
      if (step >= dist) {
        clearInterval(timer);
        root.querySelectorAll(`.mono-hop-ghost-${role}`).forEach((n) => n.remove());
      }
    }, 55);
  }

  function renderMonopoly(rawSt, me, people, saveFn, openModalFn, closeModalFn, opts) {
    const st = ensureMonoState(rawSt);
    const tokensOpt = opts?.tokens;
    const mTok = monoPlayerToken(people, tokensOpt, st, 'mine');
    const pTok = monoPlayerToken(people, tokensOpt, st, 'princess');
    const opp = otherRole(me);
    const isMyTurn = st.turn === me && !st.winner;
    const myPos = st.pos[me];
    const curTile = MONOPOLY_TILES[myPos];
    const ownEntry = st.owned[myPos];
    const isUnownedBuyable =
      isMyTurn &&
      st.phase === 'action' &&
      !st.auction &&
      !st.debt &&
      (curTile.type === 'prop' || curTile.type === 'rail' || curTile.type === 'util') &&
      !ownEntry;
    const canBuy = isUnownedBuyable && st.cash[me] >= curTile.price;
    const canAuction = isUnownedBuyable;

    // Trigger dice tumble & delta banner only ONCE per new seq
    const shouldTumbleDice = st.rollSeq > 0 && st.rollSeq !== monoLastRollSeqSeen;
    const activeDelta = st.lastDelta && st.lastDelta.seq !== monoLastDeltaSeqSeen ? st.lastDelta : null;
    const shouldShake = Boolean(activeDelta?.big && activeDelta.text.includes('Rent'));

    const prevPosMine = monoLastKnownPos.mine;
    const prevPosPrin = monoLastKnownPos.princess;
    monoLastRollSeqSeen = st.rollSeq;
    if (st.lastDelta) monoLastDeltaSeqSeen = st.lastDelta.seq;
    monoLastKnownPos = { mine: st.pos.mine, princess: st.pos.princess };

    const myNetWorth = monoComputeNetWorth(st, 'mine');
    const prNetWorth = monoComputeNetWorth(st, 'princess');

    // Danger radar: opponent-owned tiles 2..12 ahead of me with meaningful rent
    const dangerSet = new Set();
    if (!st.winner) {
      for (let d = 2; d <= 12; d++) {
        const idx = (st.pos[me] + d) % 40;
        const own = st.owned[idx];
        if (own && own.owner === opp && !own.mortgaged) {
          const est = monoEstimatedRent(st, idx, 7);
          if (est >= Math.max(120, Math.round(Math.max(100, st.cash[me]) * 0.35))) {
            dangerSet.add(idx);
          }
        }
      }
    }

    const myOwnedList = Object.entries(st.owned)
      .filter(([, v]) => v.owner === me)
      .map(([k, v]) => ({ idx: Number(k), tile: MONOPOLY_TILES[Number(k)], info: v }));

    const buildableTiles = myOwnedList.filter((x) => monoCanBuildOn(st, me, x.idx));
    const sellableTiles = myOwnedList.filter((x) => monoCanSellOn(st, me, x.idx));
    const closestSet = monoClosestSetHint(st, me);

    const isPreGame = Boolean(st.awaitingStart) || (!st.started && (st.stats?.turns || 0) === 0 && Object.keys(st.owned || {}).length === 0);
    const inspectIdx = monoSelectedTileIdx !== null && MONOPOLY_TILES[monoSelectedTileIdx] ? monoSelectedTileIdx : null;
    const inspectTile = inspectIdx !== null ? MONOPOLY_TILES[inspectIdx] : null;

    const tilesHtml = MONOPOLY_TILES.map((t) => {
      const { row, col } = monopolyGridPos(t.idx);
      const ownerInfo = st.owned[t.idx];
      const ownerColor = ownerInfo ? (ownerInfo.owner === 'mine' ? '#6d94ba' : '#be879a') : 'transparent';
      const isFullSet = ownerInfo && t.type === 'prop' && monopolyOwnsGroup(st, ownerInfo.owner, t.group);
      const hasM = st.pos.mine === t.idx;
      const hasP = st.pos.princess === t.idx;
      const isCorner = t.idx % 10 === 0;
      const isDanger = dangerSet.has(t.idx);
      const fullLabel = monoTileName(t, st);
      const shortName = fullLabel.replace('Community Chest', 'Chest').replace(' Avenue', '').replace(' Ave', '').replace(' Railroad', ' RR');
      const footPrice = ownerInfo?.houses
        ? monoBuildHousePips(ownerInfo.houses)
        : t.type === 'free' && st.freeParkingJackpot !== false && (st.freeParkingPot || 0) > 0
        ? `<span style="color:#d7b777;">$${st.freeParkingPot}</span>`
        : t.price
        ? `<span style="color:#cfc5b0;">$${t.price}</span>`
        : '';
      return `
        <div class="mono-tile ${isCorner ? 'corner-tile' : ''} ${hasM || hasP ? 'current-focus' : ''} ${isDanger ? 'mono-danger' : ''} ${inspectIdx === t.idx ? 'mono-selected' : ''}" data-mono-tile="${t.idx}" title="${escapeHtml(fullLabel)}${t.price ? ' ($' + t.price + ')' : ''}${isDanger ? ' • High Rent Ahead!' : ''}" style="grid-row:${row};grid-column:${col};${ownerInfo ? `background:linear-gradient(180deg, ${ownerColor}22, rgba(15,24,22,0.94) 65%);` : ''}${ownerInfo?.mortgaged ? 'opacity:0.55;' : ''}">
          <div class="mono-strip" style="background:${t.color};">${isFullSet ? '<span class="mono-full-crown" title="Full Color Set">★</span>' : ''}</div>
          <div class="mono-tile-art">${getMonopolyTileArt(t, isCorner ? 22 : 16)}</div>
          <div class="mono-tile-name">${escapeHtml(shortName)}</div>
          <div class="mono-tile-foot">
            <span style="display:flex;gap:1px;">
              ${hasM ? `<span class="mono-pawn" style="background:#5b82ab;">${escapeHtml(mTok.icon)}</span>` : ''}
              ${hasP ? `<span class="mono-pawn" style="background:#b57d90;">${escapeHtml(pTok.icon)}</span>` : ''}
            </span>
            <span>${footPrice}</span>
          </div>
          ${ownerInfo ? `<div style="position:absolute;inset:0;border:1.5px solid ${ownerColor};pointer-events:none;border-radius:3px;"></div>` : ''}
        </div>
      `;
    }).join('');

    const ownListHtml = (role) =>
      Object.entries(st.owned)
        .filter(([, v]) => v.owner === role)
        .map(([idxStr, info]) => {
          const t = MONOPOLY_TILES[Number(idxStr)];
          return `<button type="button" class="mono-own-chip" data-mono-tile="${t.idx}" style="border-left:3px solid ${t.color};${info.mortgaged ? 'opacity:0.5;text-decoration:line-through;' : ''}">${escapeHtml(monoTileName(t, st))}${info.houses ? (info.houses === 5 ? ' 🏨' : ` ${info.houses}🏠`) : ''}</button>`;
        });

    const colorRadarHtml = Object.entries(MONOPOLY_GROUPS)
      .map(([grp, idxs]) => {
        const ownedN = idxs.filter((i) => Boolean(st.owned[i])).length;
        const full = idxs.every((i) => st.owned[i]?.owner === 'mine') || idxs.every((i) => st.owned[i]?.owner === 'princess');
        return `<div title="${grp}: ${ownedN}/${idxs.length}" style="display:inline-flex;align-items:center;gap:4px;">
          <span style="width:9px;height:9px;border-radius:50%;background:${GROUP_COLORS[grp]};${full ? 'box-shadow:0 0 0 2px rgba(255,255,255,0.45);' : ''}"></span>
          <span style="font-size:10px;color:rgba(235,232,228,0.72);" class="tabular">${ownedN}/${idxs.length}</span>
        </div>`;
      })
      .join('');

    const tradeOffer = st.tradeOffer;
    const tradeBannerHtml = tradeOffer
      ? `<div class="arcade-status-banner" style="border-color:var(--sakura);margin-bottom:10px;">
           <span>🤝 <strong>${escapeHtml(people?.[tradeOffer.from]?.name || tradeOffer.from)}</strong> offers [${tradeOffer.offerTiles.map((i) => monoTileName(MONOPOLY_TILES[i], st)).join(', ') || 'No tiles'}${tradeOffer.offerCash ? ` + $${tradeOffer.offerCash}` : ''}${tradeOffer.offerJailFree ? ` + ${tradeOffer.offerJailFree} Jail-Free` : ''}] for [${tradeOffer.wantTiles.map((i) => monoTileName(MONOPOLY_TILES[i], st)).join(', ') || 'No tiles'}${tradeOffer.wantCash ? ` + $${tradeOffer.wantCash}` : ''}${tradeOffer.wantJailFree ? ` + ${tradeOffer.wantJailFree} Jail-Free` : ''}]</span>
           <div style="display:flex;gap:6px;">
             ${tradeOffer.from !== me ? `<button id="btn-mono-trade-accept" class="btn btn-sm btn-primary">Accept</button>` : ''}
             <button id="btn-mono-trade-decline" class="btn btn-sm btn-danger">${tradeOffer.from === me ? 'Cancel' : 'Decline'}</button>
           </div>
         </div>`
      : '';

    const favorOffer = st.favorOffer;
    const favorBannerHtml = favorOffer
      ? `<div class="arcade-status-banner" style="border-color:#fde047;margin-bottom:10px;">
           <span>💝 <strong>${escapeHtml(people?.[favorOffer.from]?.name || favorOffer.from)}</strong> offers a Favor instead of $${favorOffer.amount} rent: <em>"${escapeHtml(favorOffer.text)}"</em></span>
           <div style="display:flex;gap:6px;">
             ${favorOffer.to === me ? `<button id="btn-mono-favor-accept" class="btn btn-sm btn-primary">Waive Rent</button>` : ''}
             <button id="btn-mono-favor-decline" class="btn btn-sm btn-danger">${favorOffer.from === me ? 'Cancel' : 'Decline'}</button>
           </div>
         </div>`
      : '';

    const canOfferFavor =
      !st.winner &&
      !st.favorOffer &&
      ((st.debt?.owedBy === me && st.debt.owedTo === opp) ||
        (st.lastRent && st.lastRent.from === me && st.lastRent.to === opp && !st.lastRent.refunded && isMyTurn));

    // Auction center panel
    const auc = st.auction;
    let auctionHtml = '';
    if (auc) {
      const aTile = MONOPOLY_TILES[auc.tileIdx];
      const isMyBid = auc.activeBidder === me;
      auctionHtml = `
        <div class="mono-event-card mono-auction-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong style="color:#fde047;">🔨 LIVE AUCTION: ${escapeHtml(monoTileName(aTile, st))}</strong>
            <span class="badge tabular">$${auc.currentBid}</span>
          </div>
          <div class="muted" style="font-size:11.5px;">
            Highest: <strong>${auc.highestBidder ? escapeHtml(people[auc.highestBidder]?.name || auc.highestBidder) : 'None yet'}</strong> •
            Turn: <strong>${isMyBid ? 'YOUR BID' : escapeHtml(people[auc.activeBidder]?.name || auc.activeBidder)}</strong>
          </div>
          ${isMyBid ? `
            <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="btn btn-sm btn-primary" data-auc-add="10" ${st.cash[me] >= auc.currentBid + 10 ? '' : 'disabled'}>+$10</button>
              <button type="button" class="btn btn-sm btn-primary" data-auc-add="25" ${st.cash[me] >= auc.currentBid + 25 ? '' : 'disabled'}>+$25</button>
              <button type="button" class="btn btn-sm btn-primary" data-auc-add="50" ${st.cash[me] >= auc.currentBid + 50 ? '' : 'disabled'}>+$50</button>
              <button type="button" class="btn btn-sm btn-danger" id="btn-auc-pass">Pass</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    // Debt recovery center panel
    let debtHtml = '';
    if (st.phase === 'debt' && st.debt) {
      const isDebtor = st.debt.owedBy === me;
      const needed = Math.abs(Math.min(0, st.cash[st.debt.owedBy]));
      debtHtml = `
        <div class="mono-event-card mono-debt-card">
          <div style="font-weight:800;color:#fb7185;">⚠️ Raise Funds — Short $${needed}!</div>
          <div class="muted" style="font-size:11.5px;">${escapeHtml(st.debt.reason)}. Sell houses or mortgage properties to stay in the game.</div>
          ${isDebtor ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
              ${canOfferFavor ? `<button type="button" class="btn btn-sm" id="btn-mono-favor-debt">Offer Favor IOU</button>` : ''}
              <button type="button" class="btn btn-sm btn-danger" id="btn-mono-bankrupt">Declare Bankruptcy</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    const themeClass = st.boardTheme === 'sakura' ? 'mono-theme-sakura' : st.boardTheme === 'velvet' ? 'mono-theme-velvet' : 'mono-theme-emerald';
    const nextThemeLabel = st.boardTheme === 'emerald' ? 'Emerald' : st.boardTheme === 'sakura' ? 'Sakura' : 'Velvet';
    const canShowNudge = !st.winner && getTurnOwner('monopoly', st) === opp;
    const nudgeCooling = Date.now() < monoNudgeCooldownUntil;

    const victoryStatsHtml = st.winner
      ? `Final NW: $${myNetWorth} vs $${prNetWorth} • ${st.stats.turns} turns • Big Rent: $${st.stats.biggestRent.amount}${st.stats.biggestRent.tile ? ` (${st.stats.biggestRent.tile})` : ''} • Houses: ${st.stats.housesBuilt.mine}/${st.stats.housesBuilt.princess} • Jail: ${st.stats.jailCount.mine}/${st.stats.jailCount.princess} • Jackpots: ${st.stats.jackpots.mine}/${st.stats.jackpots.princess}`
      : '';

    const html = `
      <div class="glass-card arcade-card mono-edge-card ${shouldShake ? 'mono-board-shake' : ''}" style="padding:8px 8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;padding:0 4px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:14.5px;color:#f3efe9;">Monopoly <span class="muted" style="font-weight:500;font-size:11.5px;">(${st.mode === 'blitz' ? 'Blitz' : 'Classic'})</span></strong>
            ${st.dare ? `<span class="badge accent" title="Match Stake">${escapeHtml(st.dare)}</span>` : ''}
            <button type="button" class="btn btn-sm mono-btn-muted" id="btn-arcade-set-dare" style="padding:4px 10px;font-size:11px;">${st.dare ? 'Edit Stake' : 'Set Stake'}</button>
            <span class="muted mono-hint-inline" style="font-size:11px;">Space: roll • B: buy • E: end</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
            <div style="display:flex;align-items:center;gap:2px;margin-right:4px;">
              ${GAME_REACTIONS.map((em) => `<button type="button" class="watch-react-btn" style="padding:2px 5px;font-size:13px;" data-game-react="${em}">${em}</button>`).join('')}
            </div>
            ${isPreGame ? `
              <button type="button" class="btn btn-sm mono-btn-muted" id="btn-mono-theme" title="Switch Board Theme (before game starts)">Theme: ${nextThemeLabel}</button>
              <button type="button" class="btn btn-sm mono-btn-muted" id="btn-mono-names" title="Classic vs Couple Edition or rename tiles">Names: ${st.namePreset === 'couple' ? 'Couple' : 'Classic'}</button>
              <button type="button" class="btn btn-sm mono-btn-muted" id="btn-mono-tokens" title="Pick your Monopoly pawn (before game starts)">Token</button>
            ` : ''}
            ${!isPreGame && canShowNudge ? `<button type="button" class="btn btn-sm mono-btn-muted" id="btn-mono-nudge" ${nudgeCooling ? 'disabled' : ''} title="Send gentle turn reminder">Nudge</button>` : ''}
            ${!isPreGame ? `<button type="button" class="btn btn-sm mono-btn-muted" id="btn-mono-trade">Trade</button>` : ''}
            <button type="button" class="btn btn-sm mono-btn-muted" id="btn-mono-reset">${isPreGame ? 'Match Setup' : 'New Game'}</button>
          </div>
        </div>
        <div id="arcade-react-layer" style="position:relative;height:0;overflow:visible;pointer-events:none;z-index:20;"></div>

        ${tradeBannerHtml}
        ${favorBannerHtml}

        <div class="mono-wrapper">
          <div class="mono-board ${themeClass}">
            ${tilesHtml}
            <div class="mono-center">
              <div class="mono-deck-corner mono-deck-chest">Chest</div>
              <div class="mono-deck-corner mono-deck-chance">Chance</div>

              ${isPreGame ? `
                <div class="mono-setup-panel">
                  <div style="text-align:center;">
                    <div class="mono-logo-banner" style="display:inline-block;font-size:16px;margin-bottom:6px;">${st.namePreset === 'couple' ? 'OUR MONOPOLY' : 'MONOPOLY'}</div>
                    <div class="muted" style="font-size:11.5px;">Choose your theme &amp; token before starting</div>
                  </div>
                  <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm ${st.boardTheme === 'emerald' ? 'mono-btn-primary' : 'mono-btn-muted'}" data-pre-theme="emerald">Emerald</button>
                    <button type="button" class="btn btn-sm ${st.boardTheme === 'sakura' ? 'mono-btn-primary' : 'mono-btn-muted'}" data-pre-theme="sakura">Sakura</button>
                    <button type="button" class="btn btn-sm ${st.boardTheme === 'velvet' ? 'mono-btn-primary' : 'mono-btn-muted'}" data-pre-theme="velvet">Velvet</button>
                  </div>
                  <div class="mono-token-row">
                    ${MONO_TOKEN_CHOICES.slice(0, 8).map((ic) => `<button type="button" class="btn btn-sm ${(st.monoTokens?.[me] || mTok.icon) === ic ? 'mono-btn-primary' : 'mono-btn-muted'}" data-pre-tok="${ic}" style="padding:5px 0;font-size:15px;justify-content:center;">${ic}</button>`).join('')}
                  </div>
                  <button type="button" id="btn-mono-begin" class="btn mono-btn-primary" style="width:100%;padding:8px;">Start Game</button>
                </div>
              ` : `
                ${st.freeParkingJackpot !== false ? `<div class="mono-pot-pill tabular">Pot: $${st.freeParkingPot || 0}</div>` : ''}
                <div class="mono-logo-banner">${st.namePreset === 'couple' ? 'OUR MONOPOLY' : 'MONOPOLY'}</div>
                <div class="mono-turn-pill">
                  ${st.winner ? `🏆 ${escapeHtml(playerLabel(people, st.winner, tokensOpt))} Wins!` : st.phase === 'auction' ? 'Auction in Progress' : st.phase === 'debt' ? 'Debt Recovery' : isMyTurn ? (st.phase === 'action' && st.doublesCount > 0 ? 'Doubles! End turn' : `Turn: ${escapeHtml(people[st.turn]?.name || st.turn)}`) : `Turn: ${escapeHtml(people[st.turn]?.name || st.turn)}`}
                </div>

                ${activeDelta ? `<div class="mono-delta-toast ${activeDelta.big ? 'big' : ''}" style="color:${activeDelta.color};border-color:${activeDelta.color};">${escapeHtml(activeDelta.text)}</div>` : ''}
                ${auctionHtml}
                ${debtHtml}

                <div class="mono-dice-row">
                  ${renderDiceSvg(st.dice[0], 56, '#d6c8b6', shouldTumbleDice)}
                  ${renderDiceSvg(st.dice[1], 56, '#d6c8b6', shouldTumbleDice)}
                  <span class="mono-pot-pill tabular">+${st.dice[0] + st.dice[1]}</span>
                </div>

                <div class="mono-ticker">
                  ${st.history.slice(0, 1).map((line) => `<div class="latest">${escapeHtml(line)}</div>`).join('')}
                </div>

                <div class="mono-action-row">
                  <button id="btn-mono-roll" data-mono-roll class="btn mono-btn-primary" ${!isMyTurn || st.phase !== 'roll' || st.auction ? 'disabled' : ''}>Roll Dice (Space)</button>
                  ${st.inJail[me] && isMyTurn && st.phase === 'roll' && (st.jailFreeCards[me] || 0) > 0 ? `<button id="btn-mono-use-jfc" class="btn btn-sm mono-btn-muted">Use Jail-Free</button>` : ''}
                  ${st.inJail[me] && isMyTurn && st.phase === 'roll' && st.cash[me] >= 50 ? `<button id="btn-mono-bail" class="btn btn-sm mono-btn-muted">Pay $50 Bail</button>` : ''}
                  ${canBuy ? `<button id="btn-mono-buy" data-mono-buy class="btn mono-btn-primary">Buy ($${curTile.price}) [B]</button>` : ''}
                  ${canAuction ? `<button id="btn-mono-auction" class="btn btn-sm mono-btn-muted">Auction ($10)</button>` : ''}
                  ${canOfferFavor && st.phase !== 'debt' ? `<button id="btn-mono-favor" class="btn btn-sm mono-btn-muted">Offer Favor</button>` : ''}
                  <button id="btn-mono-end" data-mono-end class="btn mono-btn-muted" style="${!isMyTurn || st.phase !== 'action' || st.auction ? 'opacity:0.48;' : ''}" ${!isMyTurn || st.phase !== 'action' || st.auction ? 'disabled' : ''}>End Turn (E)</button>
                </div>
              `}
            </div>
          </div>

          <div class="mono-side-panel">
            <div class="mono-side-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span style="font-size:12px;font-weight:650;color:#ebe6e0;">Color-Set Radar</span>
                <span class="muted tabular" style="font-size:10.5px;">Turn ${st.stats.turns}</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;">${colorRadarHtml}</div>
            </div>

            <div class="mono-side-card ${st.turn === 'mine' && !isPreGame ? 'active-turn' : ''}" style="display:flex;flex-direction:column;gap:7px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="arcade-token-chip" style="background:#4a6d91;border-color:rgba(255,255,255,0.65);">${escapeHtml(mTok.icon)}</span>
                  <div>
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                      <strong style="font-size:12.5px;color:#f3efe9;white-space:nowrap;">${escapeHtml(mTok.name)}${me === 'mine' ? ' (You)' : ''}</strong>
                      ${st.turn === 'mine' && !isPreGame ? '<span class="mono-turn-pill" style="padding:1px 7px;font-size:9.5px;white-space:nowrap;">Active Turn</span>' : ''}
                    </div>
                    <div class="muted tabular" style="font-size:10.5px;">Net Worth: $${myNetWorth.toLocaleString()}</div>
                  </div>
                </div>
                <strong style="color:${st.cash.mine < 0 ? '#d67178' : '#f3efe9'};font-size:16px;" class="tabular">$${st.cash.mine.toLocaleString()}</strong>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:4px;">${ownListHtml('mine').join('') || '<span class="muted" style="font-size:10.5px;">No properties yet</span>'}</div>
            </div>

            <div class="mono-side-card ${st.turn === 'princess' && !isPreGame ? 'active-turn' : ''}" style="display:flex;flex-direction:column;gap:7px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="arcade-token-chip" style="background:#9d6b7e;border-color:rgba(255,255,255,0.65);">${escapeHtml(pTok.icon)}</span>
                  <div>
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                      <strong style="font-size:12.5px;color:#f3efe9;white-space:nowrap;">${escapeHtml(pTok.name)}${me === 'princess' ? ' (You)' : ''}</strong>
                      ${st.turn === 'princess' && !isPreGame ? '<span class="mono-turn-pill" style="padding:1px 7px;font-size:9.5px;white-space:nowrap;">Active Turn</span>' : ''}
                    </div>
                    <div class="muted tabular" style="font-size:10.5px;">Net Worth: $${prNetWorth.toLocaleString()}</div>
                  </div>
                </div>
                <strong style="color:${st.cash.princess < 0 ? '#d67178' : '#f3efe9'};font-size:16px;" class="tabular">$${st.cash.princess.toLocaleString()}</strong>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:4px;">${ownListHtml('princess').join('') || '<span class="muted" style="font-size:10.5px;">No properties yet</span>'}</div>
            </div>

            <div id="mono-deed-spotlight" class="mono-deed-popover ${inspectTile ? 'open' : ''}">
              ${inspectTile ? buildMonopolyDeedHtml(inspectTile, st, me, people, tokensOpt, true) : ''}
            </div>

            <details class="mono-side-card" ${buildableTiles.length || sellableTiles.length ? 'open' : ''}>
              <summary style="cursor:pointer;font-size:12px;font-weight:650;color:#ebe6e0;">Build / Sell Houses (${st.evenBuild !== false ? 'Even' : 'Free'})</summary>
              <div style="margin-top:8px;">
                ${
                  buildableTiles.length || sellableTiles.length
                    ? `<div style="display:flex;flex-direction:column;gap:5px;max-height:125px;overflow-y:auto;">
                        ${buildableTiles.map((x) => `<button class="btn btn-sm mono-btn-muted" data-mono-build="${x.idx}" style="justify-content:space-between;font-size:11px;"><span>+House ${escapeHtml(monoTileName(x.tile, st))}</span><span>-$${x.tile.houseCost}</span></button>`).join('')}
                        ${sellableTiles.map((x) => `<button class="btn btn-sm mono-btn-muted" data-mono-sell="${x.idx}" style="justify-content:space-between;font-size:11px;"><span>-House ${escapeHtml(monoTileName(x.tile, st))}</span><span>+$${Math.floor(x.tile.houseCost * 0.5)}</span></button>`).join('')}
                       </div>`
                    : closestSet
                    ? `<div style="font-size:11px;display:flex;flex-direction:column;gap:6px;">
                         <span class="muted">${closestSet.owned}/${closestSet.total} owned — build evenly</span>
                         <div style="display:flex;flex-wrap:wrap;gap:4px;">${closestSet.remaining.map((i) => `<span class="mono-own-chip" style="border-left:3px solid ${closestSet.color};cursor:default;">${escapeHtml(monoTileName(MONOPOLY_TILES[i], st))}</span>`).join('')}</div>
                       </div>`
                    : `<div class="muted" style="font-size:11px;">Own a full matching color set to unlock houses &amp; hotels.</div>`
                }
              </div>
            </details>

            ${
              myOwnedList.length
                ? `<details class="mono-side-card" ${st.phase === 'debt' ? 'open' : ''}>
                     <summary style="cursor:pointer;font-size:12px;font-weight:650;color:#ebe6e0;">Mortgage / Redeem (${myOwnedList.length})</summary>
                     <div style="display:flex;flex-direction:column;gap:5px;max-height:120px;overflow-y:auto;margin-top:8px;">
                       ${myOwnedList
                         .filter((x) => x.info.mortgaged || monoCanMortgageOn(st, me, x.idx))
                         .map((x) => {
                           const mVal = Math.round((x.tile.price || 100) * 0.5);
                           return `<button class="btn btn-sm mono-btn-muted" data-mono-mort="${x.idx}" style="justify-content:space-between;font-size:11px;"><span>${escapeHtml(monoTileName(x.tile, st))}</span><span class="tabular">${x.info.mortgaged ? `Redeem -$${Math.round(mVal * 1.1)}` : `+$${mVal}`}</span></button>`;
                         })
                         .join('') || '<span class="muted" style="font-size:10.5px;">Sell houses on a set first to mortgage.</span>'}
                     </div>
                   </details>`
                : ''
            }

            ${
              st.favors.length
                ? `<div class="mono-side-card">
                     <div style="font-weight:650;font-size:11px;margin-bottom:5px;color:#e6b4a6;">Active Favors / IOUs (${st.favors.length})</div>
                     <div style="display:flex;flex-direction:column;gap:4px;max-height:92px;overflow-y:auto;">
                       ${st.favors.slice(0, 5).map((f) => `<div style="font-size:10.5px;"><strong>${escapeHtml(people[f.from]?.name || f.from)}</strong> owes: ${escapeHtml(f.text)} <span class="muted">($${f.amount})</span></div>`).join('')}
                     </div>
                   </div>`
                : ''
            }
          </div>
        </div>
        ${renderWinnerOverlay(st, people, tokensOpt, victoryStatsHtml, 'btn-mono-rematch')}
      </div>
    `;

    return {
      html,
      bind: (root) => {
        bindArcadeSharedBar(root, st, 'monopoly', saveFn, opts);

        // Pawn hop animation after a recent roll
        monoRunPawnHop(root, 'mine', prevPosMine, st.pos.mine, mTok);
        monoRunPawnHop(root, 'princess', prevPosPrin, st.pos.princess, pTok);

        const doBuild = (idx) => {
          const next = ensureMonoState(st);
          if (!monoCanBuildOn(next, me, idx)) return;
          const tile = MONOPOLY_TILES[idx];
          opts?.playSfx?.('ladder');
          next.cash[me] -= tile.houseCost;
          next.owned[idx].houses = (next.owned[idx].houses || 0) + 1;
          next.stats.housesBuilt[me] = (next.stats.housesBuilt[me] || 0) + 1;
          const label = next.owned[idx].houses === 5 ? 'a Hotel 🏨' : `house #${next.owned[idx].houses} 🏠`;
          monoPushLog(next, `${people[me]?.name} built ${label} on ${monoTileName(tile, next)}!`);
          monoSetDelta(next, next.owned[idx].houses === 5 ? '🏨 Hotel Built!' : '+1 House', '#6ee7b7', me, idx);
          saveFn('monopoly', next);
        };

        const doSell = (idx) => {
          const next = ensureMonoState(st);
          if (!monoCanSellOn(next, me, idx)) return;
          const tile = MONOPOLY_TILES[idx];
          const refund = Math.floor(tile.houseCost * 0.5);
          opts?.playSfx?.('card');
          next.owned[idx].houses = Math.max(0, (next.owned[idx].houses || 0) - 1);
          next.cash[me] += refund;
          monoPushLog(next, `${people[me]?.name} sold a house on ${monoTileName(tile, next)} (+$${refund}).`);
          monoSetDelta(next, `+$${refund}`, '#fde047', me, idx);
          if (next.phase === 'debt') monoCheckDebt(next, me, next.debt?.owedTo, next.debt?.reason, next.debt?.tileIdx, people, opts);
          saveFn('monopoly', next);
        };

        const doMortgage = (idx) => {
          const next = ensureMonoState(st);
          const tile = MONOPOLY_TILES[idx];
          const entry = next.owned[idx];
          if (!entry || entry.owner !== me) return;
          const mVal = Math.round((tile.price || 100) * 0.5);
          if (entry.mortgaged) {
            const cost = Math.round(mVal * 1.1);
            if (next.cash[me] < cost) return;
            next.cash[me] -= cost;
            entry.mortgaged = false;
            monoPushLog(next, `${people[me]?.name} redeemed ${monoTileName(tile, next)} (-$${cost}).`);
          } else {
            if (!monoCanMortgageOn(next, me, idx)) return;
            next.cash[me] += mVal;
            entry.mortgaged = true;
            monoPushLog(next, `${people[me]?.name} mortgaged ${monoTileName(tile, next)} (+$${mVal}).`);
            monoSetDelta(next, `+$${mVal} Mort`, '#fde047', me, idx);
            if (next.phase === 'debt') monoCheckDebt(next, me, next.debt?.owedTo, next.debt?.reason, next.debt?.tileIdx, people, opts);
          }
          saveFn('monopoly', next);
        };

        const bindDeedButtons = (spot) => {
          if (!spot) return;
          spot.querySelector('#btn-mono-deed-close')?.addEventListener('click', () => {
            monoSelectedTileIdx = null;
            spot.classList.remove('open');
            root.querySelectorAll('.mono-tile.mono-selected').forEach((n) => n.classList.remove('mono-selected'));
          });
          spot.querySelectorAll('[data-deed-build]').forEach((b) => { b.onclick = () => doBuild(Number(b.dataset.deedBuild)); });
          spot.querySelectorAll('[data-deed-sell]').forEach((b) => { b.onclick = () => doSell(Number(b.dataset.deedSell)); });
          spot.querySelectorAll('[data-deed-mort]').forEach((b) => { b.onclick = () => doMortgage(Number(b.dataset.deedMort)); });
        };
        bindDeedButtons(root.querySelector('#mono-deed-spotlight'));

        // Pre-game inline setup handlers (Theme, Token, Start Game — only visible before match starts!)
        root.querySelectorAll('[data-pre-theme]').forEach((b) => {
          b.onclick = () => {
            const next = ensureMonoState(st);
            next.boardTheme = b.dataset.preTheme;
            saveFn('monopoly', next);
          };
        });
        root.querySelectorAll('[data-pre-tok]').forEach((b) => {
          b.onclick = () => {
            const next = ensureMonoState(st);
            next.monoTokens[me] = b.dataset.preTok;
            saveFn('monopoly', next);
          };
        });
        root.querySelector('#btn-mono-begin')?.addEventListener('click', () => {
          const next = ensureMonoState(st);
          next.started = true;
          next.awaitingStart = false;
          monoPushLog(next, 'Match started! Roll the dice to begin.');
          saveFn('monopoly', next);
        });

        const openNewGameModal = () => {
          openModalFn(`
            <div class="card-header">
              <div class="card-title">New Monopoly Match</div>
              <button class="btn btn-sm" id="modal-close-btn">✕</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
              <label class="list-row" style="cursor:pointer;">
                <span><strong>Classic Mode</strong><div class="muted" style="font-size:11px;">$1,500 cash • full property climb</div></span>
                <input type="radio" name="mono-mode" value="classic" ${st.mode !== 'blitz' ? 'checked' : ''} />
              </label>
              <label class="list-row" style="cursor:pointer;">
                <span><strong>Speed Blitz (15 min)</strong><div class="muted" style="font-size:11px;">$1,000 cash + 2 random starter properties each</div></span>
                <input type="radio" name="mono-mode" value="blitz" ${st.mode === 'blitz' ? 'checked' : ''} />
              </label>
              <label class="list-row" style="cursor:pointer;">
                <span><strong>Free Parking Jackpot</strong><div class="muted" style="font-size:11px;">Taxes &amp; fines pool into Free Parking</div></span>
                <input type="checkbox" id="mono-opt-pot" ${st.freeParkingJackpot !== false ? 'checked' : ''} />
              </label>
              <label class="list-row" style="cursor:pointer;">
                <span><strong>Even-Build Rule</strong><div class="muted" style="font-size:11px;">Build &amp; sell houses evenly across a color set</div></span>
                <input type="checkbox" id="mono-opt-even" ${st.evenBuild !== false ? 'checked' : ''} />
              </label>
            </div>
            <button id="btn-mono-start-new" class="btn btn-primary" style="width:100%;">Start Match</button>
          `, '420px');
          document.getElementById('modal-close-btn').onclick = closeModalFn;
          document.getElementById('btn-mono-start-new').onclick = () => {
            const mode = document.querySelector('input[name="mono-mode"]:checked')?.value || 'classic';
            const pot = Boolean(document.getElementById('mono-opt-pot')?.checked);
            const even = Boolean(document.getElementById('mono-opt-even')?.checked);
            const fresh = initGameState('monopoly');
            fresh.dare = st.dare || '';
            fresh.mode = mode;
            fresh.started = false;
            fresh.awaitingStart = true;
            fresh.freeParkingJackpot = pot;
            fresh.evenBuild = even;
            fresh.boardTheme = st.boardTheme || 'emerald';
            fresh.namePreset = st.namePreset || 'classic';
            fresh.customNames = { ...(st.customNames || {}) };
            fresh.monoTokens = { ...(st.monoTokens || { mine: '', princess: '' }) };
            fresh.pastMatches = [...(st.pastMatches || [])];
            if (mode === 'blitz') {
              fresh.cash = { mine: 1000, princess: 1000 };
              const props = shuffle(MONOPOLY_TILES.filter((t) => t.type === 'prop').map((t) => t.idx));
              props.slice(0, 2).forEach((i) => { fresh.owned[i] = { owner: 'mine', houses: 0, mortgaged: false }; });
              props.slice(2, 4).forEach((i) => { fresh.owned[i] = { owner: 'princess', houses: 0, mortgaged: false }; });
              monoPushLog(fresh, 'Speed Blitz started! 2 random starter tiles dealt each.');
            } else {
              monoPushLog(fresh, 'New Classic Monopoly match! Roll to start.');
            }
            monoSelectedTileIdx = null;
            closeModalFn();
            saveFn('monopoly', fresh);
          };
        };

        root.querySelector('#btn-mono-reset').onclick = openNewGameModal;
        root.querySelector('#btn-mono-rematch')?.addEventListener('click', openNewGameModal);

        root.querySelector('#btn-mono-theme')?.addEventListener('click', () => {
          const order = ['emerald', 'sakura', 'velvet'];
          const next = ensureMonoState(st);
          next.boardTheme = order[(order.indexOf(next.boardTheme) + 1) % order.length];
          saveFn('monopoly', next);
        });

        root.querySelector('#btn-mono-nudge')?.addEventListener('click', () => {
          if (Date.now() < monoNudgeCooldownUntil) return;
          monoNudgeCooldownUntil = Date.now() + 10000;
          opts?.sendNudge?.('monopoly');
          opts?.playSfx?.('card');
          const b = root.querySelector('#btn-mono-nudge');
          if (b) b.disabled = true;
        });

        root.querySelector('#btn-mono-tokens')?.addEventListener('click', () => {
          openModalFn(`
            <div class="card-header">
              <div class="card-title">Pick Your Monopoly Token</div>
              <button class="btn btn-sm" id="modal-close-btn">✕</button>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:8px 0;">
              ${MONO_TOKEN_CHOICES.map((ic) => `<button type="button" class="btn ${st.monoTokens?.[me] === ic ? 'btn-primary' : ''}" data-pick-mono-tok="${ic}" style="font-size:22px;padding:8px 14px;">${ic}</button>`).join('')}
            </div>
          `, '360px');
          document.getElementById('modal-close-btn').onclick = closeModalFn;
          document.querySelectorAll('[data-pick-mono-tok]').forEach((b) => {
            b.onclick = () => {
              const next = ensureMonoState(st);
              next.monoTokens[me] = b.dataset.pickMonoTok;
              closeModalFn();
              saveFn('monopoly', next);
            };
          });
        });

        root.querySelector('#btn-mono-names')?.addEventListener('click', () => {
          openModalFn(`
            <div class="card-header">
              <div class="card-title">Board Street Names</div>
              <button class="btn btn-sm" id="modal-close-btn">✕</button>
            </div>
            <div style="display:flex;gap:8px;margin-bottom:10px;">
              <button type="button" class="btn btn-sm ${st.namePreset !== 'couple' ? 'btn-primary' : ''}" id="btn-preset-classic" style="flex:1;">Classic Names</button>
              <button type="button" class="btn btn-sm ${st.namePreset === 'couple' ? 'btn-primary' : ''}" id="btn-preset-couple" style="flex:1;">Couple Edition 💕</button>
            </div>
            <div class="scroll-list" style="max-height:240px;margin-bottom:10px;">
              ${MONOPOLY_TILES.filter((t) => t.type === 'prop' || t.type === 'rail' || t.type === 'util').map((t) => `
                <div style="display:flex;align-items:center;gap:6px;font-size:11.5px;">
                  <span style="width:10px;height:10px;border-radius:3px;background:${t.color};flex-shrink:0;"></span>
                  <input class="input" data-rename-idx="${t.idx}" value="${escapeHtml(monoTileName(t, st))}" style="padding:4px 8px;font-size:11.5px;" />
                </div>
              `).join('')}
            </div>
            <button type="button" id="btn-save-mono-names" class="btn btn-primary" style="width:100%;">Save Custom Names</button>
          `, '440px');
          document.getElementById('modal-close-btn').onclick = closeModalFn;
          document.getElementById('btn-preset-classic').onclick = () => {
            const next = ensureMonoState(st);
            next.namePreset = 'classic';
            next.customNames = {};
            closeModalFn();
            saveFn('monopoly', next);
          };
          document.getElementById('btn-preset-couple').onclick = () => {
            const next = ensureMonoState(st);
            next.namePreset = 'couple';
            next.customNames = { ...COUPLE_EDITION_NAMES };
            closeModalFn();
            saveFn('monopoly', next);
          };
          document.getElementById('btn-save-mono-names').onclick = () => {
            const next = ensureMonoState(st);
            next.customNames = next.customNames || {};
            document.querySelectorAll('[data-rename-idx]').forEach((inp) => {
              const val = inp.value.trim();
              const idx = Number(inp.dataset.renameIdx);
              if (val && val !== MONOPOLY_TILES[idx].name) next.customNames[idx] = val;
              else delete next.customNames[idx];
            });
            closeModalFn();
            saveFn('monopoly', next);
          };
        });

        root.querySelectorAll('[data-mono-tile]').forEach((el) => {
          el.onclick = () => {
            const idx = Number(el.dataset.monoTile);
            monoSelectedTileIdx = idx;
            const tile = MONOPOLY_TILES[idx];
            root.querySelectorAll('.mono-tile.mono-selected').forEach((n) => n.classList.remove('mono-selected'));
            root.querySelector(`.mono-tile[data-mono-tile="${idx}"]`)?.classList.add('mono-selected');
            const spot = root.querySelector('#mono-deed-spotlight');
            if (spot && tile) {
              spot.innerHTML = buildMonopolyDeedHtml(tile, st, me, people, tokensOpt, true);
              spot.classList.add('open');
              bindDeedButtons(spot);
            }
          };
        });

        // Offer Favor IOU
        const openFavorModal = () => {
          const amt = st.debt?.owedBy === me ? Math.abs(Math.min(0, st.cash[me])) : (st.lastRent?.amount || 0);
          openModalFn(`
            <div class="card-header">
              <div class="card-title">Pay Rent With a Favor</div>
              <button class="btn btn-sm" id="modal-close-btn">✕</button>
            </div>
            <div class="muted" style="font-size:12px;margin-bottom:8px;">Offer a sweet IOU to ${escapeHtml(people[opp]?.name || opp)} to waive $${amt} rent!</div>
            <div class="pill-row">
              ${MONO_FAVOR_PRESETS.map((p) => `<button type="button" class="pill-btn" data-favor-pre="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join('')}
            </div>
            <input id="mono-favor-inp" class="input" placeholder="Write your favor promise..." value="${escapeHtml(MONO_FAVOR_PRESETS[0])}" style="margin:8px 0;" />
            <button id="btn-favor-send" class="btn btn-primary" style="width:100%;">Send Favor Offer</button>
          `, '400px');
          document.getElementById('modal-close-btn').onclick = closeModalFn;
          document.querySelectorAll('[data-favor-pre]').forEach((b) => { b.onclick = () => { document.getElementById('mono-favor-inp').value = b.dataset.favorPre; }; });
          document.getElementById('btn-favor-send').onclick = () => {
            const txt = document.getElementById('mono-favor-inp').value.trim();
            if (!txt) return;
            const next = ensureMonoState(st);
            next.favorOffer = { from: me, to: opp, text: txt, amount: next.lastRent?.amount || amt, tileIdx: next.lastRent?.tileIdx ?? next.pos[me] };
            monoPushLog(next, `${people[me]?.name} offered a Favor instead of $${next.favorOffer.amount} rent!`);
            closeModalFn();
            saveFn('monopoly', next);
          };
        };
        root.querySelector('#btn-mono-favor')?.addEventListener('click', openFavorModal);
        root.querySelector('#btn-mono-favor-debt')?.addEventListener('click', openFavorModal);

        root.querySelector('#btn-mono-favor-decline')?.addEventListener('click', () => {
          const next = ensureMonoState(st);
          next.favorOffer = null;
          monoPushLog(next, 'Favor offer declined — rent stands.');
          saveFn('monopoly', next);
        });

        root.querySelector('#btn-mono-favor-accept')?.addEventListener('click', () => {
          const fo = st.favorOffer;
          if (!fo || fo.to !== me) return;
          const next = ensureMonoState(st);
          next.cash[fo.from] += fo.amount;
          next.cash[fo.to] -= fo.amount;
          if (next.lastRent) next.lastRent.refunded = true;
          next.favors = [{ from: fo.from, to: fo.to, text: fo.text, amount: fo.amount, turn: next.stats.turns }, ...(next.favors || [])];
          next.favorOffer = null;
          if (next.debt?.owedBy === fo.from && next.cash[fo.from] >= 0) {
            next.debt = null;
            next.phase = 'action';
          }
          opts?.playSfx?.('ladder');
          monoPushLog(next, `💝 ${people[me]?.name} waived $${fo.amount} rent for "${fo.text}"!`);
          monoSetDelta(next, 'Rent Waived! 💝', '#f49ac2', fo.from, fo.tileIdx);
          saveFn('monopoly', next);
        });

        // Trade Modal (supports tiles, cash, AND Get Out of Jail Free cards!)
        root.querySelector('#btn-mono-trade')?.addEventListener('click', () => {
          const oppOwned = Object.entries(st.owned).filter(([k, v]) => {
            const t = MONOPOLY_TILES[Number(k)];
            return v.owner === opp && !v.houses && (t.type !== 'prop' || !monoGroupHasHouses(st, t.group));
          });
          const myTradeable = myOwnedList.filter((x) => !x.info.houses && (x.tile.type !== 'prop' || !monoGroupHasHouses(st, x.tile.group)));
          openModalFn(`
            <div class="card-header">
              <div class="card-title">Offer Property Trade</div>
              <button class="btn btn-sm" id="modal-close-btn">✕</button>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px;">
              <div>
                <strong style="font-size:12.5px;">You Offer:</strong>
                <div class="scroll-list" style="max-height:140px;margin:6px 0;">
                  ${myTradeable.map((x) => `<label class="list-row" style="padding:6px 8px;font-size:11.5px;cursor:pointer;border-left:3px solid ${x.tile.color};"><input type="checkbox" data-tr-give="${x.idx}" /><span>${escapeHtml(monoTileName(x.tile, st))}</span></label>`).join('') || '<span class="muted">No unbuilt tiles</span>'}
                </div>
                <input id="tr-give-cash" type="number" class="input" placeholder="+$ Cash offer" min="0" value="0" />
                ${st.jailFreeCards[me] > 0 ? `<label class="muted" style="display:flex;align-items:center;gap:6px;margin-top:6px;font-size:11px;"><input type="checkbox" id="tr-give-jfc" /> Include Jail-Free Card</label>` : ''}
              </div>
              <div>
                <strong style="font-size:12.5px;">You Request:</strong>
                <div class="scroll-list" style="max-height:140px;margin:6px 0;">
                  ${oppOwned.map(([k]) => { const t = MONOPOLY_TILES[Number(k)]; return `<label class="list-row" style="padding:6px 8px;font-size:11.5px;cursor:pointer;border-left:3px solid ${t.color};"><input type="checkbox" data-tr-want="${k}" /><span>${escapeHtml(monoTileName(t, st))}</span></label>`; }).join('') || '<span class="muted">Partner has no unbuilt tiles</span>'}
                </div>
                <input id="tr-want-cash" type="number" class="input" placeholder="+$ Cash request" min="0" value="0" />
                ${st.jailFreeCards[opp] > 0 ? `<label class="muted" style="display:flex;align-items:center;gap:6px;margin-top:6px;font-size:11px;"><input type="checkbox" id="tr-want-jfc" /> Request Jail-Free Card</label>` : ''}
              </div>
            </div>
            <button id="tr-send-btn" class="btn btn-primary" style="width:100%;">Send Trade Proposal</button>
          `, '480px');
          document.getElementById('modal-close-btn').onclick = closeModalFn;
          document.getElementById('tr-send-btn').onclick = () => {
            const offerTiles = Array.from(document.querySelectorAll('[data-tr-give]:checked')).map((c) => Number(c.dataset.trGive));
            const wantTiles = Array.from(document.querySelectorAll('[data-tr-want]:checked')).map((c) => Number(c.dataset.trWant));
            const offerCash = Math.max(0, Number(document.getElementById('tr-give-cash').value || 0));
            const wantCash = Math.max(0, Number(document.getElementById('tr-want-cash').value || 0));
            const offerJailFree = document.getElementById('tr-give-jfc')?.checked ? 1 : 0;
            const wantJailFree = document.getElementById('tr-want-jfc')?.checked ? 1 : 0;
            if (!offerTiles.length && !wantTiles.length && !offerCash && !wantCash && !offerJailFree && !wantJailFree) return;
            const next = ensureMonoState(st);
            next.tradeOffer = { from: me, offerTiles, wantTiles, offerCash, wantCash, offerJailFree, wantJailFree };
            monoPushLog(next, `${people[me]?.name} proposed a trade deal!`);
            closeModalFn();
            saveFn('monopoly', next);
          };
        });

        root.querySelector('#btn-mono-trade-decline')?.addEventListener('click', () => {
          const next = ensureMonoState(st);
          next.tradeOffer = null;
          monoPushLog(next, 'Trade proposal declined.');
          saveFn('monopoly', next);
        });

        root.querySelector('#btn-mono-trade-accept')?.addEventListener('click', () => {
          const to = st.tradeOffer;
          if (!to || to.from === me) return;
          const next = ensureMonoState(st);
          if (next.cash[to.from] < to.offerCash || next.cash[me] < to.wantCash) return;
          next.cash[to.from] = next.cash[to.from] - to.offerCash + to.wantCash;
          next.cash[me] = next.cash[me] - to.wantCash + to.offerCash;
          for (const idx of to.offerTiles) { if (next.owned[idx]) next.owned[idx].owner = me; }
          for (const idx of to.wantTiles) { if (next.owned[idx]) next.owned[idx].owner = to.from; }
          if (to.offerJailFree && next.jailFreeCards[to.from] >= to.offerJailFree) {
            next.jailFreeCards[to.from] -= to.offerJailFree;
            next.jailFreeCards[me] += to.offerJailFree;
          }
          if (to.wantJailFree && next.jailFreeCards[me] >= to.wantJailFree) {
            next.jailFreeCards[me] -= to.wantJailFree;
            next.jailFreeCards[to.from] += to.wantJailFree;
          }
          next.tradeOffer = null;
          if (next.debt?.owedBy === me && next.cash[me] >= 0) { next.debt = null; next.phase = 'action'; }
          monoPushLog(next, `🤝 Trade accepted between ${people.mine.name} & ${people.princess.name}!`);
          opts?.playSfx?.('ladder');
          saveFn('monopoly', next);
        });

        // Auction actions
        root.querySelector('#btn-mono-auction')?.addEventListener('click', () => {
          const next = ensureMonoState(st);
          next.started = true;
          next.awaitingStart = false;
          next.phase = 'auction';
          next.auction = { tileIdx: myPos, currentBid: 10, highestBidder: null, activeBidder: opp, passed: [] };
          monoPushLog(next, `🔨 Auction opened for ${monoTileName(curTile, next)} starting at $10!`);
          saveFn('monopoly', next);
        });

        root.querySelectorAll('[data-auc-add]').forEach((btn) => {
          btn.onclick = () => {
            const add = Number(btn.dataset.aucAdd);
            const next = ensureMonoState(st);
            if (!next.auction || next.auction.activeBidder !== me) return;
            const bid = next.auction.currentBid + add;
            if (next.cash[me] < bid) return;
            next.auction.currentBid = bid;
            next.auction.highestBidder = me;
            const other = otherRole(me);
            if (next.auction.passed.includes(other)) {
              const t = MONOPOLY_TILES[next.auction.tileIdx];
              next.cash[me] -= bid;
              next.owned[next.auction.tileIdx] = { owner: me, houses: 0, mortgaged: false };
              next.auction = null;
              next.phase = 'action';
              opts?.playSfx?.('ladder');
              monoPushLog(next, `🔨 ${people[me]?.name} won ${monoTileName(t, next)} for $${bid}!`);
            } else {
              next.auction.activeBidder = other;
              monoPushLog(next, `🔨 ${people[me]?.name} bid $${bid}!`);
            }
            saveFn('monopoly', next);
          };
        });

        root.querySelector('#btn-auc-pass')?.addEventListener('click', () => {
          const next = ensureMonoState(st);
          if (!next.auction || next.auction.activeBidder !== me) return;
          if (!next.auction.passed.includes(me)) next.auction.passed.push(me);
          const winner = next.auction.highestBidder;
          const tile = MONOPOLY_TILES[next.auction.tileIdx];
          if (winner) {
            next.cash[winner] -= next.auction.currentBid;
            next.owned[next.auction.tileIdx] = { owner: winner, houses: 0, mortgaged: false };
            monoPushLog(next, `🔨 ${people[winner]?.name} won ${monoTileName(tile, next)} at auction for $${next.auction.currentBid}!`);
            opts?.playSfx?.('ladder');
            next.auction = null;
            next.phase = 'action';
          } else if (next.auction.passed.length >= 2) {
            monoPushLog(next, `No bids — ${monoTileName(tile, next)} stays unowned.`);
            next.auction = null;
            next.phase = 'action';
          } else {
            next.auction.activeBidder = otherRole(me);
            monoPushLog(next, `${people[me]?.name} passed on auction.`);
          }
          saveFn('monopoly', next);
        });

        root.querySelector('#btn-mono-bankrupt')?.addEventListener('click', () => {
          const next = ensureMonoState(st);
          monoDeclareBankruptcy(next, me, next.debt?.owedTo || opp, people, opts);
          saveFn('monopoly', next);
        });

        root.querySelectorAll('[data-mono-build]').forEach((btn) => { btn.onclick = () => doBuild(Number(btn.dataset.monoBuild)); });
        root.querySelectorAll('[data-mono-sell]').forEach((btn) => { btn.onclick = () => doSell(Number(btn.dataset.monoSell)); });
        root.querySelectorAll('[data-mono-mort]').forEach((btn) => { btn.onclick = () => doMortgage(Number(btn.dataset.monoMort)); });

        root.querySelector('#btn-mono-use-jfc')?.addEventListener('click', () => {
          const next = ensureMonoState(st);
          if ((next.jailFreeCards[me] || 0) <= 0) return;
          next.jailFreeCards[me] -= 1;
          next.inJail[me] = false;
          next.jailTurns[me] = 0;
          opts?.playSfx?.('ladder');
          monoPushLog(next, `🎟️ ${people[me]?.name} used a Get Out of Jail Free card!`);
          saveFn('monopoly', next);
        });

        root.querySelector('#btn-mono-bail')?.addEventListener('click', () => {
          const next = ensureMonoState(st);
          if (next.cash[me] < 50) return;
          next.cash[me] -= 50;
          if (next.freeParkingJackpot !== false) next.freeParkingPot = (next.freeParkingPot || 0) + 50;
          next.inJail[me] = false;
          next.jailTurns[me] = 0;
          monoPushLog(next, `${people[me]?.name} paid $50 bail and is free!`);
          saveFn('monopoly', next);
        });

        const rollBtn = root.querySelector('#btn-mono-roll');
        if (rollBtn && isMyTurn && st.phase === 'roll' && !st.auction) {
          rollBtn.onclick = () => {
            opts?.playSfx?.('dice');
            const next = ensureMonoState(st);
            next.started = true;
            next.awaitingStart = false;
            const d1 = Math.floor(Math.random() * 6) + 1;
            const d2 = Math.floor(Math.random() * 6) + 1;
            next.dice = [d1, d2];
            next.rollSeq = (next.rollSeq || 0) + 1;
            next.stats.turns = (next.stats.turns || 0) + 1;
            next.lastRent = null;
            const sum = d1 + d2;
            const isDouble = d1 === d2;

            if (next.inJail[me]) {
              if (isDouble || next.jailTurns[me] >= 2) {
                if (!isDouble) {
                  next.cash[me] -= 50;
                  if (next.freeParkingJackpot !== false) next.freeParkingPot = (next.freeParkingPot || 0) + 50;
                }
                next.inJail[me] = false;
                next.jailTurns[me] = 0;
              } else {
                next.jailTurns[me] += 1;
                monoPushLog(next, `${people[me]?.name} stayed in Jail (rolled ${d1}+${d2}).`);
                next.turn = otherRole(me);
                saveFn('monopoly', next);
                return;
              }
            }

            if (isDouble) {
              next.doublesCount += 1;
              if (next.doublesCount >= 3) {
                next.pos[me] = 10;
                next.lastMoved = 10;
                next.inJail[me] = true;
                next.doublesCount = 0;
                next.stats.jailCount[me] = (next.stats.jailCount[me] || 0) + 1;
                next.phase = 'action';
                monoPushLog(next, `${people[me]?.name} rolled 3 doubles → Jail!`);
                monoSetDelta(next, '3 Doubles → Jail!', '#fb7185', me, 10);
                saveFn('monopoly', next);
                return;
              }
            } else {
              next.doublesCount = 0;
            }

            const prevPos = next.pos[me];
            const newPos = (prevPos + sum) % 40;
            let goNote = '';
            if (newPos < prevPos) {
              next.cash[me] += 200;
              goNote = ' (+$200 GO!)';
              opts?.playSfx?.('ladder');
              monoSetDelta(next, '+$200 GO!', '#6ee7b7', me, newPos);
            }
            next.pos[me] = newPos;
            next.lastMoved = newPos;
            monoSelectedTileIdx = newPos;

            const landed = monoResolveTileLanding(next, me, sum, people, opts, false);
            const tileLabel = monoTileName(MONOPOLY_TILES[newPos], next);
            const log = `${people[me]?.name} rolled ${d1}+${d2}=${sum}${goNote} → ${tileLabel}${landed.logSuffix}`;
            monoPushLog(next, log);
            if (!next.winner && next.phase !== 'debt') next.phase = 'action';
            saveFn('monopoly', next);

            if (landed.drawnCard && openModalFn) {
              openModalFn(`
                <div style="text-align:center;padding:12px;">
                  <div class="badge" style="background:${landed.drawnCard.color};color:#fff;font-size:13px;padding:6px 14px;margin-bottom:12px;">${landed.drawnCard.title}</div>
                  <div style="font-size:17px;font-weight:700;margin-bottom:16px;">${escapeHtml(landed.drawnCard.text)}</div>
                  <button class="btn btn-primary" id="modal-close-btn">Okay</button>
                </div>
              `, '380px');
              document.getElementById('modal-close-btn').onclick = closeModalFn;
            }
          };
        }

        const buyBtn = root.querySelector('#btn-mono-buy');
        if (buyBtn && canBuy) {
          buyBtn.onclick = () => {
            opts?.playSfx?.('card');
            const next = ensureMonoState(st);
            next.started = true;
            next.awaitingStart = false;
            next.cash[me] -= curTile.price;
            next.owned[myPos] = { owner: me, houses: 0, mortgaged: false };
            monoPushLog(next, `${people[me]?.name} bought ${monoTileName(curTile, next)} for $${curTile.price}!`);
            monoSetDelta(next, `Bought! -$${curTile.price}`, '#6ee7b7', me, myPos);
            saveFn('monopoly', next);
          };
        }

        const endBtn = root.querySelector('#btn-mono-end');
        if (endBtn && isMyTurn && st.phase === 'action' && !st.auction) {
          endBtn.onclick = () => {
            const next = ensureMonoState(st);
            next.phase = 'roll';
            next.lastRent = null;
            if (next.doublesCount > 0 && !next.inJail[me]) {
              monoPushLog(next, `${people[me]?.name} rolled doubles — roll again!`);
            } else {
              next.doublesCount = 0;
              next.turn = otherRole(me);
            }
            saveFn('monopoly', next);
          };
        }
      }
    };
  }

  const GAMES_CATALOG = [
    { key: 'drawguess', label: 'Draw & Guess', desc: 'Live co-sketching' },
    { key: 'uno', label: 'UNO', desc: 'Fanned 2P deck' },
    { key: 'ludo', label: 'Ludo', desc: 'Royal board' },
    { key: 'snakes', label: 'Snake & Ladder', desc: 'Twilight climb' },
    { key: 'monopoly', label: 'Monopoly', desc: 'Trade & estates' },
    { key: 'sps', label: 'Stone Paper Scissors', desc: 'Quick rounds' },
    { key: 'connect4', label: 'Connect 4', desc: 'Drop 4 in a row' },
    { key: 'memorymatch', label: 'Memory Match', desc: 'Flip & match' }
  ];

  function renderGame(activeKey, allGames, me, people, saveFn, openModalFn, closeModalFn, opts = {}) {
    const st = allGames?.[activeKey] || initGameState(activeKey);
    if (activeKey === 'sps') return renderSps(st, me, people, saveFn, opts);
    if (activeKey === 'connect4') return renderConnect4(st, me, people, saveFn, opts);
    if (activeKey === 'memorymatch') return renderMemoryMatch(st, me, people, saveFn, opts);
    if (activeKey === 'drawguess') return renderDrawGuess(st, me, people, saveFn, opts);
    if (activeKey === 'uno') return renderUno(st, me, people, saveFn, openModalFn, closeModalFn, opts);
    if (activeKey === 'snakes') return renderSnakes(st, me, people, saveFn, opts);
    if (activeKey === 'ludo') return renderLudo(st, me, people, saveFn, opts);
    if (activeKey === 'monopoly') return renderMonopoly(st, me, people, saveFn, openModalFn, closeModalFn, opts);
    return { html: '', bind: () => {} };
  }

  window.UsGames = { GAMES_CATALOG, renderGame, getTurnOwner, spawnArcadeReaction };
})();
