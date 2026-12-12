---
layout: page
permalink: /poker-rfi/
title: poker
description: Interactive preflop RFI and defense ranges by position
nav: true
nav_order: 7
---

<style>
/* ============================================================
   Poker RFI tool, styled to match the site's Apple-inspired
   design layer (_sass/_apple.scss): --ax-* tokens, rounded
   cards, system type. Action colours are local custom props.
   ============================================================ */

.poker-strategy-tool {
  --pkr-raise: #e0302f;
  --pkr-bluff: #0071e3;
  --pkr-limp: #248a3d;
  --pkr-call: #0e7fa3;
  --pkr-fold-bg: rgba(128, 128, 128, 0.1);
  --pkr-on-color: #ffffff;
  --pkr-ease: cubic-bezier(0.16, 1, 0.3, 1);

  display: grid;
  grid-template-columns: minmax(0, 360px) minmax(0, 1fr);
  grid-template-areas:
    "controls board"
    "legend   board"
    "help     board";
  grid-template-rows: auto auto 1fr;
  gap: 20px 28px;
  align-items: start;
  margin: 8px 0 24px;
  font-variant-numeric: tabular-nums;
}

html[data-theme="dark"] .poker-strategy-tool {
  --pkr-raise: #ff453a;
  --pkr-bluff: #0a84ff;
  --pkr-limp: #30a14e;
  --pkr-call: #1597c0;
  --pkr-fold-bg: rgba(255, 255, 255, 0.07);
}

.pkr-card {
  background: var(--ax-bg-alt);
  border-radius: 24px;
  padding: 24px;
}

.pkr-controls { grid-area: controls; display: grid; gap: 22px; }
.pkr-board { grid-area: board; background: var(--ax-card); box-shadow: var(--ax-shadow); border-radius: 28px; padding: 20px; }
.pkr-legend-card { grid-area: legend; }
.pkr-help { grid-area: help; }

.pkr-intro {
  margin: 0;
  font-size: 15px;
  line-height: 1.47;
  color: var(--ax-text-2);
}

.pkr-label {
  display: block;
  margin-bottom: 10px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ax-text-3);
}

/* ---------- Seat navigator ---------- */
.pkr-hero {
  display: flex;
  align-items: center;
  gap: 12px;
  touch-action: pan-y;
}

.pkr-hero-display {
  flex: 1;
  text-align: center;
  user-select: none;
  min-width: 0;
}

.pkr-hero-position {
  font-size: 44px;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  color: var(--ax-text);
}

.pkr-hero-position.is-swap { animation: pkr-swap 0.45s var(--pkr-ease); }

@keyframes pkr-swap {
  from { opacity: 0; transform: translateY(10px) scale(0.96); }
  to { opacity: 1; transform: none; }
}

.pkr-hero-meta {
  display: block;
  margin-top: 4px;
  min-height: 1.4em;
  font-size: 15px;
  color: var(--ax-text-2);
}

