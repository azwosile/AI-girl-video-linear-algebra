// 特别篇 · 期末速成 x7：五大高频证明母题压轴。
// 100% 纯 Canvas 2D 矢量渲染，零版权扫描图依赖。
import {
  base, C, F, lerp, prog, smooth, smoother, outCubic,
  rgba, arrow, DX, DY, OK,
} from '../common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_happy', 'ds_ask', 'ds_proud',
    'gpt_cross', 'gpt_explain', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '特别篇 · 期末速成 x7',
    title: '五大高频证明母题',
    hi: 2,
    en: 'FIVE CORE PROOF TEMPLATES',
    titleEnd: () => B.L('C03').s,
    titlePx: 80,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, C10: 0.25, C13: 0.25, C17: 0.25, C20: 0.25 },
    post: { C02: 0.25, G02: 0.25, C09: 0.25, G03: 0.25, G04: 0.25, G05: 0.25, C20: 0.25 },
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
    c3: s('C03'), c4: s('C04'), d2: s('D02'), g1: s('G01'),
    c5: s('C05'), c5k: cue('C05', '左乘x转置'), g2: s('G02'),
    c6: s('C06'), c7: s('C07'), c8: s('C08'), c9: s('C09'),
    c10: s('C10'), c11: s('C11'), c11nz: cue('C11', '非零向量'),
    c12: s('C12'), d3: s('D03'), g3: s('G03'),
    c13: s('C13'), c14: s('C14'), c14u: cue('C14', '绝对值等于一'),
    c15: s('C15'), c16: s('C16'), g4: s('G04'),
    c17: s('C17'), c18: s('C18'), c19: s('C19'), g5: s('G05'),
    c20: s('C20'), d4: s('D04'),
  };

  TL.sfx('swoosh_in', 0.3, 0.4);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('pop', T.c2, 0.28);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('buzz', T.g1, 0.28);
  TL.sfx('ding_hi', T.c5k, 0.32);
  TL.sfx('sparkle', T.g2, 0.28);
  TL.sfx('swoosh_in', T.c6, 0.32);
  TL.sfx('pop', T.c7, 0.28);
  TL.sfx('ding_hi', T.c9, 0.32);
  TL.sfx('swoosh_in', T.c10, 0.32);
  TL.sfx('pop', T.c11nz, 0.28);
  TL.sfx('ding_hi', T.c12 + 1.5, 0.32);
  TL.sfx('bell_soft', T.g3, 0.28);
  TL.sfx('swoosh_in', T.c13, 0.32);
  TL.sfx('ding_hi', T.c14u, 0.32);
  TL.sfx('pop', T.c15, 0.28);
  TL.sfx('ding', T.c16 + 1.5, 0.3);
  TL.sfx('buzz', T.g4, 0.24);
  TL.sfx('swoosh_in', T.c17, 0.32);
  TL.sfx('pop', T.c18, 0.28);
  TL.sfx('ding_hi', T.c19, 0.32);
  TL.sfx('bell_soft', T.g5, 0.28);
  TL.sfx('shimmer', T.c20, 0.34);
  TL.sfx('ding_hi', T.d4, 0.3);

  // ── 开场：五把破题钥匙预览 ──
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    ctag('十一份期末卷十份考证明 · 记准五把“第一行破题钥匙”', DX, DY - 290, { px: 28, a: a * gin(T.c1 + 0.4), color: C.peri, font: F.serif });
    const keys = [
      ['🔑1  左乘 xᵀ 配 ‖Ax‖²', C.peri],
      ['🔑2  B 的列装进 N(A)', OK],
      ['🔑3  抄 Ax=λx 标 x≠0', C.i],
      ['🔑4  正交取模 / 做内积', C.k],
      ['🔑5  移项凑核 + 维数天平', C.gpt],
    ];
    keys.forEach(([txt, col], i) => {
      const g = a * gin(T.c2 + i * 0.28);
      B.xcard(txt, DX, DY - 175 + i * 95, 560, 72, g, col, 27);
    });
  }

  // ── 母题 1：N(A) = N(AᵀA) ──
  function shotM1() {
    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2025 Q7(1) · 2021A Q8(b)', '母题一：N(A) = N(AᵀA)', [
      '对任意 m × n 实矩阵 A，',
      '!证明 Ax = 0 与 AᵀAx = 0 同解。',
      '?推论：rank(AᵀA) = rank(A)',
    ], a, { dock, ySide: 270 });

    const g1 = a * gin(T.c4);
    if (g1 > 0) {
      B.qhead('破题钥匙 ①：反向证明两边左乘 xᵀ 配 ‖Ax‖² = 0', g1, C.peri);
      B.card(DX, DY - 245, 760, 84, g1, OK);
      ctag('正向 ⊆（一行秒杀）', DX - 260, DY - 245, { px: 22, a: g1, color: OK, font: F.serif });
      texAt('m1_fwd', DX + 75, DY - 245, 28, { alpha: g1 });

      // D02 → G01 打假 (Aᵀ)⁻¹
      const gBad = a * B.win(T.d2, T.c5 - 0.1);
      if (gBad > 0) {
        B.card(DX, DY - 40, 740, 150, gBad, C.free);
        ctag('错法：两边左乘 (Aᵀ)⁻¹ 消掉 Aᵀ？', DX, DY - 75, { px: 28, a: gBad, color: C.free, font: F.serif });
        ctag('反例：A 为 3×2 长方形阵，Aᵀ 为 2×3 根本不可逆！', DX, DY - 10, { px: 24, a: gBad * gin(T.g1), color: C.ink });
        B.cross(DX, DY - 75, prog(B.t, T.g1, T.g1 + 0.4), gBad, 44);
      }

      // C05–G02 正确反向 + 推论
      const gOk = a * gin(T.c5 - 0.1);
      if (gOk > 0) {
        B.card(DX, DY - 45, 830, 128, gOk, C.peri);
        ctag('🔑 钥匙一：左乘 xᵀ', DX, DY - 85, { px: 24, a: gOk, color: C.peri, font: F.serif });
        texAt('m1_bwd', DX, DY - 20, 24, { alpha: gOk, reveal: rv(T.c5, 2.2) });
        B.answer('m1_eq', DX - 210, DY + 165, 34, gOk * gin(T.c5 + 1.5), { w: 360, h: 86, col: C.peri });
        B.answer('m1_cor', DX + 210, DY + 165, 32, gOk * gin(T.g2), { w: 390, h: 86, col: OK });
        ctag('最小二乘底层根基：A 列满秩 ⇒ AᵀA 可逆 ✓', DX, DY + 265, { px: 25, a: gOk * gin(T.g2 + 0.6), color: C.gpt });
      }
    }
  }

  // ── 母题 2：AB = O ⇒ rank(A) + rank(B) ≤ n ──
  function shotM2() {
    const a = B.win(T.c6 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c7 - 0.2, T.c7 + 0.6));
    B.examCard('2023A Q7 · 2018B Q7 · 模3 Q7', '母题二：AB = O ⇒ 秩之和 ≤ n', [
      '设 A, B 为 n 阶方阵且 AB = O，',
      '!证明 rank(A) + rank(B) ≤ n。',
    ], a, { dock, ySide: 270 });

    const g1 = a * gin(T.c7);
    if (g1 > 0) {
      B.qhead('破题钥匙 ②：把 B 的列空间整块装进 N(A) 蓝圈', g1, OK);
      // 集合包含韦恩动效
      const cx = DX, cy = DY - 135;
      ctx.save();
      ctx.globalAlpha = g1 * 0.16; ctx.fillStyle = C.k;
      ctx.beginPath(); ctx.ellipse(cx, cy, 290, 145, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = g1 * 0.9; ctx.strokeStyle = C.k; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.ellipse(cx, cy, 290, 145, 0, 0, Math.PI * 2); ctx.stroke();
      ctag('N(A)（维数 n − r(A)）', cx, cy - 102, { px: 25, a: g1, color: C.k, font: F.serif });

      const gIn = g1 * gin(T.c8 - 0.2);
      const rIn = lerp(30, 175, smoother(prog(B.t, T.c7 + 0.4, T.c8 + 0.5)));
      ctx.globalAlpha = gIn * 0.22; ctx.fillStyle = OK;
      ctx.beginPath(); ctx.ellipse(cx, cy + 16, rIn, rIn * 0.48, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = gIn * 0.95; ctx.strokeStyle = OK; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.ellipse(cx, cy + 16, rIn, rIn * 0.48, 0, 0, Math.PI * 2); ctx.stroke();
      ctag('R(B) = Span{b₁,…,bₙ}', cx, cy + 16, { px: 25, a: gIn, color: OK, font: F.serif });
      ctx.restore();

      B.card(DX, DY + 80, 810, 84, g1, C.i);
      texAt('m2_col', DX, DY + 80, 26, { alpha: g1, reveal: rv(T.c7, 1.8) });
      B.card(DX, DY + 190, 810, 84, g1 * gin(T.c8), OK);
      texAt('m2_dim', DX, DY + 190, 26, { alpha: g1 * gin(T.c8), reveal: rv(T.c8, 1.6) });
      B.answer('m2_eq', DX, DY + 295, 30, g1 * gin(T.c9), { w: 680, h: 74, col: C.peri });
    }
  }

  // ── 母题 3：可逆 ⇔ λᵢ ≠ 0 与 A⁻¹ 特征值 1/λ ──
  function shotM3() {
    const a = B.win(T.c10 - 0.1, T.c13 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c11 - 0.2, T.c11 + 0.6));
    B.examCard('2025 Q7(2) · 2024A Q6 · 2019B Q3', '母题三：可逆 ⇔ λᵢ ≠ 0 与 1/λ', [
      '(1) 证明 n 阶阵 A 可逆 ⇔ 所有特征值 λᵢ ≠ 0；',
      '!(2) 若 A 可逆，证 1/λ 是 A⁻¹ 的特征值。',
    ], a, { dock, ySide: 270 });

    const g1 = a * gin(T.c11);
    if (g1 > 0) {
      B.qhead('破题钥匙 ③：抄清定义式 Ax = λx（必标 x ≠ 0！）', g1, C.i);
      B.card(DX, DY - 245, 520, 88, g1, C.peri);
      texAt('m3_def', DX, DY - 245, 36, { alpha: g1 });

      B.xcard('0 是特征值 ⇔ ∃x≠0 使 Ax=0 ⇔ A 奇异（取否即证 1）', DX, DY - 125, 760, 74, g1 * gin(T.c11nz), OK, 24);

      const g2 = g1 * gin(T.c12);
      if (g2 > 0) {
        B.card(DX, DY + 10, 820, 108, g2, OK);
        texAt('m3_inv', DX, DY + 10, 26, { alpha: g2, reveal: rv(T.c12, 2.0) });
        B.card(DX, DY + 145, 790, 96, g2 * gin(T.c12 + 2.5), C.i);
        texAt('m3_ex', DX, DY + 145, 25, { alpha: g2 * gin(T.c12 + 2.5) });
      }
      const g3 = g1 * gin(T.g3);
      if (g3 > 0) {
        B.xcard('铁踩分点：除 λ 前必交代 λ ≠ 0！且 A 与 A⁻¹ 共享特征向量', DX, DY + 265, 780, 72, g3, C.gpt, 24);
      }
    }
  }

  // ── 母题 4：正交阵 |λ| = 1 与正交非零组线性无关 ──
  function shotM4() {
    const a = B.win(T.c13 - 0.1, T.c17 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c14 - 0.2, T.c14 + 0.6));
    B.examCard('2022A · Q7 · 14 分两问', '母题四：正交阵 |λ|=1 与正交组无关', [
      '(a) Q 为正交阵，λ 为特征值 ⇒ |λ| = 1；',
      '!(b) 两两正交的非零向量组 {v₁,…,vₙ} 线性无关。',
    ], a, { dock, ySide: 270 });

    const g1 = a * B.win(T.c14 - 0.1, T.c15 - 0.15);
    if (g1 > 0) {
      B.qhead('第一问钥匙 ④：正交矩阵刚性保长度 ‖Qx‖ = ‖x‖', g1, OK);
      // 单位圆刚性旋转动画
      const cx = DX, cy = DY - 80, r = 135;
      ctx.save();
      ctx.globalAlpha = g1 * 0.85; ctx.strokeStyle = OK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      B.line2([cx - r - 30, cy], [cx + r + 30, cy], C.inkMid, g1 * 0.5, 2);
      B.line2([cx, cy - r - 30], [cx, cy + r + 30], C.inkMid, g1 * 0.5, 2);
      const ang = (B.t - T.c14) * 0.9;
      arrow(ctx, [cx, cy], [cx + Math.cos(ang) * r, cy - Math.sin(ang) * r], { color: C.peri, width: 6, head: 18, alpha: g1 });
      // 标注 ±1, ±i 四个特征值落点
      [[1, 0, '+1'], [-1, 0, '−1'], [0, -1, '+i'], [0, 1, '−i']].forEach(([ux, uy, lb]) => {
        B.dot(cx + ux * r, cy + uy * r, 7, C.i, g1);
        ctag(lb, cx + ux * (r + 28), cy + uy * (r + 24), { px: 22, a: g1, color: C.i, font: F.serif });
      });
      ctx.restore();
      B.card(DX, DY + 165, 810, 96, g1, OK);
      texAt('m4_q', DX, DY + 165, 27, { alpha: g1, reveal: rv(T.c14, 2.0) });
    }

    const g2 = a * gin(T.c15 - 0.15);
    if (g2 > 0) {
      B.qhead('第二问钥匙 ④：两边同时与 v_k 做内积，正交交叉项全灭！', g2, C.peri);
      B.card(DX, DY - 120, 810, 130, g2, OK);
      texAt('m4_in', DX, DY - 120, 30, { alpha: g2, reveal: rv(T.c15, 2.2) });
      // 视觉演示：c₁⟨v₁,v_k⟩=0 ... c_k‖v_k‖² ... c_n⟨v_n,v_k⟩=0
      ['i ≠ k：⟨vᵢ, v_k⟩ = 0 全灭', '仅剩 c_k ‖v_k‖² = 0', '因 v_k ≠ 0 ⇒ ‖v_k‖² > 0 ⇒ c_k = 0'].forEach((tx, i) => {
        const gi = g2 * gin(T.c16 + i * 0.6);
        B.xcard(tx, DX, DY + 35 + i * 82, 650, 64, gi, i === 2 ? C.peri : C.i, 25);
      });
      B.xcard('踩分提醒：必写“因 v_k ≠ 0 故 ‖v_k‖² > 0”（防零向量反例！）', DX, DY + 290, 760, 68, g2 * gin(T.g4), C.free, 23);
    }
  }

  // ── 母题 5：单射 ⇔ ker T = {0} & 有限维单射 ⇔ 满射 + 总套路卡 ──
  function shotM5() {
    const a = B.win(T.c17 - 0.1, 1e9); if (a <= 0) return;
    const gMain = a * (1 - gin(T.c20 - 0.15));
    if (gMain > 0) {
      const dock = smoother(prog(B.t, T.c18 - 0.2, T.c18 + 0.6));
      B.examCard('2018A Q5 · 模3 Q9 · 10 分', '母题五：单射 ⇔ 核为零 & 满射', [
        '(1) 证明 T: V → W 单射 ⇔ ker T = {0}；',
        '!(2) 若 V = W 有限维，证 T 单射 ⇔ T 满射。',
      ], gMain, { dock, ySide: 270 });

      const g1 = gMain * gin(T.c18);
      if (g1 > 0) {
        B.qhead('破题钥匙 ⑤：移项合并 T(v₁ − v₂) = 0 + 秩–零化度天平', g1, C.peri);
        B.card(DX, DY - 230, 820, 96, g1, C.peri);
        texAt('m5_inj', DX, DY - 230, 25, { alpha: g1, reveal: rv(T.c18, 2.0) });

        // 秩-零化度天平视觉
        const gBal = g1 * gin(T.c19);
        if (gBal > 0) {
          B.card(DX, DY - 60, 620, 86, gBal, OK);
          texAt('m5_rn', DX, DY - 60, 32, { alpha: gBal });
          // 天平横梁
          const by = DY + 75;
          B.line2([DX - 250, by], [DX + 250, by], C.ink, gBal, 5);
          ctx.save(); ctx.globalAlpha = gBal; ctx.fillStyle = C.peri;
          ctx.beginPath(); ctx.moveTo(DX, by); ctx.lineTo(DX - 24, by + 40); ctx.lineTo(DX + 24, by + 40); ctx.closePath(); ctx.fill();
          ctx.restore();
          B.xcard('dim ker T = 0（单射）', DX - 235, by - 46, 290, 56, gBal, C.i, 22);
          B.xcard('dim T(V) = dim V（满射）', DX + 235, by - 46, 310, 56, gBal, OK, 22);
          B.xcard('无限维反例：求导 D 满不单 · 乘 x 单不满（必写有限维！）', DX, DY + 215, 760, 74, gBal * gin(T.g5), C.gpt, 24);
        }
      }
    }

    // C20–D04 五大钥匙总套路卡
    const gEnd = a * gin(T.c20 - 0.15);
    if (gEnd > 0) {
      B.qhead('第七段 · 五大证明起手钥匙卡', gEnd, OK);
      const rows = [
        '① AᵀAx = 0  →  两边左乘 xᵀ 配 ‖Ax‖² = 0',
        '② AB = O  →  B 的列全落进 N(A) + 秩–零化度',
        '③ 特征值逆  →  抄 Ax = λx（必写 x≠0 且 λ≠0）',
        '④ 正交阵/组  →  取长度 ‖Qx‖=‖x‖ · 与 v_k 做内积',
        '⑤ 单射满射  →  移项 T(v₁−v₂)=0 + 有限维维数天平',
      ];
      rows.forEach((r, i) => {
        B.xcard(r, DX, DY - 210 + i * 86, 780, 68, gEnd * gin(T.c20 + i * 0.5), i % 2 === 0 ? C.peri : OK, 25);
      });
      ctag('终局之战：判断填空 12 连击 + 期末考前十二条 →', DX, DY + 255, { px: 30, a: gEnd * gin(T.d4), color: C.ds, font: F.serif });
    }
  }

  const SECS = [
    {
      t0: T.c20 - 0.1, t1: 1e9, head: '五大证明起手钥匙',
      items: [
        ['① 左乘 xᵀ 配 ‖Ax‖² = 0', T.c20, { color: C.peri }],
        ['② B 列装进 N(A) + 秩–零化度', T.c20 + 0.5, { color: OK }],
        ['③ Ax=λx (x≠0, λ≠0) · ④ 取模内积', T.c20 + 1.0, { color: C.i }],
        ['⑤ T(v₁−v₂)=0 + 有限维天平', T.c20 + 1.5, { color: C.gpt }],
      ],
    },
  ];

  function draw(t) {
    B.frame(t, () => {
      shotIntro();
      shotM1();
      shotM2();
      shotM3();
      shotM4();
      shotM5();
      B.left(SECS);
    });
  }
  return { TL, draw };
}
