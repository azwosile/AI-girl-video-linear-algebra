// 期末分专题精讲 2 · 第 4 段 s4：完整 A = QR 分解精讲（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_ask', 'ds_think', 'ds_proud',
    'gpt_cross', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 2 · 正交性与 QR 分解',
    title: '2.4 完整 A = QR 分解',
    hi: 3,
    en: 'QR FACTORIZATION',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C08: 0.25, C13: 0.25, C17: 0.25, C18: 0.2 },
    post: { C02: 0.25, C07: 0.25, C12: 0.25, C16: 0.25, C17: 0.25 },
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
  TL.sfx('swoosh_in', s('C03'), 0.3);
  TL.sfx('click', s('C05'), 0.25);
  TL.sfx('ding_hi', s('C07'), 0.32);
  TL.sfx('swoosh_in', s('C08'), 0.3);
  TL.sfx('sting', s('G01'), 0.32);
  TL.sfx('click', s('C10'), 0.25);
  TL.sfx('ding_hi', s('C12'), 0.32);
  TL.sfx('swoosh_in', s('C13'), 0.3);
  TL.sfx('sparkle', s('G02'), 0.3);
  TL.sfx('ding_hi', s('C16'), 0.32);
  TL.sfx('whoosh', s('C17'), 0.28);
  TL.sfx('bell_soft', s('C18'), 0.3);
  TL.sfx('shimmer', L('D03').e + 0.1, 0.35);

  // ── 开场：QR 结构密码 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C03') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 105, 810, 125, a * gin(s('C02')), C.peri);
    texAt('q0_qr', DX, DY - 105, 27, { alpha: a * gin(s('C02')) });
    B.xcard('对角元 rⱼⱼ = 残余长度 > 0   ·   右上角 rᵢⱼ = qᵢᵀaⱼ（投影系数）', DX, DY + 75, 810, 88, a * gin(s('C02')), OK, 24);
  }

  // ── 题 1：2022A Q4（12 分）──
  function shotQ1() {
    const a = B.win(s('C03') - 0.1, s('C08') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.25, s('C04') + 0.45));
    B.examCard('2022A 期末 · Q4 · 12 分', '完整 3×2 Gram–Schmidt 与 QR', [
      'A = [[2, 1], [1, 1], [2, 1]]',
      '!求 R(A) 标准正交基，并把 A 分解为 Q R',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('2022A Q4：拎公因子 1/9 化整算长 + QR 还原秒验', wA);

    B.xcard('r₁₁ = ‖a₁‖ = 3，r₁₂ = q₁ᵀa₂ = 5/3，w₂ = ⅑(−1, 4, −1)ᵀ ⇒ r₂₂ = √2/3', DX, DY - 200, 810, 80, wA * gin(s('C05')), C.i, 23);
    B.answer('q1_qr', DX, DY + 25, 22, wA * gin(s('C06')), { w: 810, h: 205, col: OK });
    ctag('验证第二列：(5/3)q₁ + (√2/3)q₂ = (1, 1, 1)ᵀ = a₂ ✓', DX, DY + 205, { px: 25, a: wA * gin(s('C07')), color: OK, font: F.serif });
  }

  // ── 题 2：2020A Q3(4)(a)(b)（25 分大题 + 答案勘误）──
  function shotQ2() {
    const a = B.win(s('C08') - 0.1, s('C13') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C09') - 0.25, s('C09') + 0.45));
    B.examCard('2020A 期末 · Q3(4) · 25 分', '4×2 QR 分解与答案符号勘误', [
      '卷面 A = [[1, −2], [2, 0], [2, −4], [−4, 0]]',
      '!(a) 求列空间标准正交基； (b) 求 A = QR',
      '?排雷：官方答案 p.3 第 4 分量 +4/5 与 −4/5 混印！',
    ], a, { dock, col: C.i, pxSide: 20 });

    const wA = a * smooth(prog(B.t, s('C09') - 0.1, s('C09') + 0.4)); if (wA <= 0) return;
    B.qhead('2020A Q3(4)：全整数 R = [[5,−2],[0,4]] · 严守正交符号一致！', wA);

    B.xcard('勘误：按卷面 −4 则 q₁, q₂ 末位皆负 (−4/5, −2/5)；若按 +4 则皆正，绝不可混印！', DX, DY - 210, 820, 78, wA * gin(s('G01')), C.free, 21);
    B.answer('q2_qr', DX, DY + 25, 22, wA * gin(s('C11')), { w: 810, h: 225, col: OK });
    ctag('验算：q₁ᵀq₂ = (−2+2−8+8)/25 = 0，QR = A 严丝合缝 ✓', DX, DY + 210, { px: 24, a: wA * gin(s('C12')), color: OK, font: F.serif });
  }

  // ── 题 3：模2 Q6(4)（特征基矩阵 X 的 QR）──
  function shotQ3() {
    const a = B.win(s('C13') - 0.1, s('C17') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C14') - 0.25, s('C14') + 0.45));
    B.examCard('官方模拟卷(2) · Q6(4)', '特征向量矩阵 X 的 QR 分解', [
      'A = [[1,2,2],[2,1,2],[2,2,1]]（λ = 5, −1, −1）',
      '特征向量矩阵 X = [[1,−1,−1], [1,1,0], [1,0,1]]',
      '!求 X 的 QR 分解（同时得正交对角化 Q！）',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C14') - 0.1, s('C14') + 0.4)); if (wA <= 0) return;
    B.qhead('模2 Q6(4)：不同特征值天生正交 ⇒ r₁₂ = r₁₃ = 0 免算！', wA);

    B.xcard('只需对二重特征值 −1 内部两列做一步 GS：r₂₃ = √2/2，r₃₃ = √6/2', DX, DY - 195, 810, 78, wA * gin(s('G02')), C.gpt, 23);
    B.answer('q3_qr', DX, DY + 25, 20, wA * gin(s('C16')), { w: 820, h: 205, col: OK });
    ctag('同一份 Q 同时满足 X = QR 与 QᵀAQ = diag(5, −1, −1) ✓', DX, DY + 205, { px: 24, a: wA * gin(s('C16')), color: OK, font: F.serif });
  }

  // ── 回看卡 + 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C17') - 0.1, 1e9); if (a <= 0) return;
    const gRec = a * (1 - gin(s('C18') - 0.2));
    if (gRec > 0) {
      B.recapCard('2018A Q7 · 2020A Q3(4)(c)', '第 5 集 s5_xb', [
        '2018A Q7（补全 q₃, r₃ 与 QR 最小二乘）已于第 5 集复习下完整精讲',
        '2020A Q3(4)(c) 最小二乘见期末速成版 x3 及 SF3 第 3 段',
      ], gRec);
    }

    const gCard = a * gin(s('C18') - 0.2);
    if (gCard > 0) {
      B.qhead('2.4 A = QR 分解 · 双红线检验卡', gCard, C.peri);
      [
        '① R 主对角元 rⱼⱼ 必须严格大于 0（它是残余向量长度，绝不能为负！）',
        '② R 是严格上三角：下三角全 0，右上角 rᵢⱼ = qᵢᵀaⱼ',
        '③ Q 各列两两正交且长度为 1（QᵀQ = I）',
        '④ 终极秒验：算 QᵀA 是否逐项等于 R（或 QR 是否还原 A）！',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 180 + i * 95, 810, 74, gCard * gin(s('C18') + i * 0.45), i === 0 ? C.free : (i % 2 === 1 ? C.i : OK), 23);
      });
      ctag('下一段 2.5 压轴：正交矩阵与正交组理论证明全通关 →', DX, DY + 235, { px: 28, a: gCard * gin(s('D03')), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotOutro(); });
  }
  return { TL, draw };
}
