// 期末分专题精讲 6 · 第 2 段 s2：期末中的四基本子空间与 RREF（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_happy', 'gpt_cross', 'gpt_explain', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 6 · 综合、等价与秩证明',
    title: '6.2 四空间与 RREF 反推',
    hi: 3,
    en: 'FOUR SUBSPACES & RREF',
    titleEnd: () => B.L('C02').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C02: 0.25, C06: 0.25, C07: 0.25, C10: 0.25, C13: 0.25 },
    post: { C01: 0.25, C05: 0.25, G02: 0.25, G03: 0.25, C12: 0.25 },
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
  TL.sfx('swoosh_in', s('C02'), 0.3);
  TL.sfx('crack', s('G01'), 0.32);
  TL.sfx('ding_hi', s('C05'), 0.32);
  TL.sfx('swoosh_in', s('C06'), 0.3);
  TL.sfx('ding', s('G02'), 0.28);
  TL.sfx('swoosh_in', s('C07'), 0.3);
  TL.sfx('sparkle', s('C08'), 0.3);
  TL.sfx('ding_hi', s('C09'), 0.32);
  TL.sfx('swoosh_in', s('C10'), 0.3);
  TL.sfx('ding_hi', s('C11'), 0.32);
  TL.sfx('bell_soft', s('C13'), 0.3);
  TL.sfx('shimmer', L('C13').e + 0.1, 0.35);

  // ── 题 1：2021A Q5 & 2019B Q2 双胞胎对比 ──
  function shotQ1() {
    const a = B.win(s('C02') - 0.1, s('C06') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C03') - 0.25, s('C03') + 0.45));
    B.examCard('2021A Q5 · 2019B Q2', '双胞胎同 RREF 强对比！', [
      '2021A：[[1,1,2], [0,1,1], [0,2,2]]',
      '2019B：[[1,1,2], [0,1,1], [1,3,4]]',
      '!一次写出四个基本子空间的基（切忌拿 U 的列当 R(A)！）',
    ], a, { dock, col: C.peri, pxSide: 20 });

    const wA = a * smooth(prog(B.t, s('C03') - 0.1, s('C03') + 0.4)); if (wA <= 0) return;
    B.qhead('双胞胎同 RREF：行/零空间相同，列/左零空间各自回原阵！', wA);

    B.card(DX, DY - 205, 820, 125, wA, C.i);
    texAt('q1_u', DX, DY - 205, 19, { alpha: wA });

    B.xcard('扣分禁区：行变换改变 R(A)！2021A 取 (1,0,0),(1,1,2)；2019B 取 (1,0,1),(1,1,3)', DX, DY - 40, 820, 78, wA * gin(s('G01')), C.free, 20);
    B.answer('q1_diff', DX, DY + 115, 20, wA * gin(s('C05')), { w: 820, h: 108, col: OK });
    ctag('各取左零空间基与各自列空间点积 = 0，双验无误 ✓', DX, DY + 215, { px: 24, a: wA * gin(s('C05')), color: OK, font: F.serif });
  }

  // ── 题 2：2024A Q3(a) ──
  function shotQ2() {
    const a = B.win(s('C06') - 0.1, s('C07') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('G02') - 0.25, s('G02') + 0.45));
    B.examCard('2024A 期末 · Q3(a)', '三基本子空间三秒抄答案', [
      'A = [[2, −3, 1], [1, −2, 1], [1, −3, 2]]',
      '!求 N(A)、R(Aᵀ) 与 R(A) 的基',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('G02') - 0.1, s('G02') + 0.4)); if (wA <= 0) return;
    B.qhead('2024A Q3(a)：主元第 1、2 列 ⇒ 三空间一气呵成', wA);

    B.answer('q2_24', DX, DY - 15, 19, wA, { w: 820, h: 145, col: OK });
    ctag('验证：(1,1,1) 与行空间两基点积皆 0 ✓', DX, DY + 145, { px: 25, a: wA, color: OK, font: F.serif });
  }

  // ── 题 3：2018B Q5（20 分反推 α₄）──
  function shotQ3() {
    const a = B.win(s('C07') - 0.1, s('C10') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C08') - 0.25, s('C08') + 0.45));
    B.examCard('2018B 期末 · Q5 · 20 分', '列关系守恒反推 α₄', [
      'U = [[1,0,0,−1], [0,1,0,1], [0,0,1,−1]]',
      'α₁=(−1,3,2)ᵀ, α₂=(1,1,−1)ᵀ, α₃=(−1,−1,−2)ᵀ',
      '!求 N(A)、反推 α₄、求 L_A 的核与像',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C08') - 0.1, s('C08') + 0.4)); if (wA <= 0) return;
    B.qhead('2018B Q5：初等行变换绝不改变各列之间的线性关系！', wA);

    B.answer('q3_rev', DX, DY - 110, 21, wA, { w: 820, h: 120, col: C.peri });
    B.xcard('N(A) = ker(L_A) = Span{(1, −1, 1, 1)ᵀ}（令自由变量 x₄ = 1）', DX, DY + 55, 810, 78, wA * gin(s('C09')), C.i, 23);
    B.xcard('前三列皆为主元列 ⇒ rank(A) = 3 ⇒ 像空间 Im(L_A) = R(A) = ℝ³ ✓', DX, DY + 160, 810, 78, wA * gin(s('G03')), OK, 23);
  }

  // ── 题 4：模3 Q3（增广 RREF 反推 a₂, a₄, a₅, b）──
  function shotQ4() {
    const a = B.win(s('C10') - 0.1, s('C13') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C11') - 0.25, s('C11') + 0.45));
    B.examCard('官方模拟卷(3) · Q3', '增广 RREF 反推三列与 b', [
      'U_aug 非零行：(1,2,0,3,1 | −2) 与 (0,0,1,2,4 | 5)',
      '主元列 a₁=(1,1,3,4)ᵀ，a₃=(2,−1,1,3)ᵀ',
      '!反推 a₂, a₄, a₅, b 并求四空间与通解',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C11') - 0.1, s('C11') + 0.4)); if (wA <= 0) return;
    B.qhead('模3 Q3：照抄最简形列系数，四列+通解全收割！', wA);

    B.card(DX, DY - 145, 820, 110, wA, C.i);
    texAt('q4_m3', DX, DY - 145, 21, { alpha: wA, reveal: rv(s('C11'), 1.3) });
    B.xcard('a₂=(2,2,6,8)ᵀ · a₄=(7,1,11,18)ᵀ · a₅=(9,−3,7,16)ᵀ · b=(8,−7,−1,7)ᵀ', DX, DY + 5, 820, 76, wA, OK, 21);
    B.xcard('通解：特解 (−2, 0, 5, 0, 0)ᵀ + x₂, x₄, x₅ 对应三维零空间基 ✓', DX, DY + 115, 820, 76, wA * gin(s('C12')), C.peri, 22);
  }

  // ── 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C13') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('6.2 四基本子空间与 RREF · 黄金四守则', a, C.peri);
    [
      '① 行变换保三样：行空间 R(Aᵀ)、零空间 N(A)、各列之间的线性依赖关系',
      '② 行变换改两样：列空间 R(A) 与左零空间 N(Aᵀ)（绝不可直接抄 U 的列！）',
      '③ 左零空间 N(Aᵀ) 直接从消出零行的行组合系数读出，与 R(A) 点积验 0',
      '④ 已知 U 与主元列反推其余列与 b：一律按 U 的列系数原样线性组合！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 820, 74, a * gin(s('C13') + i * 0.4), i === 1 ? C.free : (i % 2 === 0 ? C.peri : OK), 22);
    });
  }

  function draw(t) {
    B.frame(t, () => { shotQ1(); shotQ2(); shotQ3(); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
