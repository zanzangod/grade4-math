/* =========================================================
   小獅數學探險島 — 核心工具庫 (音效、彩紙、進度、分數/中文數字格式化、計算紙)
   ========================================================= */

window.MathApp = window.MathApp || {};

(function (App) {
  const STORAGE_KEY = 'g4_math_adventure_v1';

  // ---------- 1. 單元清單與段考設定（對應翰林四上・四下數學目錄） ----------
  App.UNITS = {};     // 翰林 4上 (id: 1..10)
  App.UNITS_4B = {};  // 翰林 4下 (id: 1..10)
  App.UNIT_GUIDES = {}; // { '4a_1': { meowUrl, items: [...] }, '4b_1': ... }

  App.getUnit = function (sem, id) {
    return sem === '4b' ? App.UNITS_4B[id] : App.UNITS[id];
  };

  App.EXAM_PACKS = [
    {
      id: 'exam1',
      sem: '4a',
      tag: '四上・第 6 回 階段考',
      title: '第一次成績考查',
      scope: '四上 第 1 ～ 3 單元',
      unitIds: [1, 2, 3]
    },
    {
      id: 'midterm',
      sem: '4a',
      tag: '四上・期中考範圍',
      title: '四上期中成績考查',
      scope: '四上 第 1 ～ 5 單元',
      unitIds: [1, 2, 3, 4, 5]
    },
    {
      id: 'exam2',
      sem: '4a',
      tag: '四上・第 15 回 階段考',
      title: '第二次成績考查',
      scope: '四上 第 4 ～ 7 單元',
      unitIds: [4, 5, 6, 7]
    },
    {
      id: 'final',
      sem: '4a',
      tag: '四上・期末考範圍',
      title: '四上期末成績考查',
      scope: '四上 第 6 ～ 10 單元',
      unitIds: [6, 7, 8, 9, 10]
    },
    {
      id: 'master',
      sem: '4a',
      tag: '四上・素養總挑戰',
      title: '四上全冊素養評量',
      scope: '四上 第 1 ～ 10 單元綜合',
      unitIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    }
  ];

  App.EXAM_PACKS_4B = [
    {
      id: '4b_midterm',
      sem: '4b',
      tag: '四下・期中考範圍',
      title: '四下期中成績考查',
      scope: '四下 第 1 ～ 5 單元',
      unitIds: [1, 2, 3, 4, 5]
    },
    {
      id: '4b_final',
      sem: '4b',
      tag: '四下・期末考範圍',
      title: '四下期末成績考查',
      scope: '四下 第 6 ～ 10 單元',
      unitIds: [6, 7, 8, 9, 10]
    },
    {
      id: '4b_master',
      sem: '4b',
      tag: '四下・素養總挑戰',
      title: '四下全冊素養評量',
      scope: '四下 第 1 ～ 10 單元綜合',
      unitIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    }
  ];

  // ---------- 2. 進度儲存 ----------
  App.state = {
    soundOn: true,
    progress: {} // { unitId: { stars: 0..3, solved: 0, bestScore: 0 } }
  };

  App.loadProgress = function () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          App.state.progress = parsed.progress || {};
          if (typeof parsed.soundOn === 'boolean') {
            App.state.soundOn = parsed.soundOn;
          }
        }
      }
    } catch (e) {
      // 忽略私密瀏覽等儲存錯誤
    }
  };

  App.saveProgress = function () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        soundOn: App.state.soundOn,
        progress: App.state.progress
      }));
    } catch (e) {}
  };

  App.recordResult = function (key, score, total) {
    const prev = App.state.progress[key] || { stars: 0, solved: 0, bestScore: 0 };
    const ratio = total > 0 ? score / total : 0;
    const earnedStars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.4 ? 1 : 0;
    App.state.progress[key] = {
      stars: Math.max(prev.stars, earnedStars),
      solved: prev.solved + score,
      bestScore: Math.max(prev.bestScore, Math.round(ratio * 100))
    };
    App.saveProgress();
    App.updateTopbarStars();
    return earnedStars;
  };

  App.getTotalStars = function () {
    return Object.values(App.state.progress).reduce((sum, item) => sum + (item.stars || 0), 0);
  };

  App.updateTopbarStars = function () {
    const el = document.getElementById('total-stars');
    if (el) el.textContent = App.getTotalStars();
  };

  // ---------- 3. Web Audio 溫和音效 ----------
  let audioCtx = null;
  function getAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    return audioCtx;
  }

  App.playSound = function (type) {
    if (!App.state.soundOn) return;
    const ctx = getAudio();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const playTone = (freq, start, dur, wave = 'sine', gainVal = 0.12) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(gainVal, now + start);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur);
    };

    if (type === 'correct') {
      playTone(523.25, 0, 0.14, 'triangle', 0.14);
      playTone(659.25, 0.09, 0.18, 'triangle', 0.14);
      playTone(783.99, 0.18, 0.25, 'triangle', 0.14);
    } else if (type === 'wrong') {
      playTone(260, 0, 0.16, 'sawtooth', 0.08);
      playTone(210, 0.14, 0.22, 'sawtooth', 0.08);
    } else if (type === 'click') {
      playTone(460, 0, 0.06, 'sine', 0.07);
    } else if (type === 'fanfare') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone(f, i * 0.1, 0.28, 'triangle', 0.15);
      });
    }
  };

  // ---------- 4. 彩紙慶祝特效 ----------
  App.launchConfetti = function () {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#FFB703', '#219EBC', '#2A9D8F', '#E76F51', '#7C6BBF', '#FF6B9D'];
    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 8 + Math.random() * 8,
      h: 6 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 5,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 110) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  };

  // ---------- 5. 數學輔助工具 ----------
  App.randInt = function (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  App.pick = function (arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  };

  App.shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  App.formatNum = function (n) {
    return Number(n).toLocaleString('en-US');
  };

  // 數字轉台灣國小標準國字讀法（支援至 1 億）
  App.numberToChinese = function (num) {
    num = Math.floor(Number(num));
    if (num === 0) return '零';
    const digits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
    const units = ['', '十', '百', '千'];

    function fourDigitsToZh(n) {
      let str = '';
      let zeroFlag = false;
      const d = [
        Math.floor(n / 1000) % 10,
        Math.floor(n / 100) % 10,
        Math.floor(n / 10) % 10,
        n % 10
      ];
      for (let i = 0; i < 4; i++) {
        if (d[i] === 0) {
          if (str !== '') zeroFlag = true;
        } else {
          if (zeroFlag) {
            str += '零';
            zeroFlag = false;
          }
          str += digits[d[i]] + units[3 - i];
        }
      }
      return str;
    }

    const yi = Math.floor(num / 100000000);
    const wan = Math.floor((num % 100000000) / 10000);
    const ge = num % 10000;

    let res = '';
    if (yi > 0) {
      res += fourDigitsToZh(yi) + '億';
    }
    if (wan > 0) {
      if (yi > 0 && wan < 1000) res += '零';
      res += fourDigitsToZh(wan) + '萬';
    }
    if (ge > 0) {
      if ((yi > 0 || wan > 0) && ge < 1000) {
        res += '零';
      } else if (yi > 0 && wan === 0) {
        res += '零';
      }
      res += fourDigitsToZh(ge);
    }
    // 10~19 習慣讀作「十、十一...」（僅當沒有更高位時）
    if (num >= 10 && num < 20) {
      res = res.replace(/^一十/, '十');
    }
    return res;
  };

  App.fracHTML = function (num, den) {
    return `<span class="frac"><span class="frac-top">${num}</span><span class="frac-bot">${den}</span></span>`;
  };

  App.mixedFracHTML = function (whole, num, den) {
    if (num === 0) return `<span class="math-num">${whole}</span>`;
    if (whole === 0) return App.fracHTML(num, den);
    return `<span class="mixed-frac"><span class="mixed-whole math-num">${whole}</span>${App.fracHTML(num, den)}</span>`;
  };

  // ---------- 6. 手寫計算白板初始化 ----------
  App.initScratchpad = function () {
    const drawer = document.getElementById('scratchpad-drawer');
    const toggleBtn = document.getElementById('btn-scratchpad');
    const closeBtn = document.getElementById('sp-close');
    const clearBtn = document.getElementById('sp-clear');
    const eraserBtn = document.getElementById('sp-eraser');
    const canvas = document.getElementById('scratchpad-canvas');
    if (!drawer || !canvas) return;

    const ctx = canvas.getContext('2d');
    let drawing = false;
    let penColor = '#1E293B';
    let isEraser = false;

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      if (rect.width === 0) return;
      const snapshot = canvas.toDataURL();
      canvas.width = rect.width;
      canvas.height = rect.height;
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = snapshot;
    }

    function openDrawer() {
      drawer.classList.toggle('hidden');
      toggleBtn.classList.toggle('active', !drawer.classList.contains('hidden'));
      if (!drawer.classList.contains('hidden')) {
        setTimeout(resizeCanvas, 20);
      }
    }

    toggleBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', () => {
      drawer.classList.add('hidden');
      toggleBtn.classList.remove('active');
    });

    clearBtn.addEventListener('click', () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    eraserBtn.addEventListener('click', () => {
      isEraser = !isEraser;
      eraserBtn.classList.toggle('active', isEraser);
    });

    drawer.querySelectorAll('.sp-color').forEach((btn) => {
      btn.addEventListener('click', () => {
        isEraser = false;
        eraserBtn.classList.remove('active');
        penColor = btn.dataset.color;
        drawer.querySelectorAll('.sp-color').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }

    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const pos = getPos(e);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (isEraser) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = 22;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = penColor;
        ctx.lineWidth = 3.5;
      }
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    });

    const stopDraw = () => { drawing = false; };
    canvas.addEventListener('pointerup', stopDraw);
    canvas.addEventListener('pointercancel', stopDraw);
  };
})(window.MathApp);
