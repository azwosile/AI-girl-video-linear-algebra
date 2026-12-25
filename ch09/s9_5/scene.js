// 第 9 章 9.5 Cayley–Hamilton 与极小多项式（Leon 9th Online §9.2 延伸 [待核对 Leon Online Ch8/Ch9 原书]）。
// 分镜：拆穿 det(AI-A) 伪证明（红色大叉）→ Jordan 块逐块熄灭连锁特效证毕 p_A(A)=O
//       → 特征多项式（块长相加）vs 极小多项式（取最大块阶数）对比条 + 四阶 J3(2)⊕J1(2) vs J2(2)⊕J2(2) 代入 (A-2I)^2 亮灯/全灭对照
//       → 可对角化 ⇔ 极小多项式无重根（diag(2,2,3) vs J2(2)⊕(3)）→ GPT 考研降幂神器 A=[[2,1],[1,1]] 算 A^3 与 A^-1 → 小结与 9.6 预告。
import { base, C, F, lerp, prog, smooth, smoother, outCubic, DX, DY, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_proud', 'ds_think', 'ds_happy', 'gpt_explain', 'gpt_point'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第九章 · 若尔当标准形',
    title: '9.5 凯莱–哈密顿与极小多项式',
    hi: 3,
    en: 'CAYLEY–HAMILTON & MINIMAL POLYNOMIAL',
    titleEnd: () => B.L('C02').s,
    titlePx: 74,
    pre: { C02: 0.4, D01: 0.3, C03: 0.3, C04: 0.5, D02: 0.4, C08: 0.3, C10: 0.5, C13: 0.5, D03: 0.4, G01: 0.4, C16: 0.5 },
    post: { C01: 0.5, C02: 0.6, C03: 0.5, C05: 0.5, C07: 0.6, C09: 0.6, C11: 0.6, C12: 0.5, C14: 0.6, C15: 0.5, G02: 0.6, G03: 0.5, C16: 0.5 },
    tail: 0.8,
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;

  const T = {
    o: L('C01').s,
    ch: L('C02').s,
    d1: L('D01').s,
    fk: L('C03').s,
    fk2: cue('C03', '伪证明'),
    sm: L('C04').s,
    kl: L('C05').s,
    kl2: cue('C05', '直接归零'),
    ex: L('C06').s,
    ex2: cue('C06', '全部熄灭'),
    qd: L('C07').s,
    d2: L('D02').s,
    mp: L('C08').s,
    mp2: cue('C08', '极小多项式'),
    rl: L('C09').s,
    rl2: cue('C09', '最大块阶数'),
    j4: L('C10').s,
    j4b: L('C11').s,
    j4c: cue('C11', '当场全灭'),
    j4d: cue('C11', '还亮着一个一'),
    j4e: L('C12').s,
    dg: L('C13').s,
    dg2: cue('C13', '没有任何重根'),
    c3: L('C14').s,
    c3b: cue('C14', '带二阶块'),
    dv: L('C15').s,
    d3: L('D03').s,
    g1: L('G01').s,
    g2: L('G02').s,
    g2b: cue('G02', '八A减三I'),
    g2c: cue('G02', '三I减A'),
    g3: L('G03').s,
    d4: L('D04').s,
    sum: L('C16').s,
    end: L('C17').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('sting', T.ch, 0.28);
  TL.sfx('pluck', T.d1, 0.28);
  TL.sfx('buzz', T.fk2, 0.28);
  TL.sfx('pop', T.sm, 0.28);
  TL.sfx('pop', T.kl2, 0.28);
  TL.sfx('ding_hi', T.ex2, 0.34);
  TL.sfx('sparkle', T.qd, 0.3);
  TL.sfx('pluck', T.d2, 0.28);
  TL.sfx('sting', T.mp2, 0.3);
  TL.sfx('pop', T.rl2, 0.28);
  TL.sfx('whoosh', T.j4, 0.28);
  TL.sfx('ding', T.j4c, 0.28);
  TL.sfx('impact', T.j4d, 0.3);
  TL.sfx('ding_hi', T.dg2, 0.34);
  TL.sfx('pop', T.c3b, 0.26);
  TL.sfx('pop', T.dv, 0.26);
  TL.sfx('pluck', T.d3, 0.28);
  TL.sfx('bell_soft', T.g1, 0.3);
  TL.sfx('ding', T.g2b, 0.3);
  TL.sfx('ding_hi', T.g2c, 0.32);
  TL.sfx('pluck', T.d4, 0.28);
  TL.sfx('shimmer', T.sum, 0.34);
  TL.sfx('shimmer', L('C17').e + 0.2, 0.38);

  // ── A：Cayley–Hamilton 伪证明打假 + Jordan 块逐块熄灭真证明 ──
  function shotA() {
    const a = B.win(T.o - 0.2, T.d2 - 0.3); if (a <= 0) return;
    const g0 = a * (1 - gin(T.sm - 0.2));
    if (g0 > 0) {
      ctag('凯莱–哈密顿定理', DX, DY - 385, { px: 38, a: g0 * gin(T.ch), color: C.peri, font: F.serif });
      B.card(DX, DY - 275, 740, 96, g0 * gin(T.ch), C.peri);
      texAt('ch', DX, DY - 275, 36, { alpha: g0 * gin(T.ch), reveal: rv(T.ch, 1.8) });
      const gf = g0 * gin(T.d1);
      if (gf > 0) {
        B.card(DX, DY - 40, 620, 120, gf, C.free);
        texAt('fake', DX, DY - 40, 36, { alpha: gf });
        B.cross(DX, DY - 40, prog(B.t, T.fk, T.fk + 0.45), gf, 68);
        ctag('t 是标量，A 是矩阵：绝不能直接塞进 det 里！', DX, DY + 90, { px: 28, a: gf * gin(T.fk2), color: C.free, font: F.serif });
      }
    }
    const g1 = a * gin(T.sm - 0.2);
    if (g1 > 0) {
      ctag('两步真证明：相似块对角 → 逐块熄灭！', DX, DY - 390, { px: 34, a: g1, color: OK, font: F.serif });
      B.card(DX, DY - 300, 740, 82, g1, C.peri);
      texAt('sim', DX, DY - 300, 32, { alpha: g1, reveal: rv(T.sm, 1.8) });
      // 3 块演示矩阵：随 ex2 进度从亮变暗（熄灭特效）
      const ext = smoother(prog(B.t, T.ex, T.ex2 + 0.5));
      const dim1 = lerp(1, 0.14, smoother(prog(ext, 0.0, 0.45)));
      const dim2 = lerp(1, 0.14, smoother(prog(ext, 0.25, 0.72)));
      const dim3 = lerp(1, 0.14, smoother(prog(ext, 0.5, 1.0)));
      B.jordanBlock(DX - 135, DY + 25, [
        { lam: 'λ₁', size: 2, col: C.peri, dim: dim1, label: dim1 < 0.3 ? '灭 → O' : '(t−λ₁)²' },
        { lam: 'λ₁', size: 1, col: C.i, dim: dim2, label: dim2 < 0.3 ? '灭 → O' : '(t−λ₁)' },
        { lam: 'λ₂', size: 2, col: C.k, dim: dim3, label: dim3 < 0.3 ? '灭 → O' : '(t−λ₂)²' },
      ], { a: g1, cell: 54, px: 24, title: ext > 0.85 ? 'p_A(J) = O（全部熄灭！）' : 'J = ⊕ J_r(λ)', titleCol: ext > 0.85 ? OK : C.ink });
      B.card(DX + 245, DY - 40, 330, 108, g1 * gin(T.kl), OK);
      texAt('kill', DX + 245, DY - 40, 26, { alpha: g1 * gin(T.kl) });
      ctag('代数重数 m_λ ≥ 每个块长 r', DX + 245, DY + 80, { px: 24, a: g1 * gin(T.ex), color: C.i });
      ctag('p_A(A) = P·O·P⁻¹ = O  ∎', DX + 245, DY + 145, { px: 28, a: g1 * gin(T.qd), color: OK, font: F.serif });
    }
  }

  // ── B：极小多项式定义 + 四阶 J3⊕J1 vs J2⊕J2 亮灯/全灭对照 ──
  function shotB() {
    const a = B.win(T.d2 - 0.2, T.dg - 0.3); if (a <= 0) return;
    const g0 = a * (1 - gin(T.j4 - 0.2));
    if (g0 > 0) {
      ctag('极小多项式 m_A(t)：最省次数的零化多项式', DX, DY - 390, { px: 34, a: g0 * gin(T.mp), color: C.peri, font: F.serif });
      B.card(DX, DY - 275, 840, 100, g0 * gin(T.rl), C.peri);
      texAt('minp', DX, DY - 275, 31, { alpha: g0 * gin(T.rl), reveal: rv(T.rl, 2.0) });
      // 块长相加 vs 取最大块长可视化对比（假设 λ=2 有 3 阶块 + 1 阶块）
      const gb = g0 * gin(T.rl);
      if (gb > 0) {
        B.youngDiagram(DX - 210, DY + 30, [2, 1, 1], { a: gb, cell: 48, title: 'λ=2 的块：3 阶 + 1 阶' });
        B.card(DX + 195, DY - 35, 390, 96, gb, C.i);
        ctag('特征多项式：块长全加', DX + 195, DY - 58, { px: 24, a: gb, color: C.i });
        ctag('3 + 1 = 4 次 → (t−2)⁴', DX + 195, DY - 12, { px: 28, a: gb, color: C.ink, font: F.serif });
        B.card(DX + 195, DY + 100, 390, 96, gb * gin(T.rl2), OK);
        ctag('极小多项式：只取最大块', DX + 195, DY + 77, { px: 24, a: gb * gin(T.rl2), color: OK });
        ctag('max(3, 1) = 3 次 → (t−2)³', DX + 195, DY + 123, { px: 28, a: gb * gin(T.rl2), color: OK, font: F.serif });
      }
    }
    const g1 = a * gin(T.j4 - 0.2);
    if (g1 > 0) {
      ctag('实战对照：代入 (A − 2I)² 谁全灭？谁还亮灯？', DX, DY - 390, { px: 32, a: g1, color: C.peri, font: F.serif });
      const sq = B.t >= T.j4b;
      // 左：J4a = J3(2) ⊕ J1(2) — 平方后右上角 (0,2) 仍亮着 1
      if (!sq) {
        B.jordanBlock(DX - 220, DY - 60, [
          { lam: '2', size: 3, col: C.peri },
          { lam: '2', size: 1, col: C.i },
        ], { a: g1, cell: 58, title: 'J₄ₐ = J₃(2) ⊕ J₁(2)', titleCol: C.peri });
      } else {
        B.mat(DX - 220, DY - 60, [[0, 0, 1, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], g1, {
          cw: 60, ch: 56, px: 32,
          col: (i, j) => (i === 0 && j === 2 ? C.free : C.inkMid),
          cell: (i, j) => (i === 0 && j === 2 ? { bg: C.free, a: 0.35, box: C.free } : null),
        });
        ctag('(J₄ₐ − 2I)² ≠ O（右上角还亮着 1！）', DX - 220, DY - 210, { px: 24, a: g1 * gin(T.j4d), color: C.free, font: F.serif });
      }
      // 右：J4b = J2(2) ⊕ J2(2) — 平方后全灭
      if (!sq) {
        B.jordanBlock(DX + 220, DY - 60, [
          { lam: '2', size: 2, col: OK },
          { lam: '2', size: 2, col: C.k },
        ], { a: g1, cell: 58, title: 'J₄_b = J₂(2) ⊕ J₂(2)', titleCol: OK });
      } else {
        B.mat(DX + 220, DY - 60, [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], g1, {
          cw: 60, ch: 56, px: 32,
          col: () => OK,
          cell: () => ({ bg: OK, a: 0.08 }),
        });
        ctag('(J₄_b − 2I)² = O（当场全灭！）', DX + 220, DY - 210, { px: 24, a: g1 * gin(T.j4c), color: OK, font: F.serif });
      }
      B.card(DX, DY + 215, 760, 96, g1 * gin(T.j4e), C.peri);
      texAt('j4', DX, DY + 215, 34, { alpha: g1 * gin(T.j4e) });
    }
  }

  // ── C：可对角化充要判据 + 整除性 + GPT 降幂与求逆神器 ──
  function shotC() {
    const a = B.win(T.dg - 0.2, T.sum - 0.3); if (a <= 0) return;
    const g0 = a * (1 - gin(T.d3 - 0.2));
    if (g0 > 0) {
      ctag('殿堂级判据：何时可对角化？', DX, DY - 390, { px: 36, a: g0, color: OK, font: F.serif });
      B.card(DX, DY - 285, 820, 92, g0, OK);
      texAt('diag', DX, DY - 285, 33, { alpha: g0, reveal: rv(T.dg, 1.8) });
      // 三阶对比：diag(2,2,3) vs J2(2) ⊕ (3)
      const gc = g0 * gin(T.c3);
      if (gc > 0) {
        B.jordanBlock(DX - 220, DY - 35, [
          { lam: '2', size: 1, col: OK },
          { lam: '2', size: 1, col: OK },
          { lam: '3', size: 1, col: C.i },
        ], { a: gc, cell: 58, title: '可对角化：无重根', titleCol: OK });
        B.jordanBlock(DX + 220, DY - 35, [
          { lam: '2', size: 2, col: C.free },
          { lam: '3', size: 1, col: C.i },
        ], { a: gc * gin(T.c3b), cell: 58, title: '不可对角化：带平方', titleCol: C.free });
        texAt('cmp3', DX, DY + 135, 28, { alpha: gc });
      }
      B.card(DX, DY + 245, 760, 82, g0 * gin(T.dv), C.k);
      texAt('div', DX, DY + 245, 31, { alpha: g0 * gin(T.dv) });
    }
    const g1 = a * gin(T.d3 - 0.2);
    if (g1 > 0) {
      ctag('GPT 考研降幂神器：算高次幂与逆矩阵！', DX, DY - 390, { px: 34, a: g1 * gin(T.g1), color: C.gpt, font: F.serif });
      B.card(DX, DY - 260, 760, 118, g1 * gin(T.g1), C.peri);
      texAt('fib', DX, DY - 260, 32, { alpha: g1 * gin(T.g1), reveal: rv(T.g1, 2.0) });
      B.card(DX, DY - 75, 860, 134, g1 * gin(T.g2), OK);
      texAt('pow', DX, DY - 75, 29, { alpha: g1 * gin(T.g2), reveal: rv(T.g2, 2.8) });
      ctag('A³ = 3A² − A = 3(3A − I) − A = 8A − 3I', DX, DY + 65, { px: 28, a: g1 * gin(T.g2b), color: C.peri, font: F.serif });
      ctag('A(3I − A) = I  ⇒  A⁻¹ = 3I − A（移项即出逆！）', DX, DY + 130, { px: 28, a: g1 * gin(T.g2c), color: OK, font: F.serif });
      ctag('同济对照：考研数学一常考把 Aᵏ 或 A⁻¹ 写成低次多项式', DX, DY + 225, { px: 25, a: g1 * gin(T.g3), color: C.gpt });
      ctag('连逆矩阵都能移项变出来，太省事了！', DX, DY + 285, { px: 26, a: g1 * gin(T.d4), color: C.ds });
    }
  }

  // ── D：小结与 9.6 预告 ──
  function shotD() {
    const a = B.win(T.sum - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.end - 0.2));
    if (g1 > 0) {
      [
        ['凯莱–哈密顿：Jordan 块逐块熄灭 ⇒ p_A(A) = O', C.peri, T.sum],
        ['极小多项式：指数取各特征值的最大块长 r_max(λ)', C.i, cue('C16', '极小多项式')],
        ['可对角化 ⇔ 极小多项式 m_A(t) 无重根', OK, cue('C16', '可对角化')],
      ].forEach(([s, col, t0], i) => ctag(s, DX, DY - 180 + i * 105, { px: 34, a: g1 * gin(t0), color: col, font: F.serif }));
    }
    const g2 = a * gin(T.end - 0.2);
    if (g2 > 0) {
      ctag('下一节', DX, DY - 140, { px: 34, a: g2, color: C.inkMid });
      ctag('万能公式：Aᵏ 与 e^(tA)', DX, DY - 25, { px: 76, a: g2 * gin(T.end + 0.3, 0.5), color: C.peri, font: F.serif });
      ctag('闭环第 8 章谱半径证明 · 破解重根 t e^(λt)', DX, DY + 95, { px: 30, a: g2 * gin(T.end + 0.8), color: OK });
    }
  }

  const SECS = [
    {
      t0: T.ch - 0.2, t1: T.d2 - 0.3, head: '凯莱–哈密顿',
      items: [
        ['p_A(A) = O（别硬塞 det！）', T.fk2, { color: C.free }],
        ['p_A(A) = P·p_A(J)·P⁻¹', T.sm, { color: C.peri }],
        ['每块 N_rʳ = O 全部熄灭', T.ex2, { color: OK }],
      ],
    },
    {
      t0: T.d2 - 0.2, t1: T.dg - 0.3, head: '极小多项式',
      items: [
        ['特征多项式：块长全加', T.rl],
        ['极小多项式：取最大块长', T.rl2, { color: C.peri }],
        ['3+1 → (t−2)³；2+2 → (t−2)²', T.j4e, { color: OK }],
      ],
    },
    {
      t0: T.dg - 0.2, t1: T.sum - 0.3, head: '判据与降幂',
      items: [
        ['可对角化 ⇔ m_A 无重根', T.dg2, { color: OK }],
        ['f(A) = O ⇔ m_A | f', T.dv, { color: C.k }],
        ['A²=3A−I ⇒ A³=8A−3I', T.g2b, { color: C.peri }],
        ['移项直接出 A⁻¹ = 3I−A', T.g2c, { color: OK }],
      ],
    },
    { t0: T.sum - 0.2, t1: 1e9, head: '小结', items: [['p_A(A)=O · m_A 无重根', T.sum, { color: C.peri }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotA(); shotB(); shotC(); shotD(); B.left(SECS); });
  }
  return { TL, draw };
}
