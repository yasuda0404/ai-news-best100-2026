/*
 * 図解（SVG）テンプレート
 * 用語の「図解:」に書く ID ごとに、概念図の SVG を返す。
 * 新しい図解を追加するときは vizBadgeName に名前を、renderDiagramSVG に分岐を追加する。
 * 色はすべて CSS 変数（style.css の :root）を使う。
 */
(function (global) {
  'use strict';

  function vizBadgeName(viz) {
    const names = {
      exp: `指数・べき乗曲線`,
      saturation: `飽和・ボトルネック図`,
      u_curve: `U字・二重降下曲線`,
      valley: `谷型遷移曲線`,
      j_curve: `Jカーブ推移`,
      triad: `3要素トレードオフ`,
      network: `ネットワーク結合図`,
      power: `べき乗分布・ロングテール`,
      loop: `フィードバックループ`,
      asym: `非対称構造図`,
      scurve: `S字普及・飽和曲線`,
      boundary: `能力境界・限界図`,
      stairs: `非連続・相転移ステップ`,
      matrix: `2×2マトリクス対比`,
      stack: `多層構造・防御スタック`
    };
    return names[viz] || `概念構造図`;
  }
  
  // Generate clean editorial SVG schematic using CSS variables only
  function renderDiagramSVG(term) {
    const v = term.viz;
    const svgStart = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 156" role="img" aria-hidden="true">`;
    const svgEnd = `</svg>`;
    const gridBg = `<line x1="28" y1="128" x2="298" y2="128" stroke="var(--on-surface)" stroke-width="1.2"/>
      <line x1="28" y1="20" x2="28" y2="128" stroke="var(--outline-variant)" stroke-width="1.2"/>
      <line x1="28" y1="56" x2="298" y2="56" stroke="var(--outline-variant)" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="28" y1="92" x2="298" y2="92" stroke="var(--outline-variant)" stroke-width="1" stroke-dasharray="3 3"/>`;
  
    if (v === `exp`) {
      return svgStart + gridBg + `
        <path d="M 32 122 L 290 76" stroke="var(--data-context)" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>
        <path d="M 32 124 Q 160 118 220 74 T 290 22" stroke="var(--primary)" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="290" cy="22" r="4.5" fill="var(--primary)"/>
        <text x="200" y="102" font-size="10" fill="var(--on-surface-variant)" font-family="var(--font-label)">線形外挿</text>
        <text x="206" y="34" font-size="10.5" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">指数／べき乗</text>
      ` + svgEnd;
    }
    if (v === `saturation`) {
      return svgStart + gridBg + `
        <line x1="28" y1="36" x2="298" y2="36" stroke="var(--error)" stroke-width="1.5" stroke-dasharray="5 3"/>
        <path d="M 32 124 Q 95 44 290 38" stroke="var(--primary)" stroke-width="3" fill="none"/>
        <circle cx="290" cy="38" r="4" fill="var(--primary)"/>
        <text x="195" y="29" font-size="10" font-weight="600" fill="var(--error)" font-family="var(--font-label)">構造上限・壁</text>
        <text x="150" y="64" font-size="10" fill="var(--primary)" font-family="var(--font-label)">頭打ち領域</text>
      ` + svgEnd;
    }
    if (v === `u_curve`) {
      return svgStart + gridBg + `
        <path d="M 34 32 Q 110 120 150 96 Q 185 70 210 112" stroke="var(--data-context)" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/>
        <path d="M 34 34 Q 95 112 135 108 Q 165 106 180 44 Q 198 110 292 118" stroke="var(--primary)" stroke-width="3" fill="none"/>
        <line x1="180" y1="24" x2="180" y2="128" stroke="var(--data-2)" stroke-width="1.2" stroke-dasharray="3 3"/>
        <circle cx="292" cy="118" r="4" fill="var(--primary)"/>
        <text x="186" y="34" font-size="9.5" font-weight="600" fill="var(--data-2)" font-family="var(--font-label)">臨界・折り返し</text>
        <text x="218" y="106" font-size="10" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">再低下／反転</text>
      ` + svgEnd;
    }
    if (v === `valley`) {
      return svgStart + gridBg + `
        <path d="M 32 108 Q 110 46 150 48 Q 178 52 194 120 Q 214 124 238 42 Q 262 28 292 26" stroke="var(--primary)" stroke-width="3" fill="none"/>
        <circle cx="200" cy="118" r="5" fill="var(--error)"/>
        <text x="165" y="142" font-size="10" font-weight="600" fill="var(--error)" font-family="var(--font-label)">急落の谷・ギャップ</text>
        <text x="42" y="42" font-size="10" fill="var(--on-surface-variant)" font-family="var(--font-label)">親近／期待</text>
      ` + svgEnd;
    }
    if (v === `j_curve`) {
      return svgStart + gridBg + `
        <line x1="28" y1="84" x2="298" y2="84" stroke="var(--outline)" stroke-width="1" stroke-dasharray="3 3"/>
        <path d="M 32 84 Q 95 118 145 108 Q 210 92 288 24" stroke="var(--primary)" stroke-width="3" fill="none"/>
        <circle cx="115" cy="112" r="4" fill="var(--data-2)"/>
        <circle cx="288" cy="24" r="4.5" fill="var(--primary)"/>
        <text x="72" y="142" font-size="9.5" fill="var(--data-2)" font-family="var(--font-label)">初期低下・無形投資</text>
        <text x="215" y="34" font-size="10" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">収穫期急伸</text>
      ` + svgEnd;
    }
    if (v === `triad`) {
      return svgStart + `
        <polygon points="160,22 72,126 248,126" fill="var(--surface-blue-tint)" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="160" cy="22" r="6" fill="var(--primary)"/>
        <circle cx="72" cy="126" r="6" fill="var(--primary)"/>
        <circle cx="248" cy="126" r="6" fill="var(--data-2)"/>
        <line x1="160" y1="22" x2="160" y2="92" stroke="var(--outline)" stroke-dasharray="3 3"/>
        <circle cx="160" cy="92" r="4" fill="var(--error)"/>
        <text x="160" y="13" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--on-surface)" font-family="var(--font-label)">軸 A</text>
        <text x="58" y="143" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--on-surface)" font-family="var(--font-label)">軸 B</text>
        <text x="262" y="143" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--data-2)" font-family="var(--font-label)">軸 C（犠牲・排反）</text>
        <text x="160" y="109" text-anchor="middle" font-size="9.5" fill="var(--error)" font-family="var(--font-label)">3点同時成立不可</text>
      ` + svgEnd;
    }
    if (v === `network`) {
      return svgStart + `
        <g stroke="var(--primary-container)" stroke-width="2">
          <line x1="160" y1="30" x2="88" y2="76"/>
          <line x1="160" y1="30" x2="232" y2="76"/>
          <line x1="160" y1="30" x2="112" y2="128"/>
          <line x1="160" y1="30" x2="208" y2="128"/>
          <line x1="88" y1="76" x2="232" y2="76"/>
          <line x1="88" y1="76" x2="208" y2="128"/>
          <line x1="232" y1="76" x2="112" y2="128"/>
          <line x1="112" y1="128" x2="208" y2="128"/>
        </g>
        <line x1="88" y1="76" x2="112" y2="128" stroke="var(--primary)" stroke-width="2.5"/>
        <line x1="232" y1="76" x2="208" y2="128" stroke="var(--primary)" stroke-width="2.5"/>
        <circle cx="160" cy="30" r="8" fill="var(--primary)"/>
        <circle cx="88" cy="76" r="7" fill="var(--primary)"/>
        <circle cx="232" cy="76" r="7" fill="var(--primary)"/>
        <circle cx="112" cy="128" r="7" fill="var(--data-2)"/>
        <circle cx="208" cy="128" r="7" fill="var(--data-2)"/>
        <text x="248" y="34" font-size="10" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">結合と集中</text>
      ` + svgEnd;
    }
    if (v === `power`) {
      return svgStart + gridBg + `
        <rect x="42" y="24" width="22" height="104" fill="var(--primary)"/>
        <rect x="70" y="68" width="22" height="60" fill="var(--primary)"/>
        <rect x="98" y="92" width="22" height="36" fill="var(--primary-container)"/>
        <rect x="126" y="106" width="22" height="22" fill="var(--primary-container)"/>
        <rect x="154" y="114" width="22" height="14" fill="var(--surface-container-high)"/>
        <rect x="182" y="118" width="22" height="10" fill="var(--surface-container-high)"/>
        <rect x="210" y="120" width="22" height="8" fill="var(--surface-container-high)"/>
        <rect x="238" y="122" width="22" height="6" fill="var(--surface-container-high)"/>
        <path d="M 52 20 Q 95 96 272 122" stroke="var(--data-2)" stroke-width="2" fill="none" stroke-dasharray="4 2"/>
        <text x="150" y="42" font-size="10" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">少数の巨大要素</text>
        <text x="175" y="102" font-size="10" fill="var(--on-surface-variant)" font-family="var(--font-label)">長い尾（ロングテール）</text>
      ` + svgEnd;
    }
    if (v === `loop`) {
      return svgStart + `
        <rect x="40" y="48" width="96" height="44" rx="4" fill="var(--primary-container)" stroke="var(--primary)" stroke-width="1.5"/>
        <rect x="184" y="48" width="96" height="44" rx="4" fill="var(--surface-container-low)" stroke="var(--outline)" stroke-width="1.5"/>
        <path d="M 136 58 Q 160 32 184 58" stroke="var(--primary)" stroke-width="2.2" fill="none"/>
        <polygon points="184,58 176,55 180,50" fill="var(--primary)"/>
        <path d="M 184 84 Q 160 112 136 84" stroke="var(--error)" stroke-width="2.2" fill="none"/>
        <polygon points="136,84 144,87 140,92" fill="var(--error)"/>
        <text x="88" y="74" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--on-primary-container)" font-family="var(--font-label)">入力・設計</text>
        <text x="232" y="74" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--on-surface)" font-family="var(--font-label)">出力・反応</text>
        <text x="160" y="26" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">強化・駆動</text>
        <text x="160" y="128" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--error)" font-family="var(--font-label)">逆流・フィードバック</text>
      ` + svgEnd;
    }
    if (v === `asym`) {
      return svgStart + `
        <rect x="34" y="34" width="66" height="30" fill="var(--primary)" rx="2"/>
        <rect x="34" y="88" width="246" height="30" fill="var(--primary-container)" stroke="var(--primary)" stroke-width="1.5" rx="2"/>
        <text x="67" y="53" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--on-primary)" font-family="var(--font-label)">小コスト側</text>
        <text x="157" y="107" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--on-primary-container)" font-family="var(--font-label)">桁違いの負荷・非対称側（生成 vs 検証／悪用 vs 修復）</text>
        <text x="114" y="53" font-size="10" fill="var(--on-surface-variant)" font-family="var(--font-label)">1×（容易・高速）</text>
      ` + svgEnd;
    }
    if (v === `scurve`) {
      return svgStart + gridBg + `
        <path d="M 32 122 C 110 122 135 28 288 26" stroke="var(--primary)" stroke-width="3" fill="none"/>
        <line x1="156" y1="22" x2="156" y2="128" stroke="var(--data-2)" stroke-dasharray="3 3"/>
        <circle cx="156" cy="74" r="4.5" fill="var(--data-2)"/>
        <circle cx="288" cy="26" r="4.5" fill="var(--primary)"/>
        <text x="164" y="72" font-size="10" font-weight="600" fill="var(--data-2)" font-family="var(--font-label)">急成長・普及期</text>
        <text x="230" y="42" font-size="10" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">飽和到達</text>
      ` + svgEnd;
    }
    if (v === `boundary`) {
      return svgStart + `
        <rect x="26" y="20" width="268" height="114" fill="var(--surface-container-low)" stroke="var(--outline-variant)"/>
        <path d="M 30 76 L 68 44 L 98 92 L 136 32 L 168 104 L 204 48 L 238 96 L 288 38" stroke="var(--primary)" stroke-width="2.5" fill="none"/>
        <circle cx="136" cy="32" r="4" fill="var(--primary)"/>
        <circle cx="168" cy="104" r="4" fill="var(--error)"/>
        <text x="42" y="34" font-size="10" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">得意・到達可能域</text>
        <text x="176" y="122" font-size="10" font-weight="600" fill="var(--error)" font-family="var(--font-label)">困難・不完全・境界外</text>
      ` + svgEnd;
    }
    if (v === `stairs`) {
      return svgStart + gridBg + `
        <path d="M 32 120 L 104 120 L 104 90 L 178 90 L 178 52 L 246 52 L 246 24 L 292 24" stroke="var(--primary)" stroke-width="3" fill="none"/>
        <circle cx="178" cy="52" r="4.5" fill="var(--data-2)"/>
        <text x="184" y="46" font-size="10" font-weight="600" fill="var(--data-2)" font-family="var(--font-label)">非連続ジャンプ・相転移</text>
        <text x="44" y="110" font-size="10" fill="var(--on-surface-variant)" font-family="var(--font-label)">停滞期</text>
      ` + svgEnd;
    }
    if (v === `matrix`) {
      return svgStart + `
        <rect x="44" y="20" width="112" height="54" fill="var(--primary-container)" stroke="var(--primary)"/>
        <rect x="160" y="20" width="112" height="54" fill="var(--surface-container-low)" stroke="var(--outline-variant)"/>
        <rect x="44" y="78" width="112" height="54" fill="var(--surface-container-low)" stroke="var(--outline-variant)"/>
        <rect x="160" y="78" width="112" height="54" fill="var(--surface-blue-tint)" stroke="var(--primary)"/>
        <text x="100" y="51" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--on-primary-container)" font-family="var(--font-label)">基準整合・有効</text>
        <text x="216" y="51" text-anchor="middle" font-size="10" fill="var(--on-surface-variant)" font-family="var(--font-label)">局所最適・逆転</text>
        <text x="100" y="109" text-anchor="middle" font-size="10" fill="var(--on-surface-variant)" font-family="var(--font-label)">トレードオフ</text>
        <text x="216" y="109" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">直交・対比軸</text>
      ` + svgEnd;
    }
    // stack (swiss cheese / layers)
    return svgStart + `
      <rect x="44" y="24" width="232" height="26" fill="var(--primary-container)" stroke="var(--primary)" rx="2"/>
      <rect x="44" y="58" width="232" height="26" fill="var(--surface-blue-tint)" stroke="var(--primary)" rx="2"/>
      <rect x="44" y="92" width="232" height="26" fill="var(--surface-container-low)" stroke="var(--outline)" rx="2"/>
      <circle cx="110" cy="37" r="5" fill="var(--background)" stroke="var(--error)" stroke-width="1.5"/>
      <circle cx="195" cy="71" r="5" fill="var(--background)" stroke="var(--error)" stroke-width="1.5"/>
      <circle cx="145" cy="105" r="5" fill="var(--background)" stroke="var(--error)" stroke-width="1.5"/>
      <text x="160" y="41" text-anchor="middle" font-size="10" font-weight="600" fill="var(--on-primary-container)" font-family="var(--font-label)">層1：表層・制約</text>
      <text x="115" y="75" text-anchor="middle" font-size="10" font-weight="600" fill="var(--primary)" font-family="var(--font-label)">層2：抽象・防壁</text>
      <text x="215" y="109" text-anchor="middle" font-size="10" fill="var(--on-surface)" font-family="var(--font-label)">層3：下層・監視</text>
    ` + svgEnd;
  }

  global.GlossaryDiagrams = { vizBadgeName, renderDiagramSVG };
})(window);
