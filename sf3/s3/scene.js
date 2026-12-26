// 期末分专题精讲 3 · 第 3 段 s3：QR 法与标准正交列秒杀技巧（100% 纯 Canvas 2D，零左栏叠字，零版权扫描图依赖）。
import { base, C, F, prog, smoother, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_proud',
    'gpt_cross', 'gpt_point', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 3 · 最小二乘与数据拟合',
    title: '3.3 QR 与正交列秒杀',
    hi: 4,
    en: 'ORTHONORMAL COLUMNS & QR SHORTCUTS',
    titleEnd: () => B.L('C03').s,
    titlePx: 72,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, G03: 0.25, C09: 0.25 },
    post: { C02: 0.25, C05: 0.25, C08: 0.25, G03: 0.25, D02: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'), c2: s('C02'), c2i: cue('C02', 'Q转置Q正好是单位阵'), c2r: cue('C02', '消去R转置'),
    c3: s('C03'), c4: s('C04'), c4ok: cue('C04', '标准正交证毕'),
    d1: s('D01'), g1: s('G01'), g1atb: cue('G01', 'A转置乘b'),
    c5: s('C05'), c5ans: cue('C05', '最小二乘解立刻就是二和负二'),
    c6: s('C06'), g2: s('G02'), g2fix: cue('G02', '只有正四'),
    c7: s('C07'), c7qtb: cue('C07', '五分之十一'),
    c8: s('C08'), c8x2: cue('C08', '零点一五'), c8x1: cue('C08', '零点五'),
    g3: s('G03'),
    c9: s('C09'), d2: s('D02'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pop', T.c2i, 0.28);
  TL.sfx('ding_hi', T.c2r, 0.32);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('ding', T.c4ok, 0.28);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('buzz', T.g1, 0.28);
  TL.sfx('sparkle', T.g1atb, 0.32);
  TL.sfx('ding_hi', T.c5ans, 0.32);
  TL.sfx('swoosh_in', T.c6, 0.32);
  TL.sfx('bell_soft', T.g2fix, 0.3);
  TL.sfx('pop', T.c7qtb, 0.28);
  TL.sfx('ding', T.c8x2, 0.28);
  TL.sfx('ding_hi', T.c8x1, 0.34);
  TL.sfx('swoosh_soft', T.g3, 0.28);
  TL.sfx('shimmer', T.c9, 0.32);
  TL.sfx('ding_hi', T.d2, 0.3);

  // Shot 1: 一行坍缩 (QR)^T(QR)x̂ = (QR)^T b → Rx̂ = Q^T b
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('考场省十分钟捷径：QᵀQ = I 坍缩正规方程！', a, C.peri);
    B.card(DX, DY - 125, 810, 108, a * gin(T.c2), OK);
    texAt('qr_collapse', DX, DY - 125, 22, { alpha: a * gin(T.c2), reveal: rv(T.c2, 2.2) });
    [
      '通道 ①：列已标准正交 (R = I) ⇒ 直接秒写 x̂ = Aᵀb',
      '通道 ②：已算完 A = QR ⇒ 直接上三角回代 Rx̂ = Qᵀb',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY + 50 + i * 105, 800, 82, a * gin(T.c2i + i * 1.4), i === 0 ? OK : C.peri, 23);
    });
  }

  // Shot 2: 2023A Q4 标准正交列直接 x̂ = Aᵀb
  function shot2023() {
    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2023A 期末 · Q4 · 12 分', '标准正交列两秒秒杀最小二乘', [
      'A = [[1/2,−1/2],[1/2,−1/2],[1/2,1/2],[1/2,1/2]],  b = (4,0,0,0)ᵀ',
      '!(a) 证 A 列标准正交；(b) 求最小二乘解。',
    ], a, { dock, ySide: 280, col: OK });

    const g1 = a * gin(T.c4);
    if (g1 > 0) {
      B.qhead('2023A Q4 · AᵀA = I₂ 直接把正规方程压扁成 x̂ = Aᵀb！', g1, OK);
      B.card(DX, DY - 170, 780, 178, g1, C.i);
      texAt('q23_mat', DX, DY - 170, 23, { alpha: g1, reveal: rv(T.c4, 1.8) });

      const gWarn = g1 * B.win(T.d1, T.c5 - 0.1);
      if (gWarn > 0) {
        B.xcard('✗ 禁止绕远路重算 AᵀA！既然 AᵀA = I₂，直接写 x̂ = Aᵀb！', DX, DY + 65, 800, 86, gWarn * gin(T.g1), C.free, 23);
        B.stamp(DX, DY + 190, true, gin(T.g1atb, 0.35), gWarn * gin(T.g1atb), '✓ 坍缩成功');
      }

      const gAns = g1 * gin(T.c5 - 0.1);
      if (gAns > 0) {
        B.card(DX, DY + 65, 800, 130, gAns, OK);
        texAt('q23_ans', DX, DY + 65, 24, { alpha: gAns, reveal: rv(T.c5, 1.8) });
        B.xcard('两秒心算：(1/2)×4 = 2，(−1/2)×4 = −2，残差 (2,−2,0,0)ᵀ 严格正交 ✓', DX, DY + 205, 790, 74, gAns * gin(T.c5ans), OK, 22);
      }
    }
  }

  // Shot 3: 2020A Q3(4)(c) 完整 QR 回代 + 截图手抄勘误
  function shot2020() {
    const a = B.win(T.c6 - 0.1, T.g3 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.g2 - 0.2, T.g2 + 0.6));
    B.examCard('2020A 期末 · Q3(4)(c) · 25 分', '完整 QR 上三角回代 Rx̂ = Qᵀb', [
      '前两问已得 Q (4×2) 与 R = [[5, −2], [0, 4]]',
      '!给定 b = (−1, 1, 1, 2)ᵀ，用 QR 解最小二乘！',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.g2 - 0.1);
    if (g1 > 0) {
      B.qhead('2020A Q3(4)(c) · 零求逆两步：算 Qᵀb → 自下而上回代 R！', g1, C.peri);
      B.card(DX, DY - 185, 810, 175, g1, C.i);
      texAt('q20_qr', DX, DY - 185, 21, { alpha: g1 });

      const gErr = g1 * B.win(T.g2, T.c7 - 0.1);
      if (gErr > 0) {
        B.xcard('资料勘误：网传手补截图左下角错抄成 −4；核对官方答案唯有 +4 才保 Q 正交！', DX, DY + 55, 810, 88, gErr, C.gpt, 21);
      }

      const gSol = g1 * gin(T.c7 - 0.1);
      if (gSol > 0) {
        B.card(DX, DY + 25, 810, 128, gSol, C.peri);
        texAt('q20_qtb', DX, DY + 25, 22, { alpha: gSol, reveal: rv(T.c7qtb, 1.8) });
        const gAns = gSol * gin(T.c8);
        if (gAns > 0) {
          arrow(ctx, [DX, DY + 95], [DX, DY + 135], { color: OK, width: 5, head: 14, alpha: gAns });
          B.answer('q20_ans', DX, DY + 195, 29, gAns, { w: 720, h: 98, col: OK });
          B.burst(DX, DY + 195, T.c8x1, OK, { r1: 200 });
        }
      }
    }
  }

  // Shot 4: 2018A Q7(2) 回看卡（短 refEp 绝不撞栏）
  function shotRecap() {
    const a = B.win(T.g3 - 0.1, T.c9 - 0.15); if (a <= 0) return;
    B.recapCard('2018A · Q7(2) · 15 分', '第 5 集 s5_xb', [
      'Leon 第五章测验 B 第 10 题原题：补齐 q₃ = ½(−1,−1,1,1)ᵀ, r₃ = (−1,3,6)ᵀ',
      '再套 Rx̂ = Qᵀb = (1, 6, 6)ᵀ，秒回代出 x̂ = (7/4, 3/4, 1)ᵀ！',
    ], a);
  }

  // Shot 5: 套路卡收尾
  function shotOutro() {
    const a = B.win(T.c9 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('3.3 QR 与正交列秒杀 · 考场套路卡', a, OK);
    [
      '① 见“列已标准正交”：AᵀA = I 直接秒写 x̂ = Aᵀb，严禁回头算正规方程',
      '② 见“已给或刚算完 A = QR”：直接算 Qᵀb 后自下而上回代 Rx̂ = Qᵀb',
      '③ 数值优势：QR 回代避免平方构造 AᵀA 导致的条件数平方恶化！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 135 + i * 105, 800, 78, a * gin(T.c9 + i * 0.6), i === 0 ? OK : C.peri, 23);
    });
    ctag('下一段 3.4：最小二乘解的存在性与唯一性压轴证明 →', DX, DY + 235, { px: 28, a: a * gin(T.d2), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shot2023(); shot2020(); shotRecap(); shotOutro(); });
  }
  return { TL, draw };
}
