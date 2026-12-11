const params = new URLSearchParams(window.location.search);
const screenshotMode = params.get('screenshot') === '1';
const recordMode = params.get('record') === '1';
const pParamRaw = params.get('p');
const hasInitialP = pParamRaw !== null && Number.isFinite(Number(pParamRaw));
const initialP = hasInitialP ? Math.max(0, Math.min(1, Number(pParamRaw))) : 0;

const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = params.get('reducedMotion') === '1' || mediaReduced.matches;
mediaReduced.addEventListener('change', (e) => {
  if (params.get('reducedMotion') !== '1') {
    reducedMotion = e.matches;
  }
});

const I18N = {
  zh: {
    langBtn: 'English',
    brandCn: '欢喜螺',
    navAbout: '关于欢喜螺',
    navMenu: '招牌菜单',
    navFind: '全球门店',
    navCraft: '匠心工艺',
    navHeritage: '五味传承',
    navOrder: '预约品鉴',
    coverSub: '欢喜螺 · 柳州古法螺蛳粉',
    b1Title: '<span class="hl-line">六味灵魂配料</span><span class="hl-line">脆嫩韧香各呈锋芒</span>',
    chip1: '起泡黄金腐竹',
    chip2: '百日发酵酸笋',
    chip3: '墨亮黑木耳',
    chip4: '红衣酥花生',
    chip5: '老坛酸豆角',
    chip6: '鲜红头道辣油',
    b2Title: '<span class="hl-line">洁白直条米粉</span><span class="hl-line">八小时石螺原汤倾泻</span>',
    b2Body: '陈年籼米直条粉柔体落入素白瓷碗，柳江石螺与猪筒骨文火熬煮原汤自高处冲激，汤花四溅、热气翻涌。',
    b3Title: '<span class="hl-line">凌空悬浮解构</span><span class="hl-line">每一味独立成景</span>',
    b3Body: '酥脆黄金腐竹、脆嫩空心菜、墨亮黑木耳与带壳石螺在零重力空间层叠绽放，定格东方食材层次美学。',
    b4Title: '<span class="hl-line">鲜红辣油扩散</span><span class="hl-line">红绿金白撞色成宴</span>',
    b4Body: '悬浮配料按序坠碗重组，滚烫鲜红辣油凌空倾注，瞬间染亮洁白米粉，酸辣鲜香在热汤间迸发。',
    b5Title: '<span class="hl-line">乌木筷高挑拉丝</span><span class="hl-line">酸辣鲜爽烫一气呵成</span>',
    b5Body: '晶莹米粉挂满透亮红油顺势提起，滚烫白雾逆光升腾，入口爽滑弹韧，发酵酸笋直击味蕾。',
    b6Title: '<span class="hl-line">东方鲜辣 · 走向世界</span><span class="hl-line">欢喜螺柳州螺蛳粉</span>',
    b6Body: '从八小时石螺原汤到百日老坛酸笋，以现代国际餐饮标准重塑一碗地道柳州风味。',
    ctaReserve: '预约鲜煮品鉴',
    ctaMenu: '探索招牌菜单',
    menuTitle: '欢喜螺 · 招牌菜单',
    m1Name: '欢喜原汤石螺粉',
    m1Desc: '八小时柳江石螺猪骨原汤，配起泡黄金腐竹、百日发酵酸笋、脆嫩空心菜与头道鲜红辣油。',
    m2Name: '欢喜浓酱干捞螺蛳粉',
    m2Desc: '浓缩石螺卤汁紧密挂裹直条米粉，双倍酥脆腐竹与现炸红衣花生，香辣浓烈、干爽过瘾。',
    m3Name: '蜂窝炸蛋满贯螺蛳粉',
    m3Desc: '现炸金黄蓬松虎皮炸蛋吸饱滚烫红油原汤，叠加柳江鲜石螺肉与双倍脆嫩空心菜。',
    m4Name: '冰镇桂花酸梅饮',
    m4Desc: '广西金桂与乌梅慢火轻熬冰镇，酸甜清冽解辣，与滚烫红油螺蛳粉交织冰火层次。',
    storesTitle: '全球旗舰店与品鉴空间',
    s1: '广西柳州窑埠古镇滨江旗舰馆 · 每日现熬石螺头汤',
    s2: '静安区南京西路东方风味概念店 · 现煮吧台体验',
    s3: '新加坡乌节路国际旗舰馆 · 每日鲜熬原汤',
    s4: '伦敦苏豪现代广西粉面馆 · 即将启幕',
    craftTitle: '五味风物志 · 酸辣鲜爽烫',
    sp1Name: '柳江石螺筒骨吊汤',
    sp1Desc: '鲜活柳江石螺炒香后配猪筒骨、紫苏、沙姜与八角慢熬八小时，汤色金黄醇鲜。',
    sp2Name: '陶坛发酵头茬酸笋',
    sp2Desc: '广西大头甜笋山泉水入陶坛自然发酵百余日，脆嫩酸爽，成就灵魂辨识度。',
    sp3Name: '现炸起泡黄金腐竹',
    sp3Desc: '头层鲜豆皮急火油炸至蓬松起泡，半浸鲜红滚汤后外柔内韧、一口爆汁。',
    sp4Name: '山野香辛鲜红辣油',
    sp4Desc: '天等指天椒配十二味山野草果香叶分段激香，色泽亮红透亮，香辣不燥。',
    resTitle: '预约鲜煮品鉴 / 定制礼匣',
    fName: '您的称呼 / NAME',
    fContact: '联络方式 / CONTACT',
    fSpice: '鲜红辣油档位 / SPICE',
    fBamboo: '发酵酸笋偏好 / BAMBOO',
    fExtra: '加料搭配 / ADD-ONS',
    fSubmit: '确认品鉴预约',
    fBack: '返回影像展厅',
  },
  en: {
    langBtn: '中文',
    brandCn: 'LIUZHOU',
    navAbout: 'ABOUT US',
    navMenu: 'MENU',
    navFind: 'FIND US',
    navCraft: 'OUR CRAFT',
    navHeritage: 'HERITAGE',
    navOrder: 'RESERVE',
    coverSub: 'MODERN ORIENTAL LIUZHOU LUOSIFEN',
    b1Title: '<span class="hl-line">SIX ICONIC TOPPINGS</span><span class="hl-line">CRAFTED FOR TEXTURE</span>',
    chip1: 'Crispy Yuba',
    chip2: 'Sour Bamboo',
    chip3: 'Black Wood-Ear',
    chip4: 'Roasted Peanuts',
    chip5: 'Pickled Cowpea',
    chip6: 'Vermilion Chili Oil',
    b2Title: '<span class="hl-line">SILKY RICE NOODLES</span><span class="hl-line">8-HOUR SNAIL BROTH</span>',
    b2Body: 'Aged indica rice noodles cascade into ivory porcelain as aromatic Liuzhou river-snail pork-bone broth pours steaming from above.',
    b3Title: '<span class="hl-line">ZERO-GRAVITY</span><span class="hl-line">FLAVOR ARCHITECTURE</span>',
    b3Body: 'Blistered golden yuba, crisp emerald water spinach, glossy black wood-ear, and river snails levitate in vivid sculptural suspension.',
    b4Title: '<span class="hl-line">VERMILION CHILI OIL</span><span class="hl-line">CHROMATIC DIFFUSION</span>',
    b4Body: 'Every ingredient lands cleanly in unison while glowing scarlet chili oil blooms across the hot broth, uniting spice, tang, and umami.',
    b5Title: '<span class="hl-line">THE SIGNATURE LIFT</span><span class="hl-line">STEAMING &amp; VIBRANT</span>',
    b5Body: 'Ebony chopsticks raise translucent vermilion-glazed rice noodles through backlit steam, balancing snap, heat, and fermented bamboo depth.',
    b6Title: '<span class="hl-line">EASTERN SPICE</span><span class="hl-line">REIMAGINED GLOBALLY</span>',
    b6Body: 'From eight-hour simmered river-snail broth to 180-day clay-jar bamboo shoots, crafted for modern global palates.',
    ctaReserve: 'RESERVE TASTING',
    ctaMenu: 'EXPLORE MENU',
    menuTitle: 'SIGNATURE MENU',
    m1Name: 'HUANXILUO Classic Snail Broth',
    m1Desc: 'Eight-hour Liuzhou river-snail broth paired with crispy golden yuba, 180-day sour bamboo, fresh water spinach, and vermilion chili oil.',
    m2Name: 'Artisanal Dry-Tossed Luosifen',
    m2Desc: 'Concentrated umami snail-spice glaze coating springy rice noodles with double crispy yuba and roasted red-skin peanuts.',
    m3Name: 'Golden Crispy Egg Grand Bowl',
    m3Desc: 'Puffed blistered fried egg soaking up fiery broth, crowned with river snails and double blanched emerald water spinach.',
    m4Name: 'Iced Osmanthus Plum Brew',
    m4Desc: 'Slow-steeped Guangxi golden osmanthus and smoked plum over clear ice, crafted to cool and elevate the fiery broth.',
    storesTitle: 'GLOBAL FLAGSHIPS',
    s1: 'Yaobu Ancient Town Riverside Flagship, Liuzhou · Fresh Broth Daily',
    s2: 'West Nanjing Road Concept Bar, Shanghai · Live Noodle Counter',
    s3: 'Orchard Road International Flagship, Singapore · Fresh Broth Daily',
    s4: 'Soho Modern Guangxi Noodle Bar, London · Opening Soon',
    craftTitle: 'FIVE-FLAVOR HERITAGE',
    sp1Name: '8-Hour River-Snail Broth',
    sp1Desc: 'Wok-seared Liuzhou river snails simmered eight hours with pork marrow bones, perilla, sand ginger, and star anise.',
    sp2Name: '180-Day Clay-Jar Bamboo',
    sp2Desc: 'Spring mountain bamboo shoots naturally fermented in spring water inside clay urns for unmistakable tangy aroma.',
    sp3Name: '145°C Blistered Golden Yuba',
    sp3Desc: 'First-skimmed soy sheets flash-fried until airy and crisp, transforming into juicy ribbons once dipped in scarlet broth.',
    sp4Name: '12-Spice Vermilion Chili Oil',
    sp4Desc: 'Tiandeng bird-eye chilies infused in staged temperature pours with twelve Guangxi mountain spices.',
    resTitle: 'TASTING RESERVATION',
    fName: 'YOUR NAME',
    fContact: 'EMAIL OR PHONE',
    fSpice: 'CHILI OIL LEVEL',
    fBamboo: 'SOUR BAMBOO LEVEL',
    fExtra: 'SIGNATURE ADD-ONS',
    fSubmit: 'CONFIRM RESERVATION',
    fBack: 'BACK TO FILM',
  },
};

