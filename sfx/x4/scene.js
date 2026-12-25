// 特别篇 · 期末速成 x4：特征值、对角化与矩阵高次幂（100% 纯 Canvas 2D，零 WebGL，零版权扫描图依赖）：
// 2022A Q6（X⁻¹=X 对合对角化 + D¹⁰⁰ 滚轮算 A¹⁰⁰ + k=1 秒检）→ 2018A Q6（重根对角化 + φ(λ) 直代纠偏民间错答 58953→56847）
// → 2018B Q3（分块一眼出 -1,-2,0 + 3 秒算 det(A²+3I)=84 + 奇次 A²⁰¹⁹）→ 套路卡 ⑦⑧。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_think', 'ds_happy', 'ds_proud', 'gpt_cross'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '特别篇 · 期末速成',
    title: '四 · 特征值与高次幂',
    hi: 3,
    en: 'EIGENVALUES & POWERS',
    titleEnd: () => B.L('C03').s,
    pre: { C03: 0.3, C09: 0.3, C16: 0.3, C23: 0.3 },
    post: { C02: 0.3, C08: 0.35, G01: 0.35, C22: 0.35 },
  });
  const { L, cue, TL, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', s('C03'), 0.28); TL.sfx('click', s('C04'), 0.25); TL.sfx('ding', s('C06'), 0.28); TL.sfx('whoosh', s('C07'), 0.28); TL.sfx('ding_hi', s('C08'), 0.3);
  TL.sfx('pop', s('C09'), 0.28); TL.sfx('click', s('C11'), 0.25); TL.sfx('pluck', s('D01'), 0.26); TL.sfx('ding', s('C13'), 0.28);
  TL.sfx('ding_hi', s('C15'), 0.3); TL.sfx('impact', s('G01'), 0.32);
  TL.sfx('pop', s('C16'), 0.28); TL.sfx('click', s('C18'), 0.25); TL.sfx('crack', s('G02'), 0.32); TL.sfx('ding_hi', s('C22'), 0.32);
  TL.sfx('bell_soft', s('C23'), 0.3); TL.sfx('bell_soft', s('C24'), 0.3); TL.sfx('shimmer', L('D03').e + 0.15, 0.36);

  // ── 题 1：2022A Q6（XDX⁻¹ 与 A¹⁰⁰）──
  function shotQ1() {
    const a = B.win(s('C03') - 0.2, s('C09') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.3, s('C04') + 0.4));
    B.examCard('2022A 期末 · Q6 · 12 分', '二阶对角化与 A¹⁰⁰', [
      'A = [[5, 6], [−2, −2]]',
      '!(a) 对角化 A = X D X⁻¹；  (b) 计算 A¹⁰⁰',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('2022A Q6：迹与行列式秒出 λ=2, 1 + 惊喜 X⁻¹ = X！', wA);

    ctag('tr(A) = 3，det(A) = 2  ⇒  λ₁ = 2, λ₂ = 1', DX, DY - 295, { px: 28, a: wA, color: OK, font: F.serif });
    B.card(DX, DY - 155, 810, 145, wA * gin(s('C06')), C.peri);
    texAt('q1_diag', DX, DY - 155, 26, { alpha: wA * gin(s('C06')), reveal: rv(s('C06'), 1.3) });

    // D^k 滚轮动画 (k: 1 -> 100)
    const gPow = wA * gin(s('C07'));
    if (gPow > 0) {
      const kCur = Math.round(lerp(1, 100, smoother(prog(B.t, s('C07'), s('C07') + 1.8))));
      ctag(`X  ·  diag( 2^${kCur}, 1 )  ·  X⁻¹`, DX, DY - 15, { px: 34, a: gPow, color: C.i, font: F.serif });
      B.card(DX, DY + 135, 810, 155, gPow * gin(s('C08')), OK);
      texAt('q1_pow', DX, DY + 135, 24, { alpha: gPow * gin(s('C08')) });
      ctag('代 k = 1 考场秒检 → 还原 [[5, 6], [−2, −2]] = A ✓', DX, DY + 250, { px: 25, a: gPow * gin(s('C08') + 1.2), color: OK, font: F.serif });
    }
  }

  // ── 题 2：2018A Q6（重特征值对角化 + φ(A) 纠偏民间答案 58953 → 56847）──
  function shotQ2() {
    const a = B.win(s('C09') - 0.2, s('C16') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C10') - 0.3, s('C10') + 0.4));
    B.examCard('2018A 期末 · Q6 · 15 分', '重根对角化与矩阵多项式', [
      'A = [[5, −4, 4], [12, −11, 12], [4, −4, 5]]',
      '?(1) 对角化 A； !(2) 求 A¹⁰ + A⁷ + 5A 的全部特征值',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C10') - 0.1, s('C10') + 0.4)); if (wA <= 0) return;
    B.qhead('2018A Q6：行变换提 (1−λ) + φ(λ) 直代 + 民间答案勘误！', wA);

    B.card(DX, DY - 255, 800, 96, wA * gin(s('C11')), C.i);
    texAt('q2_eig', DX, DY - 255, 28, { alpha: wA * gin(s('C11')) });

    const gD = wA * gin(s('C12')) * (1 - gin(s('C14') - 0.2));
    if (gD > 0) {
      ctag('查几何重数：rank(A − I) = 1 ⇒ dim N(A − I) = 2 ✓ 可对角化！', DX, DY - 135, { px: 26, a: gD, color: OK, font: F.serif });
      B.card(DX, DY + 45, 790, 175, gD * gin(s('C13')), C.peri);
      texAt('q2_diag', DX, DY + 45, 27, { alpha: gD * gin(s('C13')) });
    }

    const gPhi = wA * gin(s('C14') - 0.2);
    if (gPhi > 0) {
      B.card(DX, DY - 75, 810, 145, gPhi, OK);
      ctag('λ = 1（二重）→ φ(1) = 1 + 1 + 5 = 7, 7', DX, DY - 115, { px: 28, a: gPhi * gin(s('C15')), color: OK, font: F.serif });
      texAt('q2_phi', DX, DY - 42, 24, { alpha: gPhi * gin(s('C15')), reveal: rv(s('C15'), 1.3) });

      const gErr = gPhi * gin(s('G01'));
      if (gErr > 0) {
        B.card(DX, DY + 145, 810, 130, gErr, C.free);
        ctag('重点排雷：网上“兼听为明”手写答案 p.8 错算成 58953 ✗', DX, DY + 112, { px: 26, a: gErr, color: C.free, font: F.serif });
        ctag('SymPy 实测正解：59049 − 2187 − 15 = 56847 ✓', DX, DY + 168, { px: 28, a: gErr, color: OK, font: F.serif });
      }
    }
  }

  // ── 题 3：2018B Q3（分块 + 3 秒算 det(A²+3I) + A²⁰¹⁹）──
  function shotQ3() {
    const a = B.win(s('C16') - 0.2, s('C23') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C18') - 0.3, s('C18') + 0.4));
    B.examCard('2018B 期末 · Q3 · 15 分', '多项式行列式与奇次高次幂', [
      'A = [[0, −1, 1], [2, −3, 0], [0, 0, 0]]',
      '?(1) 特征值与特征空间； !(2) det(A²+3I) 与 A²⁰¹⁹',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C18') - 0.1, s('C18') + 0.4)); if (wA <= 0) return;
    B.qhead('2018B Q3：分块一眼出 −1, −2, 0 · 3 秒秒杀 det(A²+3I)', wA);

    ctag('特征值：λ₁ = −1, λ₂ = −2, λ₃ = 0（三个互异 → 必可对角化）', DX, DY - 285, { px: 26, a: wA, color: OK, font: F.serif });

    const gDet = wA * gin(s('G02')) * (1 - gin(s('C20') - 0.2));
    if (gDet > 0) {
      B.card(DX, DY - 55, 810, 145, gDet, C.peri);
      ctag('绝不硬算 A²！行列式 = 全部特征值乘积：', DX, DY - 95, { px: 26, a: gDet, color: C.peri, font: F.serif });
      texAt('q3_det', DX, DY - 25, 25, { alpha: gDet });
      B.burst(DX, DY - 25, s('G02') + 0.25, C.peri);
    }

    const gPow = wA * gin(s('C20') - 0.2);
    if (gPow > 0) {
      ctag('2019 为奇数 ⇒ D²⁰¹⁹ = diag(−1, −2²⁰¹⁹, 0)（第三列自动归零！）', DX, DY - 155, { px: 25, a: gPow, color: C.i, font: F.serif });
      B.card(DX, DY + 55, 810, 195, gPow * gin(s('C22')), OK);
      texAt('q3_pow', DX, DY + 55, 24, { alpha: gPow * gin(s('C22')) });
      ctag('代 k = 1 秒验 → 精确还原原矩阵 A ✓', DX, DY + 215, { px: 26, a: gPow * gin(s('C22') + 1.2), color: OK, font: F.serif });
    }
  }

  // ── 套路卡 ⑦⑧ ──
  function shotOutro() {
    const a = B.win(s('C23') - 0.2, 1e9); if (a <= 0) return;
    B.card(DX, DY - 140, 810, 165, a, C.peri);
    ctag('套路卡 ⑦ · 特征多项式与重根审查', DX, DY - 190, { px: 28, a, color: C.peri, font: F.serif });
    ctag('行变换先提公因式防算错；立刻双验 Σλ = tr(A) 且 Πλ = det(A)', DX, DY - 125, { px: 25, a, color: C.ink });
    ctag('遇到 k 重根必须查 n − rank(A − λI) = k 才可对角化！', DX, DY - 80, { px: 24, a, color: C.free });

    const g2 = a * gin(s('C24'));
    B.card(DX, DY + 85, 810, 165, g2, OK);
    ctag('套路卡 ⑧ · 矩阵多项式与高次幂秒杀', DX, DY + 35, { px: 28, a: g2, color: OK, font: F.serif });
    ctag('φ(A) 特征值直代 φ(λ)，det(φ(A)) = Π φ(λᵢ)（绝不硬乘矩阵！）', DX, DY + 95, { px: 25, a: g2, color: C.ink, font: F.serif });
    ctag('Aᵏ = XDᵏX⁻¹ 算完务必代 k = 1 还原原矩阵 A 验算！', DX, DY + 142, { px: 25, a: g2, color: C.peri });
  }

  function draw(t) {
    B.frame(t, () => { shotQ1(); shotQ2(); shotQ3(); shotOutro(); });
  }
  return { TL, draw };
}