.pkr-nav-btn {
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: var(--ax-text);
  background: var(--ax-card);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.pkr-nav-btn:hover { background: var(--ax-blue); color: #fff; }
.pkr-nav-btn:active { transform: scale(0.92); }
.pkr-nav-btn:focus-visible { outline: 2px solid var(--ax-blue); outline-offset: 2px; }

/* ---------- Villain chips ---------- */
.pkr-villains {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pkr-villain-btn {
  min-height: 36px;
  padding: 6px 14px;
  border: 1px solid var(--ax-line);
  border-radius: 980px;
  background: var(--ax-card);
  color: var(--ax-text);
  font-family: var(--ax-font);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.pkr-villain-btn:hover { border-color: var(--ax-text-3); }
.pkr-villain-btn:active { transform: scale(0.95); }
.pkr-villain-btn:focus-visible { outline: 2px solid var(--ax-blue); outline-offset: 2px; }

.pkr-villain-btn.active {
  background: var(--ax-text);
  border-color: var(--ax-text);
  color: var(--ax-bg);
}

.pkr-villain-btn.none { color: var(--ax-text-2); }
.pkr-villain-btn.none.active { color: var(--ax-bg); }

/* ---------- Readout + matrix ---------- */
.pkr-readout {
  display: flex;
  align-items: baseline;
  gap: 12px;
  min-height: 44px;
  padding: 4px 6px 14px;
}

.pkr-readout-hand {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ax-text);
  min-width: 2.6em;
}

.pkr-readout-text {
  font-size: 15px;
  color: var(--ax-text-2);
}

.pkr-readout-tag {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 6px;
  border-radius: 3px;
  vertical-align: 0;
}

.hand-matrix {
  display: grid;
  grid-template-columns: repeat(13, minmax(0, 1fr));
  gap: 3px;
  margin: 0;
}

.hand-cell {
  position: relative;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-family: var(--ax-font);
  font-size: clamp(8px, 1vw, 12px);
  font-weight: 600;
  letter-spacing: -0.02em;
  user-select: none;
  cursor: default;
  background: var(--pkr-fold-bg);
  color: var(--ax-text-3);
  transition:
    background-color 0.4s ease var(--wave, 0ms),
    color 0.4s ease var(--wave, 0ms),
    transform 0.25s var(--pkr-ease),
    box-shadow 0.25s ease;
}

.hand-cell:hover {
  transform: scale(1.22);
  z-index: 2;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
}

.hand-cell.fold { background: var(--pkr-fold-bg); color: var(--ax-text-3); }

.hand-cell.raise,
.hand-cell.raise-value,
.hand-cell.threebet-value { background: var(--pkr-raise); color: var(--pkr-on-color); }

.hand-cell.raise-bluff,
.hand-cell.threebet-bluff { background: var(--pkr-bluff); color: var(--pkr-on-color); }

.hand-cell.limp { background: var(--pkr-limp); color: var(--pkr-on-color); }
.hand-cell.call { background: var(--pkr-call); color: var(--pkr-on-color); }

/* ---------- Range breakdown ---------- */
.pkr-bar {
  display: flex;
  height: 10px;
  margin: 2px 0 16px;
  border-radius: 980px;
  overflow: hidden;
  background: var(--pkr-fold-bg);
}

.pkr-seg {
  height: 100%;
  transition: width 0.6s var(--pkr-ease);
}

.legend {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  border: 0;
}

.legend-item {
  display: grid;
  grid-template-columns: 14px 1fr auto;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  color: var(--ax-text);
}

.legend-pct {
  font-weight: 600;
  color: var(--ax-text-2);
}

.legend-color {
  width: 14px;
  height: 14px;
  border-radius: 4px;
}

.legend-color--raise,
.legend-color--threebet-value,
.pkr-seg--raise,
.pkr-seg--threebet-value { background: var(--pkr-raise); }
.legend-color--threebet-bluff,
.pkr-seg--threebet-bluff { background: var(--pkr-bluff); }
.legend-color--limp,
.pkr-seg--limp { background: var(--pkr-limp); }
.legend-color--call,
.pkr-seg--call { background: var(--pkr-call); }
.legend-color--fold { background: var(--pkr-fold-bg); box-shadow: inset 0 0 0 1px var(--ax-line); }
.pkr-seg--fold { background: transparent; }

/* ---------- Help ---------- */
.pkr-help-title {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ax-text-3);
}

.pkr-help ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.pkr-help li {
  font-size: 15px;
  line-height: 1.45;
  color: var(--ax-text);
}

.pkr-help li strong { font-weight: 600; margin-right: 4px; }

.pkr-help small {
  display: block;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--ax-line);
  font-size: 13px;
  line-height: 1.45;
  color: var(--ax-text-2);
}

.swipe-hint {
  margin-top: -10px;
  text-align: center;
  font-size: 13px;
  color: var(--ax-text-3);
}

@media (min-width: 769px) {
  .swipe-hint { display: none; }
}

/* ---------- Responsive ---------- */
@media (max-width: 860px) {
  .poker-strategy-tool {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "controls" "board" "legend" "help";
    grid-template-rows: none;
  }

  .pkr-board { padding: 12px; border-radius: 22px; }
  .hand-matrix { gap: 2px; }
  .hand-cell { border-radius: 4px; font-size: clamp(7px, 2.3vw, 11px); }
  .hand-cell:hover { transform: none; box-shadow: none; }
  .pkr-hero-position { font-size: 36px; }
}

@media (prefers-reduced-motion: reduce) {
  .hand-cell,
  .pkr-seg { transition: none; }
  .pkr-hero-position.is-swap { animation: none; }
  .hand-cell:hover { transform: none; }
}
</style>

<div class="poker-strategy-tool">
  <section class="pkr-card pkr-controls">
    <p class="pkr-intro">
      Step through your seat, then pick who raised before you to see your defense. Choose <em>None</em> to see your raise-first-in range.
    </p>

    <div class="pkr-row">
      <span class="pkr-label">Your seat</span>
      <div class="pkr-hero">
        <button class="pkr-nav-btn" id="hero-prev" aria-label="Previous position"><i class="ti ti-chevron-left"></i></button>
        <div class="pkr-hero-display">
          <div class="pkr-hero-position" id="hero-position">UTG</div>
          <span class="pkr-hero-meta" id="hero-meta">&nbsp;</span>
        </div>
        <button class="pkr-nav-btn" id="hero-next" aria-label="Next position"><i class="ti ti-chevron-right"></i></button>
      </div>
    </div>

    <div class="pkr-row">
      <span class="pkr-label">Facing a raise from</span>
      <div class="pkr-villains" id="villain-buttons"></div>
    </div>

    <div class="swipe-hint">Swipe left or right on the seat to change position</div>

  </section>

  <section class="pkr-board" aria-label="Starting hand matrix">
    <div class="pkr-readout" id="pkr-readout" aria-live="polite">
      <span class="pkr-readout-hand" id="pkr-readout-hand">13×13</span>
      <span class="pkr-readout-text" id="pkr-readout-text">Hover a hand to inspect it</span>
    </div>
    <div class="hand-matrix" id="hand-matrix"></div>
  </section>

  <section class="pkr-card pkr-legend-card">
    <span class="pkr-label">Range breakdown · share of 1,326 combos</span>
    <div class="pkr-bar" id="pkr-bar" aria-hidden="true"></div>
    <div class="legend" id="legend"></div>
  </section>

  <section class="pkr-card pkr-help">
    <h3 class="pkr-help-title">How to use</h3>
    <ul>
      <li><strong>Position:</strong> step with the arrow buttons, the ← → keys, or swipe on mobile.</li>
      <li><strong>RFI:</strong> select <em>None</em> to see your raise-first-in range from the current seat.</li>
      <li><strong>Defense:</strong> select any earlier position to see your 3-bet and calling range against their open.</li>
    </ul>
    <small>Based on standard preflop charts for 100BB cash. Treat as a default and adjust to opponents, stack depth and game dynamics.</small>
  </section>
</div>

<script>
// Hand matrix structure
const hands = [
  ['AA', 'AKs', 'AQs', 'AJs', 'ATs', 'A9s', 'A8s', 'A7s', 'A6s', 'A5s', 'A4s', 'A3s', 'A2s'],
  ['AKo', 'KK', 'KQs', 'KJs', 'KTs', 'K9s', 'K8s', 'K7s', 'K6s', 'K5s', 'K4s', 'K3s', 'K2s'],
  ['AQo', 'KQo', 'QQ', 'QJs', 'QTs', 'Q9s', 'Q8s', 'Q7s', 'Q6s', 'Q5s', 'Q4s', 'Q3s', 'Q2s'],
  ['AJo', 'KJo', 'QJo', 'JJ', 'JTs', 'J9s', 'J8s', 'J7s', 'J6s', 'J5s', 'J4s', 'J3s', 'J2s'],
  ['ATo', 'KTo', 'QTo', 'JTo', 'TT', 'T9s', 'T8s', 'T7s', 'T6s', 'T5s', 'T4s', 'T3s', 'T2s'],
  ['A9o', 'K9o', 'Q9o', 'J9o', 'T9o', '99', '98s', '97s', '96s', '95s', '94s', '93s', '92s'],
  ['A8o', 'K8o', 'Q8o', 'J8o', 'T8o', '98o', '88', '87s', '86s', '85s', '84s', '83s', '82s'],
  ['A7o', 'K7o', 'Q7o', 'J7o', 'T7o', '97o', '87o', '77', '76s', '75s', '74s', '73s', '72s'],
  ['A6o', 'K6o', 'Q6o', 'J6o', 'T6o', '96o', '86o', '76o', '66', '65s', '64s', '63s', '62s'],
  ['A5o', 'K5o', 'Q5o', 'J5o', 'T5o', '95o', '85o', '75o', '65o', '55', '54s', '53s', '52s'],
  ['A4o', 'K4o', 'Q4o', 'J4o', 'T4o', '94o', '84o', '74o', '64o', '54o', '44', '43s', '42s'],
  ['A3o', 'K3o', 'Q3o', 'J3o', 'T3o', '93o', '83o', '73o', '63o', '53o', '43o', '33', '32s'],
  ['A2o', 'K2o', 'Q2o', 'J2o', 'T2o', '92o', '82o', '72o', '62o', '52o', '42o', '32o', '22']
];

// Position arrays (clockwise order around the table, starting from BB)
const allPositions = ['BB', 'UTG', 'UTG+1', 'UTG+2', 'LJ', 'HJ', 'CO', 'BTN', 'SB'];

// State
let heroIndex = 1; // default to UTG
let selectedVillain = null; // null = "None"

// RFI Ranges
const rfiRanges = {
  'UTG': {
    name: 'UTG - Raise First In',
    stats: 'Raise: 9.2% | Fold: 90.8%',
    raise: ['AA','KK','QQ','JJ','TT','99','88','77','66','AKs','AQs','AJs','ATs','A9s','A5s','AKo','KQs','KJs','KTs','QJs','QTs','JTs','T9s','98s']
  },
  'UTG+1': {
    name: 'UTG+1 - Raise First In',
    stats: 'Raise: 14.3% | Fold: 85.7%',
    raise: ['AA','KK','QQ','JJ','TT','99','88','77','66','AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','A4s','KQs','KJs','KTs','K9s','QJs','QTs','Q9s','JTs','J9s','T9s','98s','87s','AKo','AQo','AJo','KQo']
  },
  'UTG+2': {
    name: 'UTG+2 - Raise First In',
    stats: 'Raise: 15.7% | Fold: 84.3%',
    raise: ['AA','KK','QQ','JJ','TT','99','88','77','66','55','AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','A4s','A3s','A2s','KQs','KJs','KTs','K9s','QJs','QTs','Q9s','JTs','J9s','T9s','98s','87s','76s','AKo','AQo','AJo','KQo']
  },
  'LJ': {
    name: 'Lojack - Raise First In',
    stats: 'Raise: 18.3% | Fold: 81.7%',
    raise: ['AA','KK','QQ','JJ','TT','99','88','77','66','55','44','AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','A4s','A3s','A2s','KQs','KJs','KTs','K9s','QJs','QTs','Q9s','JTs','J9s','T9s','98s','87s','76s','65s','AKo','AQo','AJo','ATo','KQo','KJo']
  },
  'HJ': {
    name: 'Hijack - Raise First In',
    stats: 'Raise: 21.3% | Fold: 78.7%',
    raise: ['AA','KK','QQ','JJ','TT','99','88','77','66','55','44','33','22','AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','A4s','A3s','A2s','KQs','KJs','KTs','K9s','K8s','QJs','QTs','Q9s','JTs','J9s','T9s','T8s','98s','97s','87s','76s','65s','54s','AKo','AQo','AJo','ATo','KQo','KJo','QJo']
  },
  'CO': {
    name: 'Cutoff - Raise First In',
    stats: 'Raise: 27.0% | Fold: 73.0%',
    raise: ['AA','KK','QQ','JJ','TT','99','88','77','66','55','44','33','22','AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','A4s','A3s','A2s','KQs','KJs','KTs','K9s','K8s','K7s','QJs','QTs','Q9s','Q8s','JTs','J9s','J8s','T9s','T8s','98s','97s','87s','86s','76s','75s','65s','64s','54s','43s','AKo','AQo','AJo','ATo','A9o','KQo','KJo','KTo','QJo','QTo','JTo']
  },
  'BTN': {
    name: 'Button - Raise First In',
    stats: 'Raise: 43.3% | Fold: 56.7%',
    raise: ['AA','KK','QQ','JJ','TT','99','88','77','66','55','44','33','22','AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','A4s','A3s','A2s','KQs','KJs','KTs','K9s','K8s','K7s','K6s','K5s','K4s','K3s','K2s','QJs','QTs','Q9s','Q8s','Q7s','Q6s','Q5s','Q4s','Q3s','Q2s','JTs','J9s','J8s','J7s','J6s','T9s','T8s','T7s','T6s','98s','97s','96s','87s','86s','76s','65s','54s','43s','32s','AKo','AQo','AJo','ATo','A9o','A8o','A7o','A6o','A5o','A4o','A3o','A2o','KQo','KJo','KTo','K9o','K8o','K7o','QJo','QTo','Q9o','JTo','J9o','T9o']
  },
  'SB': {
    name: 'Small Blind - RFI Strategy',
    stats: 'Raise Value: 10.4% | Raise Bluff: 15.7% | Limp: 26.2% | Fold: 47.7%',
    raiseValue: ['AA','KK','QQ','JJ','TT','99','88','77','66','55','44','AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','AKo','AQo','AJo','KQs','KJs'],
    raiseBluff: ['A4s','A3s','A2s','ATo','A9o','A8o','A7o','A6o','A5o','KTs','K9s','K8s','K7s','K6s','K5s','K4s','K3s','K2s','KQo','KJo','KTo','K9o','QJs','QTs','Q9s','Q8s','QJo','QTo','JTs','J9s','J8s','JTo','T9s','T8s','T9o','98s','97s','87s','86s','76s','75s','65s','64s','54s','53s'],
    limp: ['33','22','Q7s','Q6s','Q5s','Q4s','Q3s','Q2s','Q9o','Q8o','Q7o','J7s','J6s','J5s','J4s','J3s','J2s','J9o','J8o','J7o','T7s','T6s','T5s','T4s','T3s','T2s','T8o','T7o','96s','95s','94s','93s','92s','98o','97o','85s','84s','83s','82s','87o','86o','74s','73s','72s','76o','75o','63s','62s','65o','52s','54o','43s','42s','32s']
  },
  'BB': {
    name: 'Big Blind - No RFI',
    stats: 'BB cannot open raise (already posted blind)',
    raise: []
  }
};

// Facing RFI Ranges - Complete data from PDF
const facingRFI = {
  //BB
// 对应图表: BB vs UTG/UTG+1
  'BB_vs_UTG': {
    threebet_value: ['AA', 'KK', 'QQ', 'AKs', 'AQs'],
    threebet_bluff: ['86s', '76s', '75s', '65s', '64s', '54s', '43s'],
    call: [
      'JJ', 'TT', '99', '88', '77', '66', '55', '44', '33', '22',
      'AJs', 'ATs', 'A9s', 'A8s', 'A7s', 'A6s', 'A5s', 'A4s', 'A3s', 'A2s',
      'KQs', 'KJs', 'KTs', 'K9s', 'K8s', 'K7s', 'K6s', 'K5s',
      'QJs', 'QTs', 'Q9s', 'Q8s', 'Q7s',
      'JTs', 'J9s', 'J8s', 'J7s',
      'T9s', 'T8s', 'T7s',
      '98s', '97s',
      '87s',
      'AKo', 'AQo', 'AJo', 'ATo',
      'KQo', 'KJo',
      'QJo'
    ]
  },
  // 对应图表: BB vs UTG/UTG+1 (相同数据)
  'BB_vs_UTG+1': {
    threebet_value: ['AA', 'KK', 'QQ', 'AKs', 'AQs'],
    threebet_bluff: ['86s', '76s', '75s', '65s', '64s', '54s', '43s'],
    call: [
      'JJ', 'TT', '99', '88', '77', '66', '55', '44', '33', '22',
      'AJs', 'ATs', 'A9s', 'A8s', 'A7s', 'A6s', 'A5s', 'A4s', 'A3s', 'A2s',
      'KQs', 'KJs', 'KTs', 'K9s', 'K8s', 'K7s', 'K6s', 'K5s',
      'QJs', 'QTs', 'Q9s', 'Q8s', 'Q7s',
      'JTs', 'J9s', 'J8s', 'J7s',
      'T9s', 'T8s', 'T7s',
      '98s', '97s',
      '87s',
      'AKo', 'AQo', 'AJo', 'ATo',
      'KQo', 'KJo',
      'QJo'
    ]
  },
  // 对应图表: BB vs UTG+2
  'BB_vs_UTG+2': {
    threebet_value: ['AA','KK','AKs','AKo'],
    threebet_bluff: ['A5s','A4s','A3s'],
    call: ['QQ','JJ','TT','99','88','77','66','55','44','33','22','AQs','AJs','ATs','A9s','A8s','A7s','A6s','KQs','KJs','KTs','K9s','QJs','QTs','Q9s','JTs','J9s','T9s','98s','87s','76s','65s','54s','AQo','AJo','ATo','KQo','KJo','QJo']
  },
  // 对应图表: BB vs LJ
  'BB_vs_LJ': {
    threebet_value: ['AA','KK','QQ','AKs','AKo'],
    threebet_bluff: ['A5s','A4s','A3s','A2s'],
    call: ['JJ','TT','99','88','77','66','55','44','33','22','AQs','AJs','ATs','A9s','A8s','A7s','A6s','KQs','KJs','KTs','K9s','QJs','QTs','Q9s','JTs','J9s','T9s','98s','87s','76s','65s','54s','AQo','AJo','ATo','KQo','KJo','QJo']
  },
  // 对应图表: BB vs HJ
  'BB_vs_HJ': {
    threebet_value: ['AA','KK','QQ','JJ','AKs','AQs','AKo','AQo'],
    threebet_bluff: ['A9s','A8s','A7s','A6s','A5s','A4s','A3s','A2s','K8s','K7s','K6s'],
    call: ['TT','99','88','77','66','55','44','33','22','AJs','ATs','KQs','KJs','KTs','K9s','QJs','QTs','Q9s','JTs','J9s','J8s','T9s','T8s','98s','87s','76s','65s','54s','AJo','ATo','KQo','KJo','QJo','JTo']
  },
  // 对应图表: BB vs CO
  'BB_vs_CO': {
    threebet_value: ['AA','KK','QQ','JJ','TT','AKs','AQs','AJs','AKo','AQo'],
    threebet_bluff: ['A9s','A8s','A7s','A6s','A5s','A4s','A3s','A2s','K6s','K5s','K4s','K3s','Q6s','Q5s'],
    call: ['99','88','77','66','55','44','33','22','ATs','KQs','KJs','KTs','K9s','K8s','K7s','QJs','QTs','Q9s','Q8s','JTs','J9s','J8s','T9s','T8s','98s','87s','76s','65s','54s','AJo','ATo','KQo','KJo','QJo','JTo']
  },
  // 对应图表: BB vs BTN
  'BB_vs_BTN': {
    threebet_value: ['AA','KK','QQ','JJ','TT','99','88','AKs','AQs','AJs','ATs','AKo','AQo','AJo','KQo'],
    threebet_bluff: ['A7s','A6s','A5s','A4s','A3s','A2s','K7s','K6s','K5s','K4s','K3s','K2s','Q7s','Q6s','Q5s','Q4s','J7s','J6s','J5s','T7s','T6s','97s','86s','75s','64s','53s'],
    call: ['77','66','55','44','33','22','A9s','A8s','KQs','KJs','KTs','K9s','K8s','QJs','QTs','Q9s','Q8s','JTs','J9s','J8s','T9s','T8s','98s','87s','76s','ATo','A9o','KJo','KTo','QJo','QTo','JTo']
  },
  // 对应图表: BB vs SB
  'BB_vs_SB': {
    threebet_value: ['AA','KK','QQ','JJ','TT','99','88','AKs','AQs','AJs','ATs','KQs','KJs','QJs','JTs','AKo','AQo','AJo','KQo','KJo','QJo'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K8s','K7s','K6s','K5s','K4s','K3s','K2s','Q8s','Q7s','Q6s','Q5s','Q4s','Q3s','J8s','J7s','J6s','J5s','J4s','T8s','T7s','T6s','97s','86s','75s','64s','53s'],
    call: ['77','66','55','44','33','22','A9s','A8s','A7s','A6s','KTs','K9s','QTs','Q9s','J9s','T9s','98s','87s','76s','ATo','A9o','A8o','A7o','A6o','A5o','A4o','A3o','A2o','KTo','K9o','K8o','QTo','Q9o','JTo','J9o','T9o','98o']
  },

  // Small Blind scenarios (Page 7)
  'SB_vs_UTG': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ'],
    threebet_bluff: ['A5s','A4s','A3s','A2s'],
    call: ['TT','99','88','77','66','55','AQs','AJs','ATs','AQo','AJo','KQs','KJs','KTs','KQo','QJs','QTs','JTs','T9s','98s','87s','76s']
  },
  'SB_vs_UTG+1': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ'],
    threebet_bluff: ['A5s','A4s','A3s','A2s'],
    call: ['TT','99','88','77','66','55','AQs','AJs','ATs','AQo','AJo','KQs','KJs','KTs','KQo','QJs','QTs','JTs','T9s','98s','87s','76s']
  },
  'SB_vs_UTG+2': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ'],
    threebet_bluff: ['A5s','A4s','A3s','A2s'],
    call: ['TT','99','88','77','66','55','44','AQs','AJs','ATs','A9s','AQo','AJo','KQs','KJs','KTs','K9s','KQo','QJs','QTs','Q9s','JTs','J9s','T9s','T8s','98s','87s','76s','65s']
  },
  'SB_vs_LJ': {
    threebet_value: ['AA','AKs','AQs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K5s','K4s'],
    call: ['99','88','77','66','55','44','AJs','ATs','A9s','AQo','AJo','ATo','KQs','KJs','KTs','K9s','KQo','KJo','QJs','QTs','Q9s','QJo','JTs','J9s','T9s','T8s','98s','87s','76s','65s']
  },
  'SB_vs_HJ': {
    threebet_value: ['AA','AKs','AQs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K5s','K4s','K3s'],
    call: ['99','88','77','66','55','44','33','AJs','ATs','A9s','A8s','AQo','AJo','ATo','KQs','KJs','KTs','K9s','K8s','KQo','KJo','KTo','QJs','QTs','Q9s','QJo','QTo','JTs','J9s','J8s','T9s','T8s','98s','97s','87s','86s','76s','75s','65s']
  },
  'SB_vs_CO': {
    threebet_value: ['AA','AKs','AQs','AJs','AKo','AQo','KK','QQ','JJ','TT','99'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K9s','K8s','K7s','K6s','K5s','K4s','Q9s','Q8s','J9s','J8s','T9s','T8s','98s','97s','87s','86s','76s','75s','65s','64s'],
    call: ['88','77','66','55','44','33','ATs','A9s','A8s','AJo','ATo','KQs','KJs','KTs','KQo','KJo','KTo','QJs','QTs','QJo','QTo','JTs','JTo','T9o']
  },
  'SB_vs_BTN': {
    threebet_value: ['AA','AKs','AQs','AJs','ATs','A9s','A8s','A7s','A6s','A5s','AKo','AQo','AJo','KK','QQ','JJ','TT','99','88','77','66','55','44','KQs','KJs','KTs','K9s'],
    threebet_bluff: ['A4s','A3s','A2s','ATo','K8s','K7s','K6s','K5s','K4s','K3s','K2s','KQo','KJo','KTo','K9o','QJs','QTs','Q9s','Q8s','QJo','QTo','JTs','J9s','J8s','JTo','T9s','T8s','T9o','98s','97s','87s','86s','76s','75s','65s','64s','54s','53s'],
    call: []
  },

  // Button scenarios (Page 6)
  'BTN_vs_UTG': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ'],
    threebet_bluff: ['A5s','A4s','A3s','A2s'],
    call: ['TT','99','88','77','66','AQs','AJs','ATs','AQo','AJo','KQs','KJs','KTs','KQo','QJs','QTs','JTs','T9s','98s','87s','76s']
  },
  'BTN_vs_UTG+1': {
    threebet_value: ['AA','AKs','AQs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K5s','K4s'],
    call: ['99','88','77','66','55','AJs','ATs','A9s','AQo','AJo','KQs','KJs','KTs','KQo','QJs','QTs','JTs','T9s','98s','87s','76s']
  },
  'BTN_vs_UTG+2': {
    threebet_value: ['AA','AKs','AQs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K9s','K8s','K7s','K6s','Q9s','Q8s','J9s','T9s','98s','87s'],
    call: ['99','88','77','66','55','44','AJs','ATs','A9s','A8s','AQo','AJo','ATo','KQs','KJs','KTs','KQo','KJo','QJs','QTs','QJo','JTs']
  },
  'BTN_vs_LJ': {
    threebet_value: ['AA','AKs','AQs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K9s','K8s','K7s','K6s','K5s','Q9s','Q8s','J9s','J8s','T9s','T8s','98s','97s','87s','86s','76s'],
    call: ['99','88','77','66','55','44','33','AJs','ATs','A9s','A8s','AQo','AJo','ATo','KQs','KJs','KTs','KQo','KJo','QJs','QTs','QJo','JTs','J9o']
  },
  'BTN_vs_HJ': {
    threebet_value: ['AA','AKs','AQs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K9s','K8s','K7s','K6s','K5s','Q9s','Q8s','Q7s','J9s','J8s','T9s','T8s','98s','97s','87s','86s','76s','75s','65s'],
    call: ['99','88','77','66','55','44','33','AJs','ATs','A9s','A8s','A7s','AQo','AJo','ATo','KQs','KJs','KTs','KQo','KJo','QJs','QTs','QJo','JTs','J9o','T9o']
  },
  'BTN_vs_CO': {
    threebet_value: ['AA','AKs','AQs','AJs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K9s','K8s','K7s','K6s','K5s','Q9s','Q8s','J9s','J8s','T9s','T8s','98s','97s','87s','86s','76s','75s','65s','64s','54s','53s'],
    call: ['99','88','77','66','55','44','ATs','A9s','A8s','A7s','A6s','A5o','AQo','AJo','ATo','KQs','KJs','KTs','KQo','KJo','QJs','QTs','QJo','JTs','J9o']
  },

  // Cutoff scenarios (Page 5)
  'CO_vs_UTG': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ'],
    threebet_bluff: ['A5s','A4s'],
    call: ['TT','99','88','AQs','AJs','ATs','AQo','AJo','KQs','KJs','KTs','KQo','QJs','QTs','JTs','T9s']
  },
  'CO_vs_UTG+1': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ'],
    threebet_bluff: ['A5s','A4s'],
    call: ['TT','99','88','AQs','AJs','ATs','AQo','AJo','KQs','KJs','KTs','KQo','QJs','QTs','JTs','T9s']
  },
  'CO_vs_UTG+2': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K5s'],
    call: ['TT','99','88','77','AQs','AJs','ATs','A9s','AQo','AJo','KQs','KJs','KTs','K9s','KQo','QJs','QTs','Q9s','JTs','J9s','T9s','98s']
  },
  'CO_vs_LJ': {
    threebet_value: ['AA','AKs','AQs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K9s','K8s','K7s','K6s','Q9s','Q8s'],
    call: ['99','88','77','66','AJs','ATs','A9s','AQo','AJo','ATo','KQs','KJs','KTs','KQo','KJo','QJs','QTs','QJo','JTs','J9s','T9s','98s','87s']
  },
  'CO_vs_HJ': {
    threebet_value: ['AA','AKs','AQs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K9s','K8s','K7s','K6s','Q9s','Q8s','J9s','T9s','98s'],
    call: ['99','88','77','66','55','AJs','ATs','A9s','AQo','AJo','ATo','KQs','KJs','KTs','KQo','KJo','QJs','QTs','QJo','JTs','T9o','87s']
  },

  // Hijack scenarios (Page 4)
  'HJ_vs_UTG': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s'],
    call: ['99','88','77','AQs','AJs','ATs','AQo','AJo','KQs','KJs','KTs','QJs','QTs','JTs']
  },
  'HJ_vs_UTG+1': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s'],
    call: ['99','88','77','AQs','AJs','ATs','AQo','AJo','KQs','KJs','KTs','QJs','QTs','JTs']
  },
  'HJ_vs_UTG+2': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','K5s'],
    call: ['99','88','77','66','AQs','AJs','ATs','AQo','AJo','KQs','KJs','KTs','K9s','KQo','QJs','QTs','Q9s','JTs','J9s','T9s']
  },
  'HJ_vs_LJ': {
    threebet_value: ['AA','AKs','AQs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s','A2s','K9s','K8s','K7s','Q9s','Q8s','J9s','T9s','T8s','98s','97s','87s','86s','76s','65s'],
    call: ['99','88','77','66','55','AJs','ATs','AQo','AJo','KQs','KJs','KTs','QJs','QTs','JTs']
  },

  // Lojack scenarios (Page 4)
  'LJ_vs_UTG': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s'],
    call: ['99','88','77','AQs','AJs','ATs','AQo','AJo','KQs','KJs','QJs','QTs','JTs']
  },
  'LJ_vs_UTG+1': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s'],
    call: ['99','88','77','AQs','AJs','ATs','AQo','AJo','KQs','KJs','QJs','QTs','JTs']
  },
  'LJ_vs_UTG+2': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ','TT'],
    threebet_bluff: ['A5s','A4s','A3s'],
    call: ['99','88','77','66','AQs','AJs','ATs','AQo','AJo','KQs','KJs','KTs','QJs','QTs','Q9s','JTs','J9s']
  },

  // UTG+2 scenarios (Page 4)
  'UTG+2_vs_UTG': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ'],
    threebet_bluff: ['A5s','A4s'],
    call: ['TT','99','AQs','AJs','ATs','AQo','KQs','KJs','QJs','JTs']
  },
  'UTG+2_vs_UTG+1': {
    threebet_value: ['AA','AKs','AKo','KK','QQ','JJ'],
    threebet_bluff: ['A5s','A4s'],
    call: ['TT','99','AQs','AJs','ATs','AQo','KQs','KJs','QJs','JTs']
  },

  // UTG+1 scenarios (Page 4)
  'UTG+1_vs_UTG': {
    threebet_value: ['AA','AKs','AKo','KK','QQ'],
    threebet_bluff: ['A5s','A4s'],
    call: ['JJ','TT','AQs','AJs','KQs','KJs','QJs','JTs']
  }
};