let currentLang = params.get('lang') === 'en' ? 'en' : 'zh';

const canvas = document.getElementById('cinema-canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const scrollTrack = document.getElementById('scroll-track');
const stageLoader = document.getElementById('stage-loader');
const loaderBarFill = document.getElementById('loader-bar-fill');
const loaderLabel = document.getElementById('loader-label');
const brandTopBtn = document.getElementById('brand-top-btn');
const langToggleBtn = document.getElementById('lang-toggle-btn');
const langLabel = document.getElementById('lang-label');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const progressFill = document.getElementById('progress-fill');

const prevActBtn = document.getElementById('prev-act-btn');
const nextActBtn = document.getElementById('next-act-btn');
const playToggleBtn = document.getElementById('play-toggle-btn');
const iconPlay = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');
const restartBtn = document.getElementById('restart-btn');

const beatCover = document.getElementById('beat-cover');
const beatToppings = document.getElementById('beat-toppings');
const beatBroth = document.getElementById('beat-broth');
const beatExploded = document.getElementById('beat-exploded');
const beatChili = document.getElementById('beat-chili');
const beatLift = document.getElementById('beat-lift');
const beatFinale = document.getElementById('beat-finale');

const menuDialog = document.getElementById('menu-dialog');
const storesDialog = document.getElementById('stores-dialog');
const craftDialog = document.getElementById('craft-dialog');
const tastingDialog = document.getElementById('tasting-dialog');
const allDialogs = [menuDialog, storesDialog, craftDialog, tastingDialog];

const tastingForm = document.getElementById('tasting-form');
const tastingReceipt = document.getElementById('tasting-receipt');
const formError = document.getElementById('form-error');
const receiptCode = document.getElementById('receipt-code');
const receiptSummary = document.getElementById('receipt-summary');

let TOTAL_FRAMES = 619;
let KEYFRAME_STOPS = [0, 95, 238, 333, 428, 523, 618];
const ACT_STOPS_P = [0.00, 0.14, 0.30, 0.50, 0.63, 0.80, 0.98];

const frameCache = new Map();
const frameInFlight = new Set();
const priorityQueue = [];
const backgroundQueue = [];

let activeFetches = 0;
const MAX_CONCURRENT_FETCHES = 4;

let targetP = initialP;
let displayP = initialP;
let lastDrawnIndex = -1;
let lastRenderedP = -1;
let isAutoPlaying = false;

let pointerTargetX = 0;
let pointerTargetY = 0;
let pointerX = 0;
let pointerY = 0;

let canvasW = 0;
let canvasH = 0;
let dpr = 1;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  langLabel.textContent = dict.langBtn;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
}

