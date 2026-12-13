export const logoMarkup = `<main class="page">
    <section class="stage" aria-label="懷錶、茶杯與鑰匙動畫">
      <div class="scene">
        <div class="key" aria-hidden="true">
          <svg viewBox="0 0 90 170" class="key__svg" role="presentation">
            <g class="key__pivot">
              <circle class="key__eye" cx="45" cy="12" r="8.5" />
              <circle class="key__eye-hole" cx="45" cy="12" r="3.8" />
              <path
                class="key__scroll"
                d="M42 20
                   C34 18, 22 12, 16 18
                   C8 26, 14 40, 28 42
                   C34 43, 40 42, 44 48
                   C40 40, 36 34, 30 32
                   C22 30, 18 26, 20 22
                   C22 18, 30 20, 36 22
                   C38 22, 40 21, 42 20 Z"
              />
              <path
                class="key__scroll"
                d="M48 20
                   C56 18, 68 12, 74 18
                   C82 26, 76 40, 62 42
                   C56 43, 50 42, 46 48
                   C50 40, 54 34, 60 32
                   C68 30, 72 26, 70 22
                   C68 18, 60 20, 54 22
                   C52 22, 50 21, 48 20 Z"
              />
              <path
                class="key__scroll"
                d="M45 20
                   C48 26, 48 34, 45 48
                   C42 34, 42 26, 45 20 Z"
              />
              <ellipse class="key__bulb" cx="45" cy="52" rx="10" ry="7.5" />
              <rect class="key__shaft" x="41.5" y="57" width="7" height="94" rx="3.5" />
              <circle class="key__tip" cx="45" cy="153" r="5" />
              <rect class="key__bit" x="48.5" y="128" width="22" height="20" rx="1.5" />
              <line class="key__groove" x1="55.5" y1="131" x2="55.5" y2="145" />
              <line class="key__groove" x1="61.5" y1="131" x2="61.5" y2="145" />
              <line class="key__groove" x1="67.5" y1="131" x2="67.5" y2="145" />
            </g>
          </svg>
        </div>

        <div class="tea" aria-hidden="true">
          <svg viewBox="0 0 140 118" class="tea__svg" role="presentation">
            <ellipse class="tea__saucer" cx="74" cy="100" rx="52" ry="12" />
            <ellipse class="tea__saucer-ring" cx="74" cy="98" rx="42" ry="8" fill="none" />
            <ellipse class="tea__saucer-inner" cx="74" cy="97" rx="28" ry="4.8" fill="none" />

            <g class="tea__cup">
              <ellipse class="tea__foot" cx="74" cy="88" rx="16" ry="4" />
              <path class="tea__stem" d="M64 78 L66 87 L82 87 L84 78 Z" />

              <path
                class="tea__cup-body"
                d="M44 28
                   C42 28, 40 30, 40 34
                   L45 70
                   C48 78, 58 84, 74 84
                   C90 84, 100 78, 103 70
                   L108 34
                   C108 30, 106 28, 104 28
                   Z"
              />

              <!-- Victorian rose-band -->
              <path
                class="tea__band"
                d="M42 46 C54 50, 64 52, 74 52 C84 52, 94 50, 106 46"
                fill="none"
              />
              <path
                class="tea__band"
                d="M43 58 C54 62, 64 64, 74 64 C84 64, 94 62, 105 58"
                fill="none"
              />
              <!-- Heart motif (Alice) -->
              <path
                class="tea__heart"
                d="M74 50
                   C74 50, 70 46, 67 48
                   C64 50, 65 54, 74 60
                   C83 54, 84 50, 81 48
                   C78 46, 74 50, 74 50 Z"
              />
              <circle class="tea__motif" cx="58" cy="53" r="1.6" />
              <circle class="tea__motif" cx="90" cy="53" r="1.6" />

              <ellipse class="tea__cup-rim" cx="74" cy="28" rx="36" ry="9" />
              <ellipse class="tea__cup-open" cx="74" cy="28" rx="26" ry="5.8" />

              <!-- Ornate scrolled ear handle -->
              <path
                class="tea__handle"
                d="M42 36
                   C28 30, 18 40, 20 52
                   C22 64, 34 70, 44 64
                   M20 48
                   C14 44, 16 36, 24 34"
                fill="none"
              />
            </g>
          </svg>
        </div>

        <div class="watch-wipe" aria-hidden="true">
          <svg viewBox="0 0 220 260" class="watch" role="presentation">
            <defs>
              <radialGradient id="dialShade" cx="50%" cy="38%" r="62%">
                <stop offset="0%" stop-color="#f7f7f5" />
                <stop offset="70%" stop-color="#ecece8" />
                <stop offset="100%" stop-color="#d8d8d2" />
              </radialGradient>
            </defs>

            <path
              class="watch__metal"
              d="M96 28 C96 12, 124 12, 124 28"
              fill="none"
              stroke-width="7"
              stroke-linecap="round"
            />
            <rect class="watch__metal" x="102" y="28" width="16" height="14" rx="3" />
            <rect class="watch__metal" x="98" y="40" width="24" height="10" rx="2" />

            <circle class="watch__case-outer" cx="110" cy="150" r="92" />
            <circle class="watch__case-mid" cx="110" cy="150" r="84" />
            <circle class="watch__dial" cx="110" cy="150" r="74" />
            <circle class="watch__dial-rim" cx="110" cy="150" r="74" fill="none" stroke-width="2.5" />

            <g class="watch__ticks" transform="translate(110 150)">
              <line x1="0.00" y1="-56.00" x2="0.00" y2="-68.00" stroke-width="2.2" /><line x1="6.48" y1="-61.66" x2="7.11" y2="-67.63" stroke-width="1" /><line x1="12.89" y1="-60.65" x2="14.14" y2="-66.51" stroke-width="1" /><line x1="19.16" y1="-58.97" x2="21.01" y2="-64.67" stroke-width="1" /><line x1="25.22" y1="-56.64" x2="27.66" y2="-62.12" stroke-width="1" /><line x1="28.00" y1="-48.50" x2="34.00" y2="-58.89" stroke-width="2.2" /><line x1="36.44" y1="-50.16" x2="39.97" y2="-55.01" stroke-width="1" /><line x1="41.49" y1="-46.07" x2="45.50" y2="-50.53" stroke-width="1" /><line x1="46.07" y1="-41.49" x2="50.53" y2="-45.50" stroke-width="1" /><line x1="50.16" y1="-36.44" x2="55.01" y2="-39.97" stroke-width="1" /><line x1="48.50" y1="-28.00" x2="58.89" y2="-34.00" stroke-width="2.2" /><line x1="56.64" y1="-25.22" x2="62.12" y2="-27.66" stroke-width="1" /><line x1="58.97" y1="-19.16" x2="64.67" y2="-21.01" stroke-width="1" /><line x1="60.65" y1="-12.89" x2="66.51" y2="-14.14" stroke-width="1" /><line x1="61.66" y1="-6.48" x2="67.63" y2="-7.11" stroke-width="1" /><line x1="56.00" y1="0.00" x2="68.00" y2="0.00" stroke-width="2.2" /><line x1="61.66" y1="6.48" x2="67.63" y2="7.11" stroke-width="1" /><line x1="60.65" y1="12.89" x2="66.51" y2="14.14" stroke-width="1" /><line x1="58.97" y1="19.16" x2="64.67" y2="21.01" stroke-width="1" /><line x1="56.64" y1="25.22" x2="62.12" y2="27.66" stroke-width="1" /><line x1="48.50" y1="28.00" x2="58.89" y2="34.00" stroke-width="2.2" /><line x1="50.16" y1="36.44" x2="55.01" y2="39.97" stroke-width="1" /><line x1="46.07" y1="41.49" x2="50.53" y2="45.50" stroke-width="1" /><line x1="41.49" y1="46.07" x2="45.50" y2="50.53" stroke-width="1" /><line x1="36.44" y1="50.16" x2="39.97" y2="55.01" stroke-width="1" /><line x1="28.00" y1="48.50" x2="34.00" y2="58.89" stroke-width="2.2" /><line x1="25.22" y1="56.64" x2="27.66" y2="62.12" stroke-width="1" /><line x1="19.16" y1="58.97" x2="21.01" y2="64.67" stroke-width="1" /><line x1="12.89" y1="60.65" x2="14.14" y2="66.51" stroke-width="1" /><line x1="6.48" y1="61.66" x2="7.11" y2="67.63" stroke-width="1" /><line x1="0.00" y1="56.00" x2="0.00" y2="68.00" stroke-width="2.2" /><line x1="-6.48" y1="61.66" x2="-7.11" y2="67.63" stroke-width="1" /><line x1="-12.89" y1="60.65" x2="-14.14" y2="66.51" stroke-width="1" /><line x1="-19.16" y1="58.97" x2="-21.01" y2="64.67" stroke-width="1" /><line x1="-25.22" y1="56.64" x2="-27.66" y2="62.12" stroke-width="1" /><line x1="-28.00" y1="48.50" x2="-34.00" y2="58.89" stroke-width="2.2" /><line x1="-36.44" y1="50.16" x2="-39.97" y2="55.01" stroke-width="1" /><line x1="-41.49" y1="46.07" x2="-45.50" y2="50.53" stroke-width="1" /><line x1="-46.07" y1="41.49" x2="-50.53" y2="45.50" stroke-width="1" /><line x1="-50.16" y1="36.44" x2="-55.01" y2="39.97" stroke-width="1" /><line x1="-48.50" y1="28.00" x2="-58.89" y2="34.00" stroke-width="2.2" /><line x1="-56.64" y1="25.22" x2="-62.12" y2="27.66" stroke-width="1" /><line x1="-58.97" y1="19.16" x2="-64.67" y2="21.01" stroke-width="1" /><line x1="-60.65" y1="12.89" x2="-66.51" y2="14.14" stroke-width="1" /><line x1="-61.66" y1="6.48" x2="-67.63" y2="7.11" stroke-width="1" /><line x1="-56.00" y1="0.00" x2="-68.00" y2="0.00" stroke-width="2.2" /><line x1="-61.66" y1="-6.48" x2="-67.63" y2="-7.11" stroke-width="1" /><line x1="-60.65" y1="-12.89" x2="-66.51" y2="-14.14" stroke-width="1" /><line x1="-58.97" y1="-19.16" x2="-64.67" y2="-21.01" stroke-width="1" /><line x1="-56.64" y1="-25.22" x2="-62.12" y2="-27.66" stroke-width="1" /><line x1="-48.50" y1="-28.00" x2="-58.89" y2="-34.00" stroke-width="2.2" /><line x1="-50.16" y1="-36.44" x2="-55.01" y2="-39.97" stroke-width="1" /><line x1="-46.07" y1="-41.49" x2="-50.53" y2="-45.50" stroke-width="1" /><line x1="-41.49" y1="-46.07" x2="-45.50" y2="-50.53" stroke-width="1" /><line x1="-36.44" y1="-50.16" x2="-39.97" y2="-55.01" stroke-width="1" /><line x1="-28.00" y1="-48.50" x2="-34.00" y2="-58.89" stroke-width="2.2" /><line x1="-25.22" y1="-56.64" x2="-27.66" y2="-62.12" stroke-width="1" /><line x1="-19.16" y1="-58.97" x2="-21.01" y2="-64.67" stroke-width="1" /><line x1="-12.89" y1="-60.65" x2="-14.14" y2="-66.51" stroke-width="1" /><line x1="-6.48" y1="-61.66" x2="-7.11" y2="-67.63" stroke-width="1" />
            </g>

            <g class="watch__numerals" transform="translate(110 150)">
              <text x="0" y="-52" text-anchor="middle">12</text>
              <text x="52" y="6" text-anchor="middle">3</text>
              <text x="0" y="62" text-anchor="middle">6</text>
              <text x="-52" y="6" text-anchor="middle">9</text>
            </g>

            <g class="hand hand--hour">
              <rect x="106.5" y="114" width="7" height="46" rx="3.5" />
            </g>
            <g class="hand hand--minute">
              <rect x="107.5" y="104" width="5" height="56" rx="2.5" />
            </g>
            <circle class="watch__hub" cx="110" cy="150" r="5.5" />
            <circle class="watch__hub-core" cx="110" cy="150" r="2.2" />

            <path
              class="watch__glass"
              d="M58 118 C78 88, 142 88, 162 118"
              fill="none"
              stroke-width="6"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <p class="epilogue">happy unbirthday</p>
      </div>
    </section>
  </main>`
