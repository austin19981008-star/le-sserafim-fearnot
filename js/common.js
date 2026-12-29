/* =========================================================
   LE SSERAFIM — FEARNOT TAIWAN 全站共用引擎 (common.js)
   三色調同步、全站快速搜尋 (Ctrl+K)、虛擬 FIMBONG 應援手燈／LED 板、
   閱讀進度條、回頂端鈕、Toast 通知與進場動效
   ========================================================= */
(function (global) {
  'use strict';

  const THEME_STORAGE_KEY = 'lsf_site_theme';
  const THEME_COLORS = {
    warm: '#f8f4ee',
    dark: '#0c1117',
    white: '#ffffff'
  };

  function setSiteTheme(mode, btnEl) {
    const validMode = (mode === 'dark' || mode === 'white') ? mode : 'warm';
    const root = document.documentElement;
    const body = document.body;

    root.classList.remove('theme-dark', 'theme-white');
    if (body) body.classList.remove('theme-dark', 'theme-white');

    if (validMode === 'dark') {
      root.classList.add('theme-dark');
      if (body) body.classList.add('theme-dark');
    } else if (validMode === 'white') {
      root.classList.add('theme-white');
      if (body) body.classList.add('theme-white');
    }

    const idxMap = { warm: 0, dark: 1, white: 2 };
    const btns = document.querySelectorAll('.theme-btn');
    btns.forEach(function (b, idx) {
      const isActive = btnEl ? (b === btnEl) : (idx === idxMap[validMode]);
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[validMode]);

    try { localStorage.setItem(THEME_STORAGE_KEY, validMode); } catch (e) {}
  }

  global.setSiteTheme = setSiteTheme;

  function ensureToastHost() {
    let host = document.getElementById('lsfToastHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'lsfToastHost';
      host.className = 'lsf-toast-host';
      host.setAttribute('aria-live', 'polite');
      host.setAttribute('aria-atomic', 'true');
      document.body.appendChild(host);
    }
    return host;
  }

  global.lsfToast = function (message, duration) {
    const host = ensureToastHost();
    const toast = document.createElement('div');
    toast.className = 'lsf-toast';
    toast.textContent = message;
    host.appendChild(toast);

    const ms = typeof duration === 'number' ? duration : 2300;
    setTimeout(function () {
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(function () { toast.remove(); }, 250);
    }, ms);
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  global.lsfEscapeHtml = esc;

  /* ---------------------------------------------------------
     全站快速搜尋彈窗 (Ctrl+K / 導覽列搜尋鈕)
     --------------------------------------------------------- */
  function initGlobalSearch() {
    const data = global.LSF_DATA;
    if (!data) return;

    // 在導覽列色調切換旁插入俐落的搜尋小按鈕
    const switcher = document.querySelector('.navbar-editorial .theme-switcher');
    if (switcher && !document.getElementById('globalSearchTrigger')) {
      const wrap = document.createElement('div');
      wrap.className = 'd-flex align-items-center gap-2 mt-2 mt-lg-0';
      switcher.parentNode.insertBefore(wrap, switcher);

      const searchBtn = document.createElement('button');
      searchBtn.type = 'button';
      searchBtn.id = 'globalSearchTrigger';
      searchBtn.className = 'nav-icon-btn';
      searchBtn.setAttribute('aria-label', '全站搜尋（Ctrl+K）');
      searchBtn.title = '全站搜尋 (Ctrl+K)';
      searchBtn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">' +
          '<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
        '</svg><span class="d-none d-xl-inline ms-1">搜尋</span>';

      const lightBtn = document.createElement('button');
      lightBtn.type = 'button';
      lightBtn.id = 'globalLightstickTrigger';
      lightBtn.className = 'nav-icon-btn';
      lightBtn.setAttribute('aria-label', '開啟 FIMBONG 虛擬應援手燈');
      lightBtn.title = 'FIMBONG 應援手燈與 LED 字版';
      lightBtn.innerHTML = '<span aria-hidden="true">💙</span><span class="d-none d-xl-inline ms-1">應援燈</span>';

      switcher.classList.remove('mt-2', 'mt-lg-0');
      wrap.appendChild(searchBtn);
      wrap.appendChild(lightBtn);
      wrap.appendChild(switcher);

      searchBtn.addEventListener('click', openSearchModal);
      lightBtn.addEventListener('click', function () { global.openFimbongTool('lightstick'); });
    }

    // 建立精簡搜尋彈窗 DOM
    const overlay = document.createElement('div');
    overlay.id = 'lsfSearchOverlay';
    overlay.className = 'lsf-modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '全站快速搜尋');
    overlay.innerHTML = `
      <div class="lsf-search-dialog">
        <div class="lsf-search-head">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" style="color:var(--accent-primary); flex-shrink:0;" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="search" id="lsfGlobalSearchInput" placeholder="搜尋成員、55 首曲目、25 首應援、台灣踩點（如 咲良、Ash、寧夏夜市）..." autocomplete="off">
          <button type="button" class="lsf-modal-close" id="lsfSearchClose" aria-label="關閉搜尋">ESC</button>
        </div>
        <div class="lsf-search-body" id="lsfGlobalSearchResults"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    const inputEl = document.getElementById('lsfGlobalSearchInput');
    const resultsEl = document.getElementById('lsfGlobalSearchResults');

    function renderResults(rawQuery) {
      const q = rawQuery.trim().toLowerCase();
      if (!q) {
        resultsEl.innerHTML = `
          <div class="p-3">
            <div class="small fw-bold mb-2" style="color:var(--text-muted);">快速探索</div>
            <div class="d-flex flex-wrap gap-2">
              <a class="search-quick-chip" href="members.html?member=chaewon">金采源</a>
              <a class="search-quick-chip" href="members.html?member=sakura">宮脇咲良</a>
              <a class="search-quick-chip" href="members.html?member=yunjin">許允眞</a>
              <a class="search-quick-chip" href="members.html?member=kazuha">中村一葉</a>
              <a class="search-quick-chip" href="members.html?member=eunchae">洪恩採</a>
              <a class="search-quick-chip" href="index.html?album=pureflow#discography-section">PUREFLOW pt.1</a>
              <a class="search-quick-chip" href="fanchant.html?song=fc04">ANTIFRAGILE 應援</a>
              <a class="search-quick-chip" href="spots.html">台灣踩點地圖</a>
            </div>
          </div>
        `;
        return;
      }

      const items = [];

      // 成員＆吉祥物
      data.members.forEach(function (m) {
        const hay = (m.chName + ' ' + m.engName + ' ' + m.krName + ' ' + m.fimsName + ' ' + m.tags.join(' ')).toLowerCase();
        if (hay.includes(q)) {
          items.push({
            group: '成員介紹',
            title: m.chName + ' (' + m.engName + ')',
            sub: m.role + ' · ' + m.fimsName,
            url: 'members.html?member=' + encodeURIComponent(m.slug)
          });
        }
      });

      // 應援曲目
      data.fanchants.forEach(function (f) {
        const hay = (f.title + ' ' + f.album + ' ' + f.langType).toLowerCase();
        if (hay.includes(q)) {
          items.push({
            group: '歌曲應援',
            title: f.title + '（應援影片）',
            sub: f.album + ' · ' + f.langType,
            url: 'fanchant.html?song=' + encodeURIComponent(f.id)
          });
        }
      });

      // 55 首原創曲目
      data.allTracks.forEach(function (t) {
        const hay = (t.title + ' ' + t.album + ' ' + t.desc).toLowerCase();
        if (hay.includes(q)) {
          items.push({
            group: '音樂室',
            title: t.title,
            sub: t.album + ' (' + t.year + ')',
            url: 'index.html?album=' + encodeURIComponent(t.albumKey) + '#discography-section'
          });
        }
      });

      // 台灣踩點與真實足跡
      (data.taiwanSpots || []).forEach(function (s) {
        const hay = (s.name + ' ' + s.sub + ' ' + s.region).toLowerCase();
        if (hay.includes(q)) {
          items.push({
            group: '台灣踩點',
            title: s.name,
            sub: s.region + ' · ' + s.sub,
            url: 'spots.html'
          });
        }
      });

      if (items.length === 0) {
        resultsEl.innerHTML = '<div class="p-4 text-center small" style="color:var(--text-muted);">找不到符合「' + esc(rawQuery) + '」的結果，試試英文歌名、成員名字或台灣地點。</div>';
        return;
      }

      resultsEl.innerHTML = items.slice(0, 14).map(function (it) {
        return `
          <a href="${it.url}" class="lsf-search-item">
            <div>
              <div class="fw-bold">${esc(it.title)}</div>
              <div class="small" style="color:var(--text-muted); font-size:0.78rem;">${esc(it.sub)}</div>
            </div>
            <span class="search-badge">${esc(it.group)}</span>
          </a>
        `;
      }).join('');
    }

    function openSearchModal() {
      overlay.classList.add('is-open');
      inputEl.value = '';
      renderResults('');
      setTimeout(function () { inputEl.focus(); }, 40);
    }

    function closeSearchModal() {
      overlay.classList.remove('is-open');
    }

    global.openGlobalSearch = openSearchModal;

    inputEl.addEventListener('input', function () { renderResults(this.value); });
    document.getElementById('lsfSearchClose').addEventListener('click', closeSearchModal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSearchModal(); });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay.classList.contains('is-open')) closeSearchModal();
        else openSearchModal();
      } else if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        closeSearchModal();
      }
    });
  }

  /* ---------------------------------------------------------
     虛擬 FIMBONG 應援手燈 × 演唱會 LED 應援字版
     --------------------------------------------------------- */
  function initFimbongTool() {
    const overlay = document.createElement('div');
    overlay.id = 'fimbongOverlay';
    overlay.className = 'lsf-modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'FIMBONG 應援手燈與 LED 應援板');

    overlay.innerHTML = `
      <div class="fimbong-dialog" id="fimbongDialog">
        <div class="fimbong-head">
          <div class="d-flex gap-2" role="tablist">
            <button type="button" class="fimbong-tab active" data-tab="lightstick" role="tab">💡 FIMBONG 手燈</button>
            <button type="button" class="fimbong-tab" data-tab="led" role="tab">📣 LED 應援字版</button>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button type="button" class="fimbong-fs-btn" id="fimbongFsBtn">全螢幕應援</button>
            <button type="button" class="lsf-modal-close" id="fimbongClose" aria-label="關閉">✕</button>
          </div>
        </div>

        <!-- 分頁 1：FIMBONG 手燈模擬 -->
        <div class="fimbong-pane" id="paneLightstick">
          <div class="fimbong-stage mode-steady" id="fimbongStage" style="--fb-color:#7BA6DE;">
            <div class="fimbong-halo"></div>

            <!-- 依官方實品照片精準還原：冷藍霧銀倒梯形直棒 × 正面 LE SSERAFIM 鋸齒透光標誌 × 側面 FEARNOT 貫穿透光字 -->
            <div class="fimbong-svg-wrap" id="fimbongSvgWrap">
              <svg class="fimbong-svg" id="fimbongSvg" viewBox="0 0 180 416" width="152" height="352" role="img" aria-label="LE SSERAFIM 官方應援手燈 FIMBONG">
                <defs>
                  <!-- 官方實品冷藍霧銀金屬漸層（silver with a hint of bluish shade） -->
                  <linearGradient id="fbSlateBody" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#2c3543"/>
                    <stop offset="14%" stop-color="#69778b"/>
                    <stop offset="32%" stop-color="#9aa8bc"/>
                    <stop offset="52%" stop-color="#7c8a9e"/>
                    <stop offset="80%" stop-color="#4b5769"/>
                    <stop offset="100%" stop-color="#252d3a"/>
                  </linearGradient>
                  <!-- 頂蓋微內縮暗銀漸層 -->
                  <linearGradient id="fbTopCap" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#232a35"/>
                    <stop offset="38%" stop-color="#7c899c"/>
                    <stop offset="72%" stop-color="#4e5a6b"/>
                    <stop offset="100%" stop-color="#1f252f"/>
                  </linearGradient>
                  <!-- 發光濾鏡 -->
                  <filter id="fbLedGlow" x="-70%" y="-20%" width="240%" height="140%">
                    <feGaussianBlur stdDeviation="6.5" result="blur1"/>
                    <feGaussianBlur stdDeviation="2" result="blur2"/>
                    <feMerge>
                      <feMergeNode in="blur1"/>
                      <feMergeNode in="blur2"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                <!-- 底部黑色手繩扣環 -->
                <path d="M85,388 C82,400 86,408 90,408 C94,408 98,400 95,388" fill="none" stroke="#363c46" stroke-width="3" stroke-linecap="round"/>

                <!-- 頂部微內縮平面頂蓋與細縫 -->
                <path d="M62,19 C62,16.5 74,15 90,15 C106,15 118,16.5 118,19 L118,24 L62,24 Z" fill="url(#fbTopCap)"/>

                <!-- 主體：由平頂線性收束至底部的冷藍霧銀直棒（49.6×257mm 比例） -->
                <path d="M56,22 C56,20.5 60,20 63,20 L63,24 L117,24 L117,20 C120,20 124,20.5 124,22 L110,384 C109.5,387.5 102,389.5 90,389.5 C78,389.5 70.5,387.5 70,384 Z" fill="url(#fbSlateBody)"/>

                <!-- 頂端水平細槽陰影 -->
                <line x1="62" y1="24" x2="118" y2="24" stroke="#181e28" stroke-width="1.5"/>

                <!-- 兩側微亮垂直反光與分模線 -->
                <line x1="60.5" y1="26" x2="73" y2="383" stroke="#d5e0ee" stroke-opacity="0.28" stroke-width="1.3" pointer-events="none"/>
                <line x1="119.5" y1="26" x2="107" y2="383" stroke="#121720" stroke-opacity="0.45" stroke-width="1.2" pointer-events="none"/>

                <!-- ========== 正面視角：LE SSERAFIM 鋸齒鏤空發光標誌 ＋ 雙矩形並排按鍵 ========== -->
                <g id="fbFaceFront">
                  <!-- 鋸齒鏤空發光層（外緣強光輪廓 + 內凹霧面導光） -->
                  <g class="fb-led-group" filter="url(#fbLedGlow)">
                    <path
                      d="M74,38 L80,38 L90,77 L100,38 L106,38
                         L101,68 L106,71 L100,96 L105,99 L99,124 L104,128 L99,154 L105,158 L100,183 L105,218
                         L99,218 L90,178 L81,218 L75,218
                         L80,183 L75,179 L80,154 L75,149 L81,124 L76,119 L80,94 L75,89 L79,65 Z"
                      fill="var(--fb-color)"
                      fill-opacity="0.34"
                      stroke="var(--fb-color)"
                      stroke-width="3.6"
                      stroke-linejoin="miter"
                    />
                  </g>

                  <!-- 銳利亮白倒角內緣（還原實品立體切面反光） -->
                  <path
                    class="fb-glow-shell"
                    d="M74,38 L80,38 L90,77 L100,38 L106,38
                       L101,68 L106,71 L100,96 L105,99 L99,124 L104,128 L99,154 L105,158 L100,183 L105,218
                       L99,218 L90,178 L81,218 L75,218
                       L80,183 L75,179 L80,154 L75,149 L81,124 L76,119 L80,94 L75,89 L79,65 Z"
                    fill="#0d131c"
                    fill-opacity="0.52"
                    stroke="#ffffff"
                    stroke-opacity="0.88"
                    stroke-width="1.4"
                    stroke-linejoin="miter"
                    pointer-events="none"
                  />

                  <!-- 實體並排雙矩形按鍵（緊鄰標誌下方：左鍵換色、右鍵換閃爍） -->
                  <line x1="65" y1="234" x2="115" y2="234" stroke="#181e28" stroke-width="1.3" pointer-events="none"/>
                  <line x1="65.8" y1="252" x2="114.2" y2="252" stroke="#181e28" stroke-width="1.3" pointer-events="none"/>

                  <g class="fb-hw-btn" id="fbHwBtn1" role="button" tabindex="0" aria-label="左側按鍵：切換燈色">
                    <title>左鍵：點一下切換燈色</title>
                    <polygon points="65.5,234.8 89.3,234.8 89.3,251.2 66.2,251.2" fill="#8290a4" fill-opacity="0.28"/>
                  </g>

                  <line x1="90" y1="234" x2="90" y2="252" stroke="#181e28" stroke-width="1.5" pointer-events="none"/>

                  <g class="fb-hw-btn" id="fbHwBtn2" role="button" tabindex="0" aria-label="右側按鍵：切換閃爍速度">
                    <title>右鍵：點一下切換閃爍速度</title>
                    <polygon points="90.7,234.8 114.5,234.8 113.8,251.2 90.7,251.2" fill="#6d7b8f" fill-opacity="0.28"/>
                  </g>
                </g>

                <!-- ========== 側面視角：垂直 FEARNOT 貫穿中央細線發光鏤空 ========== -->
                <g id="fbFaceSide" style="display:none;">
                  <g class="fb-led-group" filter="url(#fbLedGlow)">
                    <!-- 貫穿七個字母中心的垂直光條（對照官方實品：從 F 下方延伸至 T 上方） -->
                    <rect x="88" y="34" width="4" height="190" fill="var(--fb-color)"/>
                    <!-- 由下往上等距排列之 FEARNOT 垂直透光字（O 為實心圓點） -->
                    <g fill="var(--fb-color)" font-family="Anton, Impact, Arial Black, sans-serif" font-size="22" font-weight="900" text-anchor="middle">
                      <text transform="translate(97,204) rotate(-90)">F</text>
                      <text transform="translate(97,181) rotate(-90)">E</text>
                      <text transform="translate(97,158) rotate(-90)">A</text>
                      <text transform="translate(97,135) rotate(-90)">R</text>
                      <text transform="translate(97,111) rotate(-90)">N</text>
                      <circle cx="90" cy="86" r="10"/>
                      <text transform="translate(97,62) rotate(-90)">T</text>
                    </g>
                  </g>

                  <!-- 白色清晰高光內核 -->
                  <g class="fb-glow-shell" opacity="0.9" pointer-events="none">
                    <rect x="88.8" y="35" width="2.4" height="188" fill="#ffffff"/>
                    <g fill="#ffffff" font-family="Anton, Impact, Arial Black, sans-serif" font-size="21.5" font-weight="900" text-anchor="middle">
                      <text transform="translate(97,204) rotate(-90)">F</text>
                      <text transform="translate(97,181) rotate(-90)">E</text>
                      <text transform="translate(97,158) rotate(-90)">A</text>
                      <text transform="translate(97,135) rotate(-90)">R</text>
                      <text transform="translate(97,111) rotate(-90)">N</text>
                      <circle cx="90" cy="86" r="9.3"/>
                      <text transform="translate(97,62) rotate(-90)">T</text>
                    </g>
                  </g>
                </g>

                <!-- 下方 3×AAA 旋開式電池蓋水平接縫 -->
                <line x1="71.6" y1="340" x2="108.4" y2="340" stroke="#181e28" stroke-width="1.3" pointer-events="none"/>
                <line x1="71.6" y1="341.2" x2="108.4" y2="341.2" stroke="#dce6f5" stroke-opacity="0.28" stroke-width="0.9" pointer-events="none"/>
              </svg>
            </div>

            <div class="fimbong-color-caption" id="fbColorCaption">FEARLESS BLUE · PANTONE 7453 C</div>
            <div class="fimbong-hint" id="fbHintText">正面：點左側矩形鍵換色、右側矩形鍵換閃爍，或翻轉看側面 FEARNOT</div>
          </div>

          <div class="fimbong-controls">
            <div class="d-flex flex-wrap gap-2 justify-content-center mb-3" id="fbColorRow">
              <button type="button" class="fb-swatch active" data-color="#7BA6DE" data-label="FEARLESS BLUE · PANTONE 7453 C" style="--sw:#7BA6DE;">FEARLESS BLUE</button>
              <button type="button" class="fb-swatch" data-color="#E53927" data-label="HOT · BURNING RED" style="--sw:#E53927;">HOT 熾紅</button>
              <button type="button" class="fb-swatch" data-color="#7B61FF" data-label="CRAZY · ELECTRIC VIOLET" style="--sw:#7B61FF;">CRAZY 電紫</button>
              <button type="button" class="fb-swatch" data-color="#35A7D8" data-label="PUREFLOW · OCEAN BLUE" style="--sw:#35A7D8;">PUREFLOW 藍</button>
              <button type="button" class="fb-swatch" data-color="#F6F6F6" data-label="FEARLESS · PURE WHITE" style="--sw:#F6F6F6;">純白高光</button>
            </div>

            <div class="d-flex flex-wrap gap-2 justify-content-center" id="fbModeRow">
              <button type="button" class="fb-mode-btn active" data-mode="steady">恆亮</button>
              <button type="button" class="fb-mode-btn" data-mode="fade">呼吸漸變</button>
              <button type="button" class="fb-mode-btn" data-mode="slow">慢閃</button>
              <button type="button" class="fb-mode-btn" data-mode="fast">快閃</button>
              <button type="button" class="fb-mode-btn" id="fbFlipBtn">🔄 翻轉側面 (FEARNOT)</button>
              <button type="button" class="fb-mode-btn" id="fbShakeBtn">✨ 搖一搖變色</button>
            </div>
          </div>
        </div>

        <!-- 分頁 2：演唱會 LED 應援字版 -->
        <div class="fimbong-pane" id="paneLed" style="display:none;">
          <div class="led-board" id="ledBoard" style="--led-color:#7BA6DE;">
            <div class="led-text" id="ledDisplayText">LE SSERAFIM 💙 TAIWAN</div>
          </div>

          <div class="fimbong-controls">
            <input type="text" id="ledTextInput" class="led-input mb-2" maxlength="36" value="LE SSERAFIM 💙 TAIWAN" placeholder="輸入你的應援文字...">
            <div class="d-flex flex-wrap gap-2 justify-content-center mb-2" id="ledPresets">
              <button type="button" class="fb-mode-btn" data-msg="LE SSERAFIM 💙 TAIWAN">LE SSERAFIM 💙 TAIWAN</button>
              <button type="button" class="fb-mode-btn" data-msg="김채원 사랑해 🐯">김채원 사랑해 🐯</button>
              <button type="button" class="fb-mode-btn" data-msg="사쿠라 最高 🌸">사쿠라 最高 🌸</button>
              <button type="button" class="fb-mode-btn" data-msg="허윤진 짱! 🐍">허윤진 짱! 🐍</button>
              <button type="button" class="fb-mode-btn" data-msg="카즈하 너무 예뻐 🦢">카즈하 너무 예뻐 🦢</button>
              <button type="button" class="fb-mode-btn" data-msg="홍은채 화이팅 🐣">홍은채 화이팅 🐣</button>
            </div>
            <div class="d-flex flex-wrap gap-2 justify-content-center" id="ledColorRow">
              <button type="button" class="fb-swatch active" data-color="#7BA6DE" style="--sw:#7BA6DE;">FEARLESS BLUE</button>
              <button type="button" class="fb-swatch" data-color="#FFFFFF" style="--sw:#FFFFFF;">純白</button>
              <button type="button" class="fb-swatch" data-color="#FF5A45" style="--sw:#FF5A45;">熾紅</button>
              <button type="button" class="fb-swatch" data-color="#FFD166" style="--sw:#FFD166;">暖金</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const stage = document.getElementById('fimbongStage');
    const caption = document.getElementById('fbColorCaption');
    const ledBoard = document.getElementById('ledBoard');
    const ledText = document.getElementById('ledDisplayText');
    const ledInput = document.getElementById('ledTextInput');
    const dialog = document.getElementById('fimbongDialog');
    const fsBtn = document.getElementById('fimbongFsBtn');

    function setTab(tab) {
      overlay.querySelectorAll('.fimbong-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      document.getElementById('paneLightstick').style.display = tab === 'lightstick' ? 'block' : 'none';
      document.getElementById('paneLed').style.display = tab === 'led' ? 'block' : 'none';
    }

    global.openFimbongTool = function (tab) {
      setTab(tab === 'led' ? 'led' : 'lightstick');
      overlay.classList.add('is-open');
    };

    function closeFimbong() {
      if (document.fullscreenElement) {
        try { document.exitFullscreen(); } catch (e) {}
      }
      overlay.classList.remove('is-open');
    }

    overlay.querySelectorAll('.fimbong-tab').forEach(btn => {
      btn.addEventListener('click', function () { setTab(this.dataset.tab); });
    });

    const colorRow = document.getElementById('fbColorRow');
    const modeRow = document.getElementById('fbModeRow');
    const svgWrap = document.getElementById('fimbongSvgWrap');

    function applyFbColorBtn(btn) {
      colorRow.querySelectorAll('.fb-swatch').forEach(b => b.classList.toggle('active', b === btn));
      stage.style.setProperty('--fb-color', btn.dataset.color);
      caption.textContent = btn.dataset.label;
    }

    function applyFbModeBtn(btn) {
      modeRow.querySelectorAll('.fb-mode-btn[data-mode]').forEach(b => b.classList.toggle('active', b === btn));
      stage.classList.remove('mode-steady', 'mode-fade', 'mode-slow', 'mode-fast');
      stage.classList.add('mode-' + btn.dataset.mode);
    }

    colorRow.addEventListener('click', function (e) {
      const btn = e.target.closest('.fb-swatch');
      if (btn) applyFbColorBtn(btn);
    });

    modeRow.addEventListener('click', function (e) {
      const btn = e.target.closest('.fb-mode-btn[data-mode]');
      if (btn) applyFbModeBtn(btn);
    });

    // 實體按鍵 ①：切換下一個顏色
    function cycleFbColor() {
      const swatches = Array.from(colorRow.querySelectorAll('.fb-swatch'));
      const curIdx = swatches.findIndex(b => b.classList.contains('active'));
      applyFbColorBtn(swatches[(curIdx + 1) % swatches.length]);
    }

    // 實體按鍵 ②：切換下一個閃爍模式
    function cycleFbMode() {
      const modes = Array.from(modeRow.querySelectorAll('.fb-mode-btn[data-mode]'));
      const curIdx = modes.findIndex(b => b.classList.contains('active'));
      applyFbModeBtn(modes[(curIdx + 1) % modes.length]);
    }

    document.getElementById('fbHwBtn1').addEventListener('click', cycleFbColor);
    document.getElementById('fbHwBtn2').addEventListener('click', cycleFbMode);

    // 翻轉正面（LE SSERAFIM 鋸齒標誌）與側面（垂直 FEARNOT 貫穿發光字）
    let fbShowingSide = false;
    const fbFlipBtn = document.getElementById('fbFlipBtn');
    const fbHintText = document.getElementById('fbHintText');
    fbFlipBtn.addEventListener('click', function () {
      fbShowingSide = !fbShowingSide;
      document.getElementById('fbFaceFront').style.display = fbShowingSide ? 'none' : 'inline';
      document.getElementById('fbFaceSide').style.display = fbShowingSide ? 'inline' : 'none';
      fbFlipBtn.textContent = fbShowingSide ? '🔄 翻回正面 (LOGO)' : '🔄 翻轉側面 (FEARNOT)';
      fbHintText.textContent = fbShowingSide
        ? '側面：垂直貫穿發光 FEARNOT 鏤空字樣（再點一次可翻回正面）'
        : '正面：點左側矩形鍵換色、右側矩形鍵換閃爍，或翻轉看側面 FEARNOT';
    });

    // 官方 Color Shaking 搖一搖隨機變色
    document.getElementById('fbShakeBtn').addEventListener('click', function () {
      const swatches = Array.from(colorRow.querySelectorAll('.fb-swatch'));
      const curIdx = swatches.findIndex(b => b.classList.contains('active'));
      let nextIdx = Math.floor(Math.random() * swatches.length);
      if (nextIdx === curIdx) nextIdx = (curIdx + 1) % swatches.length;
      svgWrap.classList.remove('is-shaking');
      void svgWrap.offsetWidth;
      svgWrap.classList.add('is-shaking');
      applyFbColorBtn(swatches[nextIdx]);
    });

    ledInput.addEventListener('input', function () {
      ledText.textContent = this.value.trim() || 'LE SSERAFIM 💙 FEARNOT';
    });

    document.getElementById('ledPresets').addEventListener('click', function (e) {
      const btn = e.target.closest('.fb-mode-btn');
      if (!btn) return;
      ledInput.value = btn.dataset.msg;
      ledText.textContent = btn.dataset.msg;
    });

    document.getElementById('ledColorRow').addEventListener('click', function (e) {
      const btn = e.target.closest('.fb-swatch');
      if (!btn) return;
      this.querySelectorAll('.fb-swatch').forEach(b => b.classList.toggle('active', b === btn));
      ledBoard.style.setProperty('--led-color', btn.dataset.color);
    });

    fsBtn.addEventListener('click', function () {
      if (!document.fullscreenElement) {
        if (dialog.requestFullscreen) dialog.requestFullscreen().catch(() => {});
      } else {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      }
    });

    document.addEventListener('fullscreenchange', function () {
      const isFs = !!document.fullscreenElement;
      dialog.classList.toggle('is-fullscreen', isFs);
      fsBtn.textContent = isFs ? '退出全螢幕' : '全螢幕應援';
    });

    document.getElementById('fimbongClose').addEventListener('click', closeFimbong);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeFimbong(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeFimbong();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    try { setSiteTheme(localStorage.getItem(THEME_STORAGE_KEY) || 'warm'); }
    catch (e) { setSiteTheme('warm'); }

    window.addEventListener('storage', function (e) {
      if (e.key === THEME_STORAGE_KEY && e.newValue) setSiteTheme(e.newValue);
    });

    // 全站搜尋與 FIMBONG 工具初始化
    initGlobalSearch();
    initFimbongTool();

    let progressBar = document.getElementById('readProgressBar');
    if (!progressBar) {
      const track = document.createElement('div');
      track.className = 'read-progress-track';
      track.setAttribute('aria-hidden', 'true');
      progressBar = document.createElement('div');
      progressBar.className = 'read-progress-bar';
      progressBar.id = 'readProgressBar';
      track.appendChild(progressBar);
      document.body.insertBefore(track, document.body.firstChild);
    }

    let topBtn = document.getElementById('backToTopBtn');
    if (!topBtn) {
      topBtn = document.createElement('button');
      topBtn.type = 'button';
      topBtn.id = 'globalBackToTop';
      topBtn.className = 'global-top-btn';
      topBtn.setAttribute('aria-label', '回到頁面頂端');
      topBtn.textContent = '▲ TOP';
      topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      document.body.appendChild(topBtn);
    }

    const navEl = document.querySelector('.navbar-editorial');
    let ticking = false;
    function updateOnScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

      if (progressBar) progressBar.style.width = pct.toFixed(1) + '%';
      if (navEl) navEl.classList.toggle('is-scrolled', scrollTop > 16);
      if (topBtn && topBtn.id === 'globalBackToTop') {
        topBtn.classList.toggle('is-visible', scrollTop > 360);
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    }, { passive: true });
    updateOnScroll();

    const revealEls = document.querySelectorAll('.reveal-up');
    if (revealEls.length > 0) {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
        revealEls.forEach(function (el) { observer.observe(el); });
      } else {
        revealEls.forEach(function (el) { el.classList.add('is-revealed'); });
      }
    }
  });
})(window);