function frameUrl(idx) {
  return `assets/frames/f_${String(idx).padStart(4, '0')}.webp`;
}

function frameIndexForP(p) {
  const clamped = clamp(p, 0, 1);
  const rawIdx = Math.round(clamped * (TOTAL_FRAMES - 1));
  if (!reducedMotion) return rawIdx;
  let nearest = KEYFRAME_STOPS[0];
  let bestDist = Infinity;
  for (const stop of KEYFRAME_STOPS) {
    const d = Math.abs(stop - rawIdx);
    if (d < bestDist) {
      bestDist = d;
      nearest = stop;
    }
  }
  return nearest;
}

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  const stage = canvas.parentElement;
  const vw = stage ? stage.clientWidth : window.innerWidth;
  const vh = stage ? stage.clientHeight : window.innerHeight;
  canvasW = Math.max(1, Math.round(vw * dpr));
  canvasH = Math.max(1, Math.round(vh * dpr));
  if (canvas.width !== canvasW || canvas.height !== canvasH) {
    canvas.width = canvasW;
    canvas.height = canvasH;
    lastDrawnIndex = -1;
  }
}

function findBestLoadedFrame(desired) {
  if (frameCache.has(desired)) return desired;
  for (let delta = 1; delta <= 64; delta++) {
    if (desired - delta >= 0 && frameCache.has(desired - delta)) return desired - delta;
    if (desired + delta < TOTAL_FRAMES && frameCache.has(desired + delta)) return desired + delta;
  }
  if (frameCache.has(0)) return 0;
  return -1;
}

