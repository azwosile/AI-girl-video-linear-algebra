// 期末分专题精讲 1 · 第 2 段 s2：多项式空间微分算子（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_ask', 'ds_think', 'ds_proud',
    'gpt_point', 'gpt_cross', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 1 · 线性变换与相似',
    title: '1.2 多项式微分算子',
    hi: 3,
    en: 'DIFFERENTIAL OPERATORS ON P_n',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C08: 0.25, C17: 0.25, C23: 0.25 },
    post: { C02: 0.25, C07: 0.25, G04: 0.25, G05: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, TL, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', s('D01'), 0.25);
  TL.sfx('ding', s('C02'), 0.28);
  TL.sfx('swoosh_in', s('C03'), 0.3);
  TL.sfx('crack', s('G02'), 0.3);
  TL.sfx('click', s('C05'), 0.25);
  TL.sfx('ding_hi', s('C07'), 0.3);
  TL.sfx('swoosh_in', s('C08'), 0.3);
  TL.sfx('sting', s('G03'), 0.32);
  TL.sfx('pop', s('C10'), 0.26);
  TL.sfx('ding', s('C13'), 0.28);
  TL.sfx('ding_hi', s('C16'), 0.32);
  TL.sfx('sparkle', s('G04'), 0.28);
  TL.sfx('swoosh_in', s('C17'), 0.3);
  TL.sfx('click', s('C21'), 0.25);
  TL.sfx('ding_hi', s('G05'), 0.32);
  TL.sfx('bell_soft', s('C23'), 0.3);
  TL.sfx('shimmer', L('D04').e + 0.1, 0.35);

  // ── 开场：多项式翻译成列向量 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C03') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 130, 800, 120, a * gin(s('C01') + 0.3), C.peri);
    ctag('多项式微分算子的破壁心法：基下坐标翻译！', DX, DY - 130, { px: 30, a: a * gin(s('C01') + 0.3), color: C.peri, font: F.serif });
    const gT = a * gin(s('C02'));
    if (gT > 0) {
      B.xcard('p(x) = a₀ + a₁x + a₂x²', DX - 210, DY + 65, 340, 96, gT, C.i, 26);
      B.xcard('→  坐标向量 (a₀, a₁, a₂)ᵀ', DX + 210, DY + 65, 350, 96, gT, OK, 26);
    }
  }

  // ── 题 1：2015A Q6（p - p' on P3）──
  function shotQ1() {
    const a = B.win(s('C03') - 0.1, s('C08') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.25, s('C04') + 0.45));
    B.examCard('2015A 期末 · Q6 · 10 分', 'P₃ 上微分算子 p − p′', [
      '设 P₃（基 {1, x, x²}）上算子 L(p) = p(x) − p′(x)',
      '!求：ker(L) 与值域 Im(L)',
      '?排雷：常数项在 ker(L) 里吗？',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('2015A Q6：p − p′ 满秩可逆（对比纯求导 D）', wA);

    const gTrap = wA * (1 - gin(s('C05') - 0.2));
    if (gTrap > 0) {
      B.card(DX, DY - 190, 770, 108, gTrap, C.free);
      ctag('D(1) = 0 在核里；但这里 L(1) = 1 − 0 = 1 ≠ 0！', DX, DY - 190, { px: 28, a: gTrap, color: C.free, font: F.serif });
    }

    B.card(DX, DY - 20, 810, 155, wA * gin(s('C04')), C.i);
    texAt('q1_mat', DX, DY - 20, 20, { alpha: wA * gin(s('C04')), reveal: rv(s('C05'), 1.3) });

    const gAns = wA * gin(s('C07'));
    if (gAns > 0) {
      B.answer('q1_ans', DX, DY + 185, 25, gAns, { w: 790, h: 105, col: OK });
      ctag('对角全 1 上三角满秩 ⇒ L 是 P₃ 上的双射可逆算子 ✓', DX, DY + 275, { px: 24, a: gAns, color: OK, font: F.serif });
    }
  }

  // ── 题 2：2025 Q6（P₄ 维数排雷 + S 子空间 + L(S)）──
  function shotQ2() {
    const a = B.win(s('C08') - 0.1, s('C17') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C10') - 0.25, s('C10') + 0.45));
    B.examCard('2025 期末 · Q6 · 12 分', 'P₄ 子空间与 L(p) = p″ + p′', [
      'S = { p ∈ P₄ | p(0) = 0 }，L(p) = p″ + p′',
      '!排雷：Leon P₄ 维数是 4（非最高 4 次 5 维！）',
      '?(1) 证 S 是子空间；(2) 求 ker(L) 与 L(S)',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C10') - 0.1, s('C10') + 0.4)); if (wA <= 0) return;
    B.qhead('2025 Q6：三闸门证子空间 + 4 维坐标 + L(S) 满三维', wA);

    // 阶段 1：第一问子空间与第二问核 (C10-C13)
    const g1 = wA * (1 - gin(s('C14') - 0.2));
    if (g1 > 0) {
      B.card(DX, DY - 245, 790, 96, g1, C.i);
      ctag('(1) 0(0)=0 ⇒ 0∈S； (p+q)(0)=0 且 (αp)(0)=0 ⇒ 封闭 ✓', DX, DY - 245, { px: 24, a: g1, color: C.i, font: F.serif });
      B.card(DX, DY - 105, 790, 95, g1 * gin(s('C11')), C.peri);
      texAt('q2_lp', DX, DY - 105, 28, { alpha: g1 * gin(s('C12')), reveal: rv(s('C12'), 1.2) });
      B.card(DX, DY + 95, 810, 175, g1 * gin(s('C12')), OK);
      texAt('q2_mat', DX, DY + 95, 24, { alpha: g1 * gin(s('C12')), reveal: rv(s('C13'), 1.3) });
    }

    // 阶段 2：L(S) 与 s1 对比 (C14-G04)
    const g2 = wA * gin(s('C14') - 0.2);
    if (g2 > 0) {
      ctag('S 的基 {x, x², x³} 送进 L → {1, x, x²} 下坐标矩阵：', DX, DY - 225, { px: 25, a: g2, color: C.i, font: F.serif });
      B.mat(DX, DY - 85, [[1, 2, 0], [0, 2, 6], [0, 0, 3]], {
        px: 34, a: g2 * gin(s('C15')),
        cell: (i, j) => ({ col: i === j ? OK : C.ink }),
      });
      ctag('上三角 det = 1 × 2 × 3 = 6 ≠ 0（三列无关！）', DX, DY + 55, { px: 26, a: g2 * gin(s('C15')), color: OK, font: F.serif });
      B.answer('q2_ls', DX, DY + 165, 24, g2 * gin(s('C16')), { w: 810, h: 105, col: OK });
      ctag('对比 1.1：S 切掉的常数项正是 ker(L)，无核混入故 L(S) 满 3 维！', DX, DY + 260, { px: 23, a: g2 * gin(s('G04')), color: C.gpt, font: F.serif });
    }
  }

  // ── 题 3：2023A Q6（x p'(x) 与非标准基矩阵）──
  function shotQ3() {
    const a = B.win(s('C17') - 0.1, s('C23') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C19') - 0.25, s('C19') + 0.45));
    B.examCard('2023A 期末 · Q6 · 12 分', 'P₃ 算子 xp′(x) 与换基矩阵', [
      'P₃ 上算子 L(p) = x·p′(x)，基 F = [1, x, 1 + x²]',
      '?(1) 证明 L 是线性算子',
      '!(2) 求 L 关于基 F 的矩阵表示 A',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C19') - 0.1, s('C19') + 0.4)); if (wA <= 0) return;
    B.qhead('2023A Q6：求导线性性 + 按列凑 F 组合 + S⁻¹MS 双验', wA);

    B.card(DX, DY - 275, 790, 76, wA * gin(s('C19')), C.i);
    texAt('q3_lin', DX, DY - 275, 26, { alpha: wA * gin(s('C19')) });

    const gCols = wA * gin(s('C20')) * (1 - gin(s('G05') - 0.2));
    if (gCols > 0) {
      [
        ['L(1) = 0', '→ (0, 0, 0)ᵀ', C.inkMid, s('C20')],
        ['L(x) = x', '→ (0, 1, 0)ᵀ', C.i, s('C20') + 2.0],
        ['L(1+x²) = 2x² = −2(1) + 2(1+x²)', '→ (−2, 0, 2)ᵀ', C.peri, s('C21')],
      ].forEach(([l1, l2, col, t0], i) => {
        const ga = gCols * gin(t0);
        B.card(DX, DY - 135 + i * 95, 790, 78, ga, col);
        ctag(`${l1}    ${l2}`, DX, DY - 135 + i * 95, { px: 25, a: ga, color: col, font: F.serif });
      });
    }

    const gCD = wA * gin(s('G05') - 0.2);
    if (gCD > 0) {
      B.cd(DX, DY - 35, 430, 210, gCD, {
        cw: 205, ch: 76,
        corners: {
          tl: { text: '标准基 E', col: C.i, at: s('G05') },
          tr: { text: '标准基 E', col: C.i, at: s('G05') },
          bl: { text: '新基 F', col: C.peri, at: s('G05') },
          br: { text: '新基 F', col: C.peri, at: s('G05') },
        },
        arrows: [
          { f: 'tl', t: 'tr', label: 'M = diag(0,1,2)', col: C.i, at: s('G05') },
          { f: 'bl', t: 'br', label: 'A = S⁻¹MS', col: C.peri, side: 1, at: s('G05') + 1.0 },
          { f: 'bl', t: 'tl', label: 'S', col: OK, at: s('G05') },
          { f: 'tr', t: 'br', label: 'S⁻¹', col: OK, side: 1, at: s('G05') + 1.0 },
        ],
      });
    }

    const gMat = wA * gin(s('C22'));
    if (gMat > 0) {
      B.answer('q3_mat', DX, DY + 215, 23, gMat, { w: 810, h: 120, col: OK });
    }
  }

  // ── 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C23') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('1.2 多项式微分算子 · 三步走套路卡', a, C.peri);
    [
      '① 先查 Leon 维数：Pₙ 是次数 < n（维数 n，非 n+1！）',
      '② 基向量逐一求导 → 翻译成系数列矩阵，求核靠齐次方程',
      '③ 求像靠基像张成与秩（切勿凭直觉猜 L(S) 满维）',
      '④ 换基算子用秩–零化度与 tr / det 不变量一秒闭环验算',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 810, 74, a * gin(s('C23') + i * 0.45), i === 0 ? C.free : (i % 2 === 1 ? C.i : OK), 23);
    });
    ctag('下一段 1.3：标准矩阵与任意两基下的矩阵 M = B⁻¹[L(uⱼ)] →', DX, DY + 235, { px: 27, a: a * gin(s('D04')), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotOutro(); });
  }
  return { TL, draw };
}
