// 期末分专题精讲 3 · 第 1 段 s1：矛盾方程组与正规方程（100% 纯 Canvas 2D，零左栏叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smoother, rgba, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_shock', 'ds_proud',
    'gpt_point', 'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 3 · 最小二乘与数据拟合',
    title: '3.1 矛盾方程与正规方程',
    hi: 4,
    en: 'NORMAL EQUATIONS · AᵀAx̂ = Aᵀb',
    titleEnd: () => B.L('C03').s,
    titlePx: 70,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, C08: 0.25, C10: 0.25, C13: 0.25 },
    post: { C02: 0.25, G01: 0.25, C07: 0.25, C09: 0.25, G02: 0.25, D03: 0.25 },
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
    c1: s('C01'), d1: s('D01'),
    c2: s('C02'), c2drop: cue('C02', '垂直落下一条垂线'), c2eq: cue('C02', '正规方程A转置A'),
    c3: s('C03'), c4: s('C04'), c4sym: cue('C04', '得到对称阵'),
    c5: s('C05'), c5sol: cue('C05', '算出x帽'),
    g1: s('G01'), g1ok: cue('G01', '残差严格正交'),
    c6: s('C06'), c6chg: cue('C06', '第二行变成了加x二'),
    c7: s('C07'), c7ok: cue('C07', '点乘全是零'),
    c8: s('C08'), c9: s('C09'), c9sol: cue('C09', '解出三分之四'),
    c10: s('C10'), d2: s('D02'),
    c11: s('C11'), c11rref: cue('C11', '化简解出'),
    c12: s('C12'), c12p: cue('C12', '投影点永远都是同一个'),
    g2: s('G02'), g2no: cue('G02', '根本不可逆'),
    c13: s('C13'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('pop', T.c2drop, 0.28);
  TL.sfx('ding_hi', T.c2eq, 0.32);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('pop', T.c4sym, 0.28);
  TL.sfx('ding_hi', T.c5sol, 0.32);
  TL.sfx('sparkle', T.g1ok, 0.34);
  TL.sfx('swoosh_in', T.c6, 0.32);
  TL.sfx('buzz', T.c6chg, 0.28);
  TL.sfx('ding_hi', T.c7ok, 0.32);
  TL.sfx('swoosh_in', T.c8, 0.32);
  TL.sfx('ding', T.c9sol, 0.3);
  TL.sfx('swoosh_in', T.c10, 0.32);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('pop', T.c11rref, 0.28);
  TL.sfx('sparkle', T.c12p, 0.34);
  TL.sfx('buzz', T.g2no, 0.3);
  TL.sfx('shimmer', T.c13, 0.32);
  TL.sfx('ding_hi', T.d3, 0.3);

  // 辅助：纯 Canvas 2D 伪 3D 投影垂面 R(A) 与垂直误差向量 r = b - Ax̂
  function drawProjPlane(cx, cy, dropP, a) {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha = a;
    // 透视平行四边形 R(A)
    const pts = [
      [cx - 260, cy + 75],
      [cx + 150, cy + 125],
      [cx + 280, cy - 15],
      [cx - 130, cy - 65],
    ];
    ctx.fillStyle = rgba(C.i, 0.14);
    ctx.strokeStyle = C.i;
    ctx.lineWidth = 3;
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctag('列空间 R(A)', cx + 165, cy + 88, { px: 22, a, color: C.i, font: F.serif });

    const O = [cx - 125, cy + 32];
    const P = [cx + 85, cy + 18];
    const Bpt = [cx + 85, cy - 165];

    // 向量 b
    arrow(ctx, O, Bpt, { color: C.peri, width: 5, head: 16, alpha: a });
    ctag('b（不在平面内）', Bpt[0] + 108, Bpt[1] + 6, { px: 23, a, color: C.peri, font: F.serif });

    // 聚光灯垂线降落动画
    const dp = smoother(dropP);
    if (dp > 0) {
      const tip = [P[0], lerp(Bpt[1], P[1], dp)];
      arrow(ctx, P, Bpt, { color: C.free, width: 4, head: 14, alpha: a * dp, dash: [8, 6] });
      arrow(ctx, O, [lerp(O[0], P[0], dp), lerp(O[1], P[1], dp)], { color: OK, width: 5, head: 16, alpha: a * dp });
      B.dot(tip[0], tip[1], 7, OK, a * dp);
      // 直角符号
      ctx.strokeStyle = C.free;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(P[0] - 18, P[1] + 1);
      ctx.lineTo(P[0] - 18, P[1] - 17);
      ctx.lineTo(P[0], P[1] - 18);
      ctx.stroke();
      ctag('p = Ax̂（最近投影）', P[0] + 55, P[1] + 38, { px: 22, a: a * dp, color: OK, font: F.serif });
      ctag('r = b − Ax̂ ⊥ R(A)', P[0] + 112, (P[1] + Bpt[1]) / 2, { px: 22, a: a * dp, color: C.free, font: F.serif });
    }
    ctx.restore();
  }

  // Shot 1: 开场伪 3D 垂面与正规方程由来
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('近 9 套期末正卷 9/9 全勤 · 几何本质：从 b 朝列空间落垂线！', a, C.peri);
    const dp = prog(B.t, T.c2drop, T.c2drop + 1.8);
    drawProjPlane(DX, DY - 20, dp, a * gin(T.c1 + 0.3));
    const geq = a * gin(T.c2eq);
    if (geq > 0) {
      B.card(DX, DY + 215, 790, 94, geq, OK);
      texAt('norm_eq', DX, DY + 215, 29, { alpha: geq, reveal: rv(T.c2eq, 1.8) });
    }
  }

  // Shot 2: 2021A Q6 完整手算 + 残差正交验算
  function shot2021() {
    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2021A 期末 · Q6 · 12 分', '矛盾方程组正规方程与残差验算', [
      '−x₁ + x₂ = 2,   2x₁ − x₂ = 5,   x₁ − 2x₂ = 2',
      '!求最小二乘解 x̂，并验算残差正交！',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c4);
    if (g1 > 0) {
      B.qhead('2021A Q6 · 对角元 = 列长平方 · 非对角 = 两列点积', g1, C.peri);
      B.card(DX, DY - 150, 810, 145, g1, C.i);
      texAt('q21_sys', DX, DY - 150, 23, { alpha: g1, reveal: rv(T.c4sym, 2.5) });
      ctag('det(AᵀA) = 36 − 25 = 11  ⇒  伴随求逆立刻解出 x̂！', DX, DY - 42, {
        px: 23, a: g1 * gin(T.c5sol), color: OK, font: F.serif,
      });

      const gr = g1 * gin(T.g1);
      if (gr > 0) {
        B.card(DX, DY + 100, 800, 160, gr, OK);
        texAt('q21_res', DX, DY + 100, 25, { alpha: gr, reveal: rv(T.g1, 1.8) });
        B.xcard('3 秒防翻车验算：(3,1,1)·(−1,2,1)=0  ·  (3,1,1)·(1,−1,−2)=0 ✓', DX, DY + 235, 790, 70, gr * gin(T.g1ok), OK, 22);
      }
    }
  }

  // Shot 3: 2015A Q8 / 模1 Q6（只改一处符号防背题）
  function shot2015() {
    const a = B.win(T.c6 - 0.1, T.c8 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c7 - 0.2, T.c7 + 0.6));
    B.examCard('2015A Q8 · 模1 Q6 · 10–15 分', '警惕仅改一处符号的姊妹题！', [
      '−x₁ + x₂ = 10,   2x₁ + x₂ = 5,   x₁ − 2x₂ = 20',
      '!对比 2021A Q6：第二行变成 +x₂ 且右端全变！',
    ], a, { dock, ySide: 280, col: C.free });

    const g1 = a * gin(T.c7);
    if (g1 > 0) {
      B.qhead('绝不背答案：重新算点积 AᵀA 与 Aᵀb，再用残差兜底！', g1, C.peri);
      B.card(DX, DY - 110, 810, 155, g1, C.peri);
      texAt('q15_sys', DX, DY - 110, 23, { alpha: g1, reveal: rv(T.c7, 2.2) });
      B.xcard('det(AᵀA) = 36 − 1 = 35  ⇒  x̂ = (95/35, −130/35)ᵀ = (19/7, −26/7)ᵀ', DX, DY + 45, 790, 72, g1 * gin(T.c7 + 3.0), C.i, 22);
      B.xcard('残差 r = (23/7)(5, 1, 3)ᵀ：点乘 A 两列 −5+2+3=0、5+1−6=0 ✓', DX, DY + 150, 790, 74, g1 * gin(T.c7ok), OK, 22);
    }
  }

  // Shot 4: 2019B Q8
  function shot2019() {
    const a = B.win(T.c8 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c9 - 0.2, T.c9 + 0.6));
    B.examCard('2019B 期末 · Q8 · 10 分', '隐形直线拟合正规方程', [
      'x₁ + 0x₂ = 1,   x₁ + 3x₂ = 4,   x₁ + 6x₂ = 5',
      '?本质：拿直线 x₁ + tx₂ 拟合 (0,1), (3,4), (6,5)！',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c9);
    if (g1 > 0) {
      B.qhead('2019B Q8 · det(AᵀA) = 135 − 81 = 54 → 秒解', g1, OK);
      B.card(DX, DY - 75, 810, 155, g1, OK);
      texAt('q19_sys', DX, DY - 75, 24, { alpha: g1, reveal: rv(T.c9, 1.8) });
      B.xcard('残差 r = (−1/3, 2/3, −1/3)ᵀ：和为 0 且 0 + 2 − 2 = 0，两列全正交 ✓', DX, DY + 100, 790, 76, g1 * gin(T.c9sol), OK, 23);
    }
  }

  // Shot 5: 2024A Q4(2) 秩亏无穷多解 + 唯一投影动态滑块
  function shot2024() {
    const a = B.win(T.c10 - 0.1, T.c13 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c11 - 0.2, T.c11 + 0.6));
    B.examCard('2024A 期末 · Q4(2) · 24 分后半', '重磅彩蛋：列相关秩亏最小二乘！', [
      'A = [[1, 1, −3], [1, 1, −3], [−3, −3, 5]],  b = (0, 1, 0)ᵀ',
      '!前两列相同 ⇒ det(AᵀA) = 0 不可逆！怎么办？',
    ], a, { dock, ySide: 280, col: C.gpt });

    const g1 = a * gin(T.c11);
    if (g1 > 0) {
      B.qhead('AᵀA 不可逆 ≠ 无解！回到增广行化简解出无穷多通解！', g1, C.peri);
      B.card(DX, DY - 190, 810, 155, g1, C.i);
      texAt('q24_rref', DX, DY - 190, 22, { alpha: g1, reveal: rv(T.c11rref, 1.6) });

      const gSol = g1 * gin(T.c12);
      if (gSol > 0) {
        B.card(DX, DY + 25, 810, 165, gSol, OK);
        texAt('q24_sol', DX, DY + 25, 22, { alpha: gSol, reveal: rv(T.c12, 1.8) });

        // 动态 t 读数条：不同 t 产出完全相同的唯一投影 p
        const tv = lerp(-2.0, 2.0, 0.5 + 0.5 * Math.sin(B.t * 1.4));
        const x1v = -0.625 - tv;
        ctag(`试取 t = ${tv.toFixed(1)} ⇒ x̂ = (${x1v.toFixed(2)}, ${tv.toFixed(1)}, −0.38)ᵀ ⇒ Ax̂ 恒等于 (0.5, 0.5, 0)ᵀ ✓`, DX, DY + 150, {
          px: 20, a: gSol * gin(T.c12p), color: OK, font: F.serif,
        });
      }
      B.xcard('防坑红线：列相关时绝不能套 (AᵀA)⁻¹Aᵀb，务必行化简 (AᵀA | Aᵀb)！', DX, DY + 240, 800, 70, g1 * gin(T.g2), C.free, 22);
    }
  }

  // Shot 6: 套路卡收尾
  function shotOutro() {
    const a = B.win(T.c13 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('3.1 矛盾方程组与正规方程 · 考场套路卡', a, C.peri);
    [
      '① 几何本质：b 朝 R(A) 落垂线，Aᵀ(b − Ax̂) = 0 ⟺ AᵀAx̂ = Aᵀb',
      '② 2×2 可逆阵直接伴随求逆；列相关或高阶阵用增广行化简写自由参数通解',
      '③ 绝不凭记忆背姊妹题答案，每改一个符号 AᵀA 都会大变',
      '④ 考场 3 秒防翻车验算：r = b − Ax̂ 必须满足 Aᵀr = 0！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 185 + i * 95, 800, 74, a * gin(T.c13 + i * 0.5), i === 3 ? OK : C.peri, 22);
    });
    ctag('下一段 3.2：直线与二次曲线拟合 · 现场抓包民间答案错算直线 →', DX, DY + 235, {
      px: 26, a: a * gin(T.d3), color: C.ds, font: F.serif,
    });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shot2021(); shot2015(); shot2019(); shot2024(); shotOutro(); });
  }
  return { TL, draw };
}