function drawFrameToCanvas(idx) {
  const img = frameCache.get(idx);
  if (!img || !img.naturalWidth || !img.naturalHeight) return false;

  const allowParallax = !screenshotMode && !reducedMotion && window.innerWidth > 820;
  const scaleBoost = allowParallax ? 1.016 : 1.0;

  const imgW = img.naturalWidth;
  const imgH = img.naturalHeight;
  const coverScale = Math.max(canvasW / imgW, canvasH / imgH) * scaleBoost;
  const drawW = imgW * coverScale;
  const drawH = imgH * coverScale;

  const offsetX = allowParallax ? pointerX * 6 * dpr : 0;
  const offsetY = allowParallax ? pointerY * 4 * dpr : 0;

  const dx = (canvasW - drawW) * 0.5 + offsetX;
  const dy = (canvasH - drawH) * 0.5 + offsetY;

  ctx.fillStyle = '#0E0C0B';
  ctx.fillRect(0, 0, canvasW, canvasH);
  ctx.drawImage(img, dx, dy, drawW, drawH);
  lastDrawnIndex = idx;
  return true;
}

function loadSingleFrame(idx, attempt = 0) {
  if (idx < 0 || idx >= TOTAL_FRAMES) return Promise.resolve(null);
  if (frameCache.has(idx)) return Promise.resolve(frameCache.get(idx));

  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = async () => {
      try {
        if (img.decode) await img.decode();
      } catch {
        // decode fallback
      }
      frameCache.set(idx, img);
      resolve(img);
    };
    img.onerror = () => {
      if (attempt < 2) {
        setTimeout(() => {
          loadSingleFrame(idx, attempt + 1).then(resolve);
        }, 120 * (attempt + 1));
      } else {
        resolve(null);
      }
    };
    img.src = frameUrl(idx);
  });
}

