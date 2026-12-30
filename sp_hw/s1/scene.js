// 课后建议习题补完篇 s1：第 1–2 章核心补完（100% 纯 Canvas 2D 构成主义矢量渲染，0 WebGL，0 外部版权图）。
import { base, C, F, lerp, prog, smoother, rgba, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_explain', 'gpt_cross', 'gpt_point',
    'ds_confused', 'ds_think', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '课后建议习题补完篇 · 第 1–2 章',
    title: 's1 右乘列变换、伴随反求与帕斯卡 LU',
    hi: 2,
    en: 'LEON 9E HW · CH1–CH2 CORE',
    titleEnd: () => B.L('C02').s,
    titlePx: 54,
    lead: 1.8,
    pre: { C02: 0.25, C05: 0.25, C07: 0.25, C13: 0.25, D03: 0.2 },
    post: { G01: 0.2, C04: 0.2, G03: 0.2, C12: 0.2, C17: 0.2 },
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
    c1: s('C01'), g1: s('G01'), g1ep2: cue('G01', '正片第二集'),
    c2: s('C02'), c3: s('C03'), c3sw: cue('C03', '交换了第二行和第三行'),
    d1: s('D01'), d1err: cue('D01', '负二填在第一行第二列'),
    g2: s('G02'), g2fix: cue('G02', '负二落在第二行第一列'),
    c4: s('C04'), c4col: cue('C04', '第一列直接写一、负二、零'),
    c5: s('C05'), c5det: cue('C05', '结果等于八'),
    c6: s('C06'), c6sol: cue('C06', '求出c等于五或者负三'),
    g3: s('G03'), g3sum: cue('G03', '两个行列式相加'), g3cmp: cue('G03', '先加矩阵再求行列式'),
    c7: s('C07'), d2: s('D02'),
    c8: s('C08'), c8id: cue('C08', '伴随的行列式等于A的行列式的三次方'),
    c9: s('C09'), c9up: cue('C09', '立刻化成上三角'), c9det: cue('C09', '等于二乘四等于八'),
    c10: s('C10'), c10d: cue('C10', 'A的行列式等于二'),
    g4: s('G04'), g4pm: cue('G04', '正负两组解'),
    c11: s('C11'), c11inv: cue('C11', '二倍伴随矩阵的逆'),
    c12: s('C12'), c12r: cue('C12', '右边直接就是二倍M的逆'), c12a: cue('C12', '完整矩阵A'),
    c13: s('C13'), c14: s('C14'),
    c15: s('C15'), c15k1: cue('C15', '乘数是一、一、一'), c15k2: cue('C15', '乘数是二和三'), c15k3: cue('C15', '乘数是三'),
    c16: s('C16'), c16t: cue('C16', '恰好就是L的转置'),
    c17: s('C17'), c17d: cue('C17', 'A的行列式等于一'),
    d3: s('D03'), c18: s('C18'),
  };

  TL.sfx('swoosh_in', 0.3, 0.4);
  TL.sfx('pop', T.g1, 0.26);
  TL.sfx('swoosh_in', T.c2, 0.3);
  TL.sfx('ding', T.c3sw, 0.28);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('buzz', T.g2, 0.28);
  TL.sfx('ding_hi', T.c4col, 0.3);
  TL.sfx('swoosh_in', T.c5, 0.3);
  TL.sfx('ding', T.c5det, 0.28);
  TL.sfx('ding', T.c6sol, 0.28);
  TL.sfx('pop', T.g3cmp, 0.28);
  TL.sfx('swoosh_in', T.c7, 0.3);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('ding', T.c8id, 0.28);
  TL.sfx('pop', T.c9up, 0.26);
  TL.sfx('ding_hi', T.c10d, 0.3);
  TL.sfx('bell_soft', T.g4pm, 0.28);
  TL.sfx('pop', T.c12r, 0.28);
  TL.sfx('sparkle', T.c12a, 0.32);
  TL.sfx('swoosh_in', T.c13, 0.3);
  TL.sfx('pop', T.c15k1, 0.24);
  TL.sfx('pop', T.c15k2, 0.24);
  TL.sfx('pop', T.c15k3, 0.24);
  TL.sfx('ding_hi', T.c16t, 0.3);
  TL.sfx('sparkle', T.c17d, 0.3);
  TL.sfx('shimmer', T.d3, 0.3);

  // 从 math.json 读取核验矩阵
  const M_adj = MJ.adjs[0].adj;
  const M_A23 = MJ.adjs[0].A;
  const M_pasA = MJ.lu[0].A;
  const M_pasL = MJ.lu[0].L;
  const M_pasU = MJ.lu[0].U;

  // Shot 1: 开场定位 + 第 1–2 章已讲原题回看卡
  function shotIntro() {
    const a = B.win(T.c1, T.c2 - 0.15); if (a <= 0) return;
    B.qhead('Leon 9e 第 1–6 章共 25 组建议习题 · 已讲原题用回看卡指路', a, C.peri);
    const gMap = a * (1 - gin(T.g1 - 0.1));
    if (gMap > 0) {
      [
        ['s1 · 第 1–2 章', '右乘列变换 · 伴随反求原阵 · 帕斯卡 LU', C.peri],
        ['s2 · 第 3–5 章', '双右端判张成 · 反求基 · 异维两基 · 施密特', C.i],
        ['s3 · 第 6 章上', '特征值与亏损阵 · 6.3 对角化、高次幂与求逆条件', OK],
        ['s4 · 第 6 章下', '圆锥曲线旋转作图 · 三对角正定 · LDLᵀ 与收官', C.k],
      ].forEach(([h, d, col], i) => {
        const yy = DY - 175 + i * 115;
        B.card(DX, yy, 780, 92, gMap * gin(T.c1 + 0.25 + i * 0.3), col);
        ctag(h, DX - 255, yy, { px: 24, a: gMap * gin(T.c1 + 0.25 + i * 0.3), color: col, font: F.serif });
        ctag(d, DX + 95, yy, { px: 21, a: gMap * gin(T.c1 + 0.25 + i * 0.3), color: C.ink });
      });
    }
    const gRec = a * gin(T.g1);
    if (gRec > 0) {
      B.recapCard('第 1–2 章已讲原题回看索引', 'sp1 / sp2 / sp6 / ep2', [
        '1.2 Q8 & Q10  →  期中特别篇 1（07:43 / 02:31）',
        '1.3 Q11 & Q13  →  期中特别篇 1（12:13）· 期中特别篇 6（07:57）',
        '1.5 Q6 原矩阵  →  期中特别篇 2（08:25）· 1.5 Q29 → sp7（00:08）',
        'Ch2 Test B Q2  →  正片第 2 集 复习下篇（33:09）',
      ], gRec, { y: DY - 10, w: 820, col: C.gpt });
      ctag('上述原题已于既有成片完整讲透，正文集中攻克未覆盖核心题', DX, DY + 245, {
        px: 22, a: gRec * gin(T.g1ep2), color: C.inkMid,
      });
    }
  }

  // Shot 2: Ch1 Test B Q5(a),(b) 左乘行变换 vs 右乘列变换
  function shotCh1TB5() {
    const a = B.win(T.c2 - 0.1, T.c5 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c3 - 0.2, T.c3 + 0.6));
    B.examCard('Ch1 Test B · Q5', '左乘行变换 EA = B 与右乘列变换 AF = C', [
      'A = [[2,1,3],[4,2,7],[1,3,5]],  B = [[2,1,3],[1,3,5],[4,2,7]]',
      'C = [[0,1,3],[0,2,7],[−5,3,5]]',
      '!(a) 求初等阵 E 使 EA = B；(b) 求初等阵 F 使 AF = C',
    ], a, { dock, ySide: 270 });

    const gA = a * B.win(T.c3, T.d1 - 0.1);
    if (gA > 0) {
      B.qhead('(a) 左乘 EA = B 对应行变换：交换第 2、3 行', gA, OK);
      B.card(DX, DY - 70, 820, 200, gA, OK);
      texAt('tb1_ea', DX, DY - 70, 23, { alpha: gA, reveal: rv(T.c3sw, 1.8) });
      B.xcard('对单位阵 I₃ 施加同一行交换，立即得到初等矩阵 E', DX, DY + 115, 760, 72, gA * gin(T.c3sw), OK, 23);
    }

    const gB = a * gin(T.d1 - 0.1);
    if (gB > 0) {
      B.qhead('(b) 右乘 AF = C 对应列变换：严防把乘数填到行位置', gB, C.peri);
      const gErr = gB * (1 - gin(T.c4 - 0.1));
      if (gErr > 0) {
        // 左右对比：错误的行位置 vs 正确的列位置
        B.card(DX - 210, DY - 65, 340, 220, gErr, C.free);
        B.mat(DX - 210, DY - 65, [[1, -2, 0], [0, 1, 0], [0, 0, 1]], {
          px: 32, a: gErr, cell: (i, j) => ({ col: i === 0 && j === 1 ? C.free : C.ink }),
        });
        B.cross(DX - 210, DY - 65, prog(B.t, T.g2, T.g2 + 0.45), gErr, 54);
        ctag('错：填在 (1,2) 会改第 2 列', DX - 210, DY + 80, { px: 21, a: gErr, color: C.free, font: F.serif });

        const gFix = gErr * gin(T.g2fix);
        if (gFix > 0) {
          arrow(ctx, [DX - 25, DY - 65], [DX + 35, DY - 65], { color: OK, width: 5, head: 16, alpha: gFix });
          B.card(DX + 210, DY - 65, 340, 220, gFix, OK);
          B.mat(DX + 210, DY - 65, [[1, 0, 0], [-2, 1, 0], [0, 0, 1]], {
            px: 32, a: gFix, cell: (i, j) => ({ col: i === 1 && j === 0 ? OK : C.ink }),
          });
          ctag('对：对 I₃ 做 c₁ − 2c₂，落在 (2,1)', DX + 210, DY + 80, { px: 21, a: gFix, color: OK, font: F.serif });
        }
        B.xcard('右乘定律：对 I₃ 做同一列变换（c₁ ← c₁ − 2c₂）得到 F', DX, DY + 185, 780, 68, gErr * gin(T.g2fix), C.i, 22);
      }

      const gCol = gB * gin(T.c4 - 0.1);
      if (gCol > 0) {
        B.card(DX, DY - 130, 820, 195, gCol, OK);
        texAt('tb1_af', DX, DY - 130, 23, { alpha: gCol, reveal: rv(T.c4, 1.6) });
        B.card(DX, DY + 85, 760, 130, gCol * gin(T.c4col), C.peri);
        texAt('tb1_col', DX, DY + 85, 25, { alpha: gCol * gin(T.c4col), reveal: rv(T.c4col, 1.4) });
        ctag('列观点口诀：AF 第 j 列 = A 各列按 F 第 j 列作线性组合', DX, DY + 210, { px: 23, a: gCol * gin(T.c4col), color: OK, font: F.serif });
      }
    }
  }

  // Shot 3: 2.1 Q3(g) + 2.2 Q4 + 2.2 Q2(b) 辨析
  function shotCh2Det() {
    const a = B.win(T.c5 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const g1 = a * B.win(T.c5, T.c6 - 0.1);
    if (g1 > 0) {
      B.qhead('2.1 Q3(g) · 选零最多的第 2 行展开迅速降阶', g1, C.peri);
      B.card(DX, DY - 60, 830, 240, g1, C.i);
      texAt('det_21g', DX, DY - 60, 24, { alpha: g1, reveal: rv(T.c5, 2.2) });
      B.xcard('第 2 行仅 a₂₂ = 1 非零，符号 (−1)²⁺² = +1，结果 det = 8', DX, DY + 135, 760, 74, g1 * gin(T.c5det), OK, 24);
    }

    const g2 = a * B.win(T.c6, T.g3 - 0.1);
    if (g2 > 0) {
      B.qhead('2.2 Q4 · 含参 3 阶矩阵奇异条件（det A = 0）', g2, C.peri);
      B.card(DX, DY - 75, 830, 210, g2, C.peri);
      texAt('det_22q4', DX, DY - 75, 22, { alpha: g2, reveal: rv(T.c6, 2.2) });
      B.xcard('r₂ − r₁、r₃ − r₁ 降成二阶 ⇒ c = 5 或 c = −3 时奇异', DX, DY + 115, 760, 74, g2 * gin(T.c6sol), OK, 24);
    }

    const g3 = a * gin(T.g3 - 0.1);
    if (g3 > 0) {
      B.qhead('2.2 Q2(b) 辨析 · 审题看清行列式竖线位置', g3, C.gpt);
      B.recapCard('2.2 Q2(a) 原矩阵回看', '期中特别篇 3 · 07:26', [
        'det A = 10（2017–18 期中 Q4 原矩阵）',
        'B₁ 经 2 次行交换 ⇒ det B₁ = 10；B₂ 经倍加行变换 ⇒ det B₂ = 10',
      ], g3, { y: DY - 155, w: 820, col: C.gpt });
      B.card(DX, DY + 70, 820, 105, g3 * gin(T.g3sum), C.peri);
      texAt('det_22q2b', DX, DY + 70, 26, { alpha: g3 * gin(T.g3sum), reveal: rv(T.g3sum, 1.6) });
      B.xcard('原书 2(b) 求两行列式相加得 20；2017–18 期中卷改求和的行列式得 40', DX, DY + 195, 810, 74, g3 * gin(T.g3cmp), C.free, 21);
    }
  }

  // Shot 4: 2.3 Q9 伴随矩阵反求原阵
  function shotAdj() {
    const a = B.win(T.c7 - 0.1, T.c13 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c8 - 0.2, T.c8 + 0.6));
    B.examCard('2.3 Q9 · 重点补完', '已知 4×4 伴随矩阵 adj A 反求原矩阵 A', [
      'adj A = diag(2, M),  M = [[2,1,0],[4,3,2],[−2,−1,2]]',
      '!(a) 求 det(adj A) 与 det A；(b) 反求原矩阵 A',
    ], a, { dock, ySide: 270 });

    // 第一阶段 C08–G04：恒等式求 det(adj A) = 8 -> det A = 2 及奇偶阶差异
    const gP1 = a * B.win(T.c8, T.c11 - 0.1);
    if (gP1 > 0) {
      B.qhead('2.3 Q9(a) · 由 A·adj A = (det A)I 推出 det(adj A) = (det A)ⁿ⁻¹', gP1, C.peri);
      B.card(DX, DY - 215, 810, 92, gP1, C.i);
      texAt('adj_id', DX, DY - 215, 25, { alpha: gP1, reveal: rv(T.c8id, 1.6) });

      const gM = gP1 * gin(T.c9);
      if (gM > 0) {
        B.card(DX, DY - 20, 810, 175, gM, OK);
        texAt('adj_det', DX, DY - 20, 24, { alpha: gM, reveal: rv(T.c9up, 1.8) });
        ctag('n = 4 为偶数阶 ⇒ (det A)³ = 8 的实数立方根唯一，det A = 2', DX, DY + 108, {
          px: 23, a: gM * gin(T.c10d), color: OK, font: F.serif,
        });
      }
      B.xcard('奇偶阶对比：若 n = 3（奇数阶），(det A)² = k 有 ± 两解；偶数阶符号唯一', DX, DY + 210, 810, 74, gP1 * gin(T.g4pm), C.gpt, 21);
    }

    // 第二阶段 C11–C12：增广 [M | 2I₃] 行化简得 2M⁻¹，拼出完整 A
    const gP2 = a * gin(T.c11 - 0.1);
    if (gP2 > 0) {
      B.qhead('2.3 Q9(b) · A = 2(adj A)⁻¹，对 [M | 2I₃] 同步消元免分数', gP2, OK);
      const step1 = [[2, 1, 0, 2, 0, 0], [4, 3, 2, 0, 2, 0], [-2, -1, 2, 0, 0, 2]];
      const step2 = [[2, 1, 0, 2, 0, 0], [0, 1, 2, -4, 2, 0], [0, 0, 2, 2, 0, 2]];
      const step3 = [[1, 0, 0, 4, -1, 1], [0, 1, 0, -6, 2, -2], [0, 0, 1, 1, 0, 1]];
      const gDr = gP2 * (1 - gin(T.c12a - 0.1));
      if (gDr > 0) {
        B.drill(gDr, [{
          mat: [step1, step2, step3],
          T: [-1, T.c12, T.c12r],
          ops: [null, [[1, 'r₂−2r₁'], [2, 'r₃+r₁']], [[0, '回代'], [1, '化简'], [2, 'r₃÷2']]],
          x: DX + 30, y: DY - 85, px: 30, bar: 3, cw: 66,
          hi: (i, j, k) => (k === 2 && j >= 3 ? OK : null),
        }]);
        B.xcard('左边化为 I₃ 时，右边直接是整数矩阵 2M⁻¹ = [[4,−1,1],[−6,2,−2],[1,0,1]]', DX, DY + 135, 810, 74, gDr * gin(T.c12r), OK, 21);
      }
      const gFin = gP2 * gin(T.c12a - 0.1);
      if (gFin > 0) {
        B.card(DX, DY - 40, 810, 240, gFin, OK);
        texAt('adj_inv', DX, DY - 40, 27, { alpha: gFin, reveal: rv(T.c12a, 1.4) });
        B.xcard(`核验：A · adj A = ${M_A23[0][0] * M_adj[0][0]} I₄，左上角 1×2 = 2，右下块 M·2M⁻¹ = 2I₃`, DX, DY + 150, 790, 74, gFin, C.i, 22);
      }
    }
  }

  // Shot 5: Ch2 Test B Q3 帕斯卡矩阵 LU 与行列式
  function shotPascal() {
    const a = B.win(T.c13 - 0.1, T.d3 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c14 - 0.2, T.c14 + 0.6));
    B.examCard('Ch2 Test B · Q3', '4 阶帕斯卡矩阵 LU 分解与行列式', [
      'A = [[1,1,1,1],[1,2,3,4],[1,3,6,10],[1,4,10,20]]',
      '!(a) 求 LU 分解；(b) 由 LU 计算 det A',
    ], a, { dock, ySide: 270 });

    const gStep = a * B.win(T.c14, T.c16 - 0.1);
    if (gStep > 0) {
      B.qhead('逐列倍加消元（不换行），乘数依次填入 L 的下三角', gStep, C.peri);
      const u1 = [[1, 1, 1, 1], [0, 1, 2, 3], [0, 2, 5, 9], [0, 3, 9, 19]];
      const u2 = [[1, 1, 1, 1], [0, 1, 2, 3], [0, 0, 1, 3], [0, 0, 3, 10]];
      B.drill(gStep, [{
        mat: [M_pasA, u1, u2, M_pasU],
        T: [-1, T.c15k1, T.c15k2, T.c15k3],
        ops: [null, [[1, '−1·r₁'], [2, '−1·r₁'], [3, '−1·r₁']], [[2, '−2·r₂'], [3, '−3·r₂']], [[3, '−3·r₃']]],
        x: DX + 30, y: DY - 55, px: 34, cw: 72,
        hi: (i, j, k) => (k === 3 && i === j ? OK : null),
      }]);
      const p1 = gin(T.c15k1), p2 = gin(T.c15k2), p3 = gin(T.c15k3);
      ctag(`已记录 L 下三角乘数：第 1 列 (1,1,1)${p2 > 0.2 ? ' · 第 2 列 (2,3)' : ''}${p3 > 0.2 ? ' · 第 3 列 (3)' : ''}`, DX, DY + 160, {
        px: 23, a: gStep * p1, color: C.i, font: F.serif,
      });
    }

    const gRes = a * gin(T.c16 - 0.1);
    if (gRes > 0) {
      B.qhead('L 恰好是前四行杨辉三角，且 U = Lᵀ，det A = 1', gRes, OK);
      B.card(DX, DY - 80, 830, 240, gRes, OK);
      texAt('pascal_lu', DX, DY - 80, 23, { alpha: gRes, reveal: rv(T.c16, 1.8) });
      const gDet = gRes * gin(T.c17);
      if (gDet > 0) {
        B.card(DX, DY + 125, 760, 96, gDet, C.peri);
        texAt('pascal_det', DX, DY + 125, 26, { alpha: gDet, reveal: rv(T.c17d, 1.4) });
        ctag(`对角元 Lᵢᵢ = ${M_pasL[0][0]}、Uᵢᵢ = ${M_pasU[0][0]}，A = LLᵀ 同时是第 6 章 Cholesky 分解`, DX, DY + 225, {
          px: 21, a: gDet * gin(T.c17d), color: C.i,
        });
      }
    }
  }

  // Shot 6: 收尾小结
  function shotOutro() {
    const a = B.win(T.d3 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('s1 第 1–2 章补完 · 核心要点卡', a, C.peri);
    [
      '① 左乘对应初等行变换：AF 第 j 列是 A 各列按 F 第 j 列的线性组合',
      '② 行列式审题看竖线：det B₁ + det B₂ 与 det(B₁ + B₂) 不可混淆',
      '③ 伴随反求原阵：先由 det(adj A) = (det A)ⁿ⁻¹ 定号，再算 A = (det A)(adj A)⁻¹',
      '④ 帕斯卡矩阵无行交换 LU 分解得 U = Lᵀ，三角主元全 1 ⇒ det A = 1',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 185 + i * 95, 820, 74, a * gin(T.d3 + i * 0.45), i % 2 === 0 ? C.peri : OK, 21);
    });
    ctag('下一段 s2：第 3–5 章（版本题号对照 · 反求基 · 异维两基 · 施密特）→', DX, DY + 235, {
      px: 24, a: a * gin(T.c18), color: C.ds, font: F.serif,
    });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotCh1TB5(); shotCh2Det(); shotAdj(); shotPascal(); shotOutro(); });
  }
  return { TL, draw };
}
