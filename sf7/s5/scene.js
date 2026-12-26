// 期末分专题精讲 7 · 第 5 段 s5：终极避坑十二条与等价/相似/合同总表（全套 7 集终极收官，100% 纯 Canvas 2D，零左栏叠字）。
import { base, C, F, prog, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_happy', 'gpt_proud', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 7 · 终极收官大总表',
    title: '7.5 三大总表与避坑十二条',
    hi: 4,
    en: 'GRAND FINALE · 3 MASTER TABLES & 12 RULES',
    titleEnd: () => B.L('C02').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C02: 0.25, C06: 0.25, C09: 0.25, C12: 0.25, D02: 0.25 },
    post: { C01: 0.25, G01: 0.25, D01: 0.25, C11: 0.25, C14: 0.25, C15: 0.45 },
    tail: 1.0,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'),
    c2: s('C02'), c3: s('C03'), c3eq: cue('C03', '等价却不相似'),
    c4: s('C04'), c4j: cue('C04', '若尔当标准形'),
    c5: s('C05'), c5pq: cue('C05', '正负惯性指数相同'),
    g1: s('G01'), g1br: cue('G01', '唯一交汇金桥'),
    c6: s('C06'), c7: s('C07'), c7h: cue('C07', '赫尔维茨判据'),
    c8: s('C08'), c8i: cue('C08', '合同于单位阵'),
    d1: s('D01'), d1ok: cue('D01', '一试全亮'),
    c9: s('C09'), c10: s('C10'), c10r: cue('C10', '简化行阶梯形'),
    c11: s('C11'), c11all: cue('C11', '九条一口气全通'),
    c12: s('C12'), c13: s('C13'), c13r: cue('C13', '只能用行变换'),
    g2: s('G02'), g2gs: cue('G02', '必须正交化并单位化'),
    c14: s('C14'), c14s: cue('C14', '卡壳超八分钟立刻跳题'),
    d2: s('D02'), g3: s('G03'), c15: s('C15'), c15end: cue('C15', '圆满收官'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', T.c2, 0.32);
  TL.sfx('pop', T.c3eq, 0.28);
  TL.sfx('pop', T.c4j, 0.28);
  TL.sfx('pop', T.c5pq, 0.28);
  TL.sfx('sparkle', T.g1br, 0.35);
  TL.sfx('swoosh_in', T.c6, 0.32);
  TL.sfx('ding', T.c7h, 0.28);
  TL.sfx('ding', T.c8i, 0.28);
  TL.sfx('sparkle', T.d1ok, 0.34);
  TL.sfx('swoosh_in', T.c9, 0.32);
  TL.sfx('pop', T.c10r, 0.28);
  TL.sfx('sparkle', T.c11all, 0.34);
  TL.sfx('swoosh_in', T.c12, 0.32);
  TL.sfx('ding', T.c13r, 0.28);
  TL.sfx('ding', T.g2gs, 0.28);
  TL.sfx('ding_hi', T.c14s, 0.32);
  TL.sfx('shimmer', T.d2, 0.32);
  TL.sfx('bell_soft', T.g3, 0.3);
  TL.sfx('sparkle', T.c15end, 0.38);

  // Shot 1: 开场终极大礼包预告
  function shotIntro() {
    const a = B.win(T.c1, T.c2 - 0.15); if (a <= 0) return;
    B.qhead('《AI娘线性代数课》期末七大专题 · 终极收官总览！', a, OK);
    [
      '统帅总表 ① · 等价 / 相似 / 合同全景图与正交交汇金桥',
      '统帅总表 ② · 实对称矩阵正定五条等价判据',
      '统帅总表 ③ · n 阶方阵可逆九条黄金等价',
      '收官护身符 · 贯穿 SF1–SF7《期末考前避坑十二条》',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 170 + i * 100, 800, 76, a * gin(T.c1 + 0.3 + i * 0.45), i === 3 ? OK : C.peri, 22);
    });
  }

  // Shot 2: 统帅总表 ① 等价 vs 相似 vs 合同 + B.triRel(stage) + 正交金桥
  function shotRel3() {
    const a = B.win(T.c2 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    B.qhead('统帅总表 ① · 矩阵三大关系全景：等价 · 相似 · 合同', a, C.peri);
    const stage = B.t < T.c3 ? 0 : (B.t < T.c4 ? 1 : (B.t < T.c5 ? 2 : 3));
    B.triRel(stage, a, { y: DY - 70 });

    const gEq = a * B.win(T.c2, T.g1 - 0.1);
    if (gEq > 0) {
      B.card(DX, DY + 245, 810, 74, gEq, C.i);
      texAt('rel3_eq', DX, DY + 245, 22, { alpha: gEq });
    }
    const gBr = a * gin(T.g1 - 0.1);
    if (gBr > 0) {
      B.card(DX, DY + 245, 810, 86, gBr, OK);
      texAt('orth_bridge', DX, DY + 245, 28, { alpha: gBr, reveal: rv(T.g1br, 1.5) });
      B.burst(DX, DY - 35, T.g1br, C.gpt, { r1: 165 });
    }
  }

  // Shot 3: 统帅总表 ② 实对称正定五等价 + [[2,1],[1,2]] 实测全亮
  function shotPD5() {
    const a = B.win(T.c6 - 0.1, T.c9 - 0.15); if (a <= 0) return;
    B.qhead('统帅总表 ② · 实对称矩阵 A 正定五条等价判据（一亮全亮！）', a, OK);
    const rules = [
      ['① 定义：∀x ≠ 0，xᵀAx > 0', T.c7],
      ['② 谱判据：全部特征值 λᵢ > 0', T.c7 + 2.5],
      ['③ 赫尔维茨：全部顺序主子式 Δₖ > 0（考场最快！）', T.c7h],
      ['④ 分解：A = RᵀR 合同于 Iₙ / Cholesky / LDLᵀ 主元全正', T.c8],
      ['⑤ 逆阵：A 可逆且 A⁻¹ 同样对称正定', T.c8 + 4.0],
    ];
    rules.forEach(([tx, tt], i) => {
      B.xcard(tx, DX, DY - 205 + i * 74, 800, 60, a * gin(tt), i === 2 ? OK : C.peri, 21);
    });
    const gEx = a * gin(T.d1);
    if (gEx > 0) {
      B.card(DX, DY + 205, 810, 128, gEx, OK);
      texAt('pd5_ex', DX, DY + 205, 20, { alpha: gEx, reveal: rv(T.d1ok, 1.8) });
    }
  }

  // Shot 4: 统帅总表 ③ 可逆九条黄金等价 + [[2,1],[1,3]] 实测
  function shotInv9() {
    const a = B.win(T.c9 - 0.1, T.c12 - 0.15); if (a <= 0) return;
    B.qhead('统帅总表 ③ · n 阶方阵 A 可逆九条黄金等价（证明题任意跳接！）', a, C.peri);
    const items = [
      '① A 可逆', '② det A ≠ 0', '③ rank(A) = n',
      '④ N(A) = {0}', '⑤ RREF(A) = Iₙ', '⑥ 列无关且张成 ℝⁿ',
      '⑦ Ax = b 唯一解', '⑧ 0 不是特征值', '⑨ AᵀA 对称正定',
    ];
    items.forEach((tx, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const tt = i < 5 ? T.c10 + i * 0.7 : T.c11 + (i - 5) * 0.7;
      B.xcard(tx, DX - 268 + col * 268, DY - 175 + row * 94, 250, 72, a * gin(tt), i === 8 ? OK : C.i, 20);
    });
    const gEx = a * gin(T.c11all - 2.0);
    if (gEx > 0) {
      B.card(DX, DY + 195, 810, 125, gEx, OK);
      texAt('inv9_ex', DX, DY + 195, 20, { alpha: gEx, reveal: rv(T.c11all - 1.5, 1.8) });
    }
  }

  // Shot 5: 《期末考前避坑十二条》三组四连发 + 终章致谢收官
  function shotRules12Finale() {
    const a = B.win(T.c12 - 0.1, 1e9); if (a <= 0) return;
    // C12–C14: 12 条避坑清单分三屏逐条亮灯
    const g12 = a * (1 - gin(T.d2 - 0.15));
    if (g12 > 0) {
      const p1 = g12 * B.win(T.c12, T.g2 - 0.1);
      if (p1 > 0) {
        B.qhead('《考前避坑十二条》①–④ · 基础与线性变换', p1, C.peri);
        [
          '01 · 基下矩阵必左乘目标基逆 V⁻¹',
          '02 · 英文卷 Pₙ 维数是 n（次数严格 < n）',
          '03 · 列空间基回原矩阵 A 取主元列，绝不抄 RREF',
          '04 · 求秩/等价可混行列变换；解方程/求逆只能行变换',
        ].forEach((tx, i) => {
          B.xcard(tx, DX, DY - 165 + i * 102, 800, 78, p1 * gin(T.c13 + i * 1.4), C.peri, 22);
        });
      }

      const p2 = g12 * B.win(T.g2 - 0.1, T.c14 - 0.1);
      if (p2 > 0) {
        B.qhead('《考前避坑十二条》⑤–⑧ · 正交、最小二乘与对角化', p2, C.i);
        [
          '05 · 求正交补 S⊥ 一律横排成行求零空间',
          '06 · 投影分母有平方 ‖w‖²；施密特前先删相关列',
          '07 · 最小二乘盯死 linear / quadratic；算完必验 Aᵀr = 0',
          '08 · 对角化 X 列序对齐 D；实对称重根必先正交化再单位化',
        ].forEach((tx, i) => {
          B.xcard(tx, DX, DY - 165 + i * 102, 800, 78, p2 * gin(T.g2 + i * 1.5), C.i, 21);
        });
      }

      const p3 = g12 * gin(T.c14 - 0.1);
      if (p3 > 0) {
        B.qhead('《考前避坑十二条》⑨–⑫ · 二次型、判断与整卷节奏', p3, OK);
        [
          '09 · 正定查全顺序主子式 Δₖ > 0；对称阵交叉项系数 ÷ 2',
          '10 · 拉格朗日配方反解 x = Cy；无平方项先平方差替换',
          '11 · 判断题先试二阶反例箱；iff 证明必写双向',
          '12 · 遇大矩阵先查分块与对称；卡壳超 8 分钟立刻跳题！',
        ].forEach((tx, i) => {
          B.xcard(tx, DX, DY - 165 + i * 102, 800, 78, p3 * gin(T.c14 + i * 1.5), i === 3 ? C.free : OK, 21);
        });
      }
    }

    // D02–C15: 终极收官贺卡（SF1–SF7 全通关徽章墙）
    const gEnd = a * gin(T.d2 - 0.15);
    if (gEnd > 0) {
      B.qhead('《AI娘线性代数课》期末七大专题 · 全部圆满通关！', gEnd, OK);
      [
        'SF1 线性变换与基', 'SF2 正交与 QR 分解', 'SF3 最小二乘与拟合',
        'SF4 特征值与高次幂', 'SF5 二次型与同济补强', 'SF6 秩与压轴证明',
        'SF7 闪电战与整卷导航',
      ].forEach((tx, i) => {
        const col = i < 6 ? i % 3 : 1;
        const row = i < 6 ? Math.floor(i / 3) : 2;
        const xx = i < 6 ? DX - 268 + col * 268 : DX;
        const ww = i < 6 ? 250 : 520;
        B.xcard(`✓ ${tx}`, xx, DY - 170 + row * 98, ww, 72, gEnd * gin(T.d2 + i * 0.35), i === 6 ? OK : C.peri, 20);
      });
      B.xcard('祝每一位同学线性代数期末高分通关、满载而归！', DX, DY + 195, 790, 88, gEnd * gin(T.c15), OK, 27);
      B.burst(DX, DY + 195, T.c15end, OK, { n: 24, r1: 230, d: 1.0 });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotRel3(); shotPD5(); shotInv9(); shotRules12Finale(); });
  }
  return { TL, draw };
}