function enqueuePriority(idx) {
  if (idx < 0 || idx >= TOTAL_FRAMES) return;
  if (frameCache.has(idx) || frameInFlight.has(idx)) return;
  if (!priorityQueue.includes(idx)) {
    priorityQueue.unshift(idx);
  }
  pumpLoader();
}

function pumpLoader() {
  while (activeFetches < MAX_CONCURRENT_FETCHES) {
    let nextIdx = undefined;
    while (priorityQueue.length > 0 && nextIdx === undefined) {
      const candidate = priorityQueue.shift();
      if (!frameCache.has(candidate) && !frameInFlight.has(candidate)) {
        nextIdx = candidate;
      }
    }
    while (backgroundQueue.length > 0 && nextIdx === undefined) {
      const candidate = backgroundQueue.shift();
      if (!frameCache.has(candidate) && !frameInFlight.has(candidate)) {
        nextIdx = candidate;
      }
    }
    if (nextIdx === undefined) break;

    frameInFlight.add(nextIdx);
    activeFetches++;
    loadSingleFrame(nextIdx).finally(() => {
      frameInFlight.delete(nextIdx);
      activeFetches--;
      const desired = frameIndexForP(displayP);
      if (Math.abs(nextIdx - desired) <= 2) {
        lastDrawnIndex = -1;
      }
      pumpLoader();
    });
  }
}

function buildBackgroundQueues() {
  const seen = new Set();
  const pushUnique = (idx) => {
    if (idx < 0 || idx >= TOTAL_FRAMES || seen.has(idx) || frameCache.has(idx)) return;
    seen.add(idx);
    backgroundQueue.push(idx);
  };
  for (let i = 0; i < TOTAL_FRAMES; i += 4) pushUnique(i);
  for (let i = 2; i < TOTAL_FRAMES; i += 4) pushUnique(i);
  for (let i = 1; i < TOTAL_FRAMES; i += 2) pushUnique(i);
}

function setBeatState(el, opacity, yPx = 0, interactive = false) {
  const cleanOpacity = opacity < 0.004 ? 0 : opacity > 0.996 ? 1 : opacity;
  el.style.opacity = cleanOpacity.toFixed(4);
  el.style.transform = reducedMotion ? 'none' : `translate3d(0, ${yPx.toFixed(2)}px, 0)`;
  el.style.visibility = cleanOpacity === 0 ? 'hidden' : 'visible';
  if (cleanOpacity > 0.25) {
    el.removeAttribute('aria-hidden');
  } else {
    el.setAttribute('aria-hidden', 'true');
  }
  if (el === beatFinale) {
    el.classList.toggle('is-interactive', interactive && cleanOpacity > 0.45);
  }
}

function bellWindow(p, inStart, inEnd, outStart, outEnd) {
  if (p <= inStart || p >= outEnd) return 0;
  if (p < inEnd) return smoothstep(inStart, inEnd, p);
  if (p > outStart) return 1 - smoothstep(outStart, outEnd, p);
  return 1;
}

function driftY(p, inStart, inEnd, outStart, outEnd) {
  if (p < inEnd) return (1 - smoothstep(inStart, inEnd, p)) * 16;
  if (p > outStart) return -smoothstep(outStart, outEnd, p) * 14;
  return 0;
}

function nearestActIndex(p) {
  let idx = 0;
  let best = Infinity;
  for (let i = 0; i < ACT_STOPS_P.length; i++) {
    const d = Math.abs(ACT_STOPS_P[i] - p);
    if (d < best) {
      best = d;
      idx = i;
    }
  }
  return idx;
}

function scrollToProgress(p, instant = false) {
  const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
  window.scrollTo({
    top: Math.round(clamp(p, 0, 1) * maxScroll),
    behavior: instant || reducedMotion ? 'auto' : 'smooth',
  });
}

function setAutoPlay(playing) {
  isAutoPlaying = playing;
  playToggleBtn.classList.toggle('is-playing', playing);
  playToggleBtn.setAttribute('aria-pressed', String(playing));
  iconPlay.toggleAttribute('hidden', playing);
  iconPause.toggleAttribute('hidden', !playing);
}

