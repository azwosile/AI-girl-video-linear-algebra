// 特别篇 · 期末速成 x6：期中高频回炉 + 同济核心演练位（矩阵等价标准形 PAQ 与等价/相似/合同全景对照）。
// 100% 纯 Canvas 2D 矢量渲染，零版权扫描图依赖。
import {
  base, C, F, lerp, prog, smooth, smoother, outCubic,
  rgba, arrow, DX, DY, OK,
} from '../common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_think', 'ds_happy', 'ds_shock', 'ds_ask', 'ds_proud',
    'gpt_cross', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '特别篇 · 期末速成 x6',
    title: '期中回炉与等价标准形',
    hi: 4,
    en: 'MIDTERM RECALL & EQUIVALENCE',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, C10: 0.25, G04: 0.25, C16: 0.25, C18: 0.25 },
    post: { C02: 0.25, C05: 0.25, C09: 0.25, C13: 0.25, G05: 0.25, C17: 0.25, C18: 0.25 },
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
    c1: s('C01'), d1: s('D01'), c2: s('C02'),
    c3: s('C03'), d2: s('D02'), g1: s('G01'), g1blk: cue('G01', '分块结构'),
    c4: s('C04'), c5: s('C05'),
    c6: s('C06'), c7: s('C07'), c7u: cue('C07', '就得到U'),
    d3: s('D03'), g2: s('G02'), g2ori: cue('G02', '原矩阵A'),
    c8: s('C08'), c9: s('C09'),
    c10: s('C10'), c11: s('C11'), c11u: cue('C11', '唯一线性表示'),
    c12: s('C12'), c12b: cue('C12', 't等于二'),
    d4: s('D04'), g3: s('G03'), c13: s('C13'), c13p: cue('C13', '正交补'),
    g4: s('G04'), c14: s('C14'), c14e: cue('C14', '矩阵等价标准形'),
    c15: s('C15'), d5: s('D05'), g5: s('G05'), g5red: cue('G05', '零空间彻底变成'),
    c16: s('C16'), c16s: cue('C16', '相似是'), c16c: cue('C16', '合同是'),
    c17: s('C17'), c18: s('C18'), d6: s('D06'),
  };

  TL.sfx('swoosh_in', 0.3, 0.4);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('buzz', T.g1, 0.26);
  TL.sfx('pop', T.g1blk, 0.28);
  TL.sfx('ding_hi', T.c5, 0.32);
  TL.sfx('swoosh_in', T.c6, 0.32);
  TL.sfx('pop', T.c7u, 0.28);
  TL.sfx('buzz', T.g2, 0.28);
  TL.sfx('ding', T.c8 + 1.5, 0.28);
  TL.sfx('sparkle', T.c9, 0.3);
  TL.sfx('swoosh_in', T.c10, 0.32);
  TL.sfx('pop', T.c11u, 0.26);
  TL.sfx('slam', T.c12 + 1.0, 0.28);
  TL.sfx('slam', T.c12b + 0.8, 0.28);
  TL.sfx('bell_soft', T.g3, 0.28);
  TL.sfx('ding_hi', T.c13p, 0.32);
  TL.sfx('sting', T.g4, 0.3);
  TL.sfx('ding_hi', T.c14e, 0.32);
  TL.sfx('pluck', T.d5, 0.25);
  TL.sfx('buzz', T.g5, 0.3);
  TL.sfx('pop', T.c16, 0.26);
  TL.sfx('pop', T.c16s, 0.26);
  TL.sfx('pop', T.c16c, 0.26);
  TL.sfx('sparkle', T.c17, 0.34);
  TL.sfx('shimmer', T.c18, 0.32);
  TL.sfx('ding_hi', T.d6, 0.3);

  // ── Shot 1: 开场 + 2025 Q3(1) 分块速解 AX = B ──
  function shot2025() {
    const aIntro = B.win(T.c1, T.c3 - 0.15);
    if (aIntro > 0) {
      B.card(DX, DY - 120, 740, 120, aIntro * gin(T.c1 + 0.4), C.peri);
      ctag('期中基础模块：Ch1–Ch3 在期末固定占 25%–35%', DX, DY - 120, { px: 30, a: aIntro * gin(T.c1 + 0.4), color: C.peri, font: F.serif });
      ['矩阵方程 AX = B', '四基本子空间 + RREF', '含参讨论 + 等价标准形'].forEach((t, i) => {
        const g = aIntro * gin(T.c2 + i * 0.6);
        B.xcard(t, DX - 260 + i * 260, DY + 95, 240, 92, g, i === 2 ? OK : C.i, 22);
      });
    }

    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.g1 - 0.2, T.g1 + 0.6));
    B.examCard('2025 期末 · Q3(1) · 17 分', '分块结构速解矩阵方程 AX = B', [
      'A = diag(I₂, [[3, 1], [1, 3]])，B 前两行全零，',
      '!求 4×2 矩阵 X 满足 AX = B。',
      '?绝不硬拼 4×8 消元！',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.d2);
    if (g1 > 0) {
      B.qhead('2025 Q3(1) · 先看分块结构，十秒解二阶逆', g1, C.peri);
      B.card(DX, DY - 210, 760, 180, g1, C.i);
      texAt('ab25', DX, DY - 210, 26, { alpha: g1 });

      // D02 硬做 4×8 消元打叉
      const gBad = a * B.win(T.d2, T.c4 - 0.1);
      if (gBad > 0) {
        B.xcard('硬拼 [A | B] 4×8 高斯消元？太慢！', DX, DY + 30, 560, 82, gBad, C.free, 28);
        B.cross(DX, DY + 30, prog(B.t, T.g1, T.g1 + 0.4), gBad, 46);
      }

      // C04–C05 二阶求逆 + 完整解
      const g2 = a * gin(T.c4 - 0.1);
      if (g2 > 0) {
        B.card(DX - 195, DY + 95, 380, 150, g2, C.peri);
        texAt('inv25', DX - 195, DY + 95, 27, { alpha: g2, reveal: rv(T.c4, 1.4) });
        arrow(ctx, [DX + 8, DY + 95], [DX + 78, DY + 95], { color: OK, width: 6, head: 18, alpha: g2 * gin(T.c5 - 0.3) });
        B.answer('x25', DX + 235, DY + 95, 27, g2 * gin(T.c5 - 0.2), { w: 280, h: 210, col: OK });
        ctag('代回 AX = B 两列全吻合 ✓', DX, DY + 260, { px: 26, a: g2 * gin(T.c5 + 0.8), color: OK, font: F.serif });
      }
    }
  }

  // ── Shot 2: 2021A Q5 / 2024A Q3(a) RREF 四基本子空间 ──
  function shotFourSub() {
    const a = B.win(T.c6 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c7 - 0.2, T.c7 + 0.6));
    B.examCard('2021A Q5 · 12 分（同款 2024A Q3）', 'RREF 一次读出四基本子空间', [
      'A = [[1, 1, 2], [0, 1, 1], [0, 2, 2]]',
      '!求 R(A), N(Aᵀ), R(Aᵀ), N(A) 的基。',
    ], a, { dock, ySide: 270 });

    const g1 = a * gin(T.c7);
    if (g1 > 0) {
      B.qhead('一次行最简形 U，四个空间一锅端', g1, C.peri);
      B.card(DX, DY - 245, 760, 138, g1, C.i);
      texAt('au21', DX, DY - 245, 27, { alpha: g1, reveal: rv(T.c7, 2.0) });

      // D03 → G02 列空间取原矩阵列排雷
      const gTrap = a * B.win(T.d3, T.c8 - 0.1);
      if (gTrap > 0) {
        B.xcard('错：直接取 U 的前两列 (1,0,0), (0,1,0)？', DX, DY - 40, 620, 78, gTrap, C.free, 26);
        B.cross(DX, DY - 40, prog(B.t, T.g2, T.g2 + 0.4), gTrap, 42);
        B.xcard('对：回原矩阵 A 取主元列 → (1,0,0)ᵀ, (1,1,2)ᵀ', DX, DY + 95, 680, 82, gTrap * gin(T.g2ori), OK, 26);
      }

      // C08–C09 Strang 四空间正交十字图
      const g4 = a * gin(T.c8 - 0.1);
      if (g4 > 0) {
        const boxes = [
          [DX - 210, DY - 35, '行空间 R(Aᵀ) · dim=2', '(1, 0, 1)ᵀ, (0, 1, 1)ᵀ', C.i],
          [DX - 210, DY + 115, '零空间 N(A) · dim=1', '(−1, −1, 1)ᵀ', C.peri],
          [DX + 210, DY - 35, '列空间 R(A) · dim=2', '原列 (1,0,0)ᵀ, (1,1,2)ᵀ', OK],
          [DX + 210, DY + 115, '左零空间 N(Aᵀ) · dim=1', 'R₃−2R₂ ⇒ (0, −2, 1)ᵀ', C.k],
        ];
        boxes.forEach(([bx, by, hd, bd, col], i) => {
          const gi = g4 * gin(T.c8 + i * 0.45);
          B.card(bx, by, 370, 112, gi, col);
          ctag(hd, bx, by - 24, { px: 22, a: gi, color: col, font: F.serif });
          ctag(bd, bx, by + 20, { px: 23, a: gi, color: C.ink });
        });
        // 正交符号 ⊥
        ctag('⊥  (2+1=3)', DX - 210, DY + 40, { px: 22, a: g4 * gin(T.c9), color: OK, font: F.serif });
        ctag('⊥  (2+1=3)', DX + 210, DY + 40, { px: 22, a: g4 * gin(T.c9), color: OK, font: F.serif });
        B.card(DX, DY + 250, 790, 88, g4 * gin(T.c9), OK);
        texAt('sub21', DX, DY + 250, 24, { alpha: g4 * gin(T.c9) });
      }
    }
  }

  // ── Shot 3: 2018A Q2 含参线性表示 + 原卷真实空集 + 变式 S⊥ ──
  function shot2018() {
    const a = B.win(T.c10 - 0.1, T.g4 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c11 - 0.2, T.c11 + 0.6));
    B.examCard('2018A · Q2 · 20 分大题', '含参线性表示与正交补 S⊥', [
      'α₁=(1,−1,1)ᵀ, α₂=(1,t,1)ᵀ, α₃=(t,1,2)ᵀ',
      'β = (4, t², −4)ᵀ',
      '!讨论唯一 / 无解 / 不唯一，并求 S 与 S⊥。',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c11);
    if (g1 > 0) {
      B.qhead('2018A Q2 · 先算行列式卡临界点，再逐点代入比秩', g1, C.peri);
      B.card(DX, DY - 245, 700, 120, g1, C.i);
      texAt('det18', DX, DY - 245, 28, { alpha: g1, reveal: rv(T.c11, 1.6) });

      const gTree = g1 * (1 - gin(T.c13 - 0.15));
      if (gTree > 0) {
        B.tree(DX, DY - 95, '临界点：t = −1 与 t = 2', [
          { text: 't ≠ −1 且 t ≠ 2', sub: 'det M ≠ 0 → 唯一表示', col: OK, at: T.c11u },
          { text: 't = −1', sub: '0 = 5 矛盾 → 无解', col: C.free, at: T.c12 },
          { text: 't = 2', sub: '0 = −8 矛盾 → 无解', col: C.free, at: T.c12b },
        ], gTree, { dx: 270, dy: 145, at0: T.c11u });
        B.xcard('原卷真实结论：不存在使表示不唯一的 t（空集满分！）', DX, DY + 215, 740, 76, gTree * gin(T.g3), C.gpt, 25);
      }

      const gVar = g1 * gin(T.c13 - 0.15);
      if (gVar > 0) {
        B.card(DX, DY - 20, 790, 128, gVar, OK);
        ctag('一字变式演练：β₃ = −4 改为 +4 → t = 2 无穷多解', DX, DY - 55, { px: 25, a: gVar, color: C.peri, font: F.serif });
        texAt('var18', DX, DY + 12, 24, { alpha: gVar, reveal: rv(T.c13, 2.0) });
        B.xcard('求 S⊥：把 α₁, α₂ 横排成行求零空间 → (1, 0, −1)ᵀ', DX, DY + 145, 720, 74, gVar * gin(T.c13p), OK, 26);
      }
    }
  }

  // ── Shot 4: 同济核心演练 · 矩阵等价标准形 PAQ + 行/列红线 ──
  function shotEquiv() {
    const a = B.win(T.g4 - 0.1, T.c16 - 0.15); if (a <= 0) return;
    B.qhead('【同济演练】矩阵等价标准形 PAQ = diag(E_r, O)', a, C.gpt);
    // 左行右列双侧消元步进
    const gMat = a * (1 - gin(T.d5 - 0.15));
    if (gMat > 0) {
      const S0 = [[1, 1, 2], [0, 1, 1], [0, 2, 2]];
      const S1 = [[1, 0, 1], [0, 1, 1], [0, 0, 0]];
      const S2 = [[1, 0, 0], [0, 1, 0], [0, 0, 0]];
      B.drill(gMat, [
        {
          mat: [S0, S1, S2], T: [-1, T.g4 + 1.5, T.c14 + 0.5],
          x: DX, y: DY - 175, px: 42, cw: 78,
          hi: (i, j, k) => (k === 2 && i < 2 && j < 2 ? OK : (k === 2 && (i === 2 || j === 2) ? C.inkMid : null)),
        },
      ]);
      ctag('左乘 P（行变换）→ U；再右乘 Q（C₃−C₁−C₂）→ diag(E₂, 0)！', DX, DY - 20, {
        px: 25, a: gMat * gin(T.c14), color: OK, font: F.serif,
      });
      B.card(DX, DY + 110, 820, 118, gMat * gin(T.c14e), OK);
      texAt('paq', DX, DY + 110, 24, { alpha: gMat * gin(T.c14e) });
      B.card(DX, DY + 245, 620, 74, gMat * gin(T.c15), C.i);
      texAt('rkineq', DX, DY + 245, 29, { alpha: gMat * gin(T.c15) });
    }

    // D05 → G05 合法边界红线对比
    const gRed = a * gin(T.d5 - 0.15);
    if (gRed > 0) {
      B.card(DX - 210, DY - 50, 370, 220, gRed, OK);
      ctag('仅初等行变换 (PA = U)', DX - 210, DY - 125, { px: 24, a: gRed, color: OK, font: F.serif });
      ctag('N(U) = Span{(−1, −1, 1)ᵀ}', DX - 210, DY - 50, { px: 24, a: gRed, color: C.ink });
      ctag('✓ 解方程组 / 求逆合法', DX - 210, DY + 20, { px: 24, a: gRed, color: OK, font: F.serif });

      B.card(DX + 210, DY - 50, 370, 220, gRed, C.free);
      ctag('混用列变换 (PAQ)', DX + 210, DY - 125, { px: 24, a: gRed, color: C.free, font: F.serif });
      ctag('N(PAQ) = Span{(0, 0, 1)ᵀ}', DX + 210, DY - 50, { px: 24, a: gRed * gin(T.g5red), color: C.free });
      ctag('✗ 未知量混洗，解集被毁！', DX + 210, DY + 20, { px: 24, a: gRed * gin(T.g5), color: C.free, font: F.serif });

      B.xcard('列变换红线：仅准用于求秩、算行列式、化等价标准形！', DX, DY + 175, 760, 76, gRed * gin(T.g5), C.free, 26);
    }
  }

  // ── Shot 5: 等价 / 相似 / 合同全景对照 + 套路卡 ──
  function shotTriRel() {
    const a = B.win(T.c16 - 0.1, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.c18 - 0.15));
    if (g1 > 0) {
      B.qhead('全学期总纲：等价 vs 相似 vs 合同全景对照', g1, C.peri);
      const stage = B.t < T.c16s ? 1 : (B.t < T.c16c ? 2 : 3);
      B.triRel(stage, g1, { y: DY - 10 });
      ctag('相似 / 合同 ⇒ 必等价；唯有正交变换让实对称阵既相似又合同！', DX, DY + 285, {
        px: 25, a: g1 * gin(T.c17), color: OK, font: F.serif,
      });
    }
    const g2 = a * gin(T.c18 - 0.15);
    if (g2 > 0) {
      B.qhead('第六段 · 考场套路卡', g2, C.peri);
      B.card(DX, DY - 60, 820, 210, g2, OK);
      ctag('套路卡 ⑪ · 期中回炉与三关系红线', DX, DY - 125, { px: 30, a: g2, color: OK, font: F.serif });
      ctag('矩阵方程先看分块 · RREF 原列看列空间 · 行操作读左零空间', DX, DY - 55, { px: 24, a: g2, color: C.ink });
      ctag('等价看秩 · 相似看特征值 · 合同看 (p,q) · 解方程严禁列变换', DX, DY + 5, { px: 24, a: g2, color: C.peri });
      ctag('下一段：五大高频证明母题压轴 →', DX, DY + 170, { px: 32, a: g2 * gin(T.d6), color: C.ds, font: F.serif });
    }
  }

  const SECS = [
    {
      t0: T.g4 - 0.1, t1: 1e9, head: '等价标准形与三关系',
      items: [
        ['PAQ = diag(E_r, O) 仅保秩', T.c14, { color: C.i }],
        ['解方程/求逆绝不混用列变换', T.g5, { color: C.free }],
        ['等价 · 相似 · 合同全景表', T.c16, { color: OK }],
      ],
    },
  ];

  function draw(t) {
    B.frame(t, () => {
      shot2025();
      shotFourSub();
      shot2018();
      shotEquiv();
      shotTriRel();
      B.left(SECS);
    });
  }
  return { TL, draw };
}
