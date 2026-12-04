/* =========================================================
   小獅數學探險島 — 主應用程式 (翰林四上・四下雙學期 / 題型總覽 / 實驗室 / 段考挑戰)
   ========================================================= */

(function (App) {
  const mainEl = document.getElementById('main-content');
  const crumbEl = document.getElementById('topbar-breadcrumb');
  const soundBtn = document.getElementById('btn-sound');
  const homeBtn = document.getElementById('btn-home');

  let currentSem = '4a'; // '4a' (四上) | '4b' (四下)

  // 可愛原創 SVG 小獅吉祥物
  const LION_SVG = `
    <svg class="lion-svg" viewBox="0 0 160 160" aria-label="小獅老師">
      <circle cx="80" cy="82" r="56" fill="#E07A2F" />
      <circle cx="80" cy="28" r="16" fill="#E07A2F" />
      <circle cx="118" cy="42" r="16" fill="#E07A2F" />
      <circle cx="134" cy="80" r="16" fill="#E07A2F" />
      <circle cx="118" cy="118" r="16" fill="#E07A2F" />
      <circle cx="80" cy="134" r="16" fill="#E07A2F" />
      <circle cx="42" cy="118" r="16" fill="#E07A2F" />
      <circle cx="26" cy="80" r="16" fill="#E07A2F" />
      <circle cx="42" cy="42" r="16" fill="#E07A2F" />
      <circle cx="44" cy="44" r="13" fill="#FFB703" />
      <circle cx="44" cy="44" r="7" fill="#FFE082" />
      <circle cx="116" cy="44" r="13" fill="#FFB703" />
      <circle cx="116" cy="44" r="7" fill="#FFE082" />
      <circle cx="80" cy="84" r="43" fill="#FFD166" />
      <circle cx="63" cy="76" r="5.5" fill="#1E293B" />
      <circle cx="61" cy="74" r="2" fill="#FFFFFF" />
      <circle cx="97" cy="76" r="5.5" fill="#1E293B" />
      <circle cx="95" cy="74" r="2" fill="#FFFFFF" />
      <ellipse cx="51" cy="88" rx="7" ry="4.5" fill="#FF8FA3" opacity="0.7" />
      <ellipse cx="109" cy="88" rx="7" ry="4.5" fill="#FF8FA3" opacity="0.7" />
      <ellipse cx="80" cy="95" rx="16" ry="12" fill="#FFF3D1" />
      <polygon points="73,88 87,88 80,96" fill="#6D3B1A" />
      <path d="M 70 98 Q 80 108 90 98" fill="none" stroke="#6D3B1A" stroke-width="3" stroke-linecap="round" />
    </svg>
  `;

  function starsText(n) {
    return '★'.repeat(n) + '☆'.repeat(3 - n);
  }

  function setCrumb(text) {
    if (crumbEl) crumbEl.innerHTML = `<span class="crumb-pill">${text}</span>`;
  }

  // ---------- 1. 首頁：雙學期探險地圖 ----------
  function renderHome() {
    const semLabel = currentSem === '4a' ? '翰林四上' : '翰林四下';
    setCrumb(`🗺️ ${semLabel}・單元探險地圖`);

    const unitMap = currentSem === '4b' ? App.UNITS_4B : App.UNITS;
    const unitList = Object.values(unitMap).sort((a, b) => a.id - b.id);
    const examList = currentSem === '4b' ? App.EXAM_PACKS_4B : App.EXAM_PACKS;
    const totalStars = App.getTotalStars();
    const maxStars = (20 + App.EXAM_PACKS.length + App.EXAM_PACKS_4B.length) * 3;

    mainEl.innerHTML = `
      <section class="hero-banner">
        <div>
          <span class="hero-badge">📚 翰林國小四年級・上／下學期全 20 單元完整收錄</span>
          <h1 class="hero-title">歡迎來到小獅數學探險島！</h1>
          <p class="hero-desc">
            結合「<b>📖 題型總覽與步驟例題</b>」、「<b>🔬 互動教具實驗室</b>」與「<b>🎯 無限闖關題庫</b>」，並整理翰林四上、四下完整課表與段考挑戰，隨時點右上角可拉出「<b>✏️ 手寫計算紙</b>」！
          </p>
          <div class="hero-actions">
            <button class="btn btn-sun" id="hero-start-u1">🚀 進入${semLabel}第 1 單元</button>
            <button class="btn btn-primary" id="hero-midterm">🏆 挑戰${semLabel}期中評量</button>
            <a class="meow-link-btn" href="https://meow911.com/list04/" target="_blank" rel="noopener">🎬 喵叫授小四課表參考 ↗</a>
          </div>
        </div>
        <div class="hero-mascot-card">
          ${LION_SVG}
          <div class="mascot-speech">
            「嗨！目前已收集 <b style="color:#D99200">${totalStars} / ${maxStars} 顆星星</b>，記得每個題型先自己寫一遍，再核對過程喔！」
          </div>
        </div>
      </section>

      <div class="section-header">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <h2 class="section-title">🧭 選擇學期課表</h2>
          <div class="semester-switcher">
            <button class="sem-btn sem-4a ${currentSem === '4a' ? 'active' : ''}" id="sw-4a">📘 翰林四上（1～10單元）</button>
            <button class="sem-btn sem-4b ${currentSem === '4b' ? 'active' : ''}" id="sw-4b">📙 翰林四下（1～10單元）</button>
          </div>
        </div>
        <span class="section-sub">第 1～5 單元為期中考範圍，第 6～10 單元為期末考範圍</span>
      </div>

      <section class="units-grid">
        ${unitList.map((u) => {
          const progKey = currentSem === '4a' ? `unit_${u.id}` : `unit_4b_${u.id}`;
          const prog = App.state.progress[progKey] || { stars: 0, solved: 0 };
          const scopeTag = u.id <= 5 ? '期中範圍' : '期末範圍';
          return `
            <article class="unit-card" style="--accent:${u.accent}" data-unit="${u.id}">
              <div class="unit-card-top">
                <span class="unit-num-badge">${semLabel} 第 ${u.id} 單元・${scopeTag}</span>
                <span class="unit-icon">${u.icon}</span>
              </div>
              <h3 class="unit-card-title">${u.title}</h3>
              <p class="unit-card-desc">${u.shortDesc}</p>
              <div class="unit-card-footer">
                <span class="stars-display" title="最佳星等">${starsText(prog.stars)}</span>
                <span class="enter-chip">進入教室 ➜</span>
              </div>
            </article>
          `;
        }).join('')}
      </section>

      <div class="section-header">
        <h2 class="section-title">🏆 ${semLabel}段考與素養綜合挑戰</h2>
        <span class="section-sub">對應段考範圍，跨單元隨機抽題（每回 10 題）</span>
      </div>

      <section class="exam-grid">
        ${examList.map((pack) => {
          const prog = App.state.progress[`exam_${pack.id}`] || { stars: 0, bestScore: 0 };
          return `
            <article class="exam-card" data-exam="${pack.id}">
              <span class="exam-tag">${pack.tag}</span>
              <h3 class="exam-title">${pack.title}</h3>
              <p class="exam-scope">${pack.scope}</p>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:8px;font-size:0.86rem;font-weight:800;">
                <span class="stars-display">${starsText(prog.stars)}</span>
                <span style="color:#5C4C9B;">${prog.bestScore ? `最高 ${prog.bestScore} 分` : '開始挑戰 ➜'}</span>
              </div>
            </article>
          `;
        }).join('')}
      </section>
    `;

    mainEl.querySelector('#sw-4a').addEventListener('click', () => {
      if (currentSem !== '4a') { App.playSound('click'); currentSem = '4a'; renderHome(); }
    });
    mainEl.querySelector('#sw-4b').addEventListener('click', () => {
      if (currentSem !== '4b') { App.playSound('click'); currentSem = '4b'; renderHome(); }
    });
    mainEl.querySelector('#hero-start-u1').addEventListener('click', () => {
      App.playSound('click');
      renderUnitPage(currentSem, 1, 'lab');
    });
    mainEl.querySelector('#hero-midterm').addEventListener('click', () => {
      App.playSound('click');
      renderExamPage(currentSem === '4b' ? '4b_midterm' : 'midterm');
    });
    mainEl.querySelectorAll('[data-unit]').forEach((card) => {
      card.addEventListener('click', () => {
        App.playSound('click');
        renderUnitPage(currentSem, Number(card.dataset.unit), 'lab');
      });
    });
    mainEl.querySelectorAll('[data-exam]').forEach((card) => {
      card.addEventListener('click', () => {
        App.playSound('click');
        renderExamPage(card.dataset.exam);
      });
    });
  }

  // ---------- 2. 單元學習頁（題型總覽 + 互動實驗室 + 闖關練習） ----------
  function renderUnitPage(sem, unitId, initialTab = 'lab') {
    const unit = App.getUnit(sem, unitId);
    if (!unit) return renderHome();

    const semLabel = sem === '4b' ? '四下' : '四上';
    const guide = App.UNIT_GUIDES[`${sem}_${unitId}`];
    const progKey = sem === '4a' ? `unit_${unit.id}` : `unit_4b_${unit.id}`;

    setCrumb(`${unit.icon} 翰林${semLabel} 第 ${unit.id} 單元：${unit.title}`);
    let activeTab = initialTab; // 'guide' | 'lab' | 'quiz'

    function draw() {
      mainEl.innerHTML = `
        <div style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <button class="btn btn-sm btn-soft" id="btn-back-home">⬅️ 回到${semLabel}探險地圖</button>
          ${guide && guide.meowUrl ? `<a class="meow-link-btn" href="${guide.meowUrl}" target="_blank" rel="noopener">🎬 前往喵叫授本課影片目錄 ↗</a>` : ''}
        </div>

        <section class="unit-header">
          <div class="unit-header-info">
            <div class="unit-header-emoji">${unit.icon}</div>
            <div>
              <h1>翰林${semLabel} 第 ${unit.id} 單元：${unit.title}</h1>
              <p>${unit.teacherTip}</p>
            </div>
          </div>
          <div class="mode-tabs">
            <button class="mode-tab ${activeTab === 'guide' ? 'active' : ''}" id="tab-guide">📖 題型總覽</button>
            <button class="mode-tab ${activeTab === 'lab' ? 'active' : ''}" id="tab-lab">🔬 互動實驗室</button>
            <button class="mode-tab ${activeTab === 'quiz' ? 'active' : ''}" id="tab-quiz">🎯 闖關練習</button>
          </div>
        </section>

        <div id="unit-body"></div>
      `;

      mainEl.querySelector('#btn-back-home').addEventListener('click', () => {
        App.playSound('click');
        currentSem = sem;
        renderHome();
      });
      mainEl.querySelector('#tab-guide').addEventListener('click', () => {
        if (activeTab !== 'guide') { App.playSound('click'); activeTab = 'guide'; draw(); }
      });
      mainEl.querySelector('#tab-lab').addEventListener('click', () => {
        if (activeTab !== 'lab') { App.playSound('click'); activeTab = 'lab'; draw(); }
      });
      mainEl.querySelector('#tab-quiz').addEventListener('click', () => {
        if (activeTab !== 'quiz') { App.playSound('click'); activeTab = 'quiz'; draw(); }
      });

      const bodyEl = mainEl.querySelector('#unit-body');
      if (activeTab === 'guide') {
        renderGuidePanel(bodyEl, unit, guide, () => { activeTab = 'quiz'; draw(); });
      } else if (activeTab === 'lab') {
        bodyEl.innerHTML = `<section class="lab-panel" id="lab-root"></section>`;
        unit.renderLab(bodyEl.querySelector('#lab-root'));
      } else {
        runQuizSession(bodyEl, {
          progressKey: progKey,
          title: `翰林${semLabel} 第 ${unit.id} 單元：${unit.title} 闖關練習`,
          totalQuestions: 5,
          getNextQuestion: () => unit.generateQuestion(),
          onRetry: () => renderUnitPage(sem, unit.id, 'quiz'),
          onBack: () => renderUnitPage(sem, unit.id, 'lab'),
          backLabel: '🔬 回到互動實驗室'
        });
      }
    }

    draw();
  }

  // ---------- 2.5 題型總覽面板 ----------
  function renderGuidePanel(container, unit, guide, onGoQuiz) {
    const items = (guide && guide.items) || [];
    container.innerHTML = `
      <section class="guide-panel">
        <div class="guide-banner">
          <div>
            <div style="font-weight:900;font-size:1.05rem;">📝 學習秘訣：先開啟右上角「✏️ 計算紙」跟著寫一遍例題，再展開核對解題過程，才會記得住！</div>
            <div style="font-size:0.88rem;color:#5B677A;margin-top:4px;">本單元共有 ${items.length} 個核心題型，讀完就可以馬上點「開始闖關練習」檢驗吸收成果！</div>
          </div>
          <button class="btn btn-mint btn-sm" id="guide-go-quiz">🎯 直接挑戰闖關題</button>
        </div>

        <div class="guide-grid">
          ${items.map((item, idx) => `
            <article class="guide-card">
              <div class="guide-card-head">
                <span class="guide-type-badge">${item.type}</span>
                <h3>${item.title}</h3>
              </div>
              <div class="guide-rule">💡 <b>核心口訣：</b>${item.rule}</div>
              <div class="guide-example">
                <div><b>✍️ 跟著算例題：</b>${item.example}</div>
                <div style="margin-top:10px;">
                  <button class="btn btn-sm btn-soft toggle-sol-btn" data-sidx="${idx}">👀 展開核對解題過程</button>
                </div>
                <div class="guide-solution" id="sol-${idx}">✅ <b>解題過程：</b>${item.solution}</div>
              </div>
            </article>
          `).join('')}
        </div>
      </section>
    `;

    container.querySelector('#guide-go-quiz').addEventListener('click', () => {
      App.playSound('click');
      onGoQuiz();
    });

    container.querySelectorAll('.toggle-sol-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        App.playSound('click');
        const box = container.querySelector(`#sol-${btn.dataset.sidx}`);
        const isOpen = box.classList.toggle('open');
        btn.textContent = isOpen ? '🙈 隱藏解題過程' : '👀 展開核對解題過程';
      });
    });
  }

  // ---------- 3. 段考綜合挑戰頁 ----------
  function renderExamPage(packId) {
    const allPacks = [...App.EXAM_PACKS, ...App.EXAM_PACKS_4B];
    const pack = allPacks.find((p) => p.id === packId);
    if (!pack) return renderHome();

    const sem = pack.sem || '4a';
    currentSem = sem;

    setCrumb(`🏆 ${pack.title}（${pack.scope}）`);
    mainEl.innerHTML = `
      <div style="margin-bottom:14px;">
        <button class="btn btn-sm btn-soft" id="btn-back-home">⬅️ 回到探險地圖</button>
      </div>
      <section class="unit-header">
        <div class="unit-header-info">
          <div class="unit-header-emoji">🏆</div>
          <div>
            <h1>${pack.title}</h1>
            <p>測驗範圍：${pack.scope}・共 10 題隨機素養題，可隨時開啟右上角「✏️ 計算紙」列直式！</p>
          </div>
        </div>
      </section>
      <div id="exam-body"></div>
    `;

    mainEl.querySelector('#btn-back-home').addEventListener('click', () => {
      App.playSound('click');
      renderHome();
    });

    let qCounter = 0;
    runQuizSession(mainEl.querySelector('#exam-body'), {
      progressKey: `exam_${pack.id}`,
      title: pack.title,
      totalQuestions: 10,
      getNextQuestion: () => {
        const uid = pack.unitIds[qCounter % pack.unitIds.length];
        qCounter++;
        const u = App.getUnit(sem, uid);
        const q = u.generateQuestion();
        q.tag = `${sem === '4b' ? '四下' : '四上'}第 ${u.id} 單元・${q.tag}`;
        return q;
      },
      onRetry: () => renderExamPage(pack.id),
      onBack: () => renderHome(),
      backLabel: '🗺️ 回到探險地圖'
    });
  }

  // ---------- 4. 共用互動測驗引擎 ----------
  function runQuizSession(container, config) {
    const total = config.totalQuestions;
    let current = 0;
    let score = 0;
    let streak = 0;
    let answered = false;
    let showHint = false;
    let currentQ = config.getNextQuestion();

    function renderQ() {
      if (current >= total) {
        const earned = App.recordResult(config.progressKey, score, total);
        const pct = Math.round((score / total) * 100);
        if (pct >= 70) {
          App.playSound('fanfare');
          App.launchConfetti();
        }
        const praise = pct === 100
          ? '太神啦！全部答對，你是四年級數學小達人！'
          : pct >= 70
            ? '表現很棒喔！觀念非常清楚，繼續保持！'
            : '很有勇氣挑戰！可以回「題型總覽」或「互動實驗室」複習一下，馬上就會更熟練！';

        container.innerHTML = `
          <section class="quiz-panel quiz-summary">
            <div style="font-size:1.1rem;font-weight:800;color:#5B677A;">${config.title} 完成！</div>
            <div class="summary-stars">${starsText(earned)}</div>
            <h2 style="font-size:2.2rem;margin:8px 0;" class="math-num">答對 ${score} / ${total} 題（${pct} 分）</h2>
            <p style="font-size:1.05rem;color:#5B677A;max-width:480px;margin:0 auto 24px;">${praise}</p>
            <div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;">
              <button class="btn btn-sun" id="qz-retry">🔄 再挑戰一輪（全新題目）</button>
              <button class="btn btn-soft" id="qz-back">${config.backLabel}</button>
            </div>
          </section>
        `;
        container.querySelector('#qz-retry').addEventListener('click', () => {
          App.playSound('click');
          config.onRetry();
        });
        container.querySelector('#qz-back').addEventListener('click', () => {
          App.playSound('click');
          config.onBack();
        });
        return;
      }

      const pct = Math.round((current / total) * 100);
      const letters = ['A', 'B', 'C', 'D'];

      container.innerHTML = `
        <section class="quiz-panel">
          <div class="quiz-topbar">
            <span style="font-weight:900;">第 ${current + 1} / ${total} 題</span>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <span style="font-weight:800;color:#2A9D8F;">✅ 答對：${score}</span>
            ${streak >= 2 ? `<span style="font-weight:900;color:#E76F51;">🔥 連對 ${streak} 題！</span>` : ''}
          </div>

          <div class="quiz-question-box">
            <span class="quiz-q-tag">${currentQ.tag}</span>
            <p class="quiz-q-text">${currentQ.text}</p>
            ${currentQ.visual ? `<div class="quiz-visual">${currentQ.visual}</div>` : ''}
          </div>

          <div class="options-grid">
            ${currentQ.options.map((opt, idx) => `
              <button class="option-btn" data-opt="${idx}" ${answered ? 'disabled' : ''}>
                <span class="option-letter">${letters[idx]}</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <button class="btn btn-sm btn-soft" id="qz-hint">💡 需要小提示</button>
            <div id="qz-next-wrap"></div>
          </div>

          <div id="qz-feedback">
            ${showHint ? `<div class="feedback-banner hint">💡 <b>小獅提示：</b>${currentQ.hint}</div>` : ''}
          </div>
        </section>
      `;

      const feedbackEl = container.querySelector('#qz-feedback');
      const nextWrap = container.querySelector('#qz-next-wrap');

      container.querySelector('#qz-hint').addEventListener('click', () => {
        App.playSound('click');
        showHint = true;
        if (!answered) {
          feedbackEl.innerHTML = `<div class="feedback-banner hint">💡 <b>小獅提示：</b>${currentQ.hint}</div>`;
        }
      });

      container.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.opt);
          const isRight = chosen === currentQ.answerIndex;

          container.querySelectorAll('[data-opt]').forEach((b) => {
            b.disabled = true;
            const i = Number(b.dataset.opt);
            if (i === currentQ.answerIndex) b.classList.add('correct');
            else if (i === chosen && !isRight) b.classList.add('wrong');
          });

          if (isRight) {
            score++;
            streak++;
            App.playSound('correct');
            feedbackEl.innerHTML = `
              <div class="feedback-banner success">
                🎉 <b>答對了！太棒了！</b><br />
                📖 <b>解析：</b>${currentQ.explanation}
              </div>
            `;
          } else {
            streak = 0;
            App.playSound('wrong');
            feedbackEl.innerHTML = `
              <div class="feedback-banner error">
                💪 <b>差一點點！別氣餒，一起看看怎麼算：</b><br />
                📖 <b>解析：</b>${currentQ.explanation}
              </div>
            `;
          }

          nextWrap.innerHTML = `<button class="btn btn-primary" id="qz-next">${current + 1 < total ? '下一題 ➡️' : '查看成績 🏆'}</button>`;
          nextWrap.querySelector('#qz-next').addEventListener('click', () => {
            App.playSound('click');
            current++;
            answered = false;
            showHint = false;
            if (current < total) currentQ = config.getNextQuestion();
            renderQ();
          });
        });
      });
    }

    renderQ();
  }

  // ---------- 5. 啟動初始化 ----------
  function init() {
    App.loadProgress();
    App.updateTopbarStars();
    App.initScratchpad();

    function syncSoundBtn() {
      soundBtn.innerHTML = App.state.soundOn ? '🔊 <span>音效開</span>' : '🔇 <span>靜音</span>';
    }
    syncSoundBtn();

    soundBtn.addEventListener('click', () => {
      App.state.soundOn = !App.state.soundOn;
      App.saveProgress();
      syncSoundBtn();
      if (App.state.soundOn) App.playSound('click');
    });

    homeBtn.addEventListener('click', () => {
      App.playSound('click');
      renderHome();
      syncMobileNav('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 手機底部導覽列互動
    const mbNav = document.getElementById('mobile-bottom-nav');
    function syncMobileNav(activeKey) {
      if (!mbNav) return;
      mbNav.querySelectorAll('.mb-nav-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.mb === activeKey);
      });
    }

    if (mbNav) {
      mbNav.querySelectorAll('.mb-nav-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.playSound('click');
          const key = btn.dataset.mb;
          if (key === 'pad') {
            const spBtn = document.getElementById('btn-scratchpad');
            if (spBtn) spBtn.click();
            return;
          }
          syncMobileNav(key);
          if (key === 'home') {
            renderHome();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (key === '4a') {
            currentSem = '4a';
            renderHome();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (key === '4b') {
            currentSem = '4b';
            renderHome();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (key === 'exam') {
            renderExamPage(currentSem === '4b' ? '4b_midterm' : 'midterm');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });
    }

    renderHome();
  }

  init();
})(window.MathApp);
