// 期末分专题精讲 2 · 第 2 段 s2：正交补 S⊥ 与四基本子空间（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_explain', 'gpt_point',
    'ds_confused', 'ds_ask', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 2 · 正交性与 QR 分解',
    title: '2.2 正交补与四子空间',
    hi: 3,
    en: 'ORTHOGONAL COMPLEMENTS',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C08: 0.25, C14: 0.25, C17: 0.25, C19: 0.25 },
    post: { D01: 0.25, G02: 0.25, C13: 0.25, C16: 0.25, C18: 0.25 },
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
  TL.sfx('ding', s('C02'), 0.28);
  TL.sfx('sparkle', s('G01'), 0.28);
  TL.sfx('swoosh_in', s('C03'), 0.3);
  TL.sfx('ding_hi', s('C04'), 0.3);
  TL.sfx('click', s('C06'), 0.25);
  TL.sfx('ding_hi', s('C07'), 0.32);
  TL.sfx('swoosh_in', s('C08'), 0.3);
  TL.sfx('impact', s('C11'), 0.3);
  TL.sfx('ding_hi', s('C13'), 0.32);
  TL.sfx('swoosh_in', s('C14'), 0.3);
  TL.sfx('sparkle', s('G03'), 0.3);
  TL.sfx('ding_hi', s('C16'), 0.32);
  TL.sfx('sting', s('C17'), 0.3);
  TL.sfx('crack', s('G04'), 0.3);
  TL.sfx('bell_soft', s('C19'), 0.3);
  TL.sfx('shimmer', L('D03').e + 0.1, 0.35);

  // ── 开场：横排成行铁律 + 四基本子空间正交定理 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C03') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 160, 810, 120, a * gin(s('C02')), C.peri);
    ctag('铁律：求 S⊥ 一律把生成向量横排成行矩阵 A → 解 Ax = 0！', DX, DY - 160, { px: 26, a: a * gin(s('C02')), color: C.peri, font: F.serif });
    const gThm = a * gin(s('G01'));
    if (gThm > 0) {
      B.card(DX, DY + 35, 810, 130, gThm, OK);
      texAt('q0_thm', DX, DY + 35, 22, { alpha: gThm });
      ctag('千万别排成列去求零空间！', DX, DY + 170, { px: 26, a: a * gin(s('D01')), color: C.free, font: F.serif });
    }
  }

  // ── 题组 1：五大填空正交补秒杀 ──
  function shotQ1() {
    const a = B.win(s('C03') - 0.1, s('C08') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.25, s('C04') + 0.45));
    B.examCard('2020–2025 五连刷', '五大填空正交补秒杀', [
      '2020A Q1(1): R(Aᵀ)⊥   ·   2022A Q1(3): Span{(1,−1,1)}⊥',
      '2021A Q1(7) & 2024A Q1(4): 二维平面求 1 维法线',
      '!2025 Q1(5): u=(2,−1,3), v=(4,2,k) 正交求 k 与 S⊥',
    ], a, { dock, col: C.i, pxSide: 20 });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('五大期末填空：横排求零空间（3D 双向量可叉积秒出！）', wA);

    const g1 = wA * (1 - gin(s('C07') - 0.2));
    if (g1 > 0) {
      B.card(DX, DY - 205, 820, 125, g1, C.i);
      texAt('q1_2020', DX, DY - 205, 20, { alpha: g1 });
      [
        ['2022A Q1(3)', 'x₁−x₂+x₃=0 ⇒ {(1,1,0)ᵀ, (−1,0,1)ᵀ}', OK, s('C05')],
        ['2021A Q1(7)', '[(1,0,2),(0,1,−2)]⊥ ⇒ {(−2,2,1)ᵀ}', C.peri, s('C06')],
        ['2024A Q1(4)', '[(0,1,1),(1,1,−1)]⊥ ⇒ {(2,−1,1)ᵀ}', C.peri, s('C06') + 1.5],
      ].forEach(([t1, t2, col, t0], i) => {
        B.xcard(`${t1}：${t2}`, DX, DY - 40 + i * 95, 810, 76, g1 * gin(t0), col, 23);
      });
    }

    const g25 = wA * gin(s('C07') - 0.2);
    if (g25 > 0) {
      B.answer('q1_2025', DX, DY - 65, 23, g25, { w: 810, h: 120, col: OK });
      B.xcard('3D 偷懒法：u × v = (−4, 16, 8)ᵀ ÷ 4 = (−1, 4, 2)ᵀ → 点积双 0 ✓', DX, DY + 110, 800, 84, g25 * gin(s('G02')), C.gpt, 24);
    }
  }

  // ── 题 2：2018B Q4（4D 含参 S^⊥）──
  function shotQ2() {
    const a = B.win(s('C08') - 0.1, s('C14') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C10') - 0.25, s('C10') + 0.45));
    B.examCard('2018B 期末 · Q4 · 10 分', '四维含参子空间与正交补', [
      'α₁=(1,2,−1,0)ᵀ, α₂=(1,1,0,2)ᵀ, α₃=(2,1,1,a)ᵀ',
      '!已知 dim S = 2，求：(1) 参数 a；(2) S⊥ 的一组基',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C10') - 0.1, s('C10') + 0.4)); if (wA <= 0) return;
    B.qhead('2018B Q4：横排成 3×4 一次行化简同时定 a 与 S⊥！', wA);

    B.card(DX, DY - 135, 820, 175, wA, C.i);
    texAt('q2_rref', DX, DY - 135, 22, { alpha: wA, reveal: rv(s('C11'), 1.3) });

    const gAns = wA * gin(s('C12'));
    if (gAns > 0) {
      B.answer('q2_ans', DX, DY + 95, 25, gAns, { w: 810, h: 112, col: OK });
      ctag('4D 维数闭环：dim S + dim S⊥ = 2 + 2 = 4 ✓', DX, DY + 210, { px: 25, a: gAns * gin(s('C13')), color: OK, font: F.serif });
    }
  }

  // ── 题 3：模1 Q4（20 分：S ⊕ S⊥ 直接拼出 R³ 标准正交基）──
  function shotQ3() {
    const a = B.win(s('C14') - 0.1, s('C17') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C15') - 0.25, s('C15') + 0.45));
    B.examCard('官方模拟卷(1) · Q4 · 20 分', 'S 与 S⊥ 拼出 ℝ³ 标准正交基', [
      'a₁=(0,1,1)ᵀ, a₂=(1,0,1)ᵀ, a₃=(1,2,3)ᵀ',
      '!求 dim S、S 与 S⊥ 的基，再构造 ℝ³ 标准正交基',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C15') - 0.1, s('C15') + 0.4)); if (wA <= 0) return;
    B.qhead('模1 Q4：S ⊥ S⊥ ⇒ 第三根直接拿 n/‖n‖ 拼上去免做 GS！', wA);

    B.xcard('2a₁ + a₂ = a₃ ⇒ dim S = 2（取 {a₁, a₂}）； S⊥ = Span{n = (−1, −1, 1)ᵀ}', DX, DY - 205, 810, 80, wA, C.i, 23);
    B.answer('q3_onb', DX, DY + 20, 22, wA * gin(s('C16')), { w: 820, h: 185, col: OK });
    ctag('q₃ 天然正交于 q₁, q₂，直接除 √3 省去一整步！', DX, DY + 195, { px: 25, a: wA * gin(s('G03')), color: C.gpt, font: F.serif });
  }

  // ── 题 4：2018A Q2(3) 原卷排雷 & 2023A Q2 联动 ──
  function shotQ4() {
    const a = B.win(s('C17') - 0.1, s('C19') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('G04') - 0.25, s('G04') + 0.45));
    B.examCard('2018A Q2(3) 原卷排雷', '真题矛盾无解实证', [
      'α₁=(1,−1,1)ᵀ, α₂=(1,t,1)ᵀ, α₃=(t,1,2)ᵀ, β=(4,t²,−4)ᵀ',
      '!问 t 为何值 β 可表出且不唯一，并求 S 与 S⊥',
    ], a, { dock, col: C.free });

    const wA = a * smooth(prog(B.t, s('G04') - 0.1, s('G04') + 0.4)); if (wA <= 0) return;
    B.qhead('2018A Q2(3)：老实代增广阵，不猜题直接写无解结论！', wA);

    B.card(DX, DY - 135, 820, 105, wA, C.free);
    texAt('q4_err', DX, DY - 135, 22, { alpha: wA });
    B.xcard('t = −1 和 t = 2 时 β 首尾分量 4 与 −4 矛盾 ⇒ 无解！S = ℝ³，S⊥ = {0}', DX, DY + 15, 810, 82, wA, C.peri, 23);
    B.recapCard('2023A Q2 正交补联动', '第 1 集 sf1/s1', [
      'S = Span{(1,1,−1)ᵀ, (3,1,0)ᵀ} ⇒ S⊥ = Span{(−1, 3, 2)ᵀ}',
    ], wA * gin(s('C18')), { y: DY + 185, w: 800 });
  }

  // ── 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C19') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('2.2 正交补与四子空间 · 零失误三步法', a, C.peri);
    [
      '① 永远把生成向量横排成行矩阵 A（切忌排成列！）',
      '② 初等行变换化到 RREF，读自由变量写出 S⊥ = N(A)',
      '③ 算完双保险检验：与原向量逐一点积为 0 + dim S + dim S⊥ = n',
      '④ 补满全空间正交基：对 S 与 S⊥ 各自正交化再直接拼接！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 810, 74, a * gin(s('C19') + i * 0.45), i === 0 ? C.free : (i % 2 === 1 ? C.i : OK), 23);
    });
    ctag('下一段 2.3：Gram–Schmidt 构造标准正交基与同济化整提速法 →', DX, DY + 235, { px: 27, a: a * gin(s('D03')), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
