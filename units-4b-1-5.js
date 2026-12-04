/* =========================================================
   小獅數學探險島 — 翰林四下 第 1 ～ 5 單元
   1. 概數  2. 四則運算  3. 垂直、平行和四邊形  4. 分數(1)  5. 形體的大小
   ========================================================= */

window.MathApp = window.MathApp || {};

(function (App) {
  const { randInt, pick, shuffle, formatNum, fracHTML, mixedFracHTML } = App;

  function makeMCQ(base, correctVal, distractors) {
    const set = [correctVal];
    for (const d of distractors) {
      if (d !== undefined && d !== null && !set.includes(d)) set.push(d);
      if (set.length === 4) break;
    }
    const mixed = shuffle(set);
    return { ...base, options: mixed, answerIndex: mixed.indexOf(correctVal) };
  }

  // =========================================================
  // 四下 單元 1：概數
  // =========================================================
  App.UNIT_GUIDES['4b_1'] = {
    meowUrl: 'https://meow911.com/4b03/',
    items: [
      {
        type: '題型 (1)',
        title: '無條件進入法',
        rule: '只要指定位數的後面「不完全是 0」，就一律往前進 1，後面全部變 0（常用於：最少要帶幾張百元鈔、最少需要幾台車）。',
        example: '3,412 用無條件進入法取概數到百位是多少？',
        solution: '百位後面是 12（不是 0），所以百位 4 進 1 變 5 → 約 3,500。'
      },
      {
        type: '題型 (2)',
        title: '無條件捨去法',
        rule: '指定位數後面的數字不管多大，一律直接砍掉變 0（常用於：最多能裝滿幾箱、最多能買幾張）。',
        example: '3,498 用無條件捨去法取概數到百位是多少？',
        solution: '百位後面的 98 直接捨去 → 約 3,400。'
      },
      {
        type: '題型 (3)',
        title: '四捨五入法',
        rule: '只看指定位數的「下一位」：0～4 捨去，5～9 進位（符號常用 ≈ 或 ≒ 表示大約）。',
        example: '6,549 用四捨五入法取概數到千位是多少？',
        solution: '取到千位要看「百位」是 5（滿 5 進位）→ 約 7,000。'
      },
      {
        type: '題型 (4)',
        title: '三種方法情境辨識',
        rule: '看到「大約、差不多、將近」就是概數！付款／叫車怕不夠用「無條件進入」，包裝／買東西看最多用「無條件捨去」。',
        example: '買 1,230 元的鞋子，只帶百元鈔最少要付幾張？',
        solution: '怕錢不夠要用「無條件進入法」取到百位 ＝ 1,300 元 → 最少付 13 張百元鈔。'
      }
    ]
  };

  App.UNITS_4B[1] = {
    id: 1,
    sem: '4b',
    title: '概數',
    icon: '🎯',
    accent: '#E76F51',
    shortDesc: '掌握無條件進入法、無條件捨去法與四捨五入法，分辨生活情境該用哪一種！',
    teacherTip: '教學小秘訣：取概數到「百位」時，請孩子用手指指著「百位」，再把後面的數字圈起來決定進位還是捨去！',
    renderLab(container) {
      let num = 4638;
      let unit = 100; // 10, 100, 1000

      function render() {
        const placeName = unit === 10 ? '十位' : unit === 100 ? '百位' : '千位';
        const rem = num % unit;
        const floorVal = num - rem;
        const ceilVal = rem === 0 ? num : floorVal + unit;
        const nextDigit = Math.floor((num % unit) / (unit / 10));
        const roundVal = nextDigit >= 5 ? floorVal + unit : floorVal;

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>三種取概數比較機：</strong>輸入或隨機換一個數字，切換要取到「十位 / 百位 / 千位」，一次看懂三種方法的差別！</div>
          </div>

          <div class="lab-controls">
            <label>原數：<input id="u4b1-num" type="number" min="100" max="99999" value="${num}" style="width:110px;padding:6px 10px;border-radius:10px;border:2px solid #E8E2D2;font-weight:800"></label>
            <button class="btn btn-sm btn-soft" id="u4b1-apply">套用</button>
            <button class="btn btn-sm btn-sun" id="u4b1-rand">🎲 隨機換數</button>
            <span style="margin-left:8px;font-weight:800;">取到：</span>
            ${[[10, '十位'], [100, '百位'], [1000, '千位']].map(([u, lbl]) =>
              `<button class="btn btn-sm ${unit === u ? 'btn-coral' : 'btn-soft'}" data-u="${u}">${lbl}</button>`
            ).join('')}
          </div>

          <div style="text-align:center;background:#1E293B;color:#FFFFFF;border-radius:16px;padding:16px;margin-bottom:16px;">
            <div style="font-size:0.9rem;opacity:0.8;">把這個數取概數到「${placeName}」（下一位關鍵數字是 <b style="color:#FFD166">${nextDigit}</b>）</div>
            <div style="font-size:2.2rem;font-weight:900;color:#FFD166;" class="math-num">${formatNum(num)}</div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;text-align:center;">
            <div style="background:#FFF0EC;border:2.5px solid #F4B3A4;border-radius:16px;padding:16px;">
              <div style="font-weight:900;color:#C85337;">⬆️ 無條件進入法</div>
              <div style="font-size:1.9rem;font-weight:900;margin:8px 0;" class="math-num">≈ ${formatNum(ceilVal)}</div>
              <div style="font-size:0.86rem;color:#5B677A;">${rem === 0 ? '後面剛好都是 0，不需進位' : `後面是 ${rem}（非 0），一律進 1`}</div>
            </div>
            <div style="background:#EEF9FC;border:2.5px solid #B6E3EE;border-radius:16px;padding:16px;">
              <div style="font-weight:900;color:#14768F;">⬇️ 無條件捨去法</div>
              <div style="font-size:1.9rem;font-weight:900;margin:8px 0;" class="math-num">≈ ${formatNum(floorVal)}</div>
              <div style="font-size:0.86rem;color:#5B677A;">後面的 ${rem} 全部直接捨去變 0</div>
            </div>
            <div style="background:#E6F9F5;border:2.5px solid #9EE3D7;border-radius:16px;padding:16px;">
              <div style="font-weight:900;color:#1F7A6F;">⚖️ 四捨五入法</div>
              <div style="font-size:1.9rem;font-weight:900;margin:8px 0;" class="math-num">≈ ${formatNum(roundVal)}</div>
              <div style="font-size:0.86rem;color:#5B677A;">下一位是 ${nextDigit}（${nextDigit >= 5 ? '≧ 5 進位' : '≦ 4 捨去'}）</div>
            </div>
          </div>
        `;

        container.querySelector('#u4b1-apply').addEventListener('click', () => {
          num = Math.min(99999, Math.max(100, Number(container.querySelector('#u4b1-num').value) || 4638));
          App.playSound('click');
          render();
        });
        container.querySelector('#u4b1-rand').addEventListener('click', () => {
          num = randInt(1015, 98765);
          App.playSound('click');
          render();
        });
        container.querySelectorAll('[data-u]').forEach((b) => {
          b.addEventListener('click', () => {
            unit = Number(b.dataset.u);
            App.playSound('click');
            render();
          });
        });
      }
      render();
    },
    generateQuestion() {
      const unit = pick([100, 1000]);
      const pName = unit === 100 ? '百位' : '千位';
      const n = randInt(2105, 89875);
      const rem = n % unit;
      const floorV = n - rem;
      const ceilV = rem === 0 ? n : floorV + unit;
      const nextD = Math.floor(rem / (unit / 10));
      const roundV = nextD >= 5 ? floorV + unit : floorV;

      const method = pick(['ceil', 'floor', 'round']);
      const methodLabel = method === 'ceil' ? '無條件進入法' : method === 'floor' ? '無條件捨去法' : '四捨五入法';
      const ans = method === 'ceil' ? ceilV : method === 'floor' ? floorV : roundV;

      return makeMCQ({
        tag: methodLabel,
        text: `把 <span class="math-num">${formatNum(n)}</span> 用「<b>${methodLabel}</b>」取概數到<b>${pName}</b>，結果是多少？`,
        hint: method === 'round'
          ? `取到${pName}要看下一位數字「${nextD}」，5 以上進位、4 以下捨去！`
          : method === 'ceil'
            ? `只要${pName}後面不完全是 0，就要往前進 1！`
            : `${pName}後面的數字全部直接變 0！`,
        explanation: `${formatNum(n)} 用${methodLabel}取到${pName}，結果是 ${formatNum(ans)}。`
      }, formatNum(ans), [
        formatNum(ans + unit),
        formatNum(Math.max(unit, ans - unit)),
        formatNum(ans + unit * 2),
        formatNum(n)
      ]);
    }
  };

  // =========================================================
  // 四下 單元 2：四則運算
  // =========================================================
  App.UNIT_GUIDES['4b_2'] = {
    meowUrl: 'https://meow911.com/4a08/',
    items: [
      {
        type: '題型 (1)',
        title: '三步驟四則混合運算',
        rule: '牢記口訣：① 括號最優先 ② 先乘除、後加減 ③ 同級由左而右，沒算到的照抄！',
        example: '計算 200 － 15 × 6 ＋ 30',
        solution: '先算乘法 15×6＝90 → 200 － 90 ＋ 30 → 由左而右 110 ＋ 30 ＝ 140。'
      },
      {
        type: '題型 (2)',
        title: '連加與連乘的巧算（湊整十／整百）',
        rule: '連加、連乘可以交換位置或先湊「好朋友」：25×4＝100、125×8＝1000、64＋36＝100！',
        example: '巧算 25 × 17 × 4',
        solution: '先把 25 × 4 ＝ 100，再算 100 × 17 ＝ 1,700！'
      },
      {
        type: '題型 (3)',
        title: '連減與連除的性質',
        rule: '連續減兩個數 ＝ 減去兩數之和：a － b － c ＝ a － (b ＋ c)；連續除 ＝ 除以兩數之積。',
        example: '巧算 350 － 68 － 32',
        solution: '68 ＋ 32 ＝ 100 → 350 － 100 ＝ 250！'
      }
    ]
  };

  App.UNITS_4B[2] = {
    id: 2,
    sem: '4b',
    title: '四則運算',
    icon: '🧮',
    accent: '#219EBC',
    shortDesc: '挑戰三步驟四則混合計算，並學會用湊整百、連減與連除性質快速巧算。',
    teacherTip: '教學小秘訣：帶孩子背熟「巧算好朋友」：25×4＝100、125×8＝1000，遇到連乘就會眼睛發亮！',
    renderLab(container) {
      const tricks = [
        {
          name: '連乘湊 100',
          expr: '25 × 19 × 4',
          step1: '(25 × 4) × 19',
          step2: '100 × 19 ＝ 1,900',
          why: '乘法有交換律和結合律，先算 25 × 4 ＝ 100 超輕鬆！'
        },
        {
          name: '連減變括號加',
          expr: '420 － 64 － 36',
          step1: '420 － (64 ＋ 36)',
          step2: '420 － 100 ＝ 320',
          why: '連續減去 64 和 36，等於一次減去 (64＋36) ＝ 100！'
        },
        {
          name: '連除變括號乘',
          expr: '360 ÷ 4 ÷ 5',
          step1: '360 ÷ (4 × 5)',
          step2: '360 ÷ 20 ＝ 18',
          why: '連續除以 4 再除以 5，等於一次除以 (4×5) ＝ 20！'
        }
      ];
      let idx = 0;

      function render() {
        const t = tricks[idx];
        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>四則巧算魔法屋：</strong>點選不同巧算招式，看看怎麼把難算的題目一秒變心算！</div>
          </div>
          <div class="lab-controls">
            ${tricks.map((item, i) => `<button class="btn btn-sm ${i === idx ? 'btn-primary' : 'btn-soft'}" data-i="${i}">${item.name}</button>`).join('')}
          </div>
          <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:24px;text-align:center;">
            <div style="font-size:1.8rem;font-weight:900;margin-bottom:10px;" class="math-num">${t.expr}</div>
            <div style="font-size:1.5rem;font-weight:900;color:#219EBC;margin-bottom:10px;" class="math-num">＝ ${t.step1}</div>
            <div style="font-size:1.8rem;font-weight:900;color:#2A9D8F;margin-bottom:14px;" class="math-num">＝ ${t.step2} ✨</div>
            <div style="display:inline-block;background:#FFF6D6;padding:8px 16px;border-radius:999px;font-weight:800;color:#7A4E00;">💡 ${t.why}</div>
          </div>
        `;
        container.querySelectorAll('[data-i]').forEach((b) => {
          b.addEventListener('click', () => {
            App.playSound('click');
            idx = Number(b.dataset.i);
            render();
          });
        });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 3);
      if (type === 1) {
        const mid = randInt(11, 29);
        const ans = 100 * mid;
        return makeMCQ({
          tag: '連乘巧算',
          text: `用巧算算算看：<span class="math-num">25 × ${mid} × 4 ＝ ？</span>`,
          hint: '先把好朋友 25 × 4 乘起來等於 100！',
          explanation: `25 × 4 ＝ 100，100 × ${mid} ＝ ${formatNum(ans)}。`
        }, formatNum(ans), [formatNum(ans + 100), formatNum(ans - 100), formatNum(mid * 25), formatNum(ans * 10)]);
      } else if (type === 2) {
        const a = randInt(250, 580);
        const b = randInt(22, 68);
        const c = 100 - b;
        const ans = a - 100;
        return makeMCQ({
          tag: '連減性質',
          text: `算算看：<span class="math-num">${a} － ${b} － ${c} ＝ ？</span>`,
          hint: `觀察 ${b} ＋ ${c} 剛好是多少？連續減兩數等於減去兩數的和！`,
          explanation: `${b} ＋ ${c} ＝ 100，所以 ${a} － 100 ＝ ${ans}。`
        }, `${ans}`, [`${ans + 10}`, `${ans - 10}`, `${a - b + c}`, `${ans + 100}`]);
      } else {
        const a = randInt(150, 300);
        const b = randInt(12, 20);
        const c = randInt(3, 5);
        const d = randInt(20, 60);
        const ans = a - b * c + d;
        return makeMCQ({
          tag: '三步驟混合計算',
          text: `算算看：<span class="math-num">${a} － ${b} × ${c} ＋ ${d} ＝ ？</span>`,
          hint: '先算乘法，再由左往右算減法和加法！',
          explanation: `先算 ${b} × ${c} ＝ ${b * c} → ${a} － ${b * c} ＋ ${d} ＝ ${a - b * c} ＋ ${d} ＝ ${ans}。`
        }, `${ans}`, [`${a - b * c - d}`, `${ans + 10}`, `${ans - 10}`, `${(a - b) * c}`]);
      }
    }
  };

  // =========================================================
  // 四下 單元 3：垂直、平行和四邊形
  // =========================================================
  App.UNIT_GUIDES['4b_3'] = {
    meowUrl: 'https://meow911.com/4b02/',
    items: [
      {
        type: '題型 (1)',
        title: '垂直與平行',
        rule: '兩條直線相交成 90°（直角）叫做「互相垂直」；兩條直線同時垂直於同一條直線且永不相交叫做「互相平行」。',
        example: '長方形相鄰的兩條邊是什麼關係？相對的兩條邊呢？',
        solution: '相鄰兩邊互相「垂直」；相對兩邊互相「平行」。'
      },
      {
        type: '題型 (2)',
        title: '五種四邊形特徵比較',
        rule: '兩組對邊平行：正方形、長方形、平行四邊形、菱形。只有「一組」對邊平行：梯形！',
        example: '四條邊都一樣長，但四個角「不一定是直角」的是什麼四邊形？',
        solution: '菱形！（如果四個角都是直角，就是正方形。）'
      },
      {
        type: '題型 (3)',
        title: '對角線的性質',
        rule: '對角線互相垂直：正方形、菱形。對角線一樣長：正方形、長方形。',
        example: '哪兩種四邊形的對角線一定互相垂直？',
        solution: '正方形和菱形。'
      }
    ]
  };

  const QUADS = [
    { name: '正方形', parallel: '2 組對邊平行', sides: '4 條邊一樣長', angles: '4 個都是直角 (90°)', diag: '等長且互相垂直平分', pts: '80,35 220,35 220,175 80,175', color: '#219EBC' },
    { name: '長方形', parallel: '2 組對邊平行', sides: '兩組對邊分別等長', angles: '4 個都是直角 (90°)', diag: '等長且互相平分', pts: '45,50 255,50 255,165 45,165', color: '#2A9D8F' },
    { name: '平行四邊形', parallel: '2 組對邊平行', sides: '兩組對邊分別等長', angles: '兩組對角分別相等', diag: '互相平分', pts: '80,50 260,50 220,165 40,165', color: '#FFB703' },
    { name: '菱形', parallel: '2 組對邊平行', sides: '4 條邊一樣長', angles: '兩組對角分別相等', diag: '互相垂直平分', pts: '150,25 245,105 150,185 55,105', color: '#E76F51' },
    { name: '梯形', parallel: '只有 1 組對邊平行', sides: '上底和下底平行', angles: '不一定相等', diag: '不一定相等', pts: '95,45 205,45 255,165 45,165', color: '#7C6BBF' }
  ];

  App.UNITS_4B[3] = {
    id: 3,
    sem: '4b',
    title: '垂直、平行和四邊形',
    icon: '🔷',
    accent: '#7C6BBF',
    shortDesc: '認識垂直與平行線，探索正方形、長方形、平行四邊形、菱形與梯形的特徵。',
    teacherTip: '教學小秘訣：用「有幾組平行對邊」當第一道分類關卡，一眼就能把「梯形（只有 1 組）」和其他四種分開！',
    renderLab(container) {
      let idx = 0;
      let showDiag = true;

      function render() {
        const q = QUADS[idx];
        const coords = q.pts.split(' ').map((p) => p.split(',').map(Number));
        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>四邊形家族圖鑑：</strong>點選五種四邊形，開啟或關閉「對角線」，比較它們的平行邊、邊長與角度特徵！</div>
          </div>
          <div class="lab-controls">
            ${QUADS.map((item, i) => `<button class="btn btn-sm ${i === idx ? 'btn-sun' : 'btn-soft'}" data-q="${i}">${item.name}</button>`).join('')}
            <button class="btn btn-sm btn-primary" id="u4b3-diag">${showDiag ? '隱藏對角線' : '✨ 顯示對角線'}</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;align-items:center;">
            <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:14px;text-align:center;">
              <svg viewBox="0 0 300 210" width="300" height="210" style="max-width:100%;">
                <polygon points="${q.pts}" fill="${q.color}28" stroke="${q.color}" stroke-width="4" stroke-linejoin="round" />
                ${showDiag ? `
                  <line x1="${coords[0][0]}" y1="${coords[0][1]}" x2="${coords[2][0]}" y2="${coords[2][1]}" stroke="#E76F51" stroke-width="2.5" stroke-dasharray="6,5" />
                  <line x1="${coords[1][0]}" y1="${coords[1][1]}" x2="${coords[3][0]}" y2="${coords[3][1]}" stroke="#E76F51" stroke-width="2.5" stroke-dasharray="6,5" />
                ` : ''}
              </svg>
            </div>
            <div style="background:#F6F4EC;border:2px solid #E8E2D2;border-radius:18px;padding:18px;line-height:1.9;">
              <div style="font-size:1.3rem;font-weight:900;color:${q.color};margin-bottom:6px;">${q.name}</div>
              <div>• <b>平行對邊：</b>${q.parallel}</div>
              <div>• <b>邊長特徵：</b>${q.sides}</div>
              <div>• <b>角度特徵：</b>${q.angles}</div>
              <div>• <b>對角線：</b>${q.diag}</div>
            </div>
          </div>
        `;
        container.querySelectorAll('[data-q]').forEach((b) => {
          b.addEventListener('click', () => { App.playSound('click'); idx = Number(b.dataset.q); render(); });
        });
        container.querySelector('#u4b3-diag').addEventListener('click', () => { App.playSound('click'); showDiag = !showDiag; render(); });
      }
      render();
    },
    generateQuestion() {
      const bank = [
        { q: '哪一種四邊形「只有一組對邊互相平行」？', ans: '梯形', d: ['平行四邊形', '菱形', '長方形'], hint: '其他四種都有兩組對邊平行喔！' },
        { q: '四條邊都一樣長，且兩條對角線互相垂直，但四個角「不一定是直角」的是？', ans: '菱形', d: ['梯形', '長方形', '平行四邊形'], hint: '想想風箏或菱角形狀的四邊形！' },
        { q: '兩條直線相交成 90° 時，這兩條直線的關係叫做什麼？', ans: '互相垂直', d: ['互相平行', '互相重疊', '對角線'], hint: '成直角 (90°) 就是垂直！' },
        { q: '下面哪一種四邊形「不是」平行四邊形的一種？', ans: '梯形', d: ['正方形', '長方形', '菱形'], hint: '平行四邊形必須有「兩組」對邊互相平行。' }
      ];
      const item = pick(bank);
      return makeMCQ({
        tag: '垂直平行與四邊形',
        text: item.q,
        hint: item.hint,
        explanation: `正確答案是「${item.ans}」。`
      }, item.ans, item.d);
    }
  };

  // =========================================================
  // 四下 單元 4：分數(1)（同分母加減退位與分數的整數倍）
  // =========================================================
  App.UNIT_GUIDES['4b_4'] = {
    meowUrl: 'https://meow911.com/4a09/',
    items: [
      {
        type: '題型 (1)',
        title: '帶分數減法（不夠減要借 1）',
        rule: '分數部分不夠減時，向整數「借 1」換成分母分之分母，加到分子裡再減！',
        example: '計算 3又1/5 － 1又3/5',
        solution: '1/5 不夠減 3/5 → 借 1 變成 2又6/5 － 1又3/5 ＝ 1又3/5。'
      },
      {
        type: '題型 (2)',
        title: '分數的整數倍',
        rule: '真分數或假分數乘以整數：分母不變，分子 × 整數！若是帶分數，可先換假分數再乘，或整數、分數分開乘再相加。',
        example: '計算 2/7 × 5',
        solution: '分母 7 不變，分子 2 × 5 ＝ 10 → 10/7 ＝ 1又3/7。'
      }
    ]
  };

  App.UNITS_4B[4] = {
    id: 4,
    sem: '4b',
    title: '分數(1)',
    icon: '🍰',
    accent: '#2A9D8F',
    shortDesc: '熟練同分母帶分數加減（含借位）以及分數的整數倍計算。',
    teacherTip: '教學小秘訣：帶分數乘以整數時，可以用「重複加幾次」的圖像讓孩子理解為何分母絕對不能乘以整數！',
    renderLab(container) {
      let den = 5, num = 2, mult = 3;

      function render() {
        const totalNum = num * mult;
        const w = Math.floor(totalNum / den);
        const r = totalNum % den;

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>分數整數倍實驗室：</strong>調整分數和倍數，觀察「${num}/${den} × ${mult}」就是重複加 ${mult} 次，<b>分母不變、分子乘以整數</b>！</div>
          </div>
          <div class="lab-controls">
            <span>分子：</span>
            ${[1, 2, 3, 4].map((v) => `<button class="btn btn-sm ${num === v ? 'btn-mint' : 'btn-soft'}" data-n="${v}">${v}</button>`).join('')}
            <span style="margin-left:8px;">分母：</span>
            ${[3, 4, 5, 6, 8].map((v) => `<button class="btn btn-sm ${den === v ? 'btn-primary' : 'btn-soft'}" data-d="${v}">${v}</button>`).join('')}
            <span style="margin-left:8px;">× 倍數：</span>
            ${[2, 3, 4, 5].map((v) => `<button class="btn btn-sm ${mult === v ? 'btn-sun' : 'btn-soft'}" data-m="${v}">× ${v}</button>`).join('')}
          </div>
          <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:22px;text-align:center;">
            <div style="font-size:1.6rem;font-weight:900;margin-bottom:14px;">
              ${fracHTML(num, den)} × <span class="math-num">${mult}</span>
              ＝ ${Array.from({ length: mult }, () => fracHTML(num, den)).join(' ＋ ')}
            </div>
            <div style="font-size:1.9rem;font-weight:900;color:#2A9D8F;">
              ＝ ${fracHTML(totalNum, den)} ＝ ${mixedFracHTML(w, r, den)}
            </div>
          </div>
        `;
        container.querySelectorAll('[data-n]').forEach((b) => b.addEventListener('click', () => { App.playSound('click'); num = Math.min(den - 1, Number(b.dataset.n)); render(); }));
        container.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => { App.playSound('click'); den = Number(b.dataset.d); num = Math.min(den - 1, num); render(); }));
        container.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => { App.playSound('click'); mult = Number(b.dataset.m); render(); }));
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 2);
      if (type === 1) {
        const den = pick([4, 5, 6, 7, 8]);
        const num = randInt(2, den - 1);
        const mult = randInt(2, 5);
        const tot = num * mult;
        const w = Math.floor(tot / den), r = tot % den;
        const ans = mixedFracHTML(w, r, den);
        return makeMCQ({
          tag: '分數的整數倍',
          text: `算算看：${fracHTML(num, den)} × <span class="math-num">${mult}</span> ＝ ？（請化為帶分數或整數）`,
          hint: '分母不變，分子乘以整數，滿分母就換成帶分數！',
          explanation: `(${num} × ${mult}) / ${den} ＝ ${tot}/${den} ＝ ${w}${r ? `又${r}/${den}` : ''}。`
        }, ans, [
          fracHTML(tot, den * mult),
          mixedFracHTML(w + 1, r || 1, den),
          mixedFracHTML(Math.max(0, w - 1), r || 1, den),
          fracHTML(num + mult, den)
        ]);
      } else {
        const den = pick([5, 6, 7, 8]);
        const w1 = randInt(3, 5), n1 = randInt(1, 2);
        const w2 = randInt(1, w1 - 2), n2 = randInt(n1 + 1, den - 1);
        const ansW = (w1 - 1) - w2;
        const ansN = (n1 + den) - n2;
        const ans = mixedFracHTML(ansW, ansN, den);
        return makeMCQ({
          tag: '帶分數退位減法',
          text: `算算看：${mixedFracHTML(w1, n1, den)} － ${mixedFracHTML(w2, n2, den)} ＝ ？`,
          hint: `分子 ${n1} 不夠減 ${n2}，向整數借 1 換成 ${den}/${den}，變成 ${w1 - 1}又${n1 + den}/${den} 再減！`,
          explanation: `${w1 - 1}又${n1 + den}/${den} － ${w2}又${n2}/${den} ＝ ${ansW}又${ansN}/${den}。`
        }, ans, [
          mixedFracHTML(w1 - w2, n2 - n1, den),
          mixedFracHTML(ansW + 1, ansN, den),
          mixedFracHTML(ansW, Math.max(1, ansN - 1), den),
          mixedFracHTML(ansW, (ansN + 1) % den || 1, den)
        ]);
      }
    }
  };

  // =========================================================
  // 四下 單元 5：形體的大小（體積與立方公分）
  // =========================================================
  App.UNIT_GUIDES['4b_5'] = {
    meowUrl: 'https://meow911.com/4b10/',
    items: [
      {
        type: '題型 (1)',
        title: '認識 1 立方公分 (1 cm³)',
        rule: '邊長 1 公分的正方體，體積就是 1 立方公分（記作 1 cm³）。幾個 1 cm³ 積木排成的形體，體積就是幾立方公分！',
        example: '用 18 個 1 cm³ 的小積木堆成一個長方體，體積是多少？',
        solution: '18 立方公分（18 cm³）。'
      },
      {
        type: '題型 (2)',
        title: '分層數積木（長 × 寬 × 高）',
        rule: '先數「一層有幾個」（每排幾個 × 有幾排），再乘以「一共有幾層」！別漏算被擋住的下層積木喔！',
        example: '長方體積木每排 4 個、有 3 排、疊 2 層，一共有幾個？',
        solution: '一層 4 × 3 ＝ 12 個，2 層共 12 × 2 ＝ 24 個（24 cm³）。'
      }
    ]
  };

  function renderIsoCubesSVG(L, W, H) {
    const dx = 22, dy = 11, dz = 22;
    const ox = 160, oy = 185;
    let shapes = '';
    for (let z = 0; z < H; z++) {
      for (let y = 0; y < W; y++) {
        for (let x = 0; x < L; x++) {
          const cx = ox + (x - y) * dx;
          const cy = oy + (x + y) * dy - z * dz;
          const top = `${cx},${cy - dz} ${cx + dx},${cy - dz + dy} ${cx},${cy - dz + 2 * dy} ${cx - dx},${cy - dz + dy}`;
          const left = `${cx - dx},${cy - dz + dy} ${cx},${cy - dz + 2 * dy} ${cx},${cy + 2 * dy} ${cx - dx},${cy + dy}`;
          const right = `${cx + dx},${cy - dz + dy} ${cx},${cy - dz + 2 * dy} ${cx},${cy + 2 * dy} ${cx + dx},${cy + dy}`;
          shapes += `
            <polygon points="${top}" fill="#FFE082" stroke="#9A5B00" stroke-width="1.3" />
            <polygon points="${left}" fill="#FFB703" stroke="#9A5B00" stroke-width="1.3" />
            <polygon points="${right}" fill="#E09100" stroke="#9A5B00" stroke-width="1.3" />
          `;
        }
      }
    }
    return `<svg viewBox="0 0 320 260" width="310" height="245" style="max-width:100%;">${shapes}</svg>`;
  }

  App.UNITS_4B[5] = {
    id: 5,
    sem: '4b',
    title: '形體的大小',
    icon: '🧊',
    accent: '#FFB703',
    shortDesc: '認識體積與 1 立方公分 (cm³)，學會分層數積木計算立體形體的大小。',
    teacherTip: '教學小秘訣：數立體積木最怕漏掉「躲在後面支撐上層的積木」，引導孩子「一層一層數」最不會出錯！',
    renderLab(container) {
      let L = 3, W = 2, H = 2;

      function render() {
        const layer = L * W;
        const total = layer * H;
        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>立體積木體積實驗室：</strong>調整長、寬、高（每塊小積木都是 1 cm³），觀察分層怎麼算出總體積！</div>
          </div>
          <div class="lab-controls">
            <label>長(每排)：<input id="u4b5-l" type="range" min="1" max="5" value="${L}"> <b>${L}</b></label>
            <label style="margin-left:10px;">寬(幾排)：<input id="u4b5-w" type="range" min="1" max="4" value="${W}"> <b>${W}</b></label>
            <label style="margin-left:10px;">高(幾層)：<input id="u4b5-h" type="range" min="1" max="4" value="${H}"> <b>${H}</b></label>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:22px;align-items:center;justify-content:center;">
            <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:10px;">
              ${renderIsoCubesSVG(L, W, H)}
            </div>
            <div style="min-width:230px;background:#FFF9E6;border:2.5px solid #F6DF98;border-radius:18px;padding:18px;line-height:1.9;">
              <div style="font-weight:900;font-size:1.1rem;color:#9A5B00;">📦 分層計算</div>
              <div>• 一層有：${L} × ${W} ＝ <b>${layer}</b> 個</div>
              <div>• 一共有：<b>${H}</b> 層</div>
              <div style="font-size:1.5rem;font-weight:900;color:#E76F51;margin-top:8px;" class="math-num">體積 ＝ ${total} cm³</div>
            </div>
          </div>
        `;
        container.querySelector('#u4b5-l').addEventListener('input', (e) => { L = Number(e.target.value); render(); });
        container.querySelector('#u4b5-w').addEventListener('input', (e) => { W = Number(e.target.value); render(); });
        container.querySelector('#u4b5-h').addEventListener('input', (e) => { H = Number(e.target.value); render(); });
      }
      render();
    },
    generateQuestion() {
      const L = randInt(2, 5), W = randInt(2, 4), H = randInt(2, 4);
      const ans = L * W * H;
      return makeMCQ({
        tag: '分層數體積',
        text: `一個長方體積木是由 1 立方公分的小正方體排成的：每排有 ${L} 個、共有 ${W} 排，疊了 ${H} 層。體積是多少立方公分？`,
        visual: renderIsoCubesSVG(L, W, H),
        hint: `先算一層有 ${L} × ${W} ＝ ${L * W} 個，再乘以 ${H} 層！`,
        explanation: `${L} × ${W} × ${H} ＝ ${ans} 立方公分（${ans} cm³）。`
      }, `${ans} 立方公分`, [`${L * W} 立方公分`, `${ans + L} 立方公分`, `${(L + W + H) * 2} 立方公分`, `${ans - W} 立方公分`]);
    }
  };
})(window.MathApp);