function syncUI(p) {
  // Beat 0: Cover brand lockup
  const coverOp = 1 - smoothstep(0.02, 0.058, p);
  const coverY = -smoothstep(0.015, 0.058, p) * 18;
  setBeatState(beatCover, coverOp, coverY);

  // Beat 1: Six toppings
  setBeatState(beatToppings, bellWindow(p, 0.075, 0.105, 0.162, 0.192), driftY(p, 0.075, 0.105, 0.162, 0.192));

  // Beat 2: Broth & noodles
  setBeatState(beatBroth, bellWindow(p, 0.215, 0.248, 0.360, 0.390), driftY(p, 0.215, 0.248, 0.360, 0.390));

  // Beat 3: Exploded zero-gravity deconstruction
  setBeatState(beatExploded, bellWindow(p, 0.412, 0.445, 0.525, 0.555), driftY(p, 0.412, 0.445, 0.525, 0.555));

  // Beat 4: Chili oil diffusion
  setBeatState(beatChili, bellWindow(p, 0.575, 0.605, 0.678, 0.708), driftY(p, 0.575, 0.605, 0.678, 0.708));

  // Beat 5: Chopstick lift
  setBeatState(beatLift, bellWindow(p, 0.728, 0.758, 0.838, 0.868), driftY(p, 0.728, 0.758, 0.838, 0.868));

  // Beat 6: Finale
  const finOp = smoothstep(0.892, 0.935, p);
  setBeatState(beatFinale, finOp, (1 - finOp) * 16, true);

  prevActBtn.disabled = p <= 0.02;
  nextActBtn.disabled = p >= 0.96;

  progressFill.style.width = `${(clamp(p, 0, 1) * 100).toFixed(2)}%`;
}

function readScrollProgress() {
  const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
  return clamp(window.scrollY / maxScroll, 0, 1);
}

let lastTime = performance.now();

function tick(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;

  if (isAutoPlaying && !reducedMotion) {
    const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
    const nextP = targetP + dt / 24; // ~24 seconds full film sweep
    if (nextP >= 1) {
      targetP = 1;
      window.scrollTo(0, maxScroll);
      setAutoPlay(false);
    } else {
      targetP = nextP;
      window.scrollTo(0, nextP * maxScroll);
    }
  }

  if (reducedMotion) {
    displayP = targetP;
    pointerX = 0;
    pointerY = 0;
  } else {
    const smoothFactor = 1 - Math.exp(-12 * dt);
    displayP += (targetP - displayP) * smoothFactor;
    if (Math.abs(targetP - displayP) < 0.00008) {
      displayP = targetP;
    }
    const pFactor = 1 - Math.exp(-6 * dt);
    pointerX += (pointerTargetX - pointerX) * pFactor;
    pointerY += (pointerTargetY - pointerY) * pFactor;
  }

  const desiredIdx = frameIndexForP(displayP);
  if (!frameCache.has(desiredIdx)) {
    enqueuePriority(desiredIdx);
    enqueuePriority(desiredIdx + 1);
    enqueuePriority(desiredIdx - 1);
  }

  const bestIdx = findBestLoadedFrame(desiredIdx);
  const pointerMoving = !reducedMotion && (Math.abs(pointerTargetX - pointerX) > 0.002 || Math.abs(pointerTargetY - pointerY) > 0.002);
  if (bestIdx !== -1 && (bestIdx !== lastDrawnIndex || pointerMoving)) {
    drawFrameToCanvas(bestIdx);
  }

  if (Math.abs(displayP - lastRenderedP) > 0.00005 || lastRenderedP < 0) {
    syncUI(displayP);
    lastRenderedP = displayP;
  }

  requestAnimationFrame(tick);
}