// Legend configurations.
// `cellClass` mirrors the matrix cell class so the swatch inherits the
// same CSS variable — dark mode and palette changes stay in one place.
const legendConfigs = {
  rfi: [
    { cellClass: 'raise', text: 'Raise' },
    { cellClass: 'limp',  text: 'Limp' },
    { cellClass: 'fold',  text: 'Fold' }
  ],
  facing: [
    { cellClass: 'threebet-value', text: '3-bet Value' },
    { cellClass: 'threebet-bluff', text: '3-bet Bluff' },
    { cellClass: 'call',           text: 'Call' },
    { cellClass: 'fold',           text: 'Fold' }
  ]
};

// Initialize
function initializeMatrix() {
  const matrix = document.getElementById('hand-matrix');
  matrix.innerHTML = '';
  hands.forEach(row => {
    row.forEach(hand => {
      const cell = document.createElement('div');
      cell.className = 'hand-cell fold';
      cell.textContent = hand;
      cell.dataset.hand = hand;
      matrix.appendChild(cell);
    });
  });
}

// Update legend
function updateLegend(isFacing) {
  const legend = document.getElementById('legend');
  const config = isFacing ? legendConfigs.facing : legendConfigs.rfi;

  legend.innerHTML = config.map(item => `
    <span class="legend-item">
      <span class="legend-color legend-color--${item.cellClass}" aria-hidden="true"></span>
      <span class="legend-text">${item.text}</span>
    </span>
  `).join('');
}

