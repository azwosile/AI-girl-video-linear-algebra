// 课后建议习题补完篇 s3：第 6 章（上）特征值与对角化（100% 纯 Canvas 2D 构成主义矢量渲染，0 WebGL，0 外部版权图）。
import { base, C, F, lerp, prog, smoother, rgba, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_explain', 'gpt_cross',
    'ds_confused', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '课后建议习题补完篇 · 第 6 章（上）',
    title: 's3 特征值、亏损阵与 6.3 对角化求逆',
    hi: 2,
    en: 'LEON 9E HW · 6.1 & 6.3 DIAGONALIZATION',
    titleEnd: () => B.L('C02').s,
    titlePx: 54,
    lead: 1.8,
    pre: { C02: 0.25, C04: 0.25, G01: 0.25, C11: 0.25, C14: 0.25, D03: 0.2 },
    post: { C01: 0.2, C03: 0.2, C05: 0.2, C10: 0.2, G02: 0.2, C14: 0.2 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag, MJ } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'),
    c2: s('C02'), c2ev: cue('C02', '三个特征值零、一、二互不相同'),
    c3: s('C03'), c3ok: cue('C03', '双重核验无误'),
    c4: s('C04'), c4inv: cue('C04', '矩阵B是可逆矩阵'),
    d1: s('D01'),
    c5: s('C05'), c5dim: cue('C05', '零空间维数只有三减二等于一'), c5j: cue('C05', '三阶若尔当块'),
    g1: s('G01'), g1t: cue('G01', '四分五十二秒'),
    c6: s('C06'), c6ns: cue('C06', '矩阵是非奇异的'),
    c7: s('C07'), c7inv: cue('C07', '算出X的逆矩阵'),
    c8: s('C08'), c8sp: cue('C08', '六十四倍单位阵'),
    c9: s('C09'), c9res: cue('C09', '立刻得出A的六次方'),
    c10: s('C10'), c10ok: cue('C10', '等于三阶单位矩阵'),
    c11: s('C11'), c11uv: cue('C11', '写成外积是u乘v转置'),
    c12: s('C12'), c12gm: cue('C12', '几何重数等于代数重数二'),
    c13: s('C13'), c13p: cue('C13', '三十二倍原矩阵'),
    d2: s('D02'), d2z: cue('D02', '零没有倒数'),
    g2: s('G02'), g2no: cue('G02', '奇异矩阵，不存在逆矩阵'), g2q3: cue('G02', '只对习题一中的非奇异矩阵'),
    c14: s('C14'), c14j: cue('C14', '可逆，但几何重数不够'), c14f: cue('C14', '不可逆，但零特征空间是二维的'),
    d3: s('D03'), c15: s('C15'),
  };

  TL.sfx('swoosh_in', 0.3, 0.4);
  TL.sfx('swoosh_in', T.c2, 0.3);
  TL.sfx('ding', T.c2ev, 0.28);
  TL.sfx('ding_hi', T.c3ok, 0.28);
  TL.sfx('swoosh_in', T.c4, 0.3);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('buzz', T.c5dim, 0.28);
  TL.sfx('bell_soft', T.c5j, 0.26);
  TL.sfx('swoosh_in', T.g1, 0.3);
  TL.sfx('pop', T.c6ns, 0.26);
  TL.sfx('ding', T.c8sp, 0.26);
  TL.sfx('ding_hi', T.c9res, 0.3);
  TL.sfx('sparkle', T.c10ok, 0.32);
  TL.sfx('swoosh_in', T.c11, 0.3);
  TL.sfx('pop', T.c11uv, 0.26);
  TL.sfx('ding', T.c12gm, 0.28);
  TL.sfx('ding_hi', T.c13p, 0.3);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('buzz', T.g2no, 0.3);
  TL.sfx('swoosh_in', T.c14, 0.3);
  TL.sfx('pop', T.c14j, 0.25);
  TL.sfx('pop', T.c14f, 0.25);
  TL.sfx('shimmer', T.d3, 0.3);

  const detB = MJ.dets[1].det;
  const detAe = MJ.dets[2].det;

  // 辅助绘制：代数重数 vs 几何重数柱状对比条
  function drawMultBars(cx, cy, alg, geom, a, label) {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha = a;
    const bw = 96, maxH = 150, gap = 52;
    const hA = maxH * (alg / 3), hG = maxH * (geom / 3);
    const xA = cx - gap / 2 - bw, xG = cx + gap / 2;
    const baseY = cy + 68;
    // 基线
    ctx.strokeStyle = C.inkMid; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(xA - 28, baseY); ctx.lineTo(xG + bw + 28, baseY); ctx.stroke();
    // 代数重数柱
    ctx.fillStyle = rgba(C.peri, 0.85);
    ctx.fillRect(xA, baseY - hA, bw, hA);
    ctag(`代数 ${alg}`, xA + bw / 2, baseY - hA - 20, { px: 22, a, color: C.peri, font: F.serif });
    ctag('AM', xA + bw / 2, baseY + 24, { px: 20, a, color: C.inkMid });
    // 几何重数柱
    const gCol = geom < alg ? C.free : OK;
    ctx.fillStyle = rgba(gCol, 0.85);
    ctx.fillRect(xG, baseY - hG, bw, hG);
    ctag(`几何 ${geom}`, xG + bw / 2, baseY - hG - 20, { px: 22, a, color: gCol, font: F.serif });
    ctag('GM', xG + bw / 2, baseY + 24, { px: 20, a, color: C.inkMid });
    if (label) ctag(label, cx, cy - 115, { px: 22, a, color: gCol, font: F.serif });
    ctx.restore();
  }

  // Shot 1: 开场预览第 6 章（上）题单结构
  function shotIntro() {
    const a = B.win(T.c1, T.c2 - 0.15); if (a <= 0) return;
    B.qhead('第 6 章（上）建议习题：6.1 特征值亏损阵 + 6.3 对角化、高次幂与求逆', a, C.peri);
    [
      ['6.1 Q1(i),(j)', '相异实根 (0, 1, 2) 对比 三重根亏损阵 (λ = −1)', C.peri],
      ['6.3 Q1(e), 2(e), 3(e)', '非奇异矩阵对角化 · D⁶ 拆项算 A⁶ · 对角取倒数求 A⁻¹', OK],
      ['6.3 Q1(f), 2(f) & Q3 辨析', '秩 1 外积 uvᵀ 对角化 · A⁶ = 32A · 奇异无逆辨析', C.i],
    ].forEach(([h, d, col], i) => {
      const yy = DY - 135 + i * 135;
      const ga = a * gin(T.c1 + 0.2 + i * 0.35);
      B.card(DX, yy, 810, 108, ga, col);
      ctag(h, DX, yy - 22, { px: 25, a: ga, color: col, font: F.serif });
      ctag(d, DX, yy + 22, { px: 21, a: ga, color: C.ink });
    });
  }

  // Shot 2: 6.1 Q1(i) 相异实根
  function shot61i() {
    const a = B.win(T.c2 - 0.1, T.c4 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c3 - 0.2, T.c3 + 0.6));
    B.examCard('6.1 Q1(i)', '三阶矩阵特征值与特征空间（相异实根）', [
      'A = [[4, −5, 1], [1, 0, −1], [0, 1, −1]]',
      '!求全部特征值与对应特征空间',
    ], a, { dock, ySide: 270 });

    const g1 = a * gin(T.c2ev);
    if (g1 > 0) {
      B.qhead('6.1 Q1(i) · 三个相异实根各对应 1 维特征空间', g1, OK);
      B.card(DX, DY - 135, 810, 104, g1, C.i);
      texAt('eig_61i', DX, DY - 135, 26, { alpha: g1, reveal: rv(T.c2ev, 1.6) });

      const g2 = g1 * gin(T.c3);
      if (g2 > 0) {
        B.card(DX, DY + 35, 830, 175, g2, OK);
        texAt('vec_61i', DX, DY + 35, 22, { alpha: g2, reveal: rv(T.c3, 2.0) });
        B.xcard('双重核验：tr(A) = 4 + 0 − 1 = 3 = 0 + 1 + 2  ·  det A = 0 = 0×1×2', DX, DY + 195, 810, 72, g2 * gin(T.c3ok), OK, 22);
      }
    }
  }

  // Shot 3: 6.1 Q1(j) 三重根亏损矩阵
  function shot61j() {
    const a = B.win(T.c4 - 0.1, T.g1 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c5 - 0.2, T.c5 + 0.6));
    B.examCard('6.1 Q1(j)', '三重根亏损矩阵（可逆但不可对角化）', [
      'B = [[−2, 0, 1], [1, 0, −1], [0, 1, −1]]',
      '!求特征值与特征空间，判定是否可对角化',
    ], a, { dock, ySide: 270, col: C.free });

    const g1 = a * gin(T.c4 + 0.4);
    if (g1 > 0) {
      B.qhead(`6.1 Q1(j) · 三重根 λ = −1，det B = ${detB} 可逆但亏损`, g1, C.free);
      B.card(DX, DY - 210, 810, 96, g1, C.peri);
      texAt('eig_61j', DX, DY - 210, 25, { alpha: g1, reveal: rv(T.c4, 1.8) });

      const g2 = g1 * gin(T.c5);
      if (g2 > 0) {
        B.card(DX - 115, DY + 10, 560, 195, g2, C.i);
        texAt('null_61j', DX - 115, DY + 10, 19, { alpha: g2, reveal: rv(T.c5, 1.8) });
        drawMultBars(DX + 285, DY + 20, 3, 1, g2 * gin(T.c5dim), 'GM < AM 亏损');
        B.xcard('几何重数 1 < 代数重数 3 ⇒ 不可对角化，对应第 9 集三阶若尔当块 J₃(−1)', DX, DY + 195, 820, 74, g2 * gin(T.c5j), C.free, 21);
      }
    }
  }

  // Shot 4: 6.3 Q1(e), 2(e), 3(e) 对角化、拆项求 A^6 与求逆 A^-1
  function shot63e() {
    const a = B.win(T.g1 - 0.1, T.c11 - 0.15); if (a <= 0) return;
    // 回看卡阶段 G01
    const gRec = a * B.win(T.g1, T.c6 - 0.1);
    if (gRec > 0) {
      B.qhead('6.3 Q1(e) 原矩阵对角化回看索引', gRec, C.gpt);
      B.recapCard('6.3 Q1(e) = 2015A 期末 Q10 原矩阵', '期末特别篇 4 · 04:52', [
        'A_e = [[1, 0, 0], [−2, 1, 3], [1, 1, −1]]（分块下三角阵）',
        '特征值 λ = 1, 2, −2 全非零，det A_e = −4，非奇异且可对角化',
        '本段直接承接 1(e)，补齐 2(e) 求 A_e⁶ 与 3(e) 求 A_e⁻¹',
      ], gRec, { y: DY - 10, w: 820, col: C.gpt });
    }

    const gMain = a * gin(T.c6 - 0.1);
    if (gMain > 0) {
      const dock = smoother(prog(B.t, T.c7 - 0.2, T.c7 + 0.6));
      B.examCard('6.3 Q1(e)–3(e)', '非奇异矩阵对角化、A⁶ 拆项与 A⁻¹', [
        'A_e = [[1, 0, 0], [−2, 1, 3], [1, 1, −1]]',
        `?特征值 1, 2, −2（det A_e = ${detAe} ≠ 0，非奇异）`,
        '!利用 A_e = XDX⁻¹ 计算 A_e⁶ 与 A_e⁻¹',
      ], gMain, { dock, ySide: 270 });

      // C07–C09: 1(e) + 2(e)
      const gPow = gMain * B.win(T.c7, T.c10 - 0.1);
      if (gPow > 0) {
        B.qhead('6.3 Q1(e) & Q2(e) · 拆出 64I₃，仅需一列乘一行即可得 A_e⁶', gPow, C.peri);
        B.card(DX, DY - 145, 830, 175, gPow, C.i);
        texAt('diag_63e', DX, DY - 145, 20, { alpha: gPow, reveal: rv(T.c7, 1.8) });

        const gp = gPow * gin(T.c8);
        if (gp > 0) {
          B.card(DX, DY + 70, 820, 175, gp, OK);
          texAt('pow_63e', DX, DY + 70, 23, { alpha: gp, reveal: rv(T.c8sp, 2.2) });
          ctag('X(64I₃)X⁻¹ = 64I₃，再补第一列 (−63, −21, −42)ᵀ，大幅降低手算量', DX, DY + 205, {
            px: 21, a: gp * gin(T.c9res), color: OK, font: F.serif,
          });
        }
      }

      // C10: 3(e) 求逆
      const gInv = gMain * gin(T.c10 - 0.1);
      if (gInv > 0) {
        B.qhead('6.3 Q3(e) · 特征值全非零 ⇒ 对角元取倒数得 A_e⁻¹ = XD⁻¹X⁻¹', gInv, OK);
        B.card(DX, DY - 50, 830, 210, gInv, OK);
        texAt('inv_63e', DX, DY - 50, 23, { alpha: gInv, reveal: rv(T.c10, 2.0) });
        B.xcard('核验：A_e · A_e⁻¹ = I₃（左上块 1×1=1，右下 2×2 块乘积等于 I₂）', DX, DY + 130, 800, 74, gInv * gin(T.c10ok), C.i, 22);
      }
    }
  }

  // Shot 5: 6.3 Q1(f), 2(f) 秩 1 外积对角化 + Q3 非奇异限定辨析
  function shot63f() {
    const a = B.win(T.c11 - 0.1, T.c14 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c12 - 0.2, T.c12 + 0.6));
    B.examCard('6.3 Q1(f), 2(f) & Q3 辨析', '秩 1 矩阵对角化、A⁶ 与奇异无逆说明', [
      'A_f = [[1, 2, −1], [2, 4, −2], [3, 6, −3]] = u vᵀ',
      '!求对角化与 A_f⁶，并核验 Q3 是否适用',
    ], a, { dock, ySide: 270, col: C.i });

    const g1 = a * B.win(T.c11 + 0.3, T.c13 - 0.1);
    if (g1 > 0) {
      B.qhead('6.3 Q1(f) · 秩 1 外积直接读出特征值 2, 0, 0（GM = AM = 2）', g1, C.i);
      B.card(DX, DY - 155, 820, 155, g1, C.peri);
      texAt('rank1_63f', DX, DY - 155, 22, { alpha: g1, reveal: rv(T.c11uv, 1.8) });

      const gd = g1 * gin(T.c12);
      if (gd > 0) {
        B.card(DX - 115, DY + 60, 560, 195, gd, OK);
        texAt('diag_63f', DX - 115, DY + 60, 20, { alpha: gd, reveal: rv(T.c12, 1.8) });
        drawMultBars(DX + 285, DY + 65, 2, 2, gd * gin(T.c12gm), 'λ=0: GM = AM');
      }
    }

    const g2 = a * gin(T.c13 - 0.1);
    if (g2 > 0) {
      B.qhead('6.3 Q2(f) 得 A_f⁶ = 32A_f · Q3 仅面向非奇异矩阵（A_f 无逆）', g2, C.peri);
      B.card(DX, DY - 140, 820, 185, g2, OK);
      texAt('pow_63f', DX, DY - 140, 22, { alpha: g2, reveal: rv(T.c13, 1.8) });

      const gSing = g2 * gin(T.d2z);
      if (gSing > 0) {
        B.card(DX, DY + 80, 790, 110, gSing, C.free);
        texAt('sing_63f', DX, DY + 80, 26, { alpha: gSing, reveal: rv(T.g2no, 1.4) });
        B.stamp(DX + 305, DY + 80, false, gin(T.g2no, 0.35), gSing, '奇异无逆');
        B.xcard('原书 Q3 题干明写 nonsingular matrices：3(e) 完整求逆，1(f) 直接注明无逆', DX, DY + 205, 820, 74, gSing * gin(T.g2q3), C.gpt, 21);
      }
    }
  }

  // Shot 6: 概念收束四象限（可对角化 × 可逆）+ 小结
  function shotCompare() {
    const a = B.win(T.c14 - 0.1, 1e9); if (a <= 0) return;
    const gQuad = a * (1 - gin(T.d3 - 0.1));
    if (gQuad > 0) {
      B.qhead('核心辨析：“可对角化”与“可逆”互不蕴含', gQuad, C.peri);
      const cells = [
        ['可逆 ∧ 可对角化', '6.3 Q1(e) · A_e', 'λ = 1, 2, −2（无零根，全一维）', DX - 210, DY - 95, T.c14, OK],
        ['可逆 ∧ 不可对角化', '6.1 Q1(j) · B', 'λ = −1（三重根，GM = 1 < 3）', DX + 210, DY - 95, T.c14j, C.free],
        ['不可逆 ∧ 可对角化', '6.3 Q1(f) · A_f', 'λ = 2, 0, 0（含零根，GM = AM = 2）', DX - 210, DY + 115, T.c14f, C.i],
        ['不可逆 ∧ 不可对角化', '幂零块 J₂(0) = [[0,1],[0,0]]', 'λ = 0, 0（含零根且 GM = 1 < 2）', DX + 210, DY + 115, T.c14f + 0.8, C.inkMid],
      ];
      cells.forEach(([h, ex, sub, xx, yy, t0, col]) => {
        const ga = gQuad * gin(t0);
        B.card(xx, yy, 395, 175, ga, col);
        ctag(h, xx, yy - 50, { px: 23, a: ga, color: col, font: F.serif });
        ctag(ex, xx, yy + 2, { px: 22, a: ga, color: C.ink, font: F.serif });
        ctag(sub, xx, yy + 48, { px: 19, a: ga, color: C.inkMid });
      });
    }

    const gOut = a * gin(T.d3 - 0.1);
    if (gOut > 0) {
      B.qhead('s3 第 6 章（上）· 核心要点卡', gOut, C.peri);
      [
        '① 判定可逆只看是否存在零特征值（det A ≠ 0）；判定可对角化看各重根 GM = AM',
        '② 算高次幂 Aᵏ 可把 Dᵏ 拆成 cI + 低秩对角阵，或用秩 1 公式 (uvᵀ)ᵏ = (vᵀu)ᵏ⁻¹uvᵀ',
        '③ 用 A⁻¹ = XD⁻¹X⁻¹ 求逆前，先确认 A 非奇异（所有特征值均不为 0）',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 150 + i * 110, 820, 80, gOut * gin(T.d3 + i * 0.45), i === 1 ? OK : C.peri, 21);
      });
      ctag('下一段 s4 收官：6.6 圆锥曲线旋转作图 · 6.7 三对角正定与 LDLᵀ →', DX, DY + 215, {
        px: 24, a: gOut * gin(T.c15), color: C.ds, font: F.serif,
      });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shot61i(); shot61j(); shot63e(); shot63f(); shotCompare(); });
  }
  return { TL, draw };
}
