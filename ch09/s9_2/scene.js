// 第 9 章 9.2 循环子空间与幂零块分解（100% Canvas 2D，无 WebGL）：
// 循环子空间 Z(v;N) 倒序基现 J_r(0) → 核空间嵌套洋葱圈 ker(N) ⊂ ker(N²) ⊂ … 与增量 d_k = rank(N^{k-1}) − rank(N^k)
// → 杨图点阵横排纵读 → 三阶单链 J₃(0) vs 2+1 链对比 → 四阶 3+1 链 vs 2+2 链靠 rank(N²) 瞬间分清
// → 幂零分解唯一定理与恰 k 阶块数公式 d_k − d_{k+1} → 高等代数判型绝活与小结。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_think', 'ds_happy', 'ds_proud', 'gpt_explain'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第九章 · 若尔当标准形',
    title: '9.2 幂零块分解',
    hi: 3,
    en: 'CYCLIC & NILPOTENT BLOCKS',
    titleEnd: () => B.L('C02').s,
    pre: { C02: 0.25, C05: 0.3, C11: 0.3, C12: 0.3, D02: 0.25, C17: 0.3, G01: 0.3 },
    post: { C01: 0.3, C04: 0.35, C10: 0.35, C13: 0.35, C16: 0.4, C18: 0.35, G01: 0.3 },
  });
  const { L, cue, TL, gin, rv, texAt, ctag } = B;
  const T = {
    o: L('C01').s, cyc: L('C02').s, cyc2: cue('C02', '循环子空间'), rev: L('C03').s, jr: L('C04').s,
    d1: L('D01').s, oni: L('C05').s, oni1: cue('C05', '最里圈'), oni2: L('C06').s, oni3: cue('C06', 'N三次方'),
    dk: L('C07').s, d1c: L('C08').s, d2c: L('C09').s, rk: L('C10').s, rk2: cue('C10', '只算各次幂的秩'),
    yd: L('C11').s, ydCol: cue('C11', '每一列的高度'),
    c3a: L('C12').s, c3b: L('C13').s,
    d2: L('D02').s, c14: L('C14').s, c4a: L('C15').s, c4b: L('C16').s, c4k: cue('C16', 'N平方的秩'),
    thm: L('C17').s, exk: L('C18').s, g1: L('G01').s, d3: L('D03').s, end: L('C19').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', T.cyc2, 0.28); TL.sfx('whoosh', T.rev, 0.26); TL.sfx('ding_hi', T.jr, 0.3);
  TL.sfx('pluck', T.d1, 0.28); TL.sfx('pop', T.oni1, 0.28); TL.sfx('click', T.oni2, 0.25); TL.sfx('click', T.oni3, 0.25);
  TL.sfx('pop', T.dk, 0.26); TL.sfx('ding', T.d1c, 0.28); TL.sfx('ding', T.d2c, 0.28); TL.sfx('sting', T.rk2, 0.3);
  TL.sfx('whoosh', T.yd, 0.28); TL.sfx('ding_hi', T.ydCol, 0.3);
  TL.sfx('pop', T.c3a, 0.26); TL.sfx('pop', T.c3b, 0.26);
  TL.sfx('pluck', T.d2, 0.28); TL.sfx('click', T.c4a, 0.26); TL.sfx('sting', T.c4k, 0.32);
  TL.sfx('ding_hi', T.thm, 0.3); TL.sfx('pop', T.exk, 0.26); TL.sfx('bell_soft', T.g1, 0.3);
  TL.sfx('shimmer', T.d3, 0.32); TL.sfx('shimmer', L('C19').e + 0.2, 0.36);

  // ── Shot A：循环子空间 Z(v; N) 倒序基下现出标准幂零块 J_r(0) ──
  function shotA() {
    const a = B.win(T.o - 0.2, T.oni - 0.3); if (a <= 0) return;
    ctag('单链积木：循环子空间与倒序基', DX, DY - 385, { px: 34, a: a * gin(T.cyc), color: C.peri, font: F.serif });
    texAt('cyc_def', DX, DY - 300, 32, { alpha: a * gin(T.cyc) });

    const st = smoother(prog(B.t, T.cyc + 0.8, T.rev)) * 3;
    B.dominoChain(DX, DY - 155, ['v', 'Nv', 'N²v', '0'], st, {
      a: a * gin(T.cyc), gap: 185, r: 36, opLabel: 'N',
      subLabels: ['起跑点', '推 1 格', '最底层', '归零'],
    });

    const gRev = a * gin(T.rev);
    if (gRev > 0) {
      texAt('rev_bas', DX, DY + 5, 30, { alpha: gRev, reveal: rv(T.rev, 1.3) });
    }
    const gJr = a * gin(T.jr);
    if (gJr > 0) {
      B.jordanBlock(DX, DY + 175, [{ lam: '0', size: 3, col: C.peri, label: 'J₃(0)' }], {
        a: gJr, cell: 54, colOne: OK, title: null,
      });
    }
  }

  // ── Shot B：核空间嵌套洋葱圈 ker(N) ⊂ ker(N²) ⊂ ker(N³) 与秩差公式 ──
  function shotB() {
    const a = B.win(T.oni - 0.2, T.c3a - 0.3); if (a <= 0) return;
    ctag('核空间“洋葱圈”：一层层剥出链长', DX, DY - 385, { px: 34, a, color: OK, font: F.serif });
    texAt('ker_chain', DX, DY - 310, 28, { alpha: a });

    const layer = B.t < T.oni2 ? 1 : B.t < T.oni3 ? 2 : 3;
    const gYd = gin(T.yd - 0.2);
    // 左侧洋葱圈（展示典型 2+1+1 四维结构 [2, 3, 4]）
    B.onionKer(gYd > 0.05 ? DX - 210 : DX, DY - 30, [2, 3, 4], {
      a, rMin: 58, rMax: 185, activeLayer: layer,
      title: '越往外，需要越多步才归零', titleCol: C.inkMid,
    });

    // 右侧：杨图点阵演示（横排 d_k 颗点，竖读列高）
    if (gYd > 0) {
      B.youngDiagram(DX + 215, DY - 30, [2, 1, 1], {
        a: a * gYd, cell: 50,
        title: '杨图：横排 dₖ，竖读块阶数！', titleCol: OK,
        readP: gin(T.ydCol),
      });
    }

    // 底部公式：d_k = dim ker(N^k) − dim ker(N^{k-1}) = rank(N^{k-1}) − rank(N^k)
    const gDk = a * gin(T.dk);
    if (gDk > 0) {
      B.card(DX, DY + 235, 820, 108, gDk, C.peri);
      texAt('dk_eq', DX, DY + 218, 25, { alpha: gDk, reveal: rv(T.rk, 1.2) });
      ctag('dₖ = 长度至少为 k 的块数（免解方程，只算秩！）', DX, DY + 270, { px: 22, a: gDk * gin(T.rk2), color: OK, font: F.serif });
    }
  }

  // ── Shot C：三阶单链 J₃(0) vs 2+1 链 J₂(0)⊕J₁(0) 对比 ──
  function shotC() {
    const a = B.win(T.c3a - 0.2, T.d2 - 0.3); if (a <= 0) return;
    ctag('三阶幂零阵对比：杨图秒读块长', DX, DY - 385, { px: 34, a, color: C.peri, font: F.serif });

    // 左：3 阶单链
    const gA = a * gin(T.c3a);
    B.card(DX - 215, DY - 25, 390, 560, gA, C.peri);
    ctag('单链 J₃(0)', DX - 215, DY - 270, { px: 30, a: gA, color: C.peri, font: F.serif });
    ctag('rank: 3 → 2 → 1 → 0', DX - 215, DY - 220, { px: 24, a: gA, color: C.inkMid, font: F.serif });
    B.youngDiagram(DX - 215, DY - 85, [1, 1, 1], { a: gA, cell: 42, title: null });
    B.jordanBlock(DX - 215, DY + 135, [{ lam: '0', size: 3, col: C.peri }], { a: gA, cell: 48 });

    // 右：2+1 链
    const gB = a * gin(T.c3b);
    B.card(DX + 215, DY - 25, 390, 560, gB, OK);
    ctag('2 + 1 链  J₂(0) ⊕ J₁(0)', DX + 215, DY - 270, { px: 30, a: gB, color: OK, font: F.serif });
    ctag('rank: 3 → 1 → 0', DX + 215, DY - 220, { px: 24, a: gB, color: C.inkMid, font: F.serif });
    B.youngDiagram(DX + 215, DY - 95, [2, 1], { a: gB, cell: 42, col: OK, title: null });
    B.jordanBlock(DX + 215, DY + 135, [{ lam: '0', size: 2, col: OK }, { lam: '0', size: 1, col: C.i }], { a: gB, cell: 48 });
  }

  // ── Shot D：四阶终极对决 3+1 链 vs 2+2 链（同 d₁=2，靠 rank(N²) 一锤定音）──
  function shotD() {
    const a = B.win(T.d2 - 0.2, T.thm - 0.3); if (a <= 0) return;
    ctag('四阶难关：都有 2 块（d₁ = 2），怎么分？', DX, DY - 385, { px: 32, a, color: C.free, font: F.serif });

    // 左：3+1
    const gA = a * gin(T.c4a);
    B.card(DX - 215, DY - 40, 395, 520, gA, C.peri);
    ctag('3 + 1 链  J₃(0) ⊕ J₁(0)', DX - 215, DY - 265, { px: 28, a: gA, color: C.peri, font: F.serif });
    ctag('rank(N)=2，rank(N²)=1 ✓', DX - 215, DY - 218, { px: 23, a: gA, color: C.peri, font: F.serif });
    B.youngDiagram(DX - 215, DY - 90, [2, 1, 1], { a: gA, cell: 40, title: null });
    B.jordanBlock(DX - 215, DY + 125, [{ lam: '0', size: 3, col: C.peri }, { lam: '0', size: 1, col: C.i }], { a: gA, cell: 40 });

    // 右：2+2
    const gB = a * gin(T.c4b);
    B.card(DX + 215, DY - 40, 395, 520, gB, OK);
    ctag('2 + 2 链  J₂(0) ⊕ J₂(0)', DX + 215, DY - 265, { px: 28, a: gB, color: OK, font: F.serif });
    ctag('rank(N)=2，rank(N²)=0 ✓', DX + 215, DY - 218, { px: 23, a: gB, color: OK, font: F.serif });
    B.youngDiagram(DX + 215, DY - 105, [2, 2], { a: gB, cell: 40, col: OK, title: null });
    B.jordanBlock(DX + 215, DY + 125, [{ lam: '0', size: 2, col: OK }, { lam: '0', size: 2, col: OK }], { a: gB, cell: 40 });

    ctag('只看 rank(N²) = 1 vs 0，瞬间高下立判！', DX, DY + 265, { px: 28, a: a * gin(T.c4k), color: C.free, font: F.serif });
  }

  // ── Shot E：幂零分解唯一定理 + 高等代数绝活 + 小结预告 ──
  function shotE() {
    const a = B.win(T.thm - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.d3 - 0.2));
    if (g1 > 0) {
      ctag('幂零分解定理（存在且唯一）', DX, DY - 365, { px: 34, a: g1, color: C.peri, font: F.serif });
      B.card(DX, DY - 245, 780, 108, g1, C.peri);
      texAt('nil_thm', DX, DY - 245, 34, { alpha: g1 });

      const gE = g1 * gin(T.exk);
      B.card(DX, DY - 85, 780, 118, gE, OK);
      ctag('恰为 k 阶的块数公式', DX, DY - 115, { px: 26, a: gE, color: OK, font: F.serif });
      texAt('exact_k', DX, DY - 58, 36, { alpha: gE });

      const gG = g1 * gin(T.g1);
      B.card(DX, DY + 115, 780, 140, gG, C.gpt);
      ctag('高等代数 / 矩阵论最快判型绝活', DX, DY + 75, { px: 28, a: gG, color: C.gpt, font: F.serif });
      ctag('免求过渡阵 P，只算几次矩阵乘法与秩，直接锁死全部块长！', DX, DY + 135, { px: 25, a: gG, color: C.ink });
    }

    const g2 = a * gin(T.d3 - 0.2) * (1 - gin(T.end - 0.2));
    [
      ['核空间嵌套洋葱圈：ker(N) ⊂ ker(N²) ⊂ …', OK, T.d3],
      ['差值 dₖ = rank(Nᵏ⁻¹) − rank(Nᵏ) 横排杨图、竖读块长', C.peri, cue('D03', '横着排杨图')],
      ['四阶 3+1 vs 2+2：一看 rank(N²) 现原形', C.i, cue('D03', 'N平方的秩')],
    ].forEach(([txt, col, t0], i) => ctag(txt, DX, DY - 190 + i * 95, { px: 32, a: g2 * gin(t0), color: col, font: F.serif }));

    const g3 = a * gin(T.end - 0.2);
    ctag('下一节', DX, DY - 130, { px: 32, a: g3, color: C.inkMid });
    ctag('广义特征向量与若尔当链', DX, DY - 20, { px: 66, a: g3 * gin(T.end + 0.4, 0.5), color: C.peri, font: F.serif });
    ctag('亲手把过渡矩阵 P 一列列拎出来！', DX, DY + 80, { px: 32, a: g3 * gin(T.end + 0.9), color: OK });
  }

  const SECS = [
    { t0: T.cyc - 0.2, t1: T.oni - 0.3, head: '循环子空间', items: [['Z(v;N) 倒序基', T.rev], ['现标准幂零块 Jᵣ(0)', T.jr, { color: C.peri }]] },
    { t0: T.oni - 0.2, t1: T.c3a - 0.3, head: '洋葱圈与杨图', items: [['ker(N) ⊂ ker(N²) ⊂ …', T.oni2, { color: OK }], ['dₖ = rank(Nᵏ⁻¹)−rank(Nᵏ)', T.rk2, { color: C.peri }], ['横排 dₖ，竖读块阶数', T.ydCol, { color: OK }]] },
    { t0: T.c3a - 0.2, t1: T.d2 - 0.3, head: '三阶对比', items: [['单链 (3,2,1,0) → 3 阶', T.c3a, { color: C.peri }], ['2+1 链 (3,1,0) → 2+1', T.c3b, { color: OK }]] },
    { t0: T.d2 - 0.2, t1: T.thm - 0.3, head: '四阶对决', items: [['3+1：rank(N²) = 1', T.c4a, { color: C.peri }], ['2+2：rank(N²) = 0', T.c4k, { color: OK }]] },
    { t0: T.thm - 0.2, t1: 1e9, head: '分解唯一定理', items: [['恰 k 阶块数 dₖ−dₖ₊₁', T.exk, { color: OK }], ['免求 P 快速定型', T.g1, { color: C.gpt }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotA(); shotB(); shotC(); shotD(); shotE(); B.left(SECS); });
  }
  return { TL, draw };
}