// Update RFI matrix
function updateRFIMatrix(position) {
  const range = rfiRanges[position];
  const cells = document.querySelectorAll('.hand-cell');

  cells.forEach(cell => {
    const hand = cell.dataset.hand;
    cell.className = 'hand-cell fold';

    if (position === 'SB') {
      if (range.raiseValue && range.raiseValue.includes(hand)) {
        cell.className = 'hand-cell raise-value';
      } else if (range.raiseBluff && range.raiseBluff.includes(hand)) {
        cell.className = 'hand-cell raise-bluff';
      } else if (range.limp && range.limp.includes(hand)) {
        cell.className = 'hand-cell limp';
      }
    } else {
      if (range.raise && range.raise.includes(hand)) {
        cell.className = 'hand-cell raise';
      }
    }
  });
}

// Update Facing RFI matrix
function updateFacingMatrix(hero, villain) {
  const key = `${hero}_vs_${villain}`;
  const range = facingRFI[key];

  if (!range) {
    initializeMatrix();
    return;
  }

  const cells = document.querySelectorAll('.hand-cell');

  cells.forEach(cell => {
    const hand = cell.dataset.hand;
    cell.className = 'hand-cell fold';

    if (range.threebet_value && range.threebet_value.includes(hand)) {
      cell.className = 'hand-cell threebet-value';
    } else if (range.threebet_bluff && range.threebet_bluff.includes(hand)) {
      cell.className = 'hand-cell threebet-bluff';
    } else if (range.call && range.call.includes(hand)) {
      cell.className = 'hand-cell call';
    }
  });
}