function closeMobileDrawer() {
  mobileDrawer.hidden = true;
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

function wireInteractions() {
  window.addEventListener('scroll', () => {
    targetP = readScrollProgress();
  }, { passive: true });

  window.addEventListener('wheel', () => {
    if (isAutoPlaying) setAutoPlay(false);
  }, { passive: true });

  window.addEventListener('touchstart', () => {
    if (isAutoPlaying) setAutoPlay(false);
  }, { passive: true });

  window.addEventListener('resize', () => {
    resizeCanvas();
    const best = findBestLoadedFrame(frameIndexForP(displayP));
    if (best !== -1) drawFrameToCanvas(best);
  });

  window.addEventListener('pointermove', (e) => {
    if (reducedMotion || window.innerWidth <= 820) return;
    pointerTargetX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerTargetY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  brandTopBtn.addEventListener('click', () => {
    setAutoPlay(false);
    closeMobileDrawer();
    scrollToProgress(0);
  });

  langToggleBtn.addEventListener('click', () => {
    applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });

  mobileMenuBtn.addEventListener('click', () => {
    const opening = mobileDrawer.hidden;
    mobileDrawer.hidden = !opening;
    mobileMenuBtn.setAttribute('aria-expanded', String(opening));
  });

  document.querySelectorAll('[data-jump-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setAutoPlay(false);
      closeMobileDrawer();
      const actIdx = Number(btn.getAttribute('data-jump-act')) || 0;
      const destP = ACT_STOPS_P[clamp(actIdx, 0, ACT_STOPS_P.length - 1)];
      scrollToProgress(destP);
    });
  });

  prevActBtn.addEventListener('click', () => {
    setAutoPlay(false);
    const cur = nearestActIndex(displayP);
    scrollToProgress(ACT_STOPS_P[Math.max(0, cur - 1)]);
  });

  nextActBtn.addEventListener('click', () => {
    setAutoPlay(false);
    const cur = nearestActIndex(displayP);
    scrollToProgress(ACT_STOPS_P[Math.min(ACT_STOPS_P.length - 1, cur + 1)]);
  });

  playToggleBtn.addEventListener('click', () => {
    if (!isAutoPlaying && targetP >= 0.98) {
      targetP = 0;
      window.scrollTo(0, 0);
    }
    setAutoPlay(!isAutoPlaying);
  });

  restartBtn.addEventListener('click', () => {
    setAutoPlay(false);
    scrollToProgress(0);
  });

  document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setAutoPlay(false);
      closeMobileDrawer();
      const id = btn.getAttribute('data-open-dialog');
      const dlg = document.getElementById(id);
      if (dlg && typeof dlg.showModal === 'function') {
        if (id === 'tasting-dialog') {
          tastingForm.hidden = false;
          tastingReceipt.hidden = true;
          formError.hidden = true;
        }
        dlg.showModal();
      }
    });
  });

  document.querySelectorAll('[data-switch-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      allDialogs.forEach((d) => { if (d.open) d.close(); });
      const targetId = btn.getAttribute('data-switch-dialog');
      const targetDlg = document.getElementById(targetId);
      if (targetDlg) {
        if (targetId === 'tasting-dialog') {
          tastingForm.hidden = false;
          tastingReceipt.hidden = true;
          formError.hidden = true;
        }
        targetDlg.showModal();
      }
    });
  });

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dlg = btn.closest('dialog');
      if (dlg && dlg.open) dlg.close();
    });
  });

  allDialogs.forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  tastingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(tastingForm);
    const name = String(formData.get('name') || '').trim();
    const contact = String(formData.get('contact') || '').trim();
    const spice = String(formData.get('spice') || '柳州本味中辣');
    const bamboo = String(formData.get('bamboo') || '灵魂双倍酸笋');
    const extra = String(formData.get('extra') || '');

    if (!name || !contact) {
      formError.textContent = currentLang === 'en'
        ? 'Please enter your name and contact details to confirm your tasting.'
        : '请填写您的称呼与联络方式，以便安排欢喜螺鲜煮批次。';
      formError.hidden = false;
      return;
    }
    formError.hidden = true;

    const seqNum = String(Math.floor(101 + Math.random() * 280)).padStart(4, '0');
    const code = `HXL-2026-${seqNum}`;
    receiptCode.textContent = code;
    receiptSummary.textContent = currentLang === 'en'
      ? `Thank you, ${name}. Your bespoke bowl (${spice} / ${bamboo} / ${extra}) is reserved. Confirmation will be sent to ${contact}.`
      : `${name} 贵宾，您的欢喜螺定制单「${spice} · ${bamboo} · ${extra}」已录入今日鲜煮排期，我们将通过 ${contact} 发送确认通知。`;
    tastingForm.hidden = true;
    tastingReceipt.hidden = false;
  });
}

