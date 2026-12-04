/* =========================================================
   小獅數學探險島 — 翰林四下 第 6 ～ 10 單元
   6. 小數乘法  7. 周長與面積  8. 分數(2)  9. 時間的計算  10. 規律
   ========================================================= */

window.MathApp = window.MathApp || {};

(function (App) {
  const { randInt, pick, shuffle, formatNum, fracHTML } = App;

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
  // 四下 單元 6：小數乘法
  // =========================================================
  App.UNIT_GUIDES['4b_6'] = {
    meowUrl: 'https://meow911.com/4b05/',
    items: [
      {
        type: '題型 (1)',
        title: '一位／二位小數 × 整數',
        rule: '列直式時「靠右對齊」（不用對齊小數點！），先當成整數相乘，最後看被乘數有幾位小數，就從積的右邊數幾位點上小數點。',
        example: '計算 2.35 × 4',
        solution: '先算 235 × 4 ＝ 940；被乘數有 2 位小數 → 點回小數點變 9.40（化簡為 9.4）。'
      },
      {
        type: '題型 (2)',
        title: '小數 × 10、× 100 的規律',
        rule: '乘以 10 小數點往右移 1 位；乘以 100 小數點往右移 2 位！',
        example: '計算 0.48 × 10 和 0.48 × 100',
        solution: '0.48 × 10 ＝ 4.8；0.48 × 100 ＝ 48。'
      }
    ]
  };

  App.UNITS_4B[6] = {
    id: 6,
    sem: '4b',
    title: '小數乘法',
    icon: '✨',
    accent: '#D94E8F',
    shortDesc: '學會一位與二位小數乘以整數的直式計算，以及小數點位移規律。',
    teacherTip: '教學小秘訣：提醒學生「加減對齊小數點，乘法靠右對齊最後再點小數點」，最容易混淆的兩件事一次分清楚！',
    renderLab(container) {
      let decInt = 125; // 代表 1.25
      let mult = 4;

      function render() {
        const rawProd = decInt * mult;
        const ans = (rawProd / 100).toFixed(2).replace(/\.?0+$/, '');
        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>小數點跳跳機：</strong>觀察「先當整數乘 → 最後數小數位數點回小數點」的魔法！</div>
          </div>
          <div class="lab-controls">
            <label>二位小數：<input id="u4b6-d" type="number" step="0.05" min="0.15" max="9.95" value="${(decInt / 100).toFixed(2)}" style="width:96px;padding:6px 10px;border-radius:10px;border:2px solid #E8E2D2;font-weight:800"></label>
            <label>× 整數：<input id="u4b6-m" type="number" min="2" max="25" value="${mult}" style="width:74px;padding:6px 10px;border-radius:10px;border:2px solid #E8E2D2;font-weight:800"></label>
            <button class="btn btn-sm btn-primary" id="u4b6-apply">計算</button>
            <button class="btn btn-sm btn-sun" id="u4b6-rand">🎲 換一題</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;text-align:center;">
            <div style="background:#FFF0EC;border:2px solid #F4B3A4;border-radius:16px;padding:16px;">
              <div style="font-weight:900;color:#C85337;">第 1 步：先當整數算</div>
              <div style="font-size:1.5rem;font-weight:900;margin-top:8px;" class="math-num">${decInt} × ${mult} ＝ ${rawProd}</div>
            </div>
            <div style="background:#EEF9FC;border:2px solid #B6E3EE;border-radius:16px;padding:16px;">
              <div style="font-weight:900;color:#14768F;">第 2 步：數小數位數</div>
              <div style="font-size:1.1rem;font-weight:800;margin-top:10px;">${(decInt / 100).toFixed(2)} 有 <b>2 位小數</b></div>
              <div style="font-size:0.88rem;color:#5B677A;">從 ${rawProd} 右邊往左數 2 位點小數點</div>
            </div>
            <div style="background:#E6F9F5;border:2px solid #9EE3D7;border-radius:16px;padding:16px;">
              <div style="font-weight:900;color:#1F7A6F;">第 3 步：得到答案</div>
              <div style="font-size:1.9rem;font-weight:900;color:#2A9D8F;margin-top:6px;" class="math-num">${ans}</div>
            </div>
          </div>
        `;
        container.querySelector('#u4b6-apply').addEventListener('click', () => {
          const dv = Math.max(0.1, Math.min(9.99, Number(container.querySelector('#u4b6-d').value) || 1.25));
          decInt = Math.round(dv * 100);
          mult = Math.max(2, Math.min(25, Number(container.querySelector('#u4b6-m').value) || 4));
          App.playSound('click');
          render();
        });
        container.querySelector('#u4b6-rand').addEventListener('click', () => {
          decInt = randInt(115, 685);
          mult = randInt(3, 12);
          App.playSound('click');
          render();
        });
      }
      render();
    },
    generateQuestion() {
      const decInt = randInt(12, 68) * 5; // 0.60 ~ 3.40
      const mult = randInt(3, 9);
      const raw = decInt * mult;
      const ans = (raw / 100).toFixed(2).replace(/\.?0+$/, '');
      const dStr = (decInt / 100).toFixed(2);
      return makeMCQ({
        tag: '二位小數 × 整數',
        text: `算算看：<span class="math-num">${dStr} × ${mult} ＝ ？</span>`,
        hint: `先算整數 ${decInt} × ${mult} ＝ ${raw}，再從右邊數 2 位點上小數點！`,
        explanation: `${decInt} × ${mult} ＝ ${raw}，點回 2 位小數得到 ${ans}。`
      }, ans, [
        ((raw / 10).toFixed(1).replace(/\.0$/, '')),
        ((raw / 1000).toFixed(3).replace(/\.?0+$/, '')),
        (((raw + 100) / 100).toFixed(2).replace(/\.?0+$/, '')),
        (((Math.max(10, raw - 100)) / 100).toFixed(2).replace(/\.?0+$/, ''))
      ]);
    }
  };

  // =========================================================
  // 四下 單元 7：周長與面積
  // =========================================================
  App.UNIT_GUIDES['4b_7'] = {
    meowUrl: 'https://meow911.com/4b06/',
    items: [
      {
        type: '題型 (1)',
        title: '正方形與長方形周長公式',
        rule: '周長是「繞圖形外圍一圈的長度」！正方形周長 ＝ 邊長 × 4；長方形周長 ＝ (長 ＋ 寬) × 2。',
        example: '長 12 公分、寬 7 公分的長方形，周長是多少？',
        solution: '(12 ＋ 7) × 2 ＝ 19 × 2 ＝ 38 公分。'
      },
      {
        type: '題型 (2)',
        title: '正方形與長方形面積公式',
        rule: '面積是「圖形裡面佔多大」！正方形面積 ＝ 邊長 × 邊長；長方形面積 ＝ 長 × 寬（單位是平方公分 cm² 或平方公尺 m²）。',
        example: '長 12 公分、寬 7 公分的長方形，面積是多少？',
        solution: '12 × 7 ＝ 84 平方公分（84 cm²）。'
      },
      {
        type: '題型 (3)',
        title: '平方公尺 (m²) 與平方公分 (cm²) 換算',
        rule: '因為 1 公尺 ＝ 100 公分，所以 1 平方公尺 ＝ 100 × 100 ＝ 10,000 平方公分！',
        example: '5 平方公尺 ＝ 多少平方公分？',
        solution: '5 × 10,000 ＝ 50,000 平方公分。'
      }
    ]
  };

  App.UNITS_4B[7] = {
    id: 7,
    sem: '4b',
    title: '周長與面積',
    icon: '📏',
    accent: '#2A9D8F',
    shortDesc: '分清楚周長（圍欄）與面積（草地），熟練公式與 1 m²＝10,000 cm² 換算。',
    teacherTip: '教學小秘訣：用「圍籬笆＝周長、鋪草皮＝面積」比喻，學生就不會再把周長和面積公式搞混！',
    renderLab(container) {
      let w = 6, h = 4;

      function render() {
        const peri = (w + h) * 2;
        const area = w * h;
        const cell = 28;
        let rects = '';
        for (let r = 0; r < h; r++) {
          for (let c = 0; c < w; c++) {
            rects += `<rect x="${20 + c * cell}" y="${20 + r * cell}" width="${cell}" height="${cell}" fill="#2A9D8F33" stroke="#2A9D8F" stroke-width="1.5" />`;
          }
        }
        const svgW = Math.max(240, w * cell + 50);
        const svgH = Math.max(160, h * cell + 50);

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>方格紙周長與面積畫板：</strong>橘色外框是「周長（圍一圈）」，綠色小方格總數是「面積（鋪滿裡面）」！</div>
          </div>
          <div class="lab-controls">
            <label>長：<input id="u4b7-w" type="range" min="2" max="10" value="${w}"> <b>${w} cm</b></label>
            <label style="margin-left:14px;">寬：<input id="u4b7-h" type="range" min="2" max="7" value="${h}"> <b>${h} cm</b></label>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:22px;align-items:center;justify-content:center;">
            <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:12px;">
              <svg viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" style="max-width:100%;">
                ${rects}
                <rect x="20" y="20" width="${w * cell}" height="${h * cell}" fill="none" stroke="#E76F51" stroke-width="4" />
              </svg>
            </div>
            <div style="min-width:240px;display:flex;flex-direction:column;gap:12px;">
              <div style="background:#FFF0EC;border:2px solid #F4B3A4;border-radius:14px;padding:14px;">
                <div style="font-weight:900;color:#C85337;">🧱 周長（橘色外框）</div>
                <div style="font-size:1.3rem;font-weight:900;margin-top:4px;" class="math-num">(${w} ＋ ${h}) × 2 ＝ ${peri} cm</div>
              </div>
              <div style="background:#E6F9F5;border:2px solid #9EE3D7;border-radius:14px;padding:14px;">
                <div style="font-weight:900;color:#1F7A6F;">🌿 面積（綠色格子）</div>
                <div style="font-size:1.3rem;font-weight:900;margin-top:4px;" class="math-num">${w} × ${h} ＝ ${area} cm²</div>
              </div>
            </div>
          </div>
        `;
        container.querySelector('#u4b7-w').addEventListener('input', (e) => { w = Number(e.target.value); render(); });
        container.querySelector('#u4b7-h').addEventListener('input', (e) => { h = Number(e.target.value); render(); });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 3);
      if (type === 1) {
        const l = randInt(8, 18), w = randInt(4, 12);
        const peri = (l + w) * 2;
        return makeMCQ({
          tag: '長方形周長',
          text: `一塊長方形菜園長 <span class="math-num">${l}</span> 公尺、寬 <span class="math-num">${w}</span> 公尺，在周圍圍一圈籬笆需要幾公尺？`,
          hint: '周長 ＝ (長 ＋ 寬) × 2！',
          explanation: `(${l} ＋ ${w}) × 2 ＝ ${l + w} × 2 ＝ ${peri} 公尺。`
        }, `${peri} 公尺`, [`${l + w} 公尺`, `${l * w} 公尺`, `${peri + 4} 公尺`, `${Math.max(4, peri - 4)} 公尺`]);
      } else if (type === 2) {
        const s = randInt(6, 15);
        const area = s * s;
        return makeMCQ({
          tag: '正方形面積',
          text: `一張正方形色紙的邊長是 <span class="math-num">${s}</span> 公分，面積是多少平方公分？`,
          hint: '正方形面積 ＝ 邊長 × 邊長！',
          explanation: `${s} × ${s} ＝ ${area} 平方公分。`
        }, `${area} 平方公分`, [`${s * 4} 平方公分`, `${s * 2} 平方公分`, `${area + s} 平方公分`, `${area - s} 平方公分`]);
      } else {
        const m2 = randInt(2, 9);
        const ans = m2 * 10000;
        return makeMCQ({
          tag: '面積單位換算',
          text: `<span class="math-num">${m2} 平方公尺</span> ＝ 多少平方公分？`,
          hint: '記得 1 平方公尺 ＝ 100 × 100 ＝ 10,000 平方公分（有 4 個 0）！',
          explanation: `${m2} × 10,000 ＝ ${formatNum(ans)} 平方公分。`
        }, `${formatNum(ans)} 平方公分`, [
          `${formatNum(m2 * 100)} 平方公分`,
          `${formatNum(m2 * 1000)} 平方公分`,
          `${formatNum(m2 * 100000)} 平方公分`,
          `${formatNum(ans + 1000)} 平方公分`
        ]);
      }
    }
  };

  // =========================================================
  // 四下 單元 8：分數(2)（等值分數與分數小數互換）
  // =========================================================
  App.UNIT_GUIDES['4b_8'] = {
    meowUrl: 'https://meow911.com/4b07/',
    items: [
      {
        type: '題型 (1)',
        title: '等值分數（擴分概念）',
        rule: '分子和分母「同時乘以（或除以）同一個不為 0 的數」，分數的大小完全不變！',
        example: '1/2 ＝ ( ) / 8 ＝ 5 / ( )',
        solution: '分母 2→8 乘以 4，分子 1×4＝4；分子 1→5 乘以 5，分母 2×5＝10。'
      },
      {
        type: '題型 (2)',
        title: '簡單異分母分數比大小',
        rule: '利用等值分數把兩個分數「變成相同分母」，再比較分子大小！',
        example: '比較 2/3 和 5/6 哪個大？',
        solution: '2/3 ＝ 4/6，因為 4/6 ＜ 5/6，所以 5/6 比較大。'
      },
      {
        type: '題型 (3)',
        title: '分數與小數互換',
        rule: '先把分母變成 10 或 100！例如 1/2＝5/10＝0.5、1/4＝25/100＝0.25、1/5＝2/10＝0.2。',
        example: '把 3/5 換成小數是多少？',
        solution: '3/5 ＝ 6/10 ＝ 0.6。'
      }
    ]
  };

  App.UNITS_4B[8] = {
    id: 8,
    sem: '4b',
    title: '分數(2)',
    icon: '⚖️',
    accent: '#219EBC',
    shortDesc: '探索等值分數、簡單異分母比大小，以及分數與小數的互換。',
    teacherTip: '教學小秘訣：用長條圖對齊讓學生親眼看見「1/2、2/4、3/6、5/10」塗色長度一模一樣，秒懂等值分數！',
    renderLab(container) {
      let baseNum = 1, baseDen = 2, factor = 3;

      function render() {
        const eqNum = baseNum * factor;
        const eqDen = baseDen * factor;
        const dec = (baseNum / baseDen).toFixed(2).replace(/\.?0+$/, '');

        function barHTML(n, d, color) {
          let segs = '';
          for (let i = 0; i < d; i++) {
            segs += `<div style="flex:1;height:36px;background:${i < n ? color : '#F6F4EC'};border:1.5px solid #FFFFFF;"></div>`;
          }
          return `<div style="display:flex;border:2px solid #475569;border-radius:10px;overflow:hidden;width:100%;max-width:420px;">${segs}</div>`;
        }

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>等值分數放大鏡：</strong>切換基礎分數和放大倍數，看看上下兩條色帶的長度是不是完全一樣！</div>
          </div>
          <div class="lab-controls">
            <span>基礎分數：</span>
            ${[[1, 2], [1, 4], [3, 4], [1, 5], [2, 5]].map(([n, d]) =>
              `<button class="btn btn-sm ${baseNum === n && baseDen === d ? 'btn-primary' : 'btn-soft'}" data-f="${n}/${d}">${n}/${d}</button>`
            ).join('')}
            <span style="margin-left:8px;">分子分母同乘：</span>
            ${[2, 3, 4, 5].map((k) =>
              `<button class="btn btn-sm ${factor === k ? 'btn-sun' : 'btn-soft'}" data-k="${k}">× ${k}</button>`
            ).join('')}
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;align-items:center;background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:20px;">
            <div style="font-weight:900;">原分數：${fracHTML(baseNum, baseDen)}</div>
            ${barHTML(baseNum, baseDen, '#219EBC')}
            <div style="font-weight:900;">等值分數（×${factor}）：${fracHTML(eqNum, eqDen)}</div>
            ${barHTML(eqNum, eqDen, '#2A9D8F')}
            <div style="font-size:1.15rem;font-weight:900;color:#9A5B00;background:#FFF6D6;padding:8px 18px;border-radius:999px;">
              ${fracHTML(baseNum, baseDen)} ＝ ${fracHTML(eqNum, eqDen)} ＝ 小數 <span class="math-num">${dec}</span> ✨
            </div>
          </div>
        `;
        container.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => {
          App.playSound('click');
          const [n, d] = b.dataset.f.split('/').map(Number);
          baseNum = n; baseDen = d; render();
        }));
        container.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => {
          App.playSound('click');
          factor = Number(b.dataset.k); render();
        }));
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 2);
      if (type === 1) {
        const [n, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5]]);
        const k = randInt(2, 5);
        const ans = n * k;
        return makeMCQ({
          tag: '等值分數填空',
          text: `等值分數：${fracHTML(n, d)} ＝ ${fracHTML('？', d * k)}，請問「？」是多少？`,
          hint: `看看分母從 ${d} 變成 ${d * k} 是乘以 ${k}，所以分子也要乘以 ${k}！`,
          explanation: `分母 ${d} × ${k} ＝ ${d * k}，所以分子 ${n} × ${k} ＝ ${ans}。`
        }, `${ans}`, [`${ans + 1}`, `${n + k}`, `${d}`, `${Math.max(1, ans - 1)}`]);
      } else {
        const pairs = [
          { n: 1, d: 2, dec: '0.5', dist: ['0.2', '1.2', '0.25'] },
          { n: 3, d: 4, dec: '0.75', dist: ['0.34', '0.7', '0.25'] },
          { n: 2, d: 5, dec: '0.4', dist: ['0.25', '0.2', '0.5'] },
          { n: 4, d: 5, dec: '0.8', dist: ['0.45', '0.4', '0.85'] },
          { n: 1, d: 4, dec: '0.25', dist: ['0.4', '0.14', '0.5'] }
        ];
        const p = pick(pairs);
        return makeMCQ({
          tag: '分數換小數',
          text: `把分數 ${fracHTML(p.n, p.d)} 換成小數是多少？`,
          hint: '先把分母擴分成 10 或 100，再寫成小數！',
          explanation: `${p.n}/${p.d} 換成小數等於 ${p.dec}。`
        }, p.dec, p.dist);
      }
    }
  };

  // =========================================================
  // 四下 單元 9：時間的計算
  // =========================================================
  App.UNIT_GUIDES['4b_9'] = {
    meowUrl: 'https://meow911.com/4b09/',
    items: [
      {
        type: '題型 (1)',
        title: '時間單位換算（24 與 60 進位）',
        rule: '1 日 ＝ 24 小時 ｜ 1 小時 ＝ 60 分鐘 ｜ 1 分鐘 ＝ 60 秒。時間不是 10 進位，別算錯囉！',
        example: '3 小時 25 分鐘 ＝ 幾分鐘？',
        solution: '3 × 60 ＋ 25 ＝ 180 ＋ 25 ＝ 205 分鐘。'
      },
      {
        type: '題型 (2)',
        title: '時間量加減與經過時間',
        rule: '分鐘加滿 60 進 1 小時；分鐘不夠減向小時借 1 換成 60 分鐘！算經過時間＝結束時刻 － 開始時刻。',
        example: '電影從上午 9 時 40 分演到 11 時 15 分，一共演了多久？',
        solution: '11 時 15 分 － 9 時 40 分 → 借 1 小時變成 10 時 75 分 － 9 時 40 分 ＝ 1 小時 35 分鐘。'
      }
    ]
  };

  App.UNITS_4B[9] = {
    id: 9,
    sem: '4b',
    title: '時間的計算',
    icon: '⏰',
    accent: '#E76F51',
    shortDesc: '熟練日時分秒換算（60／24 進位）與時刻、經過時間的加減計算。',
    teacherTip: '教學小秘訣：時間減法退位時，大聲提醒自己「向小時借 1 是借 60 分鐘，不是借 100 喔！」',
    renderLab(container) {
      let startH = 9, startM = 40, durH = 1, durM = 35;

      function render() {
        const totalMin = startH * 60 + startM + durH * 60 + durM;
        const endH = Math.floor(totalMin / 60) % 24;
        const endM = totalMin % 60;
        const pad = (v) => String(v).padStart(2, '0');

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>時間進位換算器：</strong>調整出發時刻和經過時間，觀察「分鐘滿 60 進 1 小時」怎麼算出到達時刻！</div>
          </div>
          <div class="lab-controls">
            <label>開始：<input id="u4b9-sh" type="number" min="0" max="20" value="${startH}" style="width:58px;padding:5px;border-radius:8px;border:2px solid #E8E2D2;font-weight:800"> 時
            <input id="u4b9-sm" type="number" min="0" max="59" value="${startM}" style="width:58px;padding:5px;border-radius:8px;border:2px solid #E8E2D2;font-weight:800"> 分</label>
            <label style="margin-left:10px;">經過：<input id="u4b9-dh" type="number" min="0" max="8" value="${durH}" style="width:58px;padding:5px;border-radius:8px;border:2px solid #E8E2D2;font-weight:800"> 小時
            <input id="u4b9-dm" type="number" min="0" max="59" value="${durM}" style="width:58px;padding:5px;border-radius:8px;border:2px solid #E8E2D2;font-weight:800"> 分鐘</label>
            <button class="btn btn-sm btn-primary" id="u4b9-go">計算時刻</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:center;background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:22px;text-align:center;">
            <div style="padding:12px 20px;background:#EEF9FC;border-radius:14px;"><div style="font-size:0.85rem;font-weight:800;">開始時刻</div><div style="font-size:1.8rem;font-weight:900;" class="math-num">${pad(startH)}:${pad(startM)}</div></div>
            <div style="font-size:1.5rem;font-weight:900;color:#E76F51;">＋ ${durH}時${durM}分 ➔</div>
            <div style="padding:12px 20px;background:#E6F9F5;border:2px solid #2A9D8F;border-radius:14px;"><div style="font-size:0.85rem;font-weight:800;color:#1F7A6F;">結束時刻</div><div style="font-size:1.8rem;font-weight:900;color:#2A9D8F;" class="math-num">${pad(endH)}:${pad(endM)}</div></div>
          </div>
        `;
        container.querySelector('#u4b9-go').addEventListener('click', () => {
          startH = Math.max(0, Math.min(20, Number(container.querySelector('#u4b9-sh').value) || 0));
          startM = Math.max(0, Math.min(59, Number(container.querySelector('#u4b9-sm').value) || 0));
          durH = Math.max(0, Math.min(8, Number(container.querySelector('#u4b9-dh').value) || 0));
          durM = Math.max(0, Math.min(59, Number(container.querySelector('#u4b9-dm').value) || 0));
          App.playSound('click');
          render();
        });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 2);
      if (type === 1) {
        const h = randInt(2, 6), m = randInt(10, 50);
        const ans = h * 60 + m;
        return makeMCQ({
          tag: '時間換算',
          text: `<span class="math-num">${h} 小時 ${m} 分鐘</span> ＝ 幾分鐘？`,
          hint: '1 小時 ＝ 60 分鐘，先算小時 × 60 再加上分鐘！',
          explanation: `${h} × 60 ＋ ${m} ＝ ${h * 60} ＋ ${m} ＝ ${ans} 分鐘。`
        }, `${ans} 分鐘`, [`${h * 100 + m} 分鐘`, `${ans + 60} 分鐘`, `${ans - 10} 分鐘`, `${h * 24 + m} 分鐘`]);
      } else {
        const sh = randInt(8, 14), sm = pick([35, 40, 45, 50]);
        const dm = pick([30, 35, 40, 45]);
        const tot = sh * 60 + sm + dm;
        const eh = Math.floor(tot / 60), em = tot % 60;
        const ans = `${eh} 時 ${em} 分`;
        return makeMCQ({
          tag: '時刻計算（60 進位）',
          text: `校外教學從 <span class="math-num">${sh} 時 ${sm} 分</span> 出發，搭車經過 <span class="math-num">${dm} 分鐘</span> 到達目的地，到達是幾時幾分？`,
          hint: `分鐘相加 ${sm} ＋ ${dm} ＝ ${sm + dm} 分鐘，滿 60 要進位成 1 小時！`,
          explanation: `${sm} ＋ ${dm} ＝ ${sm + dm} 分 ＝ 1 小時 ${em} 分，所以到達時刻是 ${eh} 時 ${em} 分。`
        }, ans, [
          `${sh} 時 ${sm + dm} 分`,
          `${eh + 1} 時 ${em} 分`,
          `${eh} 時 ${Math.max(5, (em + 10) % 60)} 分`,
          `${sh + 1} 時 ${Math.max(5, sm + dm - 100)} 分`
        ]);
      }
    }
  };

  // =========================================================
  // 四下 單元 10：規律
  // =========================================================
  App.UNIT_GUIDES['4b_10'] = {
    meowUrl: 'https://meow911.com/4b04/',
    items: [
      {
        type: '題型 (1)',
        title: '數的規律（等差與遞增）',
        rule: '算出「相鄰兩個數相差多少」，就能預測下一個數字！',
        example: '找規律填空：7、13、19、25、( ? )',
        solution: '每次都加 6 → 25 ＋ 6 ＝ 31。'
      },
      {
        type: '題型 (2)',
        title: '圖形週期規律（除法找餘數！）',
        rule: '先圈出「一組有幾個」，再用「第幾個 ÷ 一組的個數」看餘數！餘 1 就是第 1 個、整除（餘 0）就是最後一個！',
        example: '彩旗按「紅、黃、藍、紅、黃、藍…」排列，第 20 面是什麼顏色？',
        solution: '每 3 面一組 → 20 ÷ 3 ＝ 6 組 餘 2 → 餘 2 是每組第 2 個「黃色」！'
      }
    ]
  };

  App.UNITS_4B[10] = {
    id: 10,
    sem: '4b',
    title: '規律',
    icon: '🧩',
    accent: '#7C6BBF',
    shortDesc: '找出數字排列規律，並學會用「除法餘數法」神速預測第 N 個圖案！',
    teacherTip: '教學小秘訣：週期規律最重要就是「整除（餘 0）＝那一組的最後一個」，用小數字實測一次學生就記住了！',
    renderLab(container) {
      const cycle = ['🍎', '🍌', '🍇', '🍊'];
      let targetN = 14;

      function render() {
        const len = cycle.length;
        const groups = Math.floor(targetN / len);
        const rem = targetN % len;
        const ansIdx = rem === 0 ? len - 1 : rem - 1;

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>規律偵探社（週期除法機）：</strong>水果照「🍎 🍌 🍇 🍊」每 4 個一組重複排列，拖動滑桿預測第 <b>${targetN}</b> 個是什麼！</div>
          </div>
          <div class="lab-controls">
            <label>想知道第幾個？<input id="u4b10-n" type="range" min="5" max="30" value="${targetN}" style="width:200px;accent-color:#7C6BBF;"> <b class="math-num" style="font-size:1.2rem;">第 ${targetN} 個</b></label>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;background:#FBF9F3;border:2px solid #E8E2D2;border-radius:16px;padding:16px;margin-bottom:14px;">
            ${Array.from({ length: targetN }, (_, i) => `
              <div style="width:36px;height:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:10px;background:${i + 1 === targetN ? '#FFE082' : '#FFFFFF'};border:2px solid ${i + 1 === targetN ? '#D99200' : '#E8E2D2'};">
                <span style="font-size:1.15rem;">${cycle[i % len]}</span>
                <span style="font-size:0.68rem;font-weight:800;color:#5B677A;">${i + 1}</span>
              </div>
            `).join('')}
          </div>
          <div style="background:#F1EDFF;border:2px solid #D3C8F7;border-radius:16px;padding:16px;text-align:center;font-weight:800;">
            除法預測：<span class="math-num">${targetN} ÷ ${len} ＝ ${groups} 組 ... 餘 ${rem}</span>
            ➔ ${rem === 0 ? '剛好整除＝每組最後一個' : `餘 ${rem}＝每組第 ${rem} 個`} ＝ <span style="font-size:1.5rem;">${cycle[ansIdx]}</span>！
          </div>
        `;
        container.querySelector('#u4b10-n').addEventListener('input', (e) => { targetN = Number(e.target.value); render(); });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 2);
      if (type === 1) {
        const start = randInt(4, 15);
        const step = randInt(4, 9);
        const seq = [start, start + step, start + step * 2, start + step * 3];
        const ans = start + step * 4;
        return makeMCQ({
          tag: '數的規律',
          text: `找找看數列的規律：<span class="math-num">${seq.join('、')}、( ？ )</span>，括號裡應該填多少？`,
          hint: `算算看相鄰兩個數之間每次都增加多少（${seq[1]} － ${seq[0]} ＝ ${step}）！`,
          explanation: `這組數列每次都加 ${step}，所以 ${seq[3]} ＋ ${step} ＝ ${ans}。`
        }, `${ans}`, [`${ans + step}`, `${ans - 1}`, `${ans + 2}`, `${seq[3] + step - 2}`]);
      } else {
        const items = ['🔴 紅', '🟡 黃', '🔵 藍', '🟢 綠'];
        const n = randInt(15, 31);
        const rem = n % 4;
        const ans = items[rem === 0 ? 3 : rem - 1];
        return makeMCQ({
          tag: '週期排列規律',
          text: `彩色氣球依照「🔴紅、🟡黃、🔵藍、🟢綠、🔴紅、🟡黃、🔵藍、🟢綠…」的順序排列，請問第 <span class="math-num">${n}</span> 顆是什麼顏色？`,
          hint: `每 4 顆一組，用 ${n} ÷ 4 看餘數（餘 1 是紅、餘 2 是黃、餘 3 是藍、整除是綠）！`,
          explanation: `${n} ÷ 4 ＝ ${Math.floor(n / 4)} 餘 ${rem}，所以第 ${n} 顆是「${ans}」。`
        }, ans, items.filter((x) => x !== ans));
      }
    }
  };
})(window.MathApp);
