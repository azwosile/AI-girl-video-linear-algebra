// 第 9 章 9.7 数值警告：为什么电脑不直接算 Jordan 形？（承接 Ch7 数值线代与 s6_4 Schur 分解）。
// 分镜：扰动滑块 ε 从 0 推到 10⁻¹⁰ → A_ε 复平面二重根 0 瞬间裂成 ±10⁻⁵（十万倍放大）+ Jordan 块跳变碎裂
//       → 特征向量矩阵 X_ε 两向量近乎重合（cond₂ = 10⁵）vs 三阶 10⁻¹² 放大一亿倍
//       → 秩离散不连续本质 → 正交舒尔分解 A = Q T Qᵀ（两基向量严严实实 90° 垂直、cond₂(Q)=1）+ SVD 稳定性
//       → 理论（Jordan）与数值（Schur/SVD）分工 → 小结与终极复习预告。
import { base, C, F, lerp, prog, smooth, smoother, outCubic, DX, DY, OK, Plane, arrow } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_think', 'ds_shock', 'ds_happy', 'gpt_explain', 'gpt_point'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第九章 · 若尔当标准形',
    title: '9.7 为什么电脑不算若尔当形？',
    hi: 3,
    en: 'NUMERICAL INSTABILITY & SCHUR FORM',
    titleEnd: () => B.L('C02').s,
    titlePx: 74,
    pre: { C01: 0.3, C02: 0.4, C05: 0.4, D02: 0.3, C06: 0.4, C08: 0.4, C09: 0.5, C11: 0.4, G01: 0.5, C13: 0.5 },
    post: { D01: 0.3, C01: 0.5, C04: 0.6, C05: 0.6, C06: 0.6, C07: 0.6, C08: 0.5, C10: 0.5, C11: 0.6, C12: 0.5, G02: 0.5, C13: 0.5 },
    tail: 0.8,
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;

  const T = {
    d1: L('D01').s,
    o: L('C01').s,
    o2: cue('C01', '碰一下就会碎'),
    a0: L('C02').s,
    ae: L('C03').s,
    sp: L('C04').s,
    sp2: cue('C04', '十万倍'),
    jp: L('C05').s,
    jp2: cue('C05', '两个一阶块'),
    d2: L('D02').s,
    xe: L('C06').s,
    xe2: cue('C06', '高达十万'),
    a3: L('C07').s,
    a3b: cue('C07', '一亿倍'),
    rk: L('C08').s,
    sc: L('C09').s,
    sc2: cue('C09', '舒尔分解'),
    sq: L('C10').s,
    sx: L('C11').s,
    sx2: cue('C11', '严严实实垂直'),
    sv: L('C12').s,
    g1: L('G01').s,
    g2: L('G02').s,
    d3: L('D03').s,
    sum: L('C13').s,
    end: L('C14').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pluck', T.d1, 0.28);
  TL.sfx('crack', T.o2, 0.3);
  TL.sfx('pop', T.a0, 0.28);
  TL.sfx('pop', T.ae, 0.28);
  TL.sfx('impact', T.sp2, 0.34);
  TL.sfx('crack', T.jp2, 0.3);
  TL.sfx('pluck', T.d2, 0.28);
  TL.sfx('buzz', T.xe2, 0.25);
  TL.sfx('impact', T.a3b, 0.32);
  TL.sfx('pop', T.rk, 0.26);
  TL.sfx('sting', T.sc2, 0.32);
  TL.sfx('ding', T.sq, 0.3);
  TL.sfx('ding_hi', T.sx2, 0.32);
  TL.sfx('pop', T.sv, 0.28);
  TL.sfx('bell_soft', T.g1, 0.3);
  TL.sfx('pop', T.g2, 0.26);
  TL.sfx('pluck', T.d3, 0.28);
  TL.sfx('shimmer', T.sum, 0.34);
  TL.sfx('shimmer', L('C14').e + 0.2, 0.38);

  // ── A：扰动滑块 ε=0 → 10⁻¹⁰，特征值裂变与结构跳变 ──
  function shotA() {
    const a = B.win(T.d1 - 0.2, T.xe - 0.3); if (a <= 0) return;
    ctag('数值灾难：若尔当标准形不连续，碰一下就碎！', DX, DY - 390, { px: 32, a: a * gin(T.o), color: C.free, font: F.serif });
    const g0 = a * gin(T.a0);
    if (g0 > 0) {
      // 上方公式从 A_0 切换到 A_ε
      texAt('a0', DX, DY - 295, 32, { alpha: g0 * (1 - gin(T.ae - 0.1)) });
      texAt('ae', DX, DY - 295, 32, { alpha: g0 * gin(T.ae - 0.1) });
      // 扰动进度滑块 ε: 0 → 1
      const s = smoother(prog(B.t, T.sp, T.sp2 + 0.4));
      const ySl = DY - 185, xL = DX - 240, xR = DX + 240;
      B.line2([xL, ySl], [xR, ySl], C.inkMid, g0 * 0.7, 5);
      const xK = lerp(xL, xR, s);
      B.dot(xK, ySl, 12, s > 0.05 ? C.free : OK, g0);
      ctag(s > 0.05 ? 'ε = 10⁻¹⁰' : 'ε = 0', xK, ySl - 32, { px: 24, a: g0, color: s > 0.05 ? C.free : OK, font: F.serif });
      // 特征值裂变数轴（0 → ±10⁻⁵）
      const cy = DY - 40;
      B.line2([DX - 320, cy], [DX + 320, cy], C.inkMid, g0 * 0.55, 2.5);
      const dx = 185 * s;
      B.dot(DX - dx, cy, 11, s > 0.05 ? C.free : C.peri, g0);
      B.dot(DX + dx, cy, 11, s > 0.05 ? C.free : C.peri, g0);
      if (s < 0.08) {
        ctag('λ₁ = λ₂ = 0（二重根）', DX, cy + 40, { px: 26, a: g0, color: C.peri, font: F.serif });
      } else {
        ctag('−10⁻⁵', DX - dx, cy + 38, { px: 26, a: g0, color: C.free, font: F.serif });
        ctag('+10⁻⁵', DX + dx, cy + 38, { px: 26, a: g0, color: C.free, font: F.serif });
        ctag('误差放大 100,000 倍！', DX, cy - 38, { px: 28, a: g0 * gin(T.sp2 - 0.3), color: C.free, font: F.serif });
      }
      // 下方 Jordan 块碎裂对比
      const gj = g0 * gin(T.jp);
      if (gj > 0) {
        B.card(DX, DY + 135, 820, 96, gj, C.free);
        texAt('jump', DX, DY + 135, 31, { alpha: gj, reveal: rv(T.jp, 1.8) });
        ctag('二阶块瞬间消失 → 碎成两个一阶块！', DX, DY + 230, { px: 28, a: gj * gin(T.jp2), color: C.free, font: F.serif });
        ctag('才动 10⁻¹⁰，连能不能对角化都反过来了？！', DX, DY + 290, { px: 26, a: gj * gin(T.d2), color: C.ds });
      }
    }
  }

  // ── B：特征向量重合病态（cond=10^5）+ 3 阶 10^8 放大 + 秩不连续 ──
  const PV = new Plane({ ox: DX - 215, oy: DY + 55, u: 165, R: 1.8 });
  function shotB() {
    const a = B.win(T.xe - 0.2, T.sc - 0.3); if (a <= 0) return;
    ctag('特征向量几乎重合 + 块越大越易碎', DX, DY - 390, { px: 34, a, color: C.free, font: F.serif });
    // 左：两根几乎压扁到水平轴的特征向量（示意夹角由 30° 压扁至 4°）
    const ang = lerp(0.5, 0.07, smoother(prog(B.t, T.xe, T.xe2)));
    B.line2(PV.S([-0.2, 0]), PV.S([1.7, 0]), C.inkMid, a * 0.45, 2);
    B.line2(PV.S([0, -0.8]), PV.S([0, 0.8]), C.inkMid, a * 0.45, 2);
    B.vec(PV, [Math.cos(ang), Math.sin(ang)], a, { color: C.free, width: 6, head: 18, label: 'v₁', px: 26 });
    B.vec(PV, [Math.cos(ang), -Math.sin(ang)], a, { color: C.peri, width: 6, head: 18, label: 'v₂', px: 26, ly: 26 });
    ctag('两特征向量几乎重合！', PV.ox + 90, DY + 215, { px: 24, a, color: C.free, font: F.serif });
    // 右：X_ε 条件数 10^5 + 3 阶块 10^8 放大 + 秩离散说明
    B.card(DX + 195, DY - 190, 410, 128, a, C.free);
    texAt('xe', DX + 195, DY - 190, 26, { alpha: a });
    B.card(DX + 195, DY - 20, 410, 148, a * gin(T.a3), C.peri);
    texAt('a3e', DX + 195, DY - 20, 24, { alpha: a * gin(T.a3) });
    B.card(DX + 195, DY + 165, 410, 130, a * gin(T.rk), C.k);
    ctag('根源：秩是离散整数', DX + 195, DY + 135, { px: 26, a: a * gin(T.rk), color: C.k, font: F.serif });
    ctag('10⁻¹⁶ 是真零还是舍入残渣？', DX + 195, DY + 185, { px: 23, a: a * gin(T.rk), color: C.ink });
  }

  // ── C：工程替代方案——正交舒尔分解（90° 垂直）+ SVD + 理论/工程分工 ──
  const PQ = new Plane({ ox: DX - 220, oy: DY + 150, u: 125, R: 1.8 });
  function shotC() {
    const a = B.win(T.sc - 0.2, T.sum - 0.3); if (a <= 0) return;
    const g0 = a * (1 - gin(T.g1 - 0.2));
    if (g0 > 0) {
      ctag('工程解法：退一步海阔天空——正交舒尔分解！', DX, DY - 390, { px: 32, a: g0, color: OK, font: F.serif });
      B.card(DX, DY - 285, 760, 88, g0 * gin(T.sq), OK);
      texAt('schur', DX, DY - 285, 32, { alpha: g0 * gin(T.sq), reveal: rv(T.sq, 1.8) });
      // 左：正交基 q₁=(1,-1)/√2 与 q₂=(1,1)/√2 严严实实 90° 垂直
      const gx = g0 * gin(T.sx);
      if (gx > 0) {
        B.line2(PQ.S([-1.2, 0]), PQ.S([1.3, 0]), C.inkMid, gx * 0.45, 2);
        B.line2(PQ.S([0, -1.2]), PQ.S([0, 1.3]), C.inkMid, gx * 0.45, 2);
        const s2 = Math.SQRT1_2;
        B.vec(PQ, [s2, -s2], gx, { color: OK, width: 6, head: 18, label: 'q₁', px: 26 });
        B.vec(PQ, [s2, s2], gx, { color: C.i, width: 6, head: 18, label: 'q₂', px: 26 });
        B.rightMark(PQ.S([0, 0]), [s2, s2], [s2, -s2], gx, { s: 24, color: C.ink });
        ctag('q₁ ⊥ q₂：cond₂(Q) = 1！', PQ.ox, DY + 300, { px: 25, a: gx * gin(T.sx2), color: OK, font: F.serif });
        B.card(DX + 185, DY - 40, 440, 145, gx, OK);
        texAt('sex', DX + 185, DY - 40, 24, { alpha: gx });
      }
      B.card(DX + 185, DY + 150, 440, 118, g0 * gin(T.sv), C.k);
      ctag('看真实秩与抗噪：SVD', DX + 185, DY + 115, { px: 25, a: g0 * gin(T.sv), color: C.k, font: F.serif });
      texAt('svd', DX + 185, DY + 168, 28, { alpha: g0 * gin(T.sv) });
    }
    const g1 = a * gin(T.g1 - 0.2);
    if (g1 > 0) {
      ctag('理论与工程终极分工', DX, DY - 340, { px: 36, a: g1, color: C.gpt, font: F.serif });
      B.card(DX - 215, DY - 85, 390, 230, g1, C.peri);
      ctag('若尔当标准形', DX - 215, DY - 150, { px: 32, a: g1, color: C.peri, font: F.serif });
      ctag('用于“想明白”', DX - 215, DY - 96, { px: 28, a: g1, color: C.i });
      ctag('符号证明 · 解析微分方程', DX - 215, DY - 36, { px: 23, a: g1, color: C.ink });
      ctag('收敛定理 · 精确有理矩阵', DX - 215, DY + 4, { px: 23, a: g1, color: C.ink });

      B.card(DX + 215, DY - 85, 390, 230, g1, OK);
      ctag('舒尔分解 & SVD', DX + 215, DY - 150, { px: 32, a: g1, color: OK, font: F.serif });
      ctag('用于“算出来”', DX + 215, DY - 96, { px: 28, a: g1, color: OK });
      ctag('浮点数值软件 · QR 算法', DX + 215, DY - 36, { px: 23, a: g1, color: C.ink });
      ctag('cond₂(Q) = 1 · 稳如磐石', DX + 215, DY + 4, { px: 23, a: g1, color: C.ink });

      ctag('MATLAB / SymPy 的 jordan() 只敢对精确符号矩阵用！', DX, DY + 110, { px: 26, a: g1 * gin(T.g2), color: C.gpt });
      ctag('理论和计算终于彻底对上号了！', DX, DY + 185, { px: 30, a: g1 * gin(T.d3), color: C.ds, font: F.serif });
    }
  }

  // ── D：小结与终极复习预告 ──
  function shotD() {
    const a = B.win(T.sum - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.end - 0.2));
    if (g1 > 0) {
      [
        ['微小扰动 10⁻¹⁰ → 若尔当块瞬间裂开、病态十万倍', C.free, T.sum],
        ['若尔当形统治符号理论；舒尔分解与 SVD 统治数值计算', OK, cue('C13', '因此若尔当形')],
      ].forEach(([s, col, t0], i) => ctag(s, DX, DY - 110 + i * 115, { px: 33, a: g1 * gin(t0), color: col, font: F.serif }));
    }
    const g2 = a * gin(T.end - 0.2);
    if (g2 > 0) {
      ctag('第九章新内容全部讲完！', DX, DY - 145, { px: 34, a: g2, color: C.inkMid });
      ctag('终极复习 · 全 9 章收官', DX, DY - 25, { px: 72, a: g2 * gin(T.end + 0.3, 0.5), color: C.peri, font: F.serif });
      ctag('8 道高能判断题 · 2 道完整计算题 · 九章星图合龙', DX, DY + 95, { px: 30, a: g2 * gin(T.end + 0.8), color: OK });
    }
  }

  const SECS = [
    {
      t0: T.a0 - 0.2, t1: T.xe - 0.3, head: '扰动裂变',
      items: [
        ['A₀ = J₂(0) 加 ε = 10⁻¹⁰', T.ae],
        ['λ 裂成 ±10⁻⁵（×10⁵！）', T.sp2, { color: C.free }],
        ['二阶块碎成两个一阶块', T.jp2, { color: C.free }],
      ],
    },
    {
      t0: T.xe - 0.2, t1: T.sc - 0.3, head: '病态根源',
      items: [
        ['X_ε 条件数高达 10⁵', T.xe2, { color: C.free }],
        ['三阶块 10⁻¹² → 放大 10⁸', T.a3b, { color: C.peri }],
        ['秩是离散整数，浮点不连续', T.rk, { color: C.k }],
      ],
    },
    {
      t0: T.sc - 0.2, t1: T.sum - 0.3, head: '工程替代',
      items: [
        ['舒尔分解：QᵀAQ = T（正交）', T.sq, { color: OK }],
        ['cond₂(Q) = 1，不放大误差', T.sx2, { color: OK }],
        ['SVD 奇异值扰动 ≤ ‖E‖₂', T.sv, { color: C.k }],
        ['理论看 Jordan · 数值用 Schur', T.d3, { color: C.gpt }],
      ],
    },
    { t0: T.sum - 0.2, t1: 1e9, head: '小结', items: [['想明白用 Jordan · 算出来用 Schur', T.sum, { color: C.peri }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotA(); shotB(); shotC(); shotD(); B.left(SECS); });
  }
  return { TL, draw };
}