// Update villain buttons
function updateVillainButtons() {
  const heroPos = allPositions[heroIndex];
  const container = document.getElementById('villain-buttons');
  container.innerHTML = '';

  // Always add "None" button
  const noneBtn = document.createElement('button');
  noneBtn.className = 'pkr-villain-btn none' + (selectedVillain === null ? ' active' : '');
  noneBtn.textContent = 'None';
  noneBtn.addEventListener('click', () => {
    selectedVillain = null;
    updateDisplay();
  });
  container.appendChild(noneBtn);

  // Add buttons for positions that can raise before hero
  // BB (index 0) can face all positions (1 to length-1)
  // Other positions can face UTG (index 1) to their previous position
  const endIndex = (heroIndex === 0) ? allPositions.length : heroIndex;
  for (let i = 1; i < endIndex; i++) {
    const pos = allPositions[i];
    const btn = document.createElement('button');
    btn.className = 'pkr-villain-btn' + (selectedVillain === pos ? ' active' : '');
    btn.textContent = pos;
    btn.dataset.position = pos;
    btn.addEventListener('click', () => {
      selectedVillain = pos;
      updateDisplay();
    });
    container.appendChild(btn);
  }
}

// Build a short context string shown under the hero position label
function buildHeroMeta(hero, villain) {
  if (villain) {
    return `Defending vs ${villain}`;
  }
  const range = rfiRanges[hero];
  if (!range) return '';
  // Shorten verbose names like "Cutoff - Raise First In" → "Raise First In"
  const segments = range.name.split(' - ');
  return segments.length > 1 ? segments[1] : range.name;
}

