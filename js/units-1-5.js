/* =========================================================
   小獅數學探險島 — 第 1 ～ 5 單元互動實驗室與動態題庫
   1. 一億以內的數  2. 乘法  3. 角度  4. 假分數與帶分數  5. 公里
   ========================================================= */

window.MathApp = window.MathApp || {};

(function (App) {
  const { randInt, pick, shuffle, formatNum, numberToChinese, fracHTML, mixedFracHTML } = App;

  // 輔助：從正確答案與干擾項產生去重的 4 選 1 題目
  function makeMCQ(base, correctVal, distractors) {
    const set = [correctVal];
    for (const d of distractors) {
      if (d !== undefined && d !== null && !set.includes(d)) {
        set.push(d);
      }
      if (set.length === 4) break;
    }
    const mixed = shuffle(set);
    return {
      ...base,
      options: mixed,
      answerIndex: mixed.indexOf(correctVal)
    };
  }

  // =========================================================
  // 單元 1：一億以內的數
  // =========================================================
  App.UNITS[1] = {
    id: 1,
    title: '一億以內的數',
    icon: '🔢',
    accent: '#219EBC',
    shortDesc: '認識萬、十萬、百萬、千萬與億，學會四位一節的讀數、寫數與比大小。',
    teacherTip: '教學小秘訣：請帶學生從右邊數「每四個數字畫一條分隔線」，分成「個級」與「萬級」，大數就瞬間變好讀了！',
    renderLab(container) {
      const places = [
        { name: '億位', group: 'group-yi' },
        { name: '千萬位', group: 'group-wan' },
        { name: '百萬位', group: 'group-wan' },
        { name: '十萬位', group: 'group-wan' },
        { name: '萬位', group: 'group-wan' },
        { name: '千位', group: 'group-ge' },
        { name: '百位', group: 'group-ge' },
        { name: '十位', group: 'group-ge' },
        { name: '個位', group: 'group-ge' }
      ];
      let digits = [0, 3, 0, 5, 2, 0, 4, 8, 0];

      function getValue() {
        return Number(digits.join(''));
      }

      function render() {
        const val = getValue();
        const yiPart = digits[0];
        const wanPart = digits.slice(1, 5).join('');
        const gePart = digits.slice(5, 9).join('');

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>位值魔方板：</strong>點按每個位值的 <b>＋ / －</b>，觀察顏色分組（粉紅＝億、藍色＝萬級、黃色＝個級），看看國字怎麼讀，特別注意「零」出現的位置！</div>
          </div>

          <div class="lab-controls">
            <button class="btn btn-sm btn-sun" id="u1-rand">🎲 隨機出一個大數</button>
            <button class="btn btn-sm btn-soft" id="u1-preset-zero">✨ 中間有零練習 (3005萬0040)</button>
            <button class="btn btn-sm btn-soft" id="u1-preset-yi">🌟 認識一億 (100000000)</button>
            <button class="btn btn-sm btn-soft" id="u1-clear">🧹 歸零</button>
          </div>

          <div class="pv-grid">
            ${places.map((p, idx) => `
              <div class="pv-col ${p.group}">
                <div class="pv-label">${p.name}</div>
                <button class="pv-step-btn" data-idx="${idx}" data-delta="1">＋</button>
                <div class="pv-digit math-num">${digits[idx]}</div>
                <button class="pv-step-btn" data-idx="${idx}" data-delta="-1">－</button>
              </div>
            `).join('')}
          </div>

          <div class="reading-box">
            <div style="font-size:0.88rem;opacity:0.8;">四位一節分組看：<span style="color:#F4A7C5">${yiPart}</span> ｜ <span style="color:#8DE0F5">${wanPart}</span> 萬 ｜ <span style="color:#FFE082">${gePart}</span></div>
            <div class="reading-digits math-num">記作：${formatNum(val)}</div>
            <div class="reading-zh">讀作：${numberToChinese(val)}</div>
          </div>
        `;

        container.querySelectorAll('.pv-step-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            App.playSound('click');
            const i = Number(btn.dataset.idx);
            const delta = Number(btn.dataset.delta);
            digits[i] = (digits[i] + delta + 10) % 10;
            if (i === 0 && digits[0] > 1) digits[0] = 1; // 範圍在一億以內
            if (digits[0] === 1) {
              for (let k = 1; k < 9; k++) digits[k] = 0;
            }
            render();
          });
        });

        container.querySelector('#u1-rand').addEventListener('click', () => {
          App.playSound('click');
          digits = [0, randInt(0, 9), randInt(0, 9), randInt(0, 9), randInt(1, 9), randInt(0, 9), randInt(0, 9), randInt(0, 9), randInt(0, 9)];
          if (digits[1] === 0 && digits[2] === 0) digits[2] = randInt(1, 9);
          render();
        });
        container.querySelector('#u1-preset-zero').addEventListener('click', () => {
          App.playSound('click');
          digits = [0, 3, 0, 0, 5, 0, 0, 4, 0];
          render();
        });
        container.querySelector('#u1-preset-yi').addEventListener('click', () => {
          App.playSound('click');
          digits = [1, 0, 0, 0, 0, 0, 0, 0, 0];
          render();
        });
        container.querySelector('#u1-clear').addEventListener('click', () => {
          App.playSound('click');
          digits = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          render();
        });
      }

      render();
    },
    generateQuestion() {
      const type = randInt(1, 4);
      if (type === 1) {
        // 讀數題
        const wan = randInt(10, 9080);
        const ge = pick([0, randInt(1, 99), randInt(100, 999), randInt(1000, 9999)]);
        const num = wan * 10000 + ge;
        const correct = numberToChinese(num);
        const d1 = numberToChinese(wan * 10000 + (ge === 0 ? 10 : ge * 10 % 10000));
        const d2 = numberToChinese((wan + 10) * 10000 + ge);
        const d3 = correct.includes('零') ? correct.replace('零', '') : correct.replace('萬', '萬零');
        return makeMCQ({
          tag: '讀數與寫數',
          text: `請問數字 <span class="math-num" style="color:#14768F">${formatNum(num)}</span> 應該怎麼讀？`,
          hint: '先從右邊數四位畫線，分成「萬級」和「個級」，中間連續的 0 只讀一個零喔！',
          explanation: `${formatNum(num)} 分成 ${wan} 萬和 ${ge}，所以讀作「${correct}」。`
        }, correct, [d1, d2, d3, numberToChinese(num + 1000)]);
      } else if (type === 2) {
        // 位值題
        const placeNames = ['個位', '十位', '百位', '千位', '萬位', '十萬位', '百萬位', '千萬位'];
        const targetIdx = randInt(4, 7);
        const targetDigit = randInt(1, 9);
        const arr = Array.from({ length: 8 }, () => randInt(1, 9));
        arr[7 - targetIdx] = targetDigit;
        // 確保 targetDigit 只出現一次避免歧義
        for (let i = 0; i < 8; i++) {
          if (i !== 7 - targetIdx && arr[i] === targetDigit) {
            arr[i] = (targetDigit % 9) + 1;
          }
        }
        const num = Number(arr.join(''));
        const correct = placeNames[targetIdx];
        const distractors = shuffle(placeNames.filter((p) => p !== correct)).slice(0, 3);
        return makeMCQ({
          tag: '位值辨識',
          text: `在 <span class="math-num">${formatNum(num)}</span> 這個數中，數字「<b style="color:#E76F51">${targetDigit}</b>」是在哪一個位值？`,
          hint: '從最右邊往左數：個、十、百、千、萬、十萬、百萬、千萬。',
          explanation: `從右邊往左數第 ${targetIdx + 1} 位是「${correct}」，所以數字 ${targetDigit} 在${correct}。`
        }, correct, distractors);
      } else if (type === 3) {
        // 大數加減（確保減法結果必為正數）
        const isAdd = Math.random() > 0.45;
        const b = randInt(5, 30) * 10000;
        const a = isAdd ? randInt(12, 65) * 10000 : b + randInt(8, 50) * 10000;
        const ans = isAdd ? a + b : a - b;
        const op = isAdd ? '＋' : '－';
        return makeMCQ({
          tag: '大數的加減',
          text: `算算看：<span class="math-num">${a / 10000}萬 ${op} ${b / 10000}萬 ＝ ？</span>`,
          hint: '單位都是「萬」，把前面的數字相加或相減，最後再補上 4 個 0（萬）！',
          explanation: `${a / 10000} ${op} ${b / 10000} ＝ ${ans / 10000}，所以是 ${ans / 10000}萬，也就是 ${formatNum(ans)}。`
        }, formatNum(ans), [formatNum(ans * 10), formatNum(Math.abs(ans - 100000)), formatNum(ans + 10000), formatNum(ans / 10)]);
      } else {
        // 比大小
        const base = randInt(20, 80) * 100000;
        const nums = shuffle([
          base + randInt(1000, 9000),
          base + 100000 + randInt(100, 900),
          base - 50000 + randInt(100, 900),
          base + 20000 + randInt(100, 900)
        ]);
        const maxVal = Math.max(...nums);
        return makeMCQ({
          tag: '大數比大小',
          text: '下面哪一個數「最大」？',
          hint: '比大小要先看「位數」一不一樣，位數相同時從最左邊（最高位）開始一位一位比！',
          explanation: `從最高位開始比較，最大的是 ${formatNum(maxVal)}（${numberToChinese(maxVal)}）。`
        }, formatNum(maxVal), nums.filter((n) => n !== maxVal).map(formatNum));
      }
    }
  };

  // =========================================================
  // 單元 2：乘法
  // =========================================================
  App.UNITS[2] = {
    id: 2,
    title: '乘法',
    icon: '✖️',
    accent: '#E76F51',
    shortDesc: '學會四位數乘以一位數、二三位數乘以二位數的直式計算與末位有 0 的妙算。',
    teacherTip: '教學小秘訣：乘以二位數時，十位數字其實代表「幾個十」，所以第二排積要往左移一位（或個位補 0）！',
    renderLab(container) {
      let a = 245;
      let b = 36;
      let step = 0; // 0: 題目, 1: 乘以個位, 2: 乘以十位, 3: 相加完成

      function render() {
        const bOnes = b % 10;
        const bTens = Math.floor(b / 10);
        const p1 = a * bOnes;
        const p2 = a * bTens * 10;
        const total = a * b;

        const stepDesc = [
          `準備計算 <b>${a} × ${b}</b>！請按「下一步」看看直式乘法怎麼一步一步算。`,
          `<b>第 1 步（先乘個位）：</b>用 ${a} × ${bOnes} ＝ <b>${p1}</b>，對齊個位寫下來。`,
          `<b>第 2 步（再乘十位）：</b>十位的 ${bTens} 代表 <b>${bTens * 10}</b>，所以 ${a} × ${bTens * 10} ＝ <b>${p2}</b>（記得個位是 0，要往左移一格！）。`,
          `<b>第 3 步（全部加起來）：</b>${p1} ＋ ${p2} ＝ <b style="color:#2A9D8F">${formatNum(total)}</b>，完成！`
        ];

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div>${stepDesc[step]}</div>
          </div>

          <div class="lab-controls">
            <label>被乘數：<input id="u2-a" type="number" min="12" max="999" value="${a}" style="width:90px;padding:6px 10px;border-radius:10px;border:2px solid #E8E2D2;font-weight:800"></label>
            <label>× 乘數：<input id="u2-b" type="number" min="11" max="99" value="${b}" style="width:76px;padding:6px 10px;border-radius:10px;border:2px solid #E8E2D2;font-weight:800"></label>
            <button class="btn btn-sm btn-soft" id="u2-apply">套用算式</button>
            <button class="btn btn-sm btn-sun" id="u2-rand">🎲 換一題</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:center;padding:10px 0;">
            <div class="vertical-calc">
              <div>${a}</div>
              <div><span style="float:left;color:#E76F51;">×</span>${b}</div>
              <div class="calc-line"></div>
              <div class="${step === 1 ? 'calc-step-highlight' : ''}" style="min-height:1.5em;color:#219EBC;">
                ${step >= 1 ? p1 : '&nbsp;'}
              </div>
              <div class="${step === 2 ? 'calc-step-highlight' : ''}" style="min-height:1.5em;color:#E76F51;">
                ${step >= 2 ? p2 : '&nbsp;'}
              </div>
              <div class="calc-line" style="opacity:${step >= 3 ? 1 : 0.2}"></div>
              <div class="${step === 3 ? 'calc-step-highlight' : ''}" style="min-height:1.5em;color:#2A9D8F;">
                ${step >= 3 ? total : '&nbsp;'}
              </div>
            </div>

            <div style="max-width:340px;background:#F6F4EC;padding:18px;border-radius:16px;border:2px solid #E8E2D2;">
              <div style="font-weight:900;margin-bottom:8px;">🧩 拆解小幫手（分配律概念）</div>
              <div style="font-size:0.95rem;line-height:1.8;">
                <div>${a} × ${b}</div>
                <div>＝ ${a} × (${bTens * 10} ＋ ${bOnes})</div>
                <div style="color:#219EBC;font-weight:800;">• ${a} × ${bOnes} ＝ ${p1}</div>
                <div style="color:#E76F51;font-weight:800;">• ${a} × ${bTens * 10} ＝ ${p2}</div>
                <div style="color:#2A9D8F;font-weight:900;">• 總和 ＝ ${formatNum(total)}</div>
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:center;gap:12px;margin-top:16px;">
            <button class="btn btn-soft" id="u2-prev" ${step === 0 ? 'disabled' : ''}>⬅️ 上一步</button>
            <button class="btn btn-primary" id="u2-next">${step < 3 ? '下一步 ➡️' : '🔄 重新演示'}</button>
          </div>
        `;

        container.querySelector('#u2-prev').addEventListener('click', () => {
          App.playSound('click');
          step = Math.max(0, step - 1);
          render();
        });
        container.querySelector('#u2-next').addEventListener('click', () => {
          App.playSound(step === 2 ? 'correct' : 'click');
          step = step < 3 ? step + 1 : 0;
          render();
        });
        container.querySelector('#u2-apply').addEventListener('click', () => {
          const na = Math.min(999, Math.max(12, Number(container.querySelector('#u2-a').value) || 245));
          const nb = Math.min(99, Math.max(11, Number(container.querySelector('#u2-b').value) || 36));
          a = na; b = nb; step = 0;
          App.playSound('click');
          render();
        });
        container.querySelector('#u2-rand').addEventListener('click', () => {
          a = randInt(112, 589);
          b = randInt(12, 89);
          step = 0;
          App.playSound('click');
          render();
        });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 3);
      if (type === 1) {
        const a = randInt(1203, 3985);
        const b = randInt(3, 9);
        const ans = a * b;
        return makeMCQ({
          tag: '四位數 × 一位數',
          text: `計算：<span class="math-num">${formatNum(a)} × ${b} ＝ ？</span>`,
          hint: '可以打開右上角的「✏️ 計算紙」列直式，記得進位要加上去喔！',
          explanation: `${formatNum(a)} × ${b} ＝ ${formatNum(ans)}。`
        }, formatNum(ans), [formatNum(ans + b * 10), formatNum(ans - 100), formatNum(ans + 1000), formatNum(ans - b)]);
      } else if (type === 2) {
        const a = randInt(105, 420);
        const b = randInt(12, 48);
        const ans = a * b;
        return makeMCQ({
          tag: '三位數 × 二位數',
          text: `計算：<span class="math-num">${a} × ${b} ＝ ？</span>`,
          hint: `先把 ${a} × ${b % 10}，再算 ${a} × ${Math.floor(b / 10) * 10}，最後加起來！`,
          explanation: `${a} × ${b % 10} ＝ ${a * (b % 10)}，${a} × ${Math.floor(b / 10) * 10} ＝ ${a * Math.floor(b / 10) * 10}，合計 ${formatNum(ans)}。`
        }, formatNum(ans), [formatNum(ans + a), formatNum(ans - a), formatNum(ans + 100), formatNum(a * (b % 10) + a * Math.floor(b / 10))]);
      } else {
        const price = randInt(12, 45) * 10;
        const count = randInt(15, 40);
        const ans = price * count;
        return makeMCQ({
          tag: '生活應用與末位 0',
          text: `一本故事書賣 <span class="math-num">${price}</span> 元，圖書館買了 <span class="math-num">${count}</span> 本，一共要付多少元？`,
          hint: '末位有 0 的乘法，可以先忽略 0 相乘，最後再把 0 補回來！',
          explanation: `${price} × ${count} ＝ ${formatNum(ans)} 元。`
        }, `${formatNum(ans)} 元`, [`${formatNum(ans / 10)} 元`, `${formatNum(ans + price)} 元`, `${formatNum(ans - price)} 元`, `${formatNum(ans * 10)} 元`]);
      }
    }
  };

  // =========================================================
  // 單元 3：角度
  // =========================================================
  function renderAngleSVG(deg, showProtractor = true, size = 280) {
    const cx = 160, cy = 170, r = 115;
    const rad = (-deg * Math.PI) / 180;
    const x2 = cx + r * Math.cos(rad);
    const y2 = cy + r * Math.sin(rad);
    const arcR = 42;
    const ax2 = cx + arcR * Math.cos(rad);
    const ay2 = cy + arcR * Math.sin(rad);
    const largeArc = deg > 180 ? 1 : 0;

    let ticks = '';
    if (showProtractor) {
      for (let d = 0; d <= 180; d += 10) {
        const tr = (-d * Math.PI) / 180;
        const len = d % 30 === 0 ? 14 : 8;
        const tx1 = cx + (r - len) * Math.cos(tr);
        const ty1 = cy + (r - len) * Math.sin(tr);
        const tx2 = cx + r * Math.cos(tr);
        const ty2 = cy + r * Math.sin(tr);
        ticks += `<line x1="${tx1}" y1="${ty1}" x2="${tx2}" y2="${ty2}" stroke="#64748B" stroke-width="${d % 30 === 0 ? 1.6 : 1}" />`;
        if (d % 30 === 0) {
          const lx = cx + (r - 25) * Math.cos(tr);
          const ly = cy + (r - 25) * Math.sin(tr) + 4;
          ticks += `<text x="${lx}" y="${ly}" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">${d}°</text>`;
        }
      }
    }

    const anglePath = deg === 360
      ? `<circle cx="${cx}" cy="${cy}" r="${arcR}" fill="rgba(255,183,3,0.3)" stroke="#E76F51" stroke-width="3" />`
      : deg === 90
        ? `<path d="M ${cx + 22} ${cy} L ${cx + 22} ${cy - 22} L ${cx} ${cy - 22}" fill="rgba(255,183,3,0.3)" stroke="#E76F51" stroke-width="3" />`
        : `<path d="M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${ax2} ${ay2} Z" fill="rgba(255,183,3,0.32)" stroke="#E76F51" stroke-width="2.5" />`;

    return `
      <svg viewBox="0 0 320 220" width="${size}" height="${Math.round(size * 0.69)}" style="max-width:100%;user-select:none;">
        ${showProtractor ? `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="rgba(33,158,188,0.09)" stroke="#219EBC" stroke-width="2" />` : ''}
        ${ticks}
        ${anglePath}
        <line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#1E293B" stroke-width="4" stroke-linecap="round" />
        <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#E76F51" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="${cx}" cy="${cy}" r="5.5" fill="#1E293B" />
        <circle cx="${x2}" cy="${y2}" r="7" fill="#E76F51" stroke="#FFFFFF" stroke-width="2" />
      </svg>
    `;
  }

  function classifyAngle(deg) {
    if (deg < 90) return { name: '銳角', desc: '小於 90°，尖尖的角！', color: '#2A9D8F' };
    if (deg === 90) return { name: '直角', desc: '剛好 90°，像課本的轉角！', color: '#219EBC' };
    if (deg < 180) return { name: '鈍角', desc: '大於 90° 且小於 180°，張得開開的！', color: '#E76F51' };
    if (deg === 180) return { name: '平角', desc: '剛好 180°，變成一條直線！', color: '#7C6BBF' };
    if (deg === 360) return { name: '周角', desc: '轉完一整圈，剛好 360°！', color: '#D94E8F' };
    return { name: '優角（超過平角）', desc: '大於 180° 且小於 360°！', color: '#D99200' };
  }

  App.UNITS[3] = {
    id: 3,
    title: '角度',
    icon: '📐',
    accent: '#FFB703',
    shortDesc: '學會使用量角器、認識銳角／直角／鈍角／平角／周角，與角度加減。',
    teacherTip: '教學小秘訣：提醒學生量角器「中心點對頂點、0 度線對齊一邊」，從 0° 那一圈開始數才不會讀錯內外圈！',
    renderLab(container) {
      let deg = 60;
      let showProtractor = true;

      function render() {
        const info = classifyAngle(deg);
        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>互動量角器實驗室：</strong>拖動下方滑桿或點選角度按鈕，觀察橘色指針旋轉時，角的大小與名稱怎麼變化！</div>
          </div>

          <div class="lab-controls">
            ${[30, 45, 60, 90, 120, 150, 180, 360].map((v) =>
              `<button class="btn btn-sm ${deg === v ? 'btn-sun' : 'btn-soft'}" data-deg="${v}">${v}°</button>`
            ).join('')}
            <button class="btn btn-sm btn-primary" id="u3-toggle-p">${showProtractor ? '👁️ 隱藏量角器' : '📐 顯示量角器'}</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:24px;">
            <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:12px;">
              ${renderAngleSVG(deg, showProtractor, 340)}
            </div>
            <div style="min-width:230px;text-align:center;padding:20px;background:#FFFFFF;border:3px solid ${info.color};border-radius:18px;">
              <div style="font-size:2.6rem;font-weight:900;color:${info.color}" class="math-num">${deg}°</div>
              <div style="font-size:1.4rem;font-weight:900;margin:6px 0;">${info.name}</div>
              <div style="font-size:0.92rem;color:#5B677A;">${info.desc}</div>
            </div>
          </div>

          <div style="margin-top:18px;display:flex;align-items:center;gap:14px;">
            <span style="font-weight:800;">0°</span>
            <input id="u3-slider" type="range" min="10" max="360" step="5" value="${deg}" style="flex:1;accent-color:#E76F51;height:10px;" />
            <span style="font-weight:800;">360°</span>
          </div>
        `;

        container.querySelectorAll('[data-deg]').forEach((b) => {
          b.addEventListener('click', () => {
            App.playSound('click');
            deg = Number(b.dataset.deg);
            render();
          });
        });
        container.querySelector('#u3-toggle-p').addEventListener('click', () => {
          App.playSound('click');
          showProtractor = !showProtractor;
          render();
        });
        container.querySelector('#u3-slider').addEventListener('input', (e) => {
          deg = Number(e.target.value);
          render();
        });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 3);
      if (type === 1) {
        const deg = pick([30, 40, 50, 60, 70, 90, 110, 120, 130, 140, 150]);
        return makeMCQ({
          tag: '讀量角器',
          text: '看圖讀一讀，這個角大約是幾度？',
          visual: renderAngleSVG(deg, true, 290),
          hint: '黑線對準右邊的 0°，順著量角器刻度逆時針往上數到橘線！',
          explanation: `從右邊 0° 逆時針量到橘線，剛好是 ${deg}°（${classifyAngle(deg).name}）。`
        }, `${deg}°`, [`${180 - deg}°`, `${deg + 10}°`, `${Math.max(10, deg - 20)}°`, `${deg + 30}°`]);
      } else if (type === 2) {
        const deg = pick([25, 45, 78, 90, 105, 135, 162, 180]);
        const ans = classifyAngle(deg).name;
        return makeMCQ({
          tag: '角的分類',
          text: `一個 <span class="math-num">${deg}°</span> 的角，叫做什麼角？`,
          hint: '小於 90° 是銳角，剛好 90° 是直角，90°～180° 是鈍角，180° 是平角。',
          explanation: `${deg}° 是「${ans}」：${classifyAngle(deg).desc}`
        }, ans, ['銳角', '直角', '鈍角', '平角']);
      } else {
        const a = pick([25, 35, 40, 55, 65]);
        const isComp = Math.random() > 0.5;
        const total = isComp ? 90 : 180;
        const ans = total - a;
        return makeMCQ({
          tag: '角的合成與分解',
          text: `兩個角拼在一起剛好是一個<b>${isComp ? '直角 (90°)' : '平角 (180°)'}</b>，其中一個角是 <span class="math-num">${a}°</span>，另一個角是幾度？`,
          hint: `用 ${total}° 減去已知的 ${a}° 就可以算出另一個角！`,
          explanation: `${total}° － ${a}° ＝ ${ans}°。`
        }, `${ans}°`, [`${ans + 10}°`, `${ans - 10}°`, `${a}°`, `${total - ans + 15}°`]);
      }
    }
  };

  // =========================================================
  // 單元 4：假分數與帶分數
  // =========================================================
  function renderPizzaPiesSVG(num, den) {
    const pies = Math.max(1, Math.ceil(num / den));
    let html = '<div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;">';
    for (let p = 0; p < pies; p++) {
      const filledHere = Math.min(den, Math.max(0, num - p * den));
      let slices = '';
      for (let s = 0; s < den; s++) {
        const a1 = (s * 2 * Math.PI) / den - Math.PI / 2;
        const a2 = ((s + 1) * 2 * Math.PI) / den - Math.PI / 2;
        const r = 46, cx = 54, cy = 54;
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        const large = (a2 - a1) > Math.PI ? 1 : 0;
        const fill = s < filledHere ? '#FFB703' : '#F6F4EC';
        slices += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z" fill="${fill}" stroke="#C85337" stroke-width="2" />`;
      }
      html += `<svg width="108" height="108" viewBox="0 0 108 108"><circle cx="54" cy="54" r="50" fill="#FFE8B6" stroke="#D99200" stroke-width="3"/>${slices}</svg>`;
    }
    html += '</div>';
    return html;
  }

  App.UNITS[4] = {
    id: 4,
    title: '假分數與帶分數',
    icon: '🍕',
    accent: '#2A9D8F',
    shortDesc: '分辨真分數、假分數與帶分數，學會互換與同分母分數加減。',
    teacherTip: '教學小秘訣：帶學生數「滿幾個披薩」就是整數部分，剩下沒湊滿的片數就是分子，輕鬆理解假分數換帶分數！',
    renderLab(container) {
      let den = 4;
      let num = 7;

      function render() {
        const whole = Math.floor(num / den);
        const rem = num % den;
        const kind = num < den ? '真分數（未滿 1 個）' : '假分數（滿 1 個以上）';

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>披薩分數工廠：</strong>調整一個披薩切幾片（分母），再增減披薩片數（分子），看看假分數怎麼變成帶分數！</div>
          </div>

          <div class="lab-controls">
            <span>每個披薩切幾片（分母）：</span>
            ${[2, 3, 4, 5, 6, 8].map((d) =>
              `<button class="btn btn-sm ${den === d ? 'btn-mint' : 'btn-soft'}" data-den="${d}">${d} 片</button>`
            ).join('')}
          </div>

          <div class="lab-controls">
            <button class="btn btn-sm btn-coral" id="u4-minus">－ 拿走 1 片</button>
            <button class="btn btn-sm btn-sun" id="u4-plus">＋ 多拿 1 片</button>
            <span style="font-weight:800;margin-left:8px;">目前共有 <span class="math-num" style="color:#E76F51;font-size:1.2rem;">${num}</span> 片（每片是 ${fracHTML(1, den)} 個披薩）</span>
          </div>

          <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:18px;margin-bottom:16px;">
            ${renderPizzaPiesSVG(num, den)}
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;">
            <div style="background:#EEF9FC;border:2px solid #B6E3EE;border-radius:16px;padding:16px;text-align:center;">
              <div style="font-size:0.88rem;font-weight:800;color:#14768F;">分數寫法（${kind}）</div>
              <div style="font-size:2rem;font-weight:900;margin-top:6px;">${fracHTML(num, den)}</div>
            </div>
            <div style="background:#E6F9F5;border:2px solid #9EE3D7;border-radius:16px;padding:16px;text-align:center;">
              <div style="font-size:0.88rem;font-weight:800;color:#1F7A6F;">換成帶分數 / 整數</div>
              <div style="font-size:2rem;font-weight:900;margin-top:6px;">${mixedFracHTML(whole, rem, den)}</div>
            </div>
            <div style="background:#FFF9E6;border:2px solid #F6DF98;border-radius:16px;padding:16px;text-align:center;">
              <div style="font-size:0.88rem;font-weight:800;color:#9A5B00;">除法算式原理</div>
              <div style="font-size:1.25rem;font-weight:900;margin-top:12px;" class="math-num">${num} ÷ ${den} ＝ ${whole} ... ${rem}</div>
            </div>
          </div>
        `;

        container.querySelectorAll('[data-den]').forEach((b) => {
          b.addEventListener('click', () => {
            App.playSound('click');
            den = Number(b.dataset.den);
            num = Math.min(num, den * 4);
            render();
          });
        });
        container.querySelector('#u4-plus').addEventListener('click', () => {
          App.playSound('click');
          if (num < den * 4) num++;
          render();
        });
        container.querySelector('#u4-minus').addEventListener('click', () => {
          App.playSound('click');
          if (num > 1) num--;
          render();
        });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 3);
      if (type === 1) {
        const den = pick([3, 4, 5, 6, 7, 8]);
        const whole = randInt(1, 3);
        const rem = randInt(1, den - 1);
        const num = whole * den + rem;
        const correct = mixedFracHTML(whole, rem, den);
        return makeMCQ({
          tag: '假分數換帶分數',
          text: `把假分數 ${fracHTML(num, den)} 換成帶分數是多少？`,
          hint: `用分子除以分母：${num} ÷ ${den}，商是整數，餘數是新的分子！`,
          explanation: `${num} ÷ ${den} ＝ ${whole} 餘 ${rem}，所以是 ${whole} 又 ${den} 分之 ${rem}。`
        }, correct, [
          mixedFracHTML(whole + 1, rem, den),
          mixedFracHTML(whole, Math.max(1, (rem + 1) % den || 1), den),
          mixedFracHTML(rem, whole, den),
          mixedFracHTML(whole, den - rem, den)
        ]);
      } else if (type === 2) {
        const den = pick([3, 4, 5, 6, 8]);
        const whole = randInt(1, 4);
        const rem = randInt(1, den - 1);
        const num = whole * den + rem;
        const correct = fracHTML(num, den);
        return makeMCQ({
          tag: '帶分數換假分數',
          text: `把帶分數 ${mixedFracHTML(whole, rem, den)} 換成假分數是多少？`,
          hint: `整數 × 分母 ＋ 分子 ＝ 新的分子，分母保持不變！`,
          explanation: `${whole} × ${den} ＋ ${rem} ＝ ${num}，所以是 ${num}/${den}。`
        }, correct, [
          fracHTML(whole + rem, den),
          fracHTML(whole * den - rem, den),
          fracHTML(num + den, den),
          fracHTML(num + 1, den)
        ]);
      } else {
        const den = pick([4, 5, 6, 7, 8, 9]);
        const a = randInt(2, den - 1);
        const b = randInt(2, den - 1);
        const sum = a + b;
        const w = Math.floor(sum / den);
        const r = sum % den;
        const correct = mixedFracHTML(w, r, den);
        return makeMCQ({
          tag: '同分母分數加法',
          text: `算算看：${fracHTML(a, den)} ＋ ${fracHTML(b, den)} ＝ ？（結果若大於 1 請換成帶分數或整數）`,
          hint: '分母不變，把分子加起來，滿分母就進位成 1！',
          explanation: `分子 ${a} ＋ ${b} ＝ ${sum}，${sum}/${den} 換成帶分數/整數是 ${w > 0 ? w + (r ? ` 又 ${r}/${den}` : '') : `${r}/${den}`}。`
        }, correct, [
          fracHTML(sum, den * 2),
          mixedFracHTML(w + 1, r || 1, den),
          fracHTML(Math.abs(a - b) || 1, den),
          mixedFracHTML(w, (r + 1) % den || 1, den)
        ]);
      }
    }
  };

  // =========================================================
  // 單元 5：公里
  // =========================================================
  App.UNITS[5] = {
    id: 5,
    title: '公里',
    icon: '🏃',
    accent: '#7C6BBF',
    shortDesc: '認識 1 公里＝1000 公尺，熟練複名數換算與距離加減應用。',
    teacherTip: '教學小秘訣：學校操場一圈通常是 200 公尺，跑 5 圈剛好就是 1 公里！用生活經驗讓孩子對距離有感覺。',
    renderLab(container) {
      let meters = 1400;

      function render() {
        const km = Math.floor(meters / 1000);
        const remM = meters % 1000;
        const laps = (meters / 200).toFixed(1);
        const pct = Math.min(100, (meters / 5000) * 100);

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>長度單位換算跑道：</strong>拖動距離滑桿，看看「公尺 (m)」和「公里 (km)」怎麼對應！記得 <b>1 公里 ＝ 1000 公尺</b>。</div>
          </div>

          <div class="lab-controls">
            ${[200, 1000, 1500, 2350, 3080, 5000].map((m) =>
              `<button class="btn btn-sm ${meters === m ? 'btn-sun' : 'btn-soft'}" data-m="${m}">${m} 公尺</button>`
            ).join('')}
          </div>

          <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:22px;margin-bottom:16px;">
            <div style="position:relative;height:44px;background:#E2ECE9;border-radius:999px;border:2px solid #B5D6CC;overflow:hidden;margin-bottom:10px;">
              <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#2A9D8F,#FFB703);transition:width 0.15s;"></div>
              <div style="position:absolute;top:50%;left:calc(${Math.max(3, Math.min(95, pct))}% - 14px);transform:translateY(-50%);font-size:1.6rem;">🏃</div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:800;color:#5B677A;">
              <span>0 km</span><span>1 km (1000m)</span><span>2 km</span><span>3 km</span><span>4 km</span><span>5 km (5000m)</span>
            </div>
            <input id="u5-slider" type="range" min="0" max="5000" step="50" value="${meters}" style="width:100%;margin-top:12px;accent-color:#7C6BBF;" />
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;text-align:center;">
            <div style="background:#F1EDFF;border:2px solid #D3C8F7;border-radius:16px;padding:16px;">
              <div style="font-size:0.86rem;font-weight:800;color:#5C4C9B;">用「公尺」表示</div>
              <div style="font-size:1.8rem;font-weight:900;margin-top:6px;" class="math-num">${formatNum(meters)} 公尺</div>
            </div>
            <div style="background:#E6F9F5;border:2px solid #9EE3D7;border-radius:16px;padding:16px;">
              <div style="font-size:0.86rem;font-weight:800;color:#1F7A6F;">用「公里和公尺」表示</div>
              <div style="font-size:1.8rem;font-weight:900;margin-top:6px;" class="math-num">${km} 公里 ${remM} 公尺</div>
            </div>
            <div style="background:#FFF9E6;border:2px solid #F6DF98;border-radius:16px;padding:16px;">
              <div style="font-size:0.86rem;font-weight:800;color:#9A5B00;">相當於 200m 操場</div>
              <div style="font-size:1.8rem;font-weight:900;margin-top:6px;" class="math-num">約 ${laps} 圈</div>
            </div>
          </div>
        `;

        container.querySelectorAll('[data-m]').forEach((b) => {
          b.addEventListener('click', () => {
            App.playSound('click');
            meters = Number(b.dataset.m);
            render();
          });
        });
        container.querySelector('#u5-slider').addEventListener('input', (e) => {
          meters = Number(e.target.value);
          render();
        });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 3);
      if (type === 1) {
        const km = randInt(2, 9);
        const m = pick([40, 85, 150, 305, 620, 900]);
        const ans = km * 1000 + m;
        return makeMCQ({
          tag: '公里換公尺',
          text: `<span class="math-num">${km} 公里 ${m} 公尺</span> ＝ 多少公尺？`,
          hint: '1 公里＝1000 公尺，特別注意公尺部分如果不到三位數，千位和百位之間要補 0！',
          explanation: `${km} 公里＝${km * 1000} 公尺，加上 ${m} 公尺 ＝ ${formatNum(ans)} 公尺。`
        }, `${formatNum(ans)} 公尺`, [
          `${formatNum(km * 100 + m)} 公尺`,
          `${formatNum(km * 1000 + m * 10)} 公尺`,
          `${formatNum(ans + 100)} 公尺`,
          `${formatNum(ans - 100)} 公尺`
        ]);
      } else if (type === 2) {
        const km1 = randInt(1, 4), m1 = randInt(4, 8) * 100;
        const km2 = randInt(1, 3), m2 = randInt(4, 8) * 100;
        const total = (km1 + km2) * 1000 + m1 + m2;
        const akm = Math.floor(total / 1000);
        const am = total % 1000;
        const correct = `${akm} 公里 ${am} 公尺`;
        return makeMCQ({
          tag: '公里與公尺的加法',
          text: `小獅早上騎腳踏車騎了 <span class="math-num">${km1} 公里 ${m1} 公尺</span>，下午又騎了 <span class="math-num">${km2} 公里 ${m2} 公尺</span>，今天一共騎了多遠？`,
          hint: '公尺加公尺，滿 1000 公尺記得進位成 1 公里喔！',
          explanation: `${m1}＋${m2}＝${m1 + m2} 公尺（進位 1 公里剩 ${am} 公尺），${km1}＋${km2}＋1＝${akm} 公里，共 ${correct}。`
        }, correct, [
          `${km1 + km2} 公里 ${am} 公尺`,
          `${akm + 1} 公里 ${am} 公尺`,
          `${akm} 公里 ${Math.max(100, am - 100)} 公尺`,
          `${akm} 公里 ${am + 100} 公尺`
        ]);
      } else {
        const qList = [
          { item: '台北到高雄的高速公路距離', ans: '約 350 公里', d: ['約 350 公尺', '約 350 公分', '約 35 公里'] },
          { item: '學校操場一圈的長度', ans: '約 200 公尺', d: ['約 200 公里', '約 20 公里', '約 20 公分'] },
          { item: '玉山主峰的海拔高度', ans: '約 3952 公尺', d: ['約 3952 公里', '約 395 公分', '約 39 公里'] }
        ];
        const q = pick(qList);
        return makeMCQ({
          tag: '長度估測',
          text: `「${q.item}」用哪一個描述最合理？`,
          hint: '想想看：1 公里大約要走 15 分鐘喔！',
          explanation: `${q.item}最合理的是「${q.ans}」。`
        }, q.ans, q.d);
      }
    }
  };
})(window.MathApp);