async function loadManifest() {
  try {
    const res = await fetch('assets/frames/manifest.json', { cache: 'no-cache' });
    if (res.ok) {
      const m = await res.json();
      if (typeof m.count === 'number' && m.count > 0) {
        TOTAL_FRAMES = m.count;
      }
      if (m.keyframes) {
        KEYFRAME_STOPS = [
          m.keyframes.k1_dry ?? 0,
          m.keyframes.k2_toppings ?? 95,
          m.keyframes.k3_broth_noodles ?? 238,
          m.keyframes.k4_exploded ?? 333,
          m.keyframes.k5_chili_bowl ?? 428,
          m.keyframes.k6_chopstick_lift ?? 523,
          m.keyframes.k7_banquet ?? (TOTAL_FRAMES - 1),
        ];
      }
    }
  } catch {
    // defaults
  }
}

async function boot() {
  applyLanguage(currentLang);
  resizeCanvas();
  await loadManifest();

  if (hasInitialP) {
    const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
    window.scrollTo(0, initialP * maxScroll);
    targetP = initialP;
    displayP = initialP;
  }

  if (screenshotMode) {
    stageLoader.classList.add('is-ready');
    stageLoader.style.display = 'none';
    const targetIdx = frameIndexForP(initialP);
    await loadSingleFrame(targetIdx);
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    resizeCanvas();
    drawFrameToCanvas(targetIdx);
    syncUI(initialP);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    document.body.id = 'screenshot-ready';
    return;
  }

  if (recordMode) {
    stageLoader.classList.add('is-ready');
    stageLoader.style.display = 'none';
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    resizeCanvas();
    await loadSingleFrame(0);
    drawFrameToCanvas(0);
    syncUI(0);
    window.__CINEMA_SEEK__ = async (p, playing = true) => {
      const clamped = clamp(p, 0, 1);
      const idx = frameIndexForP(clamped);
      if (!frameCache.has(idx)) {
        await loadSingleFrame(idx);
      }
      // Pre-warm upcoming frames asynchronously
      for (let look = 1; look <= 6; look++) {
        const next = idx + look;
        if (next < TOTAL_FRAMES && !frameCache.has(next) && !frameInFlight.has(next)) {
          loadSingleFrame(next);
        }
      }
      drawFrameToCanvas(idx);
      syncUI(clamped);
      setAutoPlay(playing);
      await new Promise((r) => requestAnimationFrame(r));
      return idx;
    };
    window.__CINEMA_TOTAL_FRAMES__ = TOTAL_FRAMES;
    document.body.id = 'record-ready';
    return;
  }

  wireInteractions();

  const startIdx = frameIndexForP(displayP);
  await loadSingleFrame(startIdx);
  drawFrameToCanvas(startIdx);
  syncUI(displayP);

  const anchors = new Set([startIdx, ...KEYFRAME_STOPS]);
  for (let i = 0; i < TOTAL_FRAMES; i += 16) anchors.add(i);
  const anchorList = Array.from(anchors).filter((i) => !frameCache.has(i));

  let loadedAnchors = 0;
  const totalAnchors = Math.max(1, anchorList.length);
  const anchorBatch = 4;

  for (let i = 0; i < anchorList.length; i += anchorBatch) {
    const slice = anchorList.slice(i, i + anchorBatch);
    await Promise.all(
      slice.map(async (idx) => {
        await loadSingleFrame(idx);
        loadedAnchors++;
        const pct = Math.round((loadedAnchors / totalAnchors) * 100);
        loaderBarFill.style.width = `${pct}%`;
        loaderLabel.textContent = `LOADING ${pct}%`;
      }),
    );
  }

  if (document.fonts && document.fonts.ready) {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);
  }

  loaderBarFill.style.width = '100%';
  stageLoader.classList.add('is-ready');

  buildBackgroundQueues();
  pumpLoader();
  requestAnimationFrame(tick);
}

boot();