// Update display
function updateDisplay() {
  const heroPos = allPositions[heroIndex];

  // Update position display + context line
  document.getElementById('hero-position').textContent = heroPos;
  document.getElementById('hero-meta').textContent = buildHeroMeta(heroPos, selectedVillain);

  // Update villain buttons
  updateVillainButtons();

  // Update legend
  const isFacing = selectedVillain !== null;
  updateLegend(isFacing);

  // Update matrix
  if (isFacing) {
    updateFacingMatrix(heroPos, selectedVillain);
  } else {
    updateRFIMatrix(heroPos);
  }

  // Navigation buttons are always enabled (circular navigation)
  document.getElementById('hero-prev').disabled = false;
  document.getElementById('hero-next').disabled = false;
}

// Navigation handlers
document.addEventListener('DOMContentLoaded', function() {
  initializeMatrix();
  updateDisplay();

  // Hero navigation (circular with modulo)
  document.getElementById('hero-prev').addEventListener('click', () => {
    heroIndex = (heroIndex - 1 + allPositions.length) % allPositions.length;
    // Reset villain if no longer valid for new hero position
    if (selectedVillain !== null) {
      const villainIndex = allPositions.indexOf(selectedVillain);
      // Invalid if: hero is UTG (index 1), villain is BB (index 0), or villain position >= hero position
      if (heroIndex === 1 || villainIndex === 0 || villainIndex >= heroIndex) {
        selectedVillain = null;
      }
    }
    updateDisplay();
  });

  document.getElementById('hero-next').addEventListener('click', () => {
    heroIndex = (heroIndex + 1) % allPositions.length;
    // Reset villain if no longer valid for new hero position
    if (selectedVillain !== null) {
      const villainIndex = allPositions.indexOf(selectedVillain);
      // Invalid if: hero is UTG (index 1), villain is BB (index 0), or villain position >= hero position
      if (heroIndex === 1 || villainIndex === 0 || villainIndex >= heroIndex) {
        selectedVillain = null;
      }
    }
    updateDisplay();
  });

  // Swipe support for hero position
  let touchStartX = 0;
  let touchEndX = 0;

  const heroNav = document.querySelector('.pkr-hero');

  heroNav.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  heroNav.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swipe left - next position
        heroIndex = (heroIndex + 1) % allPositions.length;
        // Reset villain if no longer valid for new hero position
        if (selectedVillain !== null) {
          const villainIndex = allPositions.indexOf(selectedVillain);
          if (heroIndex === 1 || villainIndex === 0 || villainIndex >= heroIndex) {
            selectedVillain = null;
          }
        }
        updateDisplay();
      } else if (diff < 0) {
        // Swipe right - previous position
        heroIndex = (heroIndex - 1 + allPositions.length) % allPositions.length;
        // Reset villain if no longer valid for new hero position
        if (selectedVillain !== null) {
          const villainIndex = allPositions.indexOf(selectedVillain);
          if (heroIndex === 1 || villainIndex === 0 || villainIndex >= heroIndex) {
            selectedVillain = null;
          }
        }
        updateDisplay();
      }
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      document.getElementById('hero-prev').click();
    } else if (e.key === 'ArrowRight') {
      document.getElementById('hero-next').click();
    }
  });
});
</script>

