/* =========================================================
   小獅數學探險島 — 第 6 ～ 10 單元互動實驗室與動態題庫
   6. 除法  7. 三角形與全等  8. 兩步驟問題與併式
   9. 二位小數  10. 統計圖表
   ========================================================= */

window.MathApp = window.MathApp || {};

(function (App) {
  const { randInt, pick, shuffle, formatNum } = App;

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
  // 單元 6：除法
  // =========================================================
  App.UNITS[6] = {
    id: 6,
    title: '除法',
    icon: '➗',
    accent: '#D94E8F',
    shortDesc: '熟練四位數除以一位數、三位數除以二位數的直式估商、餘數檢查與驗算。',
    teacherTip: '教學小秘訣：除法五字口訣「商、乘、減、比、落」！每次減完一定要檢查「餘數有沒有比除數小」。',
    renderLab(container) {
      let dividend = 375;
      let divisor = 24;
      let step = 0;

      function render() {
        const q = Math.floor(dividend / divisor);
        const r = dividend % divisor;
        const qTens = Math.floor(q / 10);
        const qOnes = q % 10;
        const sub1 = qTens * 10 * divisor;
        const after1 = dividend - sub1;
        const sub2 = qOnes * divisor;

        const steps = [
          `準備計算 <b>${dividend} ÷ ${divisor}</b>！想想看：可以把 ${divisor} 先看成接近的整十來「估商」。`,
          `<b>第 1 步（先看十位商）：</b>${divisor} × ${qTens * 10} ＝ <b>${sub1}</b>，減完剩下 <b>${after1}</b>。`,
          `<b>第 2 步（再算個位商）：</b>${after1} 裡面有 <b>${qOnes}</b> 個 ${divisor}（${divisor} × ${qOnes} ＝ ${sub2}），最後餘 <b>${r}</b>！`,
          `<b>第 3 步（黃金驗算）：</b>餘數 ${r} ＜ 除數 ${divisor} ✅，而且 <b>${divisor} × ${q} ＋ ${r} ＝ ${dividend}</b>，算對了！`
        ];

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div>${steps[step]}</div>
          </div>

          <div class="lab-controls">
            <label>被除數：<input id="u6-a" type="number" min="40" max="999" value="${dividend}" style="width:90px;padding:6px 10px;border-radius:10px;border:2px solid #E8E2D2;font-weight:800"></label>
            <label>÷ 除數：<input id="u6-b" type="number" min="2" max="49" value="${divisor}" style="width:76px;padding:6px 10px;border-radius:10px;border:2px solid #E8E2D2;font-weight:800"></label>
            <button class="btn btn-sm btn-soft" id="u6-apply">套用算式</button>
            <button class="btn btn-sm btn-sun" id="u6-rand">🎲 換一題</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:center;padding:12px 0;">
            <div class="vertical-calc" style="min-width:260px;">
              <div style="color:#2A9D8F;border-bottom:3px solid #1E293B;padding-bottom:4px;">
                ${step === 0 ? '?' : step === 1 ? (qTens > 0 ? `${qTens}□` : '0□') : q}
              </div>
              <div>
                <span style="float:left;color:#D94E8F;margin-right:12px;">${divisor} )</span>${dividend}
              </div>
              ${step >= 1 && qTens > 0 ? `<div class="${step === 1 ? 'calc-step-highlight' : ''}" style="color:#219EBC;">－ ${sub1}</div><div class="calc-line"></div><div>${after1}</div>` : ''}
              ${step >= 2 ? `<div class="${step === 2 ? 'calc-step-highlight' : ''}" style="color:#E76F51;">－ ${sub2}</div><div class="calc-line"></div><div style="color:#D94E8F;">餘 ${r}</div>` : ''}
            </div>

            <div style="max-width:340px;background:#F6F4EC;padding:18px;border-radius:16px;border:2px solid #E8E2D2;">
              <div style="font-weight:900;margin-bottom:8px;">🔍 除法檢查站</div>
              <div style="font-size:0.95rem;line-height:1.85;">
                <div>• 商 ＝ <b>${step >= 2 ? q : '？'}</b></div>
                <div>• 餘數 ＝ <b>${step >= 2 ? r : '？'}</b></div>
                <div>• 餘數 ＜ 除數：${step >= 2 ? `${r} ＜ ${divisor} ✅` : '計算中...'}</div>
                <div style="color:#2A9D8F;font-weight:800;">• 驗算：${step >= 3 ? `${divisor} × ${q} ＋ ${r} ＝ ${dividend}` : '按到第 3 步揭曉'}</div>
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:center;gap:12px;margin-top:16px;">
            <button class="btn btn-soft" id="u6-prev" ${step === 0 ? 'disabled' : ''}>⬅️ 上一步</button>
            <button class="btn btn-primary" id="u6-next">${step < 3 ? '下一步 ➡️' : '🔄 重新演示'}</button>
          </div>
        `;

        container.querySelector('#u6-prev').addEventListener('click', () => {
          App.playSound('click');
          step = Math.max(0, step - 1);
          render();
        });
        container.querySelector('#u6-next').addEventListener('click', () => {
          App.playSound(step === 2 ? 'correct' : 'click');
          step = step < 3 ? step + 1 : 0;
          render();
        });
        container.querySelector('#u6-apply').addEventListener('click', () => {
          dividend = Math.min(999, Math.max(40, Number(container.querySelector('#u6-a').value) || 375));
          divisor = Math.min(49, Math.max(2, Number(container.querySelector('#u6-b').value) || 24));
          step = 0;
          App.playSound('click');
          render();
        });
        container.querySelector('#u6-rand').addEventListener('click', () => {
          divisor = randInt(12, 38);
          dividend = divisor * randInt(8, 25) + randInt(1, divisor - 1);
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
        const d = randInt(4, 9);
        const q = randInt(210, 890);
        const r = randInt(0, d - 1);
        const a = d * q + r;
        const ans = r === 0 ? `${q}` : `${q} ... ${r}`;
        return makeMCQ({
          tag: '四位數 ÷ 一位數',
          text: `計算：<span class="math-num">${formatNum(a)} ÷ ${d} ＝ ？</span>`,
          hint: '記得打開「✏️ 計算紙」列直式，也可以用「商 × 除數 ＋ 餘數」反推驗算！',
          explanation: `${formatNum(a)} ÷ ${d} ＝ ${q}${r ? ` 餘 ${r}` : ''}（驗算：${d} × ${q} ＋ ${r} ＝ ${formatNum(a)}）。`
        }, ans, [
          `${q + 1}${r ? ` ... ${r}` : ''}`,
          `${q - 1}${r ? ` ... ${r}` : ''}`,
          `${q} ... ${(r + 1) % d}`,
          `${q + 10}`
        ]);
      } else if (type === 2) {
        const d = randInt(13, 35);
        const q = randInt(11, 28);
        const r = randInt(1, d - 1);
        const a = d * q + r;
        const ans = `${q} ... ${r}`;
        return makeMCQ({
          tag: '三位數 ÷ 二位數',
          text: `計算：<span class="math-num">${a} ÷ ${d} ＝ ？</span>`,
          hint: `把除數 ${d} 看成接近的整十來估商，餘數一定要小於 ${d} 喔！`,
          explanation: `${d} × ${q} ＝ ${d * q}，${a} － ${d * q} ＝ ${r}，所以商是 ${q}、餘數是 ${r}。`
        }, ans, [
          `${q - 1} ... ${r + d}`,
          `${q + 1} ... ${Math.max(1, r - 1)}`,
          `${q} ... ${Math.max(0, r - 2)}`,
          `${q - 1} ... ${r}`
        ]);
      } else {
        const perBox = randInt(12, 24);
        const fullBoxes = randInt(6, 15);
        const rem = randInt(2, perBox - 1);
        const total = perBox * fullBoxes + rem;
        const needAll = Math.random() > 0.5;
        const ans = needAll ? fullBoxes + 1 : fullBoxes;
        return makeMCQ({
          tag: '除法生活應用',
          text: `麵包店做了 <span class="math-num">${total}</span> 個餅乾，每 <span class="math-num">${perBox}</span> 個裝成 1 盒。${needAll ? '如果要「全部裝完」，最少需要幾個盒子？' : '「最多可以裝滿」幾盒？'}`,
          hint: `先算 ${total} ÷ ${perBox} ＝ ${fullBoxes} 餘 ${rem}，再想清楚剩下的 ${rem} 個需不需要多拿一個盒子！`,
          explanation: `${total} ÷ ${perBox} ＝ ${fullBoxes} ... ${rem}。${needAll ? `剩下的 ${rem} 個還需要 1 個盒子，所以 ${fullBoxes} ＋ 1 ＝ ${ans} 盒。` : `剩下的 ${rem} 個不夠裝滿一盒，所以最多裝滿 ${ans} 盒。`}`
        }, `${ans} 盒`, [`${needAll ? fullBoxes : fullBoxes + 1} 盒`, `${ans + 2} 盒`, `${Math.max(1, ans - 1)} 盒`, `${rem} 盒`]);
      }
    }
  };

  // =========================================================
  // 單元 7：三角形與全等
  // =========================================================
  const TRIANGLES = [
    {
      id: 'equilateral',
      name: '正三角形',
      sideRule: '三條邊一樣長',
      angleRule: '三個角都是 60°（也是銳角三角形）',
      points: '150,26 52,196 248,196',
      labels: ['60°', '60°', '60°'],
      sides: ['6 cm', '6 cm', '6 cm'],
      color: '#2A9D8F'
    },
    {
      id: 'isosceles',
      name: '等腰三角形',
      sideRule: '有兩條邊一樣長（叫做「腰」）',
      angleRule: '兩個底角一樣大',
      points: '150,22 78,196 222,196',
      labels: ['40°', '70°', '70°'],
      sides: ['8 cm', '8 cm', '5.5 cm'],
      color: '#219EBC'
    },
    {
      id: 'right',
      name: '直角三角形',
      sideRule: '三條邊不一定等長',
      angleRule: '有一個 90° 的直角，另外兩個都是銳角',
      points: '70,38 70,196 246,196',
      labels: ['50°', '90°', '40°'],
      sides: ['6 cm', '8 cm', '10 cm'],
      color: '#E76F51'
    },
    {
      id: 'obtuse',
      name: '鈍角三角形',
      sideRule: '對著鈍角的那條邊最長',
      angleRule: '有一個大於 90° 的鈍角，另外兩個是銳角',
      points: '105,65 40,196 262,196',
      labels: ['115°', '42°', '23°'],
      sides: ['5 cm', '7 cm', '10 cm'],
      color: '#7C6BBF'
    }
  ];

  function renderTriangleSVG(t) {
    return `
      <svg viewBox="0 0 300 225" width="300" height="225" style="max-width:100%;">
        <polygon points="${t.points}" fill="${t.color}26" stroke="${t.color}" stroke-width="4" stroke-linejoin="round" />
        <text x="150" y="18" text-anchor="middle" font-size="14" font-weight="800" fill="#1E293B">A (${t.labels[0]})</text>
        <text x="48" y="216" text-anchor="middle" font-size="14" font-weight="800" fill="#1E293B">B (${t.labels[1]})</text>
        <text x="252" y="216" text-anchor="middle" font-size="14" font-weight="800" fill="#1E293B">C (${t.labels[2]})</text>
      </svg>
    `;
  }

  App.UNITS[7] = {
    id: 7,
    title: '三角形與全等',
    icon: '🔺',
    accent: '#2A9D8F',
    shortDesc: '依邊長與角度分類三角形，認識全等圖形的對應頂點、對應邊與對應角。',
    teacherTip: '教學小秘訣：全等圖形就算旋轉或翻轉，疊在一起仍然「完全重合」！可以帶孩子用頂點順序 ABC ↔ DEF 來配對。',
    renderLab(container) {
      let currentIdx = 0;
      let overlap = false;

      function render() {
        const t = TRIANGLES[currentIdx];
        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>三角形變形金剛 & 全等疊疊樂：</strong>先切換不同種類的三角形觀察特徵，再按「試著疊疊看」體驗全等圖形完全重合！</div>
          </div>

          <div class="lab-controls">
            ${TRIANGLES.map((item, idx) =>
              `<button class="btn btn-sm ${idx === currentIdx ? 'btn-mint' : 'btn-soft'}" data-ti="${idx}">${item.name}</button>`
            ).join('')}
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px;align-items:center;">
            <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:16px;text-align:center;">
              ${renderTriangleSVG(t)}
              <div style="margin-top:8px;font-weight:900;font-size:1.15rem;color:${t.color};">${t.name}</div>
              <div style="font-size:0.9rem;color:#5B677A;margin-top:4px;">• 邊長特徵：${t.sideRule}</div>
              <div style="font-size:0.9rem;color:#5B677A;">• 角度特徵：${t.angleRule}</div>
            </div>

            <div style="background:#F6F4EC;border:2px solid #E8E2D2;border-radius:18px;padding:18px;text-align:center;">
              <div style="font-weight:900;margin-bottom:8px;">✨ 全等三角形疊疊樂（△ABC ≅ △DEF）</div>
              <svg viewBox="0 0 300 175" width="280" height="165" style="max-width:100%;">
                <polygon points="40,145 125,145 70,40" fill="#219EBC33" stroke="#219EBC" stroke-width="3.5" />
                <text x="66" y="32" font-size="13" font-weight="900" fill="#14768F">A</text>
                <text x="30" y="160" font-size="13" font-weight="900" fill="#14768F">B</text>
                <text x="130" y="160" font-size="13" font-weight="900" fill="#14768F">C</text>

                <g style="transition:transform 0.6s ease;transform:${overlap ? 'translate(-125px, 0px)' : 'translate(0px, 0px)'};">
                  <polygon points="165,145 250,145 195,40" fill="#FFB70344" stroke="#E76F51" stroke-width="3.5" stroke-dasharray="${overlap ? '6,4' : 'none'}" />
                  <text x="195" y="32" font-size="13" font-weight="900" fill="#C85337">D</text>
                  <text x="155" y="160" font-size="13" font-weight="900" fill="#C85337">E</text>
                  <text x="255" y="160" font-size="13" font-weight="900" fill="#C85337">F</text>
                </g>
              </svg>
              <div style="font-size:0.88rem;color:#5B677A;margin:6px 0 12px;">
                對應頂點：A↔D、B↔E、C↔F｜對應邊：AB＝DE、BC＝EF、AC＝DF
              </div>
              <button class="btn btn-sm btn-sun" id="u7-overlap">${overlap ? '↔️ 分開兩個三角形' : '🧲 疊在一起檢查全等！'}</button>
            </div>
          </div>
        `;

        container.querySelectorAll('[data-ti]').forEach((b) => {
          b.addEventListener('click', () => {
            App.playSound('click');
            currentIdx = Number(b.dataset.ti);
            render();
          });
        });
        container.querySelector('#u7-overlap').addEventListener('click', () => {
          App.playSound('correct');
          overlap = !overlap;
          render();
        });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 3);
      if (type === 1) {
        const cases = [
          { desc: '三條邊都是 7 公分', ans: '正三角形', d: ['直角三角形', '鈍角三角形', '不等邊三角形'] },
          { desc: '三個角分別是 90°、50°、40°', ans: '直角三角形', d: ['銳角三角形', '鈍角三角形', '正三角形'] },
          { desc: '三個角分別是 120°、30°、30°', ans: '鈍角三角形（也是等腰三角形）', d: ['銳角三角形', '直角三角形', '正三角形'] },
          { desc: '三條邊分別是 8 公分、8 公分、5 公分', ans: '等腰三角形', d: ['正三角形', '直角三角形', '三邊都不等長'] }
        ];
        const c = pick(cases);
        return makeMCQ({
          tag: '三角形分類',
          text: `有一個三角形，它的特徵是「<b>${c.desc}</b>」，它是哪一種三角形？`,
          hint: '先看有沒有 90°（直角）或大於 90°（鈍角），再看邊長有幾條一樣長！',
          explanation: `符合「${c.desc}」的是「${c.ans}」。`
        }, c.ans, c.d);
      } else if (type === 2) {
        const waist = randInt(7, 15);
        const base = randInt(4, 10);
        const peri = waist * 2 + base;
        return makeMCQ({
          tag: '等腰三角形邊長',
          text: `一個等腰三角形的周長是 <span class="math-num">${peri}</span> 公分，底邊長 <span class="math-num">${base}</span> 公分，請問它的一條「腰」長幾公分？`,
          hint: '等腰三角形的兩條腰一樣長！先把周長減掉底邊，再除以 2。',
          explanation: `(${peri} － ${base}) ÷ 2 ＝ ${peri - base} ÷ 2 ＝ ${waist} 公分。`
        }, `${waist} 公分`, [`${waist * 2} 公分`, `${base} 公分`, `${waist + 2} 公分`, `${Math.max(1, waist - 2)} 公分`]);
      } else {
        const ab = randInt(5, 11), bc = randInt(6, 12), ac = randInt(7, 13);
        return makeMCQ({
          tag: '全等三角形對應邊',
          text: `已知 △ABC 和 △DEF 是全等三角形（頂點 A 對 D、B 對 E、C 對 F）。如果 AB＝${ab} 公分、BC＝${bc} 公分、AC＝${ac} 公分，請問 <b>EF</b> 長幾公分？`,
          hint: '看對應頂點：B 對應 E、C 對應 F，所以邊 BC 對應邊 EF！',
          explanation: `因為 B↔E、C↔F，所以 EF 的對應邊是 BC，長度是 ${bc} 公分。`
        }, `${bc} 公分`, [`${ab} 公分`, `${ac} 公分`, `${ab + bc} 公分`, `${bc + 2} 公分`]);
      }
    }
  };

  // =========================================================
  // 單元 8：兩步驟問題與併式
  // =========================================================
  App.UNITS[8] = {
    id: 8,
    title: '兩步驟問題與併式',
    icon: '⚖️',
    accent: '#FFB703',
    shortDesc: '掌握「括號最優先、先乘除後加減、由左而右」的四則運算規則與列併式。',
    teacherTip: '教學小秘訣：教孩子把「要先算的那一塊」用螢光筆框起來，沒算到的數字要照原本的位置乖乖抄下來！',
    renderLab(container) {
      const examples = [
        {
          story: '小獅帶 500 元買了 6 枝 45 元的鉛筆，還剩多少元？',
          expr: '500 － 45 × 6',
          first: '45 × 6',
          firstVal: '270',
          step1Expr: '500 － 270',
          finalVal: '230',
          rule: '先乘除、後加減：先算 45 × 6 ＝ 270，再算 500 － 270！'
        },
        {
          story: '一盒餅乾有 24 片，姐姐吃掉 6 片後，剩下的平分給 3 人，每人分到幾片？',
          expr: '(24 － 6) ÷ 3',
          first: '(24 － 6)',
          firstVal: '18',
          step1Expr: '18 ÷ 3',
          finalVal: '6',
          rule: '有括號要先算括號裡面的！先算 24 － 6 ＝ 18，再除以 3。'
        },
        {
          story: '蘋果一顆 35 元、梨子一顆 45 元，各買 4 顆一共要付多少元？',
          expr: '(35 ＋ 45) × 4',
          first: '(35 ＋ 45)',
          firstVal: '80',
          step1Expr: '80 × 4',
          finalVal: '320',
          rule: '括號最優先：先算一組 (35 ＋ 45) ＝ 80 元，再乘以 4 組！'
        },
        {
          story: '原有 120 顆糖果，又買了 4 袋、每袋 25 顆，現在共有幾顆？',
          expr: '120 ＋ 25 × 4',
          first: '25 × 4',
          firstVal: '100',
          step1Expr: '120 ＋ 100',
          finalVal: '220',
          rule: '先乘除、後加減：雖然乘法在後面，但還是要先算 25 × 4 ＝ 100！'
        }
      ];

      let exIdx = 0;
      let step = 0;

      function render() {
        const ex = examples[exIdx];
        const highlighted = ex.expr.replace(ex.first, `<span style="background:#FFE082;padding:2px 8px;border-radius:10px;border:2px solid #D99200;">${ex.first}</span>`);

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>運算順序魔法機：</strong>點選不同情境，再按「下一步」看看算式要「先框哪裡、怎麼一步一步化簡」！</div>
          </div>

          <div class="lab-controls">
            ${examples.map((_, i) =>
              `<button class="btn btn-sm ${i === exIdx ? 'btn-sun' : 'btn-soft'}" data-ex="${i}">情境 ${i + 1}</button>`
            ).join('')}
          </div>

          <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:20px;margin-bottom:16px;">
            <div style="font-size:1.05rem;font-weight:800;margin-bottom:14px;">📖 題目：${ex.story}</div>
            <div style="display:flex;flex-direction:column;gap:12px;align-items:center;font-size:1.65rem;font-weight:900;" class="math-num">
              <div>${step >= 1 ? highlighted : ex.expr}</div>
              ${step >= 1 ? `<div style="font-size:0.95rem;color:#9A5B00;background:#FFF6D6;padding:6px 14px;border-radius:999px;">💡 ${ex.rule}</div>` : ''}
              ${step >= 2 ? `<div>＝ ${ex.step1Expr}</div>` : ''}
              ${step >= 3 ? `<div style="color:#2A9D8F;font-size:2rem;">＝ ${ex.finalVal} ✅</div>` : ''}
            </div>
          </div>

          <div style="display:flex;justify-content:center;gap:12px;">
            <button class="btn btn-soft" id="u8-prev" ${step === 0 ? 'disabled' : ''}>⬅️ 上一步</button>
            <button class="btn btn-primary" id="u8-next">${step < 3 ? '下一步 ➡️' : '🔄 再看一次'}</button>
          </div>
        `;

        container.querySelectorAll('[data-ex]').forEach((b) => {
          b.addEventListener('click', () => {
            App.playSound('click');
            exIdx = Number(b.dataset.ex);
            step = 0;
            render();
          });
        });
        container.querySelector('#u8-prev').addEventListener('click', () => {
          App.playSound('click');
          step = Math.max(0, step - 1);
          render();
        });
        container.querySelector('#u8-next').addEventListener('click', () => {
          App.playSound(step === 2 ? 'correct' : 'click');
          step = step < 3 ? step + 1 : 0;
          render();
        });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 3);
      if (type === 1) {
        const b = randInt(12, 35);
        const c = randInt(3, 6);
        const a = b * c + randInt(25, 180);
        const ans = a - b * c;
        const trap = (a - b) * c;
        return makeMCQ({
          tag: '先乘除後加減',
          text: `算算看：<span class="math-num">${a} － ${b} × ${c} ＝ ？</span>`,
          hint: '沒有括號時，記得「先乘除、後加減」！先算乘法。',
          explanation: `先算 ${b} × ${c} ＝ ${b * c}，再算 ${a} － ${b * c} ＝ ${ans}。`
        }, `${ans}`, [`${trap}`, `${ans + 10}`, `${ans - 10}`, `${a + b * c}`]);
      } else if (type === 2) {
        const a = randInt(25, 65);
        const b = randInt(15, 35);
        const c = randInt(3, 6);
        const ans = (a + b) * c;
        const trap = a + b * c;
        return makeMCQ({
          tag: '括號最優先',
          text: `算算看：<span class="math-num">(${a} ＋ ${b}) × ${c} ＝ ？</span>`,
          hint: '有括號 `( )` 時，不管裡面是加減乘除，都要「最先算括號裡面」！',
          explanation: `先算括號 ${a} ＋ ${b} ＝ ${a + b}，再算 ${a + b} × ${c} ＝ ${ans}。`
        }, `${ans}`, [`${trap}`, `${ans + c}`, `${ans - 10}`, `${a * c + b}`]);
      } else {
        const money = 500;
        const price = randInt(35, 75);
        const qty = randInt(3, 6);
        const correct = `${money} － ${price} × ${qty}`;
        return makeMCQ({
          tag: '兩步驟列併式',
          text: `媽媽帶了 ${money} 元，買了 ${qty} 瓶每瓶 ${price} 元的鮮奶，找回多少元？哪一個併式最正確？`,
          hint: '總共帶的錢，減去「買鮮奶花掉的錢（單價 × 數量）」。',
          explanation: `買鮮奶花了 ${price} × ${qty} 元，用 ${money} 元去減，列式為「${correct}」。`
        }, correct, [
          `(${money} － ${price}) × ${qty}`,
          `${price} × ${qty} － ${money}`,
          `${money} ＋ ${price} × ${qty}`,
          `${money} ÷ ${qty} － ${price}`
        ]);
      }
    }
  };

  // =========================================================
  // 單元 9：二位小數
  // =========================================================
  App.UNITS[9] = {
    id: 9,
    title: '二位小數',
    icon: '🔍',
    accent: '#219EBC',
    shortDesc: '學會二位小數的讀寫、比大小，並熟練「小數點對齊、缺位補 0」的直式加減法。',
    teacherTip: '教學小秘訣：做小數直式加減時，口訣是「小數點排排站（對齊）」！空缺的位數可以補 0 幫忙對齊。',
    renderLab(container) {
      let op = '-';
      let rawA = '5.2';
      let rawB = '1.48';
      let step = 0; // 0: 題目, 1: 對齊與補0, 2: 百分位, 3: 十分位, 4: 個十位完成

      function parseClean(str, fallback) {
        const v = Number(str);
        if (!Number.isFinite(v) || v < 0 || v > 99.99) return fallback;
        return Math.round(v * 100);
      }

      function splitParts(rawStr, cents) {
        const padded = (cents / 100).toFixed(2); // e.g. "5.20"
        const [intPart, decPart] = padded.split('.');
        const tens = intPart.length === 2 ? intPart[0] : '';
        const ones = intPart[intPart.length - 1];
        const t = decPart[0];
        const h = decPart[1];
        const dotIdx = rawStr.indexOf('.');
        const origDecLen = dotIdx === -1 ? 0 : rawStr.length - dotIdx - 1;
        return {
          tens,
          ones,
          t,
          h,
          padT: origDecLen < 1,
          padH: origDecLen < 2
        };
      }

      function render() {
        let aCents = parseClean(rawA, 520);
        let bCents = parseClean(rawB, 148);
        if (op === '-' && aCents < bCents) {
          [aCents, bCents] = [bCents, aCents];
          [rawA, rawB] = [rawB, rawA];
        }

        const pa = splitParts(rawA, aCents);
        const pb = splitParts(rawB, bCents);
        const ansCents = op === '+' ? aCents + bCents : aCents - bCents;
        const ansPadded = (ansCents / 100).toFixed(2);
        const ansTrimmed = ansPadded.replace(/\.?0+$/, '');
        const [ansInt, ansDec] = ansPadded.split('.');
        const ansTens = ansInt.length >= 2 ? ansInt.slice(0, -1) : '';
        const ansOnes = ansInt[ansInt.length - 1];
        const ansT = ansDec[0];
        const ansH = ansDec[1];

        // 計算每一步的進位／借位說明
        const aH = aCents % 10, bH = bCents % 10;
        const aT = Math.floor(aCents / 10) % 10, bT = Math.floor(bCents / 10) % 10;
        const aInt = Math.floor(aCents / 100), bInt = Math.floor(bCents / 100);

        let hNote = '', tNote = '', oNote = '';
        let hCarry = 0, tCarry = 0; // 加法進位 或 減法借位 (0 或 1)

        if (op === '+') {
          const sumH = aH + bH;
          hCarry = sumH >= 10 ? 1 : 0;
          hNote = `<b>第 2 步（算百分位）：</b>${aH} ＋ ${bH} ＝ ${sumH}${hCarry ? `（寫 ${ansH}，進 1 到十分位！）` : ''}`;
          const sumT = aT + bT + hCarry;
          tCarry = sumT >= 10 ? 1 : 0;
          tNote = `<b>第 3 步（算十分位）：</b>${aT} ＋ ${bT}${hCarry ? ' ＋ 進位 1' : ''} ＝ ${sumT}${tCarry ? `（寫 ${ansT}，進 1 到個位！）` : ''}`;
          oNote = `<b>第 4 步（算整數並點小數點）：</b>${aInt} ＋ ${bInt}${tCarry ? ' ＋ 進位 1' : ''} ＝ ${ansInt}，小數點垂直點下來 → <b>${ansPadded}</b>${ansTrimmed !== ansPadded ? `（末尾的 0 可省略成 <b>${ansTrimmed}</b>）` : ''}！`;
        } else {
          hCarry = aH < bH ? 1 : 0;
          hNote = hCarry
            ? `<b>第 2 步（算百分位）：</b>${aH} 不夠減 ${bH}，向十分位借 1 變 ${aH + 10}，${aH + 10} － ${bH} ＝ <b>${ansH}</b>！`
            : `<b>第 2 步（算百分位）：</b>${aH} － ${bH} ＝ <b>${ansH}</b>。`;
          const effAT = aT - hCarry;
          tCarry = effAT < bT ? 1 : 0;
          tNote = tCarry
            ? `<b>第 3 步（算十分位）：</b>${hCarry ? `被借走 1 剩 ${effAT}` : `${aT}`}，不夠減 ${bT}，向個位借 1 變 ${effAT + 10}，${effAT + 10} － ${bT} ＝ <b>${ansT}</b>！`
            : `<b>第 3 步（算十分位）：</b>${hCarry ? `(${aT} － 1)` : aT} － ${bT} ＝ <b>${ansT}</b>。`;
          oNote = `<b>第 4 步（算整數並點小數點）：</b>${tCarry ? `(${aInt} － 1)` : aInt} － ${bInt} ＝ ${ansInt}，小數點垂直點下來 → <b>${ansPadded}</b>${ansTrimmed !== ansPadded ? `（末尾的 0 可省略成 <b>${ansTrimmed}</b>）` : ''}！`;
        }

        const hasPad = pa.padT || pa.padH || pb.padT || pb.padH;
        const stepMsgs = [
          `準備計算 <b>${rawA} ${op === '+' ? '＋' : '－'} ${rawB}</b>！請按「下一步」一步一步看小數直式怎麼算。`,
          `<b>第 1 步（小數點排排站）：</b>把兩個數的小數點垂直對齊！${hasPad ? '<span style="color:#E76F51;font-weight:900;">橘色虛線框的 0 是補上去幫忙對齊的喔！</span>' : '兩數小數位數已經一樣，直接對齊！'}`,
          hNote,
          tNote,
          oNote
        ];

        const cellStyle = 'width:46px;height:44px;display:grid;place-items:center;font-size:1.7rem;font-weight:900;border-radius:10px;';
        const dotStyle = 'width:20px;height:44px;display:grid;place-items:center;font-size:1.9rem;font-weight:900;';
        const padBadge = (val, isPad) => isPad
          ? (step >= 1
            ? `<span style="color:#E76F51;border:2px dashed #E76F51;border-radius:8px;padding:0 6px;font-size:1.45rem;">0</span>`
            : `<span style="color:transparent;">0</span>`)
          : val;

        const hlCol = (colStep) => step === colStep ? 'background:#FFF0B8;' : '';

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div>${stepMsgs[step]}</div>
          </div>

          <div class="lab-controls">
            <button class="btn btn-sm ${op === '+' ? 'btn-mint' : 'btn-soft'}" id="u9-add">➕ 直式加法</button>
            <button class="btn btn-sm ${op === '-' ? 'btn-coral' : 'btn-soft'}" id="u9-sub">➖ 直式減法</button>
            <input id="u9-a" type="text" value="${rawA}" style="width:82px;padding:6px 10px;border-radius:10px;border:2px solid #E8E2D2;font-weight:800;text-align:center;" aria-label="第一個小數">
            <span style="font-weight:900;">${op === '+' ? '＋' : '－'}</span>
            <input id="u9-b" type="text" value="${rawB}" style="width:82px;padding:6px 10px;border-radius:10px;border:2px solid #E8E2D2;font-weight:800;text-align:center;" aria-label="第二個小數">
            <button class="btn btn-sm btn-primary" id="u9-apply">套用</button>
            <button class="btn btn-sm btn-sun" id="u9-rand">🎲 隨機出題</button>
          </div>

          <div class="lab-controls">
            <button class="btn btn-sm btn-soft" id="u9-p1">✨ 補 0 減法 (5.2 － 1.48)</button>
            <button class="btn btn-sm btn-soft" id="u9-p2">✨ 進位加法 (3.68 ＋ 2.57)</button>
            <button class="btn btn-sm btn-soft" id="u9-p3">✨ 整數減小數 (6 － 2.35)</button>
          </div>

          <div style="display:flex;justify-content:center;padding:8px 0;">
            <div style="background:#FBF9F3;border:2.5px solid #E8E2D2;border-radius:18px;padding:18px 22px;display:inline-block;">
              <!-- 位值標題列 -->
              <div style="display:flex;align-items:center;gap:4px;font-size:0.78rem;font-weight:800;color:#5B677A;text-align:center;margin-bottom:4px;">
                <div style="width:36px;"></div>
                <div style="width:46px;">十位</div>
                <div style="width:46px;">個位</div>
                <div style="width:20px;color:#E76F51;">點</div>
                <div style="width:46px;color:#2A9D8F;">十分位</div>
                <div style="width:46px;color:#219EBC;">百分位</div>
              </div>

              <!-- 進位／借位小記號列 -->
              <div style="display:flex;align-items:center;gap:4px;height:22px;font-size:0.78rem;font-weight:900;text-align:center;color:#E76F51;">
                <div style="width:36px;"></div>
                <div style="width:46px;"></div>
                <div style="width:46px;">${step >= 3 && tCarry ? (op === '+' ? '+1' : '借1') : ''}</div>
                <div style="width:20px;"></div>
                <div style="width:46px;">${step >= 2 && hCarry ? (op === '+' ? '+1' : '借1') : ''}</div>
                <div style="width:46px;"></div>
              </div>

              <!-- 第一列（被加數／被減數） -->
              <div style="display:flex;align-items:center;gap:4px;" class="math-num">
                <div style="width:36px;"></div>
                <div style="${cellStyle}${hlCol(4)}">${pa.tens}</div>
                <div style="${cellStyle}${hlCol(4)}">${pa.ones}</div>
                <div style="${dotStyle}${step >= 1 ? 'background:#FFE5DF;color:#E76F51;border-radius:6px;' : ''}">.</div>
                <div style="${cellStyle}${hlCol(3)}">${padBadge(pa.t, pa.padT)}</div>
                <div style="${cellStyle}${hlCol(2)}">${padBadge(pa.h, pa.padH)}</div>
              </div>

              <!-- 第二列（加數／減數） -->
              <div style="display:flex;align-items:center;gap:4px;" class="math-num">
                <div style="width:36px;text-align:center;font-size:1.6rem;font-weight:900;color:${op === '+' ? '#2A9D8F' : '#E76F51'};">${op === '+' ? '＋' : '－'}</div>
                <div style="${cellStyle}${hlCol(4)}">${pb.tens}</div>
                <div style="${cellStyle}${hlCol(4)}">${pb.ones}</div>
                <div style="${dotStyle}${step >= 1 ? 'background:#FFE5DF;color:#E76F51;border-radius:6px;' : ''}">.</div>
                <div style="${cellStyle}${hlCol(3)}">${padBadge(pb.t, pb.padT)}</div>
                <div style="${cellStyle}${hlCol(2)}">${padBadge(pb.h, pb.padH)}</div>
              </div>

              <!-- 橫線 -->
              <div style="border-top:3.5px solid #1E293B;margin:6px 0;"></div>

              <!-- 答案列 -->
              <div style="display:flex;align-items:center;gap:4px;color:#2A9D8F;" class="math-num">
                <div style="width:36px;"></div>
                <div style="${cellStyle}${hlCol(4)}">${step >= 4 ? ansTens : ''}</div>
                <div style="${cellStyle}${hlCol(4)}">${step >= 4 ? ansOnes : ''}</div>
                <div style="${dotStyle}${step >= 4 ? 'background:#FFE5DF;color:#E76F51;border-radius:6px;' : ''}">${step >= 4 ? '.' : ''}</div>
                <div style="${cellStyle}${hlCol(3)}">${step >= 3 ? ansT : ''}</div>
                <div style="${cellStyle}${hlCol(2)}">${step >= 2 ? ansH : ''}</div>
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:center;gap:12px;margin-top:14px;">
            <button class="btn btn-soft" id="u9-prev" ${step === 0 ? 'disabled' : ''}>⬅️ 上一步</button>
            <button class="btn btn-primary" id="u9-next">${step < 4 ? '下一步 ➡️' : '🔄 重新演示'}</button>
          </div>
        `;

        container.querySelector('#u9-add').addEventListener('click', () => { App.playSound('click'); op = '+'; step = 0; render(); });
        container.querySelector('#u9-sub').addEventListener('click', () => { App.playSound('click'); op = '-'; step = 0; render(); });
        container.querySelector('#u9-apply').addEventListener('click', () => {
          App.playSound('click');
          rawA = container.querySelector('#u9-a').value.trim() || '5.2';
          rawB = container.querySelector('#u9-b').value.trim() || '1.48';
          step = 0;
          render();
        });
        container.querySelector('#u9-rand').addEventListener('click', () => {
          App.playSound('click');
          op = Math.random() > 0.5 ? '+' : '-';
          const x = randInt(250, 950);
          const y = randInt(105, x - 50);
          rawA = Math.random() > 0.5 ? (x / 100).toFixed(1) : (x / 100).toFixed(2);
          rawB = (y / 100).toFixed(2);
          step = 0;
          render();
        });
        container.querySelector('#u9-p1').addEventListener('click', () => { App.playSound('click'); op = '-'; rawA = '5.2'; rawB = '1.48'; step = 0; render(); });
        container.querySelector('#u9-p2').addEventListener('click', () => { App.playSound('click'); op = '+'; rawA = '3.68'; rawB = '2.57'; step = 0; render(); });
        container.querySelector('#u9-p3').addEventListener('click', () => { App.playSound('click'); op = '-'; rawA = '6'; rawB = '2.35'; step = 0; render(); });
        container.querySelector('#u9-prev').addEventListener('click', () => { App.playSound('click'); step = Math.max(0, step - 1); render(); });
        container.querySelector('#u9-next').addEventListener('click', () => { App.playSound(step === 3 ? 'correct' : 'click'); step = step < 4 ? step + 1 : 0; render(); });
      }
      render();
    },
    generateQuestion() {
      const type = randInt(1, 3);
      if (type === 1) {
        const a = randInt(115, 585);
        const b = randInt(108, 395);
        const ans = ((a + b) / 100).toFixed(2);
        return makeMCQ({
          tag: '二位小數加法',
          text: `算算看：<span class="math-num">${(a / 100).toFixed(2)} ＋ ${(b / 100).toFixed(2)} ＝ ？</span>`,
          hint: '小數點要對齊！百分位加百分位，滿 10 進位到十分位。',
          explanation: `${(a / 100).toFixed(2)} ＋ ${(b / 100).toFixed(2)} ＝ ${ans}。`
        }, ans, [
          ((a + b + 10) / 100).toFixed(2),
          ((a + b - 10) / 100).toFixed(2),
          ((a + b + 100) / 100).toFixed(2),
          ((a + b) / 10).toFixed(1)
        ]);
      } else if (type === 2) {
        const a = randInt(400, 800); // e.g. 5.00 or 6.20
        const b = randInt(125, 385);
        const aStr = a % 10 === 0 ? (a / 100).toFixed(1) : (a / 100).toFixed(2);
        const ans = ((a - b) / 100).toFixed(2);
        return makeMCQ({
          tag: '二位小數減法',
          text: `算算看：<span class="math-num">${aStr} － ${(b / 100).toFixed(2)} ＝ ？</span>`,
          hint: '位數不一樣時，可以在後面補 0（例如 5.2 ＝ 5.20），再對齊小數點相減！',
          explanation: `${(a / 100).toFixed(2)} － ${(b / 100).toFixed(2)} ＝ ${ans}。`
        }, ans, [
          ((a - b + 10) / 100).toFixed(2),
          ((a - b + 100) / 100).toFixed(2),
          ((a - b - 10) / 100).toFixed(2),
          ((a + b) / 100).toFixed(2)
        ]);
      } else {
        const w = randInt(2, 7);
        const vals = shuffle([
          `${w}.09`,
          `${w}.9`,
          `${w}.19`,
          `${w}.89`
        ]);
        const maxV = `${w}.9`;
        return makeMCQ({
          tag: '二位小數比大小',
          text: '下面哪一個小數「最大」？',
          hint: '從個位開始比，再比「十分位」！可以把一位小數補 0 變成二位小數（例如 .9 ＝ .90）。',
          explanation: `${w}.9 ＝ ${w}.90，十分位是 9 最大，所以 ${w}.9 最大！`
        }, maxV, vals.filter((v) => v !== maxV));
      }
    }
  };

  // =========================================================
  // 單元 10：統計圖表
  // =========================================================
  function renderChartSVG(labels, values, mode = 'bar', unitLabel = '人') {
    const maxVal = Math.max(10, Math.ceil(Math.max(...values) / 5) * 5);
    const w = 420, h = 220, padL = 44, padB = 34, padT = 20, padR = 20;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;
    const stepX = chartW / labels.length;

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const val = Math.round((maxVal * i) / 4);
      const y = padT + chartH - (chartH * i) / 4;
      grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#E2E8F0" stroke-width="1.5" />`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#64748B">${val}</text>`;
    }

    const colors = ['#219EBC', '#FFB703', '#2A9D8F', '#E76F51', '#7C6BBF'];
    let body = '';
    const pts = [];

    labels.forEach((lbl, i) => {
      const cx = padL + stepX * i + stepX / 2;
      const barH = (values[i] / maxVal) * chartH;
      const y = padT + chartH - barH;
      pts.push(`${cx},${y}`);

      if (mode === 'bar') {
        const bw = Math.min(44, stepX * 0.58);
        body += `<rect x="${cx - bw / 2}" y="${y}" width="${bw}" height="${barH}" rx="6" fill="${colors[i % colors.length]}" />`;
      }
      body += `<text x="${cx}" y="${y - 6}" text-anchor="middle" font-size="12" font-weight="900" fill="#1E293B">${values[i]}</text>`;
      body += `<text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">${lbl}</text>`;
    });

    if (mode === 'line') {
      body = `<polyline points="${pts.join(' ')}" fill="none" stroke="#E76F51" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />` +
        pts.map((pt) => {
          const [px, py] = pt.split(',');
          return `<circle cx="${px}" cy="${py}" r="6" fill="#FFFFFF" stroke="#E76F51" stroke-width="3.5" />`;
        }).join('') + body;
    }

    return `
      <svg viewBox="0 0 ${w} ${h}" width="440" height="230" style="max-width:100%;">
        ${grid}
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + chartH}" stroke="#475569" stroke-width="2" />
        <line x1="${padL}" y1="${padT + chartH}" x2="${w - padR}" y2="${padT + chartH}" stroke="#475569" stroke-width="2" />
        <text x="${padL - 8}" y="${padT - 6}" text-anchor="end" font-size="11" font-weight="800" fill="#475569">(${unitLabel})</text>
        ${body}
      </svg>
    `;
  }

  App.UNITS[10] = {
    id: 10,
    title: '統計圖表',
    icon: '📊',
    accent: '#E76F51',
    shortDesc: '報讀與比較長條圖、折線圖的數據，找出最多、最少、相差與變化趨勢。',
    teacherTip: '教學小秘訣：長條圖適合「比較不同類別誰多誰少」，折線圖適合「觀察隨時間上升或下降的變化趨勢」！',
    renderLab(container) {
      let mode = 'bar';
      const labels = ['星期一', '星期二', '星期三', '星期四', '星期五'];
      let values = [12, 18, 9, 22, 15];

      function render() {
        const maxV = Math.max(...values);
        const minV = Math.min(...values);
        const sumV = values.reduce((a, b) => a + b, 0);
        const maxIdx = values.indexOf(maxV);
        const minIdx = values.indexOf(minV);

        container.innerHTML = `
          <div class="lab-tip-box">
            <span>🦁</span>
            <div><strong>小小統計師：</strong>調整每一天的圖書借閱人數，並切換「長條圖 / 折線圖」，觀察圖表怎麼呈現數據與變化趨勢！</div>
          </div>

          <div class="lab-controls">
            <button class="btn btn-sm ${mode === 'bar' ? 'btn-primary' : 'btn-soft'}" id="u10-bar">📊 長條圖（比多少）</button>
            <button class="btn btn-sm ${mode === 'line' ? 'btn-coral' : 'btn-soft'}" id="u10-line">📈 折線圖（看趨勢）</button>
            <button class="btn btn-sm btn-sun" id="u10-rand">🎲 隨機換一組數據</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:center;">
            <div style="background:#FBF9F3;border:2px solid #E8E2D2;border-radius:18px;padding:16px;">
              <div style="text-align:center;font-weight:900;margin-bottom:6px;">四年甲班一週借書人數統計</div>
              ${renderChartSVG(labels, values, mode, '人')}
            </div>

            <div style="min-width:240px;display:flex;flex-direction:column;gap:10px;">
              ${labels.map((lbl, i) => `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:#F6F4EC;padding:8px 12px;border-radius:12px;">
                  <span style="font-weight:800;">${lbl}</span>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <button class="pv-step-btn" data-idx="${i}" data-d="-1">－</button>
                    <span class="math-num" style="font-weight:900;min-width:28px;text-align:center;">${values[i]}</span>
                    <button class="pv-step-btn" data-idx="${i}" data-d="1">＋</button>
                  </div>
                </div>
              `).join('')}
              <div style="background:#EEF9FC;border:2px solid #B6E3EE;border-radius:14px;padding:12px;font-size:0.9rem;font-weight:700;">
                <div>🏆 最多：${labels[maxIdx]}（${maxV} 人）</div>
                <div>🌱 最少：${labels[minIdx]}（${minV} 人）</div>
                <div>📏 相差：${maxV - minV} 人｜總計：${sumV} 人</div>
              </div>
            </div>
          </div>
        `;

        container.querySelector('#u10-bar').addEventListener('click', () => { App.playSound('click'); mode = 'bar'; render(); });
        container.querySelector('#u10-line').addEventListener('click', () => { App.playSound('click'); mode = 'line'; render(); });
        container.querySelector('#u10-rand').addEventListener('click', () => {
          App.playSound('click');
          values = labels.map(() => randInt(5, 28));
          render();
        });
        container.querySelectorAll('.pv-step-btn').forEach((b) => {
          b.addEventListener('click', () => {
            App.playSound('click');
            const i = Number(b.dataset.idx);
            values[i] = Math.max(0, Math.min(35, values[i] + Number(b.dataset.d)));
            render();
          });
        });
      }
      render();
    },
    generateQuestion() {
      const labels = ['草莓', '巧克力', '芒果', '香草', '抹茶'];
      const vals = shuffle([8, 12, 16, 20, 24]).map((v) => v + randInt(0, 3));
      const maxV = Math.max(...vals);
      const minV = Math.min(...vals);
      const maxName = labels[vals.indexOf(maxV)];
      const minName = labels[vals.indexOf(minV)];
      const mode = Math.random() > 0.45 ? 'bar' : 'line';

      const qType = randInt(1, 2);
      if (qType === 1) {
        const diff = maxV - minV;
        return makeMCQ({
          tag: '統計圖表報讀',
          text: `下圖是四年級最喜歡的冰淇淋口味統計，請問「最多人喜歡」和「最少人喜歡」的口味<b>相差</b>幾人？`,
          visual: renderChartSVG(labels, vals, mode, '人'),
          hint: `先找出最高的數字（${maxName} ${maxV} 人）和最低的數字（${minName} ${minV} 人），再相減！`,
          explanation: `最多的是 ${maxName}（${maxV} 人），最少的是 ${minName}（${minV} 人），相差 ${maxV} － ${minV} ＝ ${diff} 人。`
        }, `${diff} 人`, [`${diff + 2} 人`, `${Math.max(1, diff - 2)} 人`, `${maxV} 人`, `${maxV + minV} 人`]);
      } else {
        const sum = vals.reduce((a, b) => a + b, 0);
        return makeMCQ({
          tag: '統計圖表總計',
          text: `看統計圖算算看，這次調查一共統計了多少人？`,
          visual: renderChartSVG(labels, vals, mode, '人'),
          hint: '把五個口味上方標示的人數全部加起來！',
          explanation: `${vals.join(' ＋ ')} ＝ ${sum} 人。`
        }, `${sum} 人`, [`${sum + 5} 人`, `${sum - 4} 人`, `${sum + 10} 人`, `${maxV} 人`]);
      }
    }
  };
})(window.MathApp);
