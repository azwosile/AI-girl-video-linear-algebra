// 期末分专题精讲 3 · 第 4 段 s4：最小二乘解的存在性与唯一性 + SF3 总收束（100% 纯 Canvas 2D，零左栏叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smoother, rgba, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_confused', 'ds_shock', 'ds_proud',
    'gpt_explain', 'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 3 · 最小二乘与数据拟合',
    title: '3.4 存在性、唯一性与收束',
    hi: 4,
    en: 'EXISTENCE, UNIQUENESS & N(A)=N(AᵀA)',
    titleEnd: () => B.L('C02').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C02: 0.25, C04: 0.25, C07: 0.25, C09: 0.25 },
    post: { C03: 0.25, G01: 0.25, G02: 0.25, D03: 0.25 },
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
    c1: s('C01'), c2: s('C02'), d1: s('D01'),
    c3: s('C03'), c3p: cue('C03', '永远存在唯一垂足p'), c3ok: cue('C03', '天然满足'),
    c4: s('C04'), c5: s('C05'), c5f: cue('C05', '左乘A转置'),
    c6: s('C06'), c6x: cue('C06', '乘上一个x转置'), c6n: cue('C06', '长度的平方等于零'),
    g1: s('G01'), g1rk: cue('G01', '永远等于A本身的秩'),
    c7: s('C07'), c7full: cue('C07', '等价于A列满秩'),
    d2: s('D02'), c8: s('C08'), c8p: cue('C08', '同一个投影点p上'),
    g2: s('G02'), g2no: cue('G02', '立刻判错'), g2ok: cue('G02', '立刻判对'),
    c9: s('C09'), c10: s('C10'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', T.c2, 0.32);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('ding_hi', T.c3ok, 0.32);
  TL.sfx('swoosh_in', T.c4, 0.32);
  TL.sfx('pop', T.c5f, 0.28);
  TL.sfx('warp', T.c6x, 0.3);
  TL.sfx('ding_hi', T.c6n, 0.34);
  TL.sfx('bell_soft', T.g1rk, 0.3);
  TL.sfx('swoosh_in', T.c7, 0.32);
  TL.sfx('sparkle', T.c7full, 0.32);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('ding', T.c8p, 0.3);
  TL.sfx('slam', T.g2no, 0.32);
  TL.sfx('ding_hi', T.g2ok, 0.32);
  TL.sfx('shimmer', T.c9, 0.32);
  TL.sfx('sparkle', T.c10, 0.32);
  TL.sfx('ding_hi', T.d3, 0.32);

  // Shot 1: 存在性定理 (2019B Q1(4) & 模3 Q1(7)) + R^m = R(A) ⊕ N(A^T) 直和分解
  function shotExist() {
    const a = B.win(T.c1, T.c4 - 0.15); if (a <= 0) return;
    const gIntro = a * (1 - gin(T.c2 - 0.1));
    if (gIntro > 0) {
      B.qhead('最小二乘理论双核：何时恒有解？何时解唯一？', gIntro, C.peri);
      B.xcard('问题 ①：任意 m×n 矩阵 A，正规方程 AᵀAx = Aᵀb 恒有解吗？', DX, DY - 65, 790, 92, gIntro, C.peri, 23);
      B.xcard('问题 ②：2025 Q7(1) 证明 N(A) = N(AᵀA) → 唯一性充要条件！', DX, DY + 75, 790, 92, gIntro, OK, 23);
    }

    const gQ1 = a * gin(T.c2 - 0.1);
    if (gQ1 > 0) {
      const dock = smoother(prog(B.t, T.c3 - 0.2, T.c3 + 0.6));
      B.examCard('2019B Q1(4) · 模3 Q1(7)', '存在性判断真题', [
        '对任意 m×n 矩阵 A 与向量 b ∈ ℝᵐ，',
        '!正规方程 AᵀAx = Aᵀb 总是有解？',
      ], gQ1, { dock, ySide: 280, col: OK });

      const gp = gQ1 * gin(T.c3);
      if (gp > 0) {
        B.qhead('正交直和分解 ℝᵐ = R(A) ⊕ N(Aᵀ) → 恒有解！', gp, OK);
        // 简洁直和盒子 + 垂直箭
        B.card(DX - 205, DY - 135, 340, 130, gp, C.i);
        ctag('R(A) 列空间', DX - 205, DY - 160, { px: 25, a: gp, color: C.i, font: F.serif });
        ctag('唯一投影 p = Ax̂ ∈ R(A)', DX - 205, DY - 110, { px: 21, a: gp * gin(T.c3p), color: C.ink });

        ctag('⊕⊥', DX, DY - 135, { px: 34, a: gp, color: OK, font: F.serif });

        B.card(DX + 205, DY - 135, 340, 130, gp, C.peri);
        ctag('N(Aᵀ) = R(A)⊥', DX + 205, DY - 160, { px: 25, a: gp, color: C.peri, font: F.serif });
        ctag('误差 r = b − p ⇒ Aᵀr = 0', DX + 205, DY - 110, { px: 21, a: gp * gin(T.c3ok), color: C.ink });

        B.card(DX, DY + 50, 810, 102, gp, OK);
        texAt('exist_pf', DX, DY + 50, 22, { alpha: gp, reveal: rv(T.c3, 2.0) });
        B.stamp(DX, DY + 200, true, gin(T.c3ok, 0.35), gp * gin(T.c3ok), '✓ 恒相容');
      }
    }
  }

  // Shot 2: 2025 Q7(1) & 2021A Q8(b) 证明 N(A) = N(A^T A)
  function shotNullEq() {
    const a = B.win(T.c4 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c5 - 0.2, T.c5 + 0.6));
    B.examCard('2025 Q7(1) · 2021A Q8(b)', '高频证明压轴母题', [
      '设 A 为任意 m×n 实矩阵，',
      '!证明：N(A) = N(AᵀA)（同解）！',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c5);
    if (g1 > 0) {
      B.qhead('集合双向包含四行拿满分 · 核心点睛：左边乘 xᵀ！', g1, C.peri);
      B.card(DX, DY - 215, 420, 74, g1, OK);
      texAt('null_eq', DX, DY - 215, 32, { alpha: g1 });

      B.card(DX, DY - 85, 810, 96, g1, C.i);
      ctag('方向 ① (⊆)：显然', DX - 365, DY - 110, { align: 'left', px: 19, a: g1, color: C.i, font: F.serif });
      texAt('null_fwd', DX, DY - 72, 22, { alpha: g1, reveal: rv(T.c5f, 1.5) });

      const gRev = g1 * gin(T.c6);
      if (gRev > 0) {
        B.card(DX, DY + 60, 810, 118, gRev, OK);
        ctag('方向 ② (⊇)：点睛一招——左乘 xᵀ 造长度平方！', DX - 365, DY + 24, { align: 'left', px: 20, a: gRev, color: OK, font: F.serif });
        texAt('null_rev', DX, DY + 76, 22, { alpha: gRev, reveal: rv(T.c6x, 1.8) });
      }
      B.xcard('黄金推论（秩–零化度）：rank(AᵀA) = n − dim N(AᵀA) = n − dim N(A) = rank(A) ✓', DX, DY + 210, 810, 76, g1 * gin(T.g1rk), C.gpt, 21);
    }
  }

  // Shot 3: 唯一性充要条件 + 无穷多解收敛同一投影 p + 一字之差红线
  function shotUniq() {
    const a = B.win(T.c7 - 0.1, T.c9 - 0.15); if (a <= 0) return;
    B.qhead('唯一性定理：解集 = 特解 + N(A) · 唯一 ⟺ 列满秩！', a, C.peri);
    B.card(DX, DY - 185, 810, 94, a, OK);
    texAt('uniq_iff', DX, DY - 185, 20, { alpha: a, reveal: rv(T.c7, 2.0) });

    // 矮胖矩阵无穷多解收敛同一投影 p 动态示意
    const gEx = a * gin(T.d2 - 0.05);
    if (gEx > 0) {
      B.card(DX, DY - 25, 810, 130, gEx, C.i);
      texAt('nonuniq_ex', DX, DY - 25, 22, { alpha: gEx, reveal: rv(T.c8, 1.8) });

      // 动态箭头：多个 x̂(t) 汇聚到同一个点 p
      const gMap = gEx * gin(T.c8p);
      if (gMap > 0) {
        const py = DY + 95;
        [-220, -90, 40].forEach((dx0, i) => {
          const sx = DX + dx0 - 70;
          B.dot(sx, py, 8, C.peri, gMap);
          arrow(ctx, [sx + 10, py], [DX + 215, py], { color: OK, width: 3, head: 11, alpha: gMap * 0.8 });
        });
        B.dot(DX + 230, py, 11, OK, gMap);
        ctag('无穷多 x̂(t)（差 ∈ N(A)）', DX - 165, py + 30, { px: 20, a: gMap, color: C.peri, font: F.serif });
        ctag('唯一投影 p = Ax̂', DX + 245, py + 30, { px: 21, a: gMap, color: OK, font: F.serif });
      }
    }

    // G02 一字之差双险红线
    const gTrap = a * gin(T.g2);
    if (gTrap > 0) {
      B.xcard('✗ “最小二乘解 x̂ 一定唯一” → 错！（反例 [[1,1],[1,1]]）', DX - 200, DY + 215, 390, 88, gTrap * gin(T.g2no), C.free, 19);
      B.xcard('✓ “投影向量 p = Ax̂ 一定唯一” → 对！（垂足唯一）', DX + 200, DY + 215, 390, 88, gTrap * gin(T.g2ok), OK, 19);
    }
  }

  // Shot 4: SF3 四段总收束 + 预告 SF4
  function shotOutro() {
    const a = B.win(T.c9 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('第三集通关！最小二乘与数据拟合四段作战总图', a, OK);
    [
      '3.1 正规方程：AᵀAx̂ = Aᵀb · 列相关行化简 · 必验 Aᵀr = 0',
      '3.2 数据拟合：第一列全 1 · 盯死 linear vs quadratic',
      '3.3 超级捷径：正交列秒写 x̂ = Aᵀb · QR 回代 Rx̂ = Qᵀb',
      '3.4 存在唯一：恒有解 · N(A)=N(AᵀA) · 唯一 ⟺ 列满秩',
    ].forEach((tx, i) => {
      const tStart = i < 2 ? T.c9 + i * 0.7 : T.c10 + (i - 2) * 0.7;
      B.xcard(tx, DX, DY - 180 + i * 95, 800, 74, a * gin(tStart), i >= 2 ? OK : C.peri, 22);
    });
    ctag('下一集 SF4：11/11 全勤 20 分大头 · 特征值、对角化与矩阵高次幂 →', DX, DY + 240, {
      px: 25, a: a * gin(T.d3), color: C.ds, font: F.serif,
    });
  }

  function draw(t) {
    B.frame(t, () => { shotExist(); shotNullEq(); shotUniq(); shotOutro(); });
  }
  return { TL, draw };
}
