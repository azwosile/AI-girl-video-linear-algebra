// 第 9 章 9.6 万能公式：A^k 与 e^(tA) 推广（Leon 9th Online §9.2 应用 [待核对 Leon Online Ch8/Ch9 原书]）。
// 分镜：J_r(λ) = λI + N 可交换拆分 + 二项式在 N^r = O 处撞墙截断 → J_3(2)^k 通式与 k=3 验算
//       → 闭环第 8 章 ρ(T) < 1 ⇒ T^k → O（绘出 J_3(1/2)^k 右上角 k=1..20 先翘起到 1.5 再塌缩归零曲线！）
//       → 矩阵指数 e^(t J_r(λ)) 在 N^r 处截断解释重根 t e^(λt) → 亏损微分方程组 A=[[3,1],[-1,1]] 相平面临界节点畸变流线
//       → 控制论稳定条件 Re(λ)<0 与 f(J) 导数通式 → 小结与 9.7 预告。
import { base, C, F, lerp, prog, smooth, smoother, outCubic, DX, DY, OK, Plane, arrow } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_happy', 'ds_confused', 'gpt_explain', 'gpt_point'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第九章 · 若尔当标准形',
    title: '9.6 万能公式：Aᵏ 与 e^(tA)',
    hi: 3,
    en: 'POWERS & MATRIX EXPONENTIAL',
    titleEnd: () => B.L('C02').s,
    titlePx: 82,
    pre: { C02: 0.4, C05: 0.4, D01: 0.3, C08: 0.4, C10: 0.4, C12: 0.5, D02: 0.3, C14: 0.5, G01: 0.5, C17: 0.5 },
    post: { C01: 0.5, C04: 0.5, C06: 0.6, C07: 0.5, C09: 0.5, C10: 0.6, C11: 0.6, C13: 0.6, C15: 0.6, C16: 0.5, G02: 0.5, C17: 0.5 },
    tail: 0.8,
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;

  const T = {
    o: L('C01').s,
    id: L('C02').s,
    sp: L('C03').s,
    cm: L('C04').s,
    bn: L('C05').s,
    bn2: cue('C05', '撞墙截断'),
    j3: L('C06').s,
    k3: L('C07').s,
    d1: L('D01').s,
    cl: L('C08').s,
    pf: L('C09').s,
    pf2: cue('C09', '碾压任意次多项式'),
    gr: L('C10').s,
    gr2: cue('C10', '一点五'),
    gr3: cue('C10', '不足千分之一'),
    ok8: L('C11').s,
    ex: L('C12').s,
    tr: L('C13').s,
    tr2: cue('C13', '二分之一t平方'),
    d2: L('D02').s,
    od: L('C14').s,
    od2: L('C15').s,
    ph: L('C16').s,
    g1: L('G01').s,
    g1b: cue('G01', '实部严格小于零'),
    g2: L('G02').s,
    sum: L('C17').s,
    end: L('C18').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', T.sp, 0.28);
  TL.sfx('ding', T.cm, 0.28);
  TL.sfx('impact', T.bn2, 0.3);
  TL.sfx('pop', T.j3, 0.28);
  TL.sfx('ding_hi', T.k3, 0.3);
  TL.sfx('pluck', T.d1, 0.28);
  TL.sfx('pop', T.pf2, 0.28);
  TL.sfx('warp', T.gr, 0.32);
  TL.sfx('sparkle', T.ok8, 0.34);
  TL.sfx('whoosh', T.ex, 0.28);
  TL.sfx('ding_hi', T.tr2, 0.32);
  TL.sfx('pluck', T.d2, 0.28);
  TL.sfx('pop', T.od2, 0.28);
  TL.sfx('warp', T.ph, 0.3);
  TL.sfx('bell_soft', T.g1, 0.3);
  TL.sfx('ding', T.g2, 0.3);
  TL.sfx('shimmer', T.sum, 0.34);
  TL.sfx('shimmer', L('C18').e + 0.2, 0.38);

  // ── A：λI + N 拆分 + 二项式撞墙截断 + J_3(2)^k ──
  function shotA() {
    const a = B.win(T.o - 0.2, T.cl - 0.3); if (a <= 0) return;
    ctag('拆分秘诀：J_r(λ) = λI + N（可交换 + 幂零截断）', DX, DY - 390, { px: 30, a: a * gin(T.id), color: C.peri, font: F.serif });
    const g0 = a * (1 - gin(T.j3 - 0.2));
    if (g0 > 0) {
      texAt('sim', DX, DY - 305, 29, { alpha: g0 * gin(T.id) });
      B.card(DX, DY - 200, 760, 82, g0 * gin(T.sp), OK);
      texAt('split', DX, DY - 200, 31, { alpha: g0 * gin(T.sp), reveal: rv(T.sp, 1.8) });
      // 撞墙截断可视化：I, N, N² 亮起，N³, N⁴ 撞墙变灰打叉
      const gb = g0 * gin(T.bn);
      if (gb > 0) {
        texAt('binom', DX, DY - 75, 34, { alpha: gb });
        const terms = ['I', 'N', 'N²', 'N³=O', 'N⁴=O'];
        terms.forEach((lb, i) => {
          const cx = DX - 300 + i * 150, y = DY + 95;
          const dead = i >= 3;
          const g = gb * gin(T.bn + i * 0.22);
          B.card(cx, y, 126, 86, g * (dead ? 0.38 : 1), dead ? C.free : (i === 0 ? OK : C.peri));
          ctag(lb, cx, y, { px: 28, a: g * (dead ? 0.45 : 1), color: dead ? C.free : C.ink, font: F.serif });
          if (dead && B.t >= T.bn2) B.cross(cx, y, prog(B.t, T.bn2, T.bn2 + 0.4), g, 32);
        });
        // 红色截断墙
        const gw = gb * gin(T.bn2);
        B.line2([DX + 75, DY + 20], [DX + 75, DY + 175], C.free, gw, 5, [8, 6]);
        ctag('r 阶撞墙截断！', DX + 75, DY + 215, { px: 26, a: gw, color: C.free, font: F.serif });
      }
    }
    const g1 = a * gin(T.j3 - 0.2);
    if (g1 > 0) {
      B.card(DX, DY - 175, 860, 175, g1, C.peri);
      texAt('j3k', DX, DY - 175, 29, { alpha: g1, reveal: rv(T.j3, 2.5) });
      B.dominoChain(DX, DY + 55, ['2ᵏ', 'k·2ᵏ⁻¹', 'C(k,2)2ᵏ⁻²', '0'], smoother(prog(B.t, T.j3, T.k3 + 1.0)) * 3, {
        a: g1, gap: 195, r: 46, opLabel: '斜线', nodePx: 22, title: '每条上斜线：k 的多项式 × λ 的幂',
      });
      ctag('第 8 章的悬念破案啦！', DX, DY + 225, { px: 30, a: g1 * gin(T.d1), color: C.ds, font: F.serif });
    }
  }

  // ── B：闭环第 8 章 ρ(T)<1 完整证明（J_3(1/2)^k 先翘后塌动画） ──
  function shotB() {
    const a = B.win(T.cl - 0.2, T.ex - 0.3); if (a <= 0) return;
    ctag('闭环第 8 章：一般矩阵（含亏损阵）ρ(T) < 1 ⇒ Tᵏ → O', DX, DY - 390, { px: 28, a, color: OK, font: F.serif });
    B.card(DX, DY - 295, 840, 88, a * gin(T.pf), OK);
    texAt('rho', DX, DY - 295, 29, { alpha: a * gin(T.pf), reveal: rv(T.pf, 2.2) });
    // 绘制 J_3(1/2)^k 的右上角元素 C(k,2)*(1/2)^(k-2) 随 k=1..22 的曲线（先鼓到 1.5 再归零！）
    const gp = a * gin(T.gr - 0.2);
    if (gp > 0) {
      const x0 = DX - 340, x1 = DX + 340, yBot = DY + 195, yTop = DY - 155;
      const toX = k => x0 + ((k - 1) / 21) * (x1 - x0);
      const toY = v => yBot - (v / 1.75) * (yBot - yTop);
      B.line2([x0 - 10, yBot], [x1 + 20, yBot], C.inkMid, gp * 0.7, 2.5);
      B.line2([x0, yBot + 10], [x0, yTop - 15], C.inkMid, gp * 0.7, 2.5);
      for (const k of [1, 4, 10, 15, 20]) {
        B.line2([toX(k), yBot - 6], [toX(k), yBot + 6], C.inkMid, gp * 0.6, 2);
        ctag(`k=${k}`, toX(k), yBot + 26, { px: 22, a: gp, color: C.inkMid, font: F.serif });
      }
      // 进度 kMax 从 1 走到 22
      const kMax = lerp(2, 22, smoother(prog(B.t, T.gr, T.gr3 + 0.8)));
      const fn = k => (k * (k - 1) / 2) * Math.pow(0.5, k - 2);
      ctx.save(); ctx.globalAlpha = gp; ctx.strokeStyle = C.peri; ctx.lineWidth = 4.5; ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const k = 1 + (kMax - 1) * (i / 140);
        const sx = toX(k), sy = toY(fn(k));
        i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy);
      }
      ctx.stroke(); ctx.restore();
      // 关键采样点 k=4 (1.5), k=10 (0.176), k=20 (0.0007)
      [[4, 1.5, 'k=4: 1.50（先翘！）', C.free, T.gr2], [10, 45 / 256, 'k=10: 0.176', C.i, T.gr2 + 1.4], [20, 95 / 131072, 'k=20: 0.0007', OK, T.gr3]].forEach(([k, v, lb, col, t0]) => {
        if (k <= kMax + 0.2) {
          B.dot(toX(k), toY(v), 9, col, gp * gin(t0 - 0.3));
          ctag(lb, toX(k), toY(v) - 30, { px: 22, a: gp * gin(t0 - 0.3), color: col, font: F.serif });
        }
      });
      ctag('右上角元素 C(k,2)·(1/2)ᵏ⁻²', DX + 165, yTop + 18, { px: 24, a: gp, color: C.peri, font: F.serif });
    }
    ctag('✓ 第 8 章谱半径充要定理：含亏损矩阵圆满合龙！', DX, DY + 275, { px: 28, a: a * gin(T.ok8), color: OK, font: F.serif });
  }

  // ── C：矩阵指数 e^(tJ) + 亏损微分方程组临界节点相平面 ──
  const PO = new Plane({ ox: DX - 185, oy: DY + 135, u: 78, R: 2.6 });
  const A_ODE = [[3, 1], [-1, 1]];
  function shotC(D) {
    const a = B.win(T.ex - 0.2, T.sum - 0.3); if (a <= 0) return;
    // 子镜 C1：e^(tJ) 撞墙截断
    const g0 = a * (1 - gin(T.od - 0.2));
    if (g0 > 0) {
      ctag('第二件神器：矩阵指数 e^(t J_r(λ))', DX, DY - 390, { px: 34, a: g0, color: OK, font: F.serif });
      B.card(DX, DY - 275, 840, 96, g0, C.peri);
      texAt('expj', DX, DY - 275, 29, { alpha: g0, reveal: rv(T.ex, 2.0) });
      B.card(DX, DY - 75, 860, 155, g0 * gin(T.tr), OK);
      texAt('exp23', DX, DY - 75, 29, { alpha: g0 * gin(T.tr), reveal: rv(T.tr, 2.2) });
      ctag('重根微分方程为什么会冒出 t e^(λt)、½ t² e^(λt)？', DX, DY + 80, { px: 28, a: g0 * gin(T.d2), color: C.ds });
      ctag('答案就藏在幂零尾巴 e^(tN) 里！', DX, DY + 145, { px: 32, a: g0 * gin(T.d2 + 1.0), color: C.peri, font: F.serif });
    }
    // 子镜 C2：亏损微分方程组 + 相平面临界节点 + 控制论稳定条件
    const g1 = a * gin(T.od - 0.2);
    if (g1 > 0) {
      ctag('亏损微分方程组 Y′ = AY 与相平面临界节点', DX, DY - 390, { px: 32, a: g1, color: C.peri, font: F.serif });
      texAt('ode', DX, DY - 275, 27, { alpha: g1, reveal: rv(T.od, 2.5) });
      // 左：相平面（只用 Canvas 2D 画切向流线，唯一特征线 (1,-1)）
      const gf = g1 * gin(T.od2);
      if (gf > 0) {
        const subD = { x: PO.ox, y: PO.oy, r: 195 };
        ctx.save(); ctx.beginPath(); ctx.arc(subD.x, subD.y, subD.r, 0, Math.PI * 2); ctx.clip();
        ctx.globalAlpha = gf * 0.78; ctx.fillStyle = C.paperHi; ctx.fillRect(subD.x - subD.r, subD.y - subD.r, subD.r * 2, subD.r * 2);
        B.line2(PO.S([-2.6, 0]), PO.S([2.6, 0]), C.inkMid, gf * 0.45, 1.8);
        B.line2(PO.S([0, -2.6]), PO.S([0, 2.6]), C.inkMid, gf * 0.45, 1.8);
        // 唯一特征线 (1, -1)
        B.line2(PO.S([-2.5, 2.5]), PO.S([2.5, -2.5]), OK, gf * 0.9, 3.5, [8, 6]);
        // 临界节点流线：从围绕原点的小圆向外/向内积分
        const starts = [[0.25, 0], [-0.25, 0], [0, 0.25], [0, -0.25], [0.22, 0.22], [-0.22, -0.22]];
        B.flow(PO, subD, A_ODE, gf, { starts, T: 0.95, n: 60, grow: smoother(prog(B.t, T.ph - 0.3, T.ph + 1.4)), color: C.peri, width: 3, dot: 0.9 });
        ctx.restore();
        ctx.save(); ctx.globalAlpha = gf * 0.7; ctx.strokeStyle = C.inkMid; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(subD.x, subD.y, subD.r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        ctag('唯一特征线 (1, −1)ᵀ', PO.ox, PO.oy + subD.r + 28, { px: 22, a: gf, color: OK, font: F.serif });
      }
      // 右：控制论稳定条件与广义解析函数 f(J)
      const gg = g1 * gin(T.g1);
      if (gg > 0) {
        B.card(DX + 215, DY + 25, 390, 128, gg, C.gpt);
        ctag('现代控制理论 · 稳定判据', DX + 215, DY - 6, { px: 24, a: gg, color: C.gpt, font: F.serif });
        ctag('Re(λᵢ) < 0  ⇒  e^(tA) → O', DX + 215, DY + 44, { px: 26, a: gg * gin(T.g1b), color: OK, font: F.serif });
        B.card(DX + 215, DY + 195, 390, 126, gg * gin(T.g2), C.peri);
        texAt('fgen', DX + 215, DY + 195, 22, { alpha: gg * gin(T.g2) });
      }
    }
  }

  // ── D：小结与 9.7 预告 ──
  function shotD() {
    const a = B.win(T.sum - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.end - 0.2));
    if (g1 > 0) {
      [
        ['J_r(λ) = λI + N：可交换 + 在 Nʳ = O 处截断成有限项', C.peri, T.sum],
        ['闭环第 8 章：|λ| < 1 时指数衰减碾压多项式 ⇒ Tᵏ → O', OK, cue('C17', '补全了第八章')],
        ['矩阵指数 e^(tJ)：解开重根微分方程 t e^(λt) 之谜', C.i, cue('C17', '重根微分方程')],
      ].forEach(([s, col, t0], i) => ctag(s, DX, DY - 180 + i * 105, { px: 32, a: g1 * gin(t0), color: col, font: F.serif }));
    }
    const g2 = a * gin(T.end - 0.2);
    if (g2 > 0) {
      ctag('下一节 · 数值警告', DX, DY - 140, { px: 34, a: g2, color: C.free });
      ctag('为什么电脑不算若尔当形？', DX, DY - 25, { px: 68, a: g2 * gin(T.end + 0.3, 0.5), color: C.peri, font: F.serif });
      ctag('十的负十次方小数的残酷真相 · 舒尔分解 vs 若尔当', DX, DY + 95, { px: 28, a: g2 * gin(T.end + 0.8), color: C.ink });
    }
  }

  const SECS = [
    {
      t0: T.id - 0.2, t1: T.cl - 0.3, head: '高次幂 Aᵏ',
      items: [
        ['J_r(λ) = λI + N（可交换）', T.cm, { color: C.peri }],
        ['二项式在 Nʳ=O 撞墙截断', T.bn2, { color: C.free }],
        ['J₃(2)³ = (8 12 6; 0 8 12; 0 0 8)', T.k3, { color: OK }],
      ],
    },
    {
      t0: T.cl - 0.2, t1: T.ex - 0.3, head: '闭环第 8 章',
      items: [
        ['|λ|<1：指数碾压多项式', T.pf2, { color: OK }],
        ['J₃(1/2)ᵏ 先翘后归零', T.gr2, { color: C.peri }],
        ['ρ(T)<1 ⇔ Tᵏ→O 完证！', T.ok8, { color: OK }],
      ],
    },
    {
      t0: T.ex - 0.2, t1: T.sum - 0.3, head: '矩阵指数 e^(tA)',
      items: [
        ['e^(tJ) = e^(λt)·e^(tN) 截断', T.tr, { color: C.peri }],
        ['重根冒出 t e^(λt)、½t² e^(λt)', T.d2, { color: C.i }],
        ['亏损相平面：临界节点', T.ph],
        ['稳定：Re(λ) < 0；f⁽ʲ⁾(λ)/j!', T.g1b, { color: C.gpt }],
      ],
    },
    { t0: T.sum - 0.2, t1: 1e9, head: '小结', items: [['λI+N 截断通杀 Aᵏ 与 e^(tA)', T.sum, { color: C.peri }]] },
  ];

  function draw(t) {
    B.frame(t, D => { shotA(); shotB(); shotC(D); shotD(); B.left(SECS); });
  }
  return { TL, draw };
}