<script>
// Presentation layer for the tool above: hover readout, combo-weighted
// range breakdown, diagonal recolour wave and seat-change animation.
(function () {
  var LABEL = {
    raise: "Raise",
    "raise-value": "Raise for value",
    "raise-bluff": "Raise as a bluff",
    limp: "Limp",
    "threebet-value": "3-bet for value",
    "threebet-bluff": "3-bet as a bluff",
    call: "Call",
    fold: "Fold",
  };
  var GROUP = { "raise-value": "raise", "raise-bluff": "raise" };
  var TOTAL = 1326;

  function combos(hand) {
    if (hand.length === 2) return 6;
    return hand.charAt(2) === "s" ? 4 : 12;
  }
  function kind(hand) {
    if (hand.length === 2) return "pair";
    return hand.charAt(2) === "s" ? "suited" : "offsuit";
  }
  function action(cell) {
    return cell.classList[1] || "fold";
  }

  function renderBreakdown() {
    var tally = {};
    document.querySelectorAll("#hand-matrix .hand-cell").forEach(function (c) {
      var a = action(c);
      var g = GROUP[a] || a;
      tally[g] = (tally[g] || 0) + combos(c.dataset.hand);
    });
    var bar = document.getElementById("pkr-bar");
    var segs = [];
    document.querySelectorAll("#legend .legend-item").forEach(function (item) {
      var sw = item.querySelector(".legend-color");
      var m = sw && sw.className.match(/legend-color--([\w-]+)/);
      if (!m) return;
      var pct = ((tally[m[1]] || 0) / TOTAL) * 100;
      var out = item.querySelector(".legend-pct");
      if (!out) {
        out = document.createElement("span");
        out.className = "legend-pct";
        item.appendChild(out);
      }
      out.textContent = pct.toFixed(1) + "%";
      segs.push({ key: m[1], pct: pct });
    });
    if (!bar) return;
    // Reuse segment nodes so widths animate between states.
    var keep = {};
    segs.forEach(function (s) {
      var el = bar.querySelector('[data-k="' + s.key + '"]');
      if (!el) {
        el = document.createElement("span");
        el.className = "pkr-seg pkr-seg--" + s.key;
        el.dataset.k = s.key;
        el.style.width = "0%";
      }
      bar.appendChild(el);
      keep[s.key] = true;
      requestAnimationFrame(function () {
        el.style.width = s.pct + "%";
      });
    });
    Array.prototype.slice.call(bar.children).forEach(function (el) {
      if (!keep[el.dataset.k]) el.remove();
    });
  }

  var lastHero = null;
  var original = window.updateDisplay;
  if (typeof original === "function") {
    window.updateDisplay = function () {
      original.apply(this, arguments);
      var pos = document.getElementById("hero-position");
      if (pos && lastHero !== null && pos.textContent !== lastHero) {
        pos.classList.remove("is-swap");
        void pos.offsetWidth;
        pos.classList.add("is-swap");
      }
      if (pos) lastHero = pos.textContent;
      renderBreakdown();
      resetReadout();
    };
  }

  function resetReadout() {
    var hand = document.getElementById("pkr-readout-hand");
    var text = document.getElementById("pkr-readout-text");
    if (!hand || !text) return;
    hand.textContent = "13×13";
    text.textContent = "Hover a hand to inspect it";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var matrix = document.getElementById("hand-matrix");
    if (!matrix) return;
    // Diagonal wave: each cell's recolour is delayed by its distance from AA.
    matrix.querySelectorAll(".hand-cell").forEach(function (c, i) {
      var r = Math.floor(i / 13);
      var col = i % 13;
      c.style.setProperty("--wave", (r + col) * 14 + "ms");
    });
    renderBreakdown();

    var hand = document.getElementById("pkr-readout-hand");
    var text = document.getElementById("pkr-readout-text");
    matrix.addEventListener("pointerover", function (e) {
      var c = e.target.closest(".hand-cell");
      if (!c) return;
      var a = action(c);
      hand.textContent = c.dataset.hand;
      text.innerHTML = "";
      var tag = document.createElement("span");
      tag.className = "pkr-readout-tag legend-color--" + (GROUP[a] || a);
      text.appendChild(tag);
      text.appendChild(document.createTextNode(LABEL[a] + " · " + kind(c.dataset.hand) + " · " + combos(c.dataset.hand) + " combos"));
    });
    matrix.addEventListener("pointerleave", resetReadout);
  });
})();
</script>
