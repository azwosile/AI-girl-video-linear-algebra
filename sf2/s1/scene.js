// 期末分专题精讲 2 · 第 1 段 s1：点积、夹角、投影与平面方程（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK, Plane, arrow } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_ask', 'ds_happy', 'ds_proud',
    'gpt_cross', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 2 · 正交性与 QR 分解',
    title: '2.1 夹角、投影与平面',
    hi: 3,
    en: 'DOT PRODUCT, PROJECTION & PLANES',
    titleEnd: () => B.L('C04').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C04: 0.25, C09: 0.25, C12: 0.25, C15: 0.25, C18: 0.25, C22: 0.25, C23: 0.2 },
    post: { C03: 0.25, C08: 0.25, C11: 0.25, C14: 0.25, C17: 0.25, C21: 0.25, C22: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pop', s('C02'), 0.28);
  TL.sfx('ding', s('C03'), 0.28);
  TL.sfx('swoosh_in', s('C04'), 0.3);
  TL.sfx('ding_hi', s('C05'), 0.3);
  TL.sfx('ding_hi', s('C07'), 0.3);
  TL.sfx('swoosh_in', s('C09'), 0.3);
  TL.sfx('crack', s('G01'), 0.32);
  TL.sfx('ding_hi', s('C11'), 0.32);
  TL.sfx('swoosh_in', s('C12'), 0.3);
  TL.sfx('ding_hi', s('C14'), 0.32);
  TL.sfx('swoosh_in', s('C15'), 0.3);
  TL.sfx('ding_hi', s('C17'), 0.3);
  TL.sfx('swoosh_in', s('C18'), 0.3);
  TL.sfx('click', s('C20'), 0.25);
  TL.sfx('check', s('G02'), 0.28);
  TL.sfx('ding_hi', s('C21'), 0.32);
  TL.sfx('whoosh', s('C22'), 0.28);
  TL.sfx('bell_soft', s('C23'), 0.3);
  TL.sfx('shimmer', L('D03').e + 0.1, 0.35);

  const P2 = new Plane({ ox: DX - 40, oy: DY + 135, u: 72, R: 5 });

  // ── 开场：SF2 五段路线图 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C04') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 205, 800, 110, a * gin(s('C01') + 0.3), C.peri);
    ctag('11 / 11 套期末卷全考 · 独立大题 10/11！', DX, DY - 205, { px: 30, a: a * gin(s('C01') + 0.3), color: C.peri, font: F.serif });
    ['2.1 投影平面', '2.2 正交补', '2.3 GS正交化', '2.4 QR分解', '2.5 正交证明'].forEach((tx, i) => {
      B.xcard(tx, DX - 310 + i * 155, DY - 40, 146, 78, a * gin(s('C02') + i * 0.25), i === 0 ? C.peri : C.i, 20);
    });
    const gR = a * gin(s('C03'));
    if (gR > 0) {
      B.card(DX, DY + 135, 800, 125, gR, OK);
      ctag('一根总绳贯穿全部几何小题：内积为零 = 垂直（正交）', DX, DY + 135, { px: 28, a: gR, color: OK, font: F.serif });
    }
  }

  // ── 题组 1：2020A Q1(3) & 2024A Q1(3) ──
  function shotQ1() {
    const a = B.win(s('C04') - 0.1, s('C09') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C05') - 0.25, s('C05') + 0.45));
    B.examCard('2020A Q1(3) · 2024A Q1(3)', '向量夹角与标准正交基', [
      '2020A：v=(2,1,3)ᵀ，w=(6,3,9)ᵀ，求夹角 θ',
      '2024A：α=(1,0,0)ᵀ，β=(1,1,0)ᵀ，',
      '!求夹角 θ 与 Span(α, β) 的一组标准正交基',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C05') - 0.1, s('C05') + 0.4)); if (wA <= 0) return;
    B.qhead('2020A & 2024A：先查共线比例，再套余弦公式！', wA);

    B.card(DX, DY - 205, 800, 110, wA, OK);
    ctag('2020A 秒杀：w = 3v（同向共线）⇒ cos θ = 1 ⇒ θ = 0 ✓', DX, DY - 205, { px: 27, a: wA, color: OK, font: F.serif });

    const g24 = wA * gin(s('C06'));
    if (g24 > 0) {
      B.card(DX, DY - 25, 810, 145, g24, C.i);
      texAt('q1_ang', DX, DY - 25, 25, { alpha: g24, reveal: rv(s('C07'), 1.2) });
      B.xcard('Span(α, β) = x₁x₂ 平面 ⇒ 直接取标准基 {(1,0,0)ᵀ, (0,1,0)ᵀ} ✓', DX, DY + 165, 800, 88, g24 * gin(s('C08')), OK, 24);
    }
  }

  // ── 题 2：2023A Q1(4) 向量投影 ──
  function shotQ2(D) {
    const a = B.win(s('C09') - 0.1, s('C12') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('D02') - 0.25, s('D02') + 0.45));
    B.examCard('2023A 期末 · Q1(4)', '正交投影（防漏平方坑！）', [
      '已知 v = (0, 1, 1)ᵀ，w = (1, 1, 0)ᵀ',
      '!求向量 v 在 w 上的正交投影 p',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('D02') - 0.1, s('D02') + 0.4)); if (wA <= 0) return;
    B.qhead('2023A Q1(4)：分母必是 wᵀw = ‖w‖²，绝不是 ‖w‖！', wA);

    const gTrap = wA * B.win(s('D02'), s('C10') + 0.2);
    if (gTrap > 0) {
      B.card(DX, DY - 215, 760, 96, gTrap, C.free);
      ctag('错式：(vᵀw / ‖w‖) w = (1/√2) w — 分母漏平方！', DX, DY - 215, { px: 26, a: gTrap, color: C.free, font: F.serif });
      B.cross(DX + 320, DY - 215, prog(B.t, s('G01'), s('G01') + 0.4), gTrap, 32);
    }

    const gOk = wA * gin(s('G01'));
    if (gOk > 0) {
      B.answer('q2_proj', DX, DY - 15, 25, gOk, { w: 800, h: 165, col: OK });
      ctag('垂直秒检：(v − p)·w = (−½, ½, 1)·(1, 1, 0) = 0 ✓', DX, DY + 165, { px: 26, a: gOk * gin(s('C11')), color: OK, font: F.serif });
      // 几何正交投影小示意
      ctx.save(); B.K.clip(D); ctx.restore();
    }
  }

  // ── 题 3：2015B Q5 点到直线距离 ──
  function shotQ3(D) {
    const a = B.win(s('C12') - 0.1, s('C15') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C13') - 0.25, s('C13') + 0.45));
    B.examCard('2015B 期末 · Q5 · 10 分', '点到直线距离的正交投影法', [
      '已知点 P(1, 2) 与直线 L：4x − 3y = 0',
      '!求点 P 到直线 L 的最短距离 d',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C13') - 0.1, s('C13') + 0.4)); if (wA <= 0) return;
    B.qhead('2015B Q5：点到直线距离 = 往法向量 N 上投影的长度！', wA);

    ctx.save(); B.K.clip(D);
    P2.grid(ctx, { color: C.gridOld, width: 1.2, alpha: 0.14 * wA });
    P2.axes(ctx, { color: C.inkMid, width: 2, alpha: 0.5 * wA });
    B.line2(P2.S([-2.4, -3.2]), P2.S([3.0, 4.0]), C.i, wA, 4);
    ctx.restore();
    const O = P2.S([0, 0]);
    arrow(ctx, O, P2.S([1, 2]), { color: C.peri, width: 6, head: 16, alpha: wA });
    arrow(ctx, O, P2.S([2, -1.5]), { color: OK, width: 6, head: 16, alpha: wA });
    B.line2(P2.S([1, 2]), P2.S([1.32, 1.76]), C.free, wA, 4, [6, 5]);
    ctag('P(1,2)', P2.S([1, 2])[0] - 52, P2.S([1, 2])[1] - 18, { px: 24, a: wA, color: C.peri, font: F.serif });
    ctag('N=(4,−3)', P2.S([2, -1.5])[0] + 62, P2.S([2, -1.5])[1] + 22, { px: 24, a: wA, color: OK, font: F.serif });
    ctag('L: 4x−3y=0', P2.S([2.2, 2.93])[0] + 82, P2.S([2.2, 2.93])[1], { px: 22, a: wA, color: C.i, font: F.serif });

    B.answer('q3_dist', DX, DY - 215, 25, wA * gin(s('C14')), { w: 800, h: 120, col: OK });
  }

  // ── 题组 4：2025 Q1(7) & 模2 Q8（三维空间平面方程）──
  function shotQ4() {
    const a = B.win(s('C15') - 0.1, s('C22') - 0.15); if (a <= 0) return;

    const g1 = a * (1 - gin(s('C18') - 0.2));
    if (g1 > 0) {
      const dock = smoother(prog(B.t, s('C16') - 0.25, s('C16') + 0.45));
      B.examCard('2025 期末 · Q1(7)', '已知点与法向量写平面', [
        '过点 P₀(2, −1, 3)，法向量 N = (2, 3, 4)ᵀ',
        '!写出该平面的方程',
      ], g1, { dock, col: C.peri });

      const wA = g1 * smooth(prog(B.t, s('C16') - 0.1, s('C16') + 0.4));
      if (wA > 0) {
        B.qhead('2025 Q1(7)：点法式 Nᵀ(X − P₀) = 0 展开即得', wA);
        B.answer('q4_pl1', DX, DY - 40, 26, wA, { w: 810, h: 120, col: OK });
        ctag('代回 P₀(2,−1,3) 检验：2(2) + 3(−1) + 4(3) = 4 − 3 + 12 = 13 ✓', DX, DY + 115, { px: 25, a: wA * gin(s('C17')), color: OK, font: F.serif });
      }
    }

    const g2 = a * gin(s('C18') - 0.2);
    if (g2 > 0) {
      const dock = smoother(prog(B.t, s('C19') - 0.25, s('C19') + 0.45));
      B.examCard('官方模拟卷(2) · Q8 · 10 分', '过三点用叉积求平面方程', [
        'P₁(2, 3, 1)，P₂(5, 4, 3)，P₃(2, 1, −2)',
        '!求过这三点的三维空间平面方程',
      ], g2, { dock, col: C.i });

      const wA = g2 * smooth(prog(B.t, s('C19') - 0.1, s('C19') + 0.4));
      if (wA > 0) {
        B.qhead('模2 Q8：两条边叉积定法向量 N + 3 点全代回秒检', wA);
        B.xcard('两条边向量：u = P₂ − P₁ = (3, 1, 2)ᵀ，v = P₃ − P₁ = (0, −2, −3)ᵀ', DX, DY - 220, 810, 76, wA, C.i, 23);
        B.card(DX, DY - 85, 810, 105, wA * gin(s('C20')), C.peri);
        texAt('q4_cross', DX, DY - 85, 27, { alpha: wA * gin(s('C20')), reveal: rv(s('C20'), 1.2) });
        ctag('点积检验：N·u = 3+9−12 = 0，N·v = 0−18+18 = 0 ✓', DX, DY + 22, { px: 24, a: wA * gin(s('G02')), color: C.gpt, font: F.serif });
        B.answer('q4_pl2', DX, DY + 145, 25, wA * gin(s('C21')), { w: 810, h: 112, col: OK });
      }
    }
  }

  // ── 回看卡 + 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C22') - 0.1, 1e9); if (a <= 0) return;
    const gRec = a * (1 - gin(s('C23') - 0.2));
    if (gRec > 0) {
      B.recapCard('2020A Q1(2)', '第 5 集 s5_1b', [
        '过三点 P₁(1,1,2)、P₂(2,3,3)、P₃(3,−3,3) 的平面方程',
        'Leon 5.1 节例 7 原题：N = (6, 1, −8)ᵀ ⇒ 6x + y − 8z + 9 = 0',
      ], gRec);
    }

    const gCard = a * gin(s('C23') - 0.2);
    if (gCard > 0) {
      B.qhead('2.1 夹角、投影与平面 · 考场避坑四条', gCard, C.peri);
      [
        '① 求夹角先瞪眼看是否共线比例（同向 θ=0，反向 θ=π）',
        '② 正交投影分母必写 ‖w‖² = wᵀw，漏平方必错！',
        '③ 点到直线/平面距离 = 往法向量 N 上投影的长度 |Nᵀp|/‖N‖',
        '④ 过三点求平面：两条边叉积出 N → 先验 N·u = N·v = 0 → 三点全代回！',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 180 + i * 95, 810, 74, gCard * gin(s('C23') + i * 0.45), i === 1 ? C.free : (i % 2 === 0 ? C.peri : OK), 23);
      });
      ctag('下一段 2.2：正交补 S⊥ 与四基本子空间横排零空间铁律 →', DX, DY + 235, { px: 28, a: gCard * gin(s('D03')), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, D => { shotIntro(); shotQ1(); shotQ2(D); shotQ3(D); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
