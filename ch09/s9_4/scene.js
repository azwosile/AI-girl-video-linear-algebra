// 第 9 章 9.4 若尔当标准形：存在与唯一（100% Canvas 2D，无 WebGL）：
// 广义特征空间直和分房 ℂⁿ = ⊕ K_{λᵢ} → 混合块三阶实战 A=(3 -1 2;0 2 1;0 0 2) 与 B=(2 1 -1;0 2 1;0 0 3) 同化 diag(J₂(2),3)
// → 存在性与唯一性定理（相似 DNA 检验）→ 四阶双胞胎 J₃(2)⊕J₁(2) vs J₂(2)⊕J₂(2) 靠 rank((A−2I)²) 一锤定音
// → 复数域前提 + A 与 Aᵀ 必相似秒杀证明 → 小结与下一节极小多项式预告。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_think', 'ds_shock', 'gpt_explain', 'gpt_point'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第九章 · 若尔当标准形',
    title: '9.4 存在与唯一',
    hi: 3,
    en: 'JORDAN CANONICAL FORM',
    titleEnd: () => B.L('C02').s,
    pre: { C02: 0.25, C05: 0.3, C11: 0.3, D01: 0.25, C15: 0.3, G01: 0.3, C18: 0.3 },
    post: { C01: 0.3, C04: 0.35, C10: 0.35, C13: 0.35, C17: 0.4, G02: 0.3, C18: 0.35 },
  });
  const { L, cue, TL, gin, rv, texAt, ctag } = B;
  const T = {
    o: L('C01').s, sp: L('C02').s, dir: L('C03').s, c4: L('C04').s,
    ex: L('C05').s, r3: L('C06').s, r2: L('C07').s, ch2: L('C08').s, pA: L('C09').s, pB: L('C10').s,
    thm: L('C11').s, uniq: L('C12').s, dna: L('C13').s,
    d1: L('D01').s, c14: L('C14').s, tw: L('C15').s, geo: L('C16').s, rk2: L('C17').s, rk2Z: cue('C17', '平方直接归零'), d2: L('D02').s,
    g1: L('G01').s, g2: L('G02').s, g2S: cue('G02', '反序置换矩阵'),
    sum: L('C18').s, end: L('C19').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', T.sp, 0.28); TL.sfx('ding', T.dir, 0.28); TL.sfx('whoosh', T.c4, 0.26);
  TL.sfx('pop', T.ex, 0.26); TL.sfx('click', T.r3, 0.25); TL.sfx('click', T.r2, 0.25); TL.sfx('click', T.ch2, 0.25);
  TL.sfx('ding_hi', T.pA, 0.3); TL.sfx('ding', T.pB, 0.28);
  TL.sfx('ding_hi', T.thm, 0.32); TL.sfx('pop', T.uniq, 0.28); TL.sfx('sting', T.dna, 0.3);
  TL.sfx('pluck', T.d1, 0.28); TL.sfx('pop', T.tw, 0.28); TL.sfx('click', T.geo, 0.26); TL.sfx('impact', T.rk2Z, 0.32); TL.sfx('pluck', T.d2, 0.28);
  TL.sfx('bell_soft', T.g1, 0.3); TL.sfx('ding_hi', T.g2S, 0.32);
  TL.sfx('shimmer', T.sum, 0.32); TL.sfx('shimmer', L('C19').e + 0.2, 0.36);

  // ── Shot A：广义特征空间分房直和 ℂⁿ = ⊕ K_{λᵢ} ──
  function shotA() {
    const a = B.win(T.o - 0.2, T.ex - 0.3); if (a <= 0) return;
    ctag('不同特征值互不打架：各自住进专属房间！', DX, DY - 385, { px: 34, a: a * gin(T.sp), color: OK, font: F.serif });
    B.card(DX, DY - 285, 810, 96, a * gin(T.sp), OK);
    texAt('k_decomp', DX, DY - 285, 27, { alpha: a * gin(T.sp), reveal: rv(T.sp, 1.4) });

    // 三间独立房间卡片
    const gR = a * gin(T.dir);
    if (gR > 0) {
      [
        ['房间 K_{λ₁}', 'A − λ₁I 幂零', C.peri, -265],
        ['房间 K_{λ₂}', 'A − λ₂I 幂零', OK, 0],
        ['房间 K_{λ₃}', 'A − λ₃I 幂零', C.i, 265],
      ].forEach(([hd, bd, col, dx], i) => {
        const ra = gR * gin(T.dir + i * 0.45);
        B.card(DX + dx, DY - 85, 240, 145, ra, col);
        ctag(hd, DX + dx, DY - 115, { px: 28, a: ra, color: col, font: F.serif });
        ctag(bd, DX + dx, DY - 60, { px: 23, a: ra, color: C.ink });
      });
    }
    const gJ = a * gin(T.c4);
    if (gJ > 0) {
      B.jordanBlock(DX, DY + 165, [
        { lam: 'λ₁', size: 2, col: C.peri },
        { lam: 'λ₂', size: 1, col: OK },
        { lam: 'λ₃', size: 1, col: C.i },
      ], { a: gJ, cell: 48, title: '拼合所有房间 → 全局若尔当标准形！', titleCol: C.peri });
    }
  }

  // ── Shot B：混合块三阶实战 A 与 B 同化 diag(J₂(2), 3) ──
  function shotB() {
    const a = B.win(T.ex - 0.2, T.thm - 0.3); if (a <= 0) return;
    ctag('混合块三阶实战：分房拆链', DX, DY - 385, { px: 34, a, color: C.peri, font: F.serif });
    texAt('mix_a', DX, DY - 285, 28, { alpha: a });

    // 左：λ=3 单人房；中：λ=2 双人房链；右：拼合标准形
    const g3 = a * gin(T.r3), g2 = a * gin(T.r2), gP = a * gin(T.pA);
    if (g3 > 0) {
      B.card(DX - 275, DY - 55, 240, 165, g3, OK);
      ctag('λ = 3 单人房', DX - 275, DY - 105, { px: 24, a: g3, color: OK, font: F.serif });
      ctag('u = (1, 0, 0)ᵀ', DX - 275, DY - 50, { px: 24, a: g3, color: C.ink, font: F.serif });
      ctag('1 阶块 [3] ✓', DX - 275, DY, { px: 22, a: g3, color: OK });
    }
    if (g2 > 0) {
      B.card(DX, DY - 55, 275, 165, g2, C.peri);
      ctag('λ = 2 双人房', DX, DY - 105, { px: 24, a: g2, color: C.peri, font: F.serif });
      ctag('w₂=(0,1,1)ᵀ → w₁=(1,1,0)ᵀ', DX, DY - 50, { px: 20, a: g2 * gin(T.ch2), color: C.ink, font: F.serif });
      ctag('2 阶块 J₂(2) ✓', DX, DY, { px: 22, a: g2, color: C.peri });
    }
    if (gP > 0) {
      B.jordanBlock(DX + 275, DY - 55, [{ lam: '2', size: 2, col: C.peri }, { lam: '3', size: 1, col: OK }], {
        a: gP, cell: 50, title: 'P⁻¹AP = J', titleCol: OK,
      });
    }

    // 底部：另一只矩阵 B 同化到同一 J → A ~ B
    const gB = a * gin(T.pB);
    if (gB > 0) {
      B.card(DX, DY + 195, 810, 160, gB, C.i);
      texAt('mix_b', DX, DY + 170, 26, { alpha: gB });
      ctag('长得不同，标准形一样 → A 与 B 骨子里相似！', DX, DY + 245, { px: 24, a: gB, color: OK, font: F.serif });
    }
  }

  // ── Shot C：存在性与唯一性定理（相似 DNA 检验）──
  function shotC() {
    const a = B.win(T.thm - 0.2, T.d1 - 0.3); if (a <= 0) return;
    ctag('全章核心定理：存在性与唯一性', DX, DY - 365, { px: 36, a, color: C.peri, font: F.serif });
    B.card(DX, DY - 210, 810, 130, a, C.peri);
    ctag('任意复方阵 A ∈ ℂⁿˣⁿ 都相似于若尔当矩阵 J（不计块序唯一）', DX, DY - 245, { px: 26, a, color: C.ink, font: F.serif });
    texAt('j_thm', DX, DY - 180, 32, { alpha: a * gin(T.uniq) });

    B.jordanBlock(DX - 190, DY + 45, [{ lam: 'λ₁', size: 2, col: C.peri }, { lam: 'λ₂', size: 1, col: OK }], { a: a * gin(T.uniq), cell: 52 });
    ctag('≅', DX, DY + 45, { px: 48, a: a * gin(T.uniq), color: C.inkMid, font: F.serif });
    B.jordanBlock(DX + 190, DY + 45, [{ lam: 'λ₂', size: 1, col: OK }, { lam: 'λ₁', size: 2, col: C.peri }], { a: a * gin(T.uniq), cell: 52 });

    const gD = a * gin(T.dna);
    if (gD > 0) {
      B.card(DX, DY + 230, 800, 92, gD, OK);
      ctag('终极“相似 DNA 检验”：A ~ B  ⇔  拥有相同的若尔当标准形！', DX, DY + 230, { px: 28, a: gD, color: OK, font: F.serif });
    }
  }

  // ── Shot D：四阶双胞胎对比 J₃(2)⊕J₁(2) vs J₂(2)⊕J₂(2) ──
  function shotD() {
    const a = B.win(T.d1 - 0.2, T.g1 - 0.3); if (a <= 0) return;
    ctag('四阶双胞胎陷阱：特征值 + 特征向量个数全同，却不相似！', DX, DY - 385, { px: 30, a, color: C.free, font: F.serif });
    B.card(DX, DY - 300, 810, 74, a * gin(T.tw), C.inkMid);
    texAt('twin_inv', DX, DY - 300, 24, { alpha: a * gin(T.tw) });

    const gT = a * gin(T.tw);
    if (gT > 0) {
      // 左：3+1
      B.jordanBlock(DX - 215, DY - 60, [{ lam: '2', size: 3, col: C.peri }, { lam: '2', size: 1, col: C.i }], {
        a: gT, cell: 52, title: 'J₃(2) ⊕ J₁(2)', titleCol: C.peri,
      });
      // 右：2+2
      B.jordanBlock(DX + 215, DY - 60, [{ lam: '2', size: 2, col: OK }, { lam: '2', size: 2, col: OK }], {
        a: gT, cell: 52, title: 'J₂(2) ⊕ J₂(2)', titleCol: OK,
      });
    }

    const gR = a * gin(T.rk2);
    if (gR > 0) {
      B.card(DX - 215, DY + 165, 385, 118, gR, C.peri);
      ctag('rank((A−2I)²) = 1', DX - 215, DY + 140, { px: 28, a: gR, color: C.peri, font: F.serif });
      ctag('秩序列：(2, 1, 0)', DX - 215, DY + 190, { px: 24, a: gR, color: C.inkMid });

      B.card(DX + 215, DY + 165, 385, 118, gR * gin(T.rk2Z), OK);
      ctag('rank((A−2I)²) = 0', DX + 215, DY + 140, { px: 28, a: gR * gin(T.rk2Z), color: OK, font: F.serif });
      ctag('秩序列：(2, 0, 0)', DX + 215, DY + 190, { px: 24, a: gR * gin(T.rk2Z), color: C.inkMid });

      ctag('≠ 绝对不相似！', DX, DY + 265, { px: 32, a: gR * gin(T.rk2Z), color: C.free, font: F.serif });
    }
  }

  // ── Shot E：复数域前提 + A ~ Aᵀ 秒杀推论 + 小结 + 下一节预告 ──
  function shotE() {
    const a = B.win(T.g1 - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.sum - 0.2));
    if (g1 > 0) {
      ctag('复数域前提 与 考研名题秒杀', DX, DY - 365, { px: 34, a: g1, color: C.gpt, font: F.serif });
      B.card(DX, DY - 235, 790, 110, g1, C.i);
      ctag('① 前提：复数域 ℂ（实旋转阵无实特征值，到 ℂ 必有若尔当形）', DX, DY - 235, { px: 25, a: g1, color: C.ink });

      const g2 = g1 * gin(T.g2);
      if (g2 > 0) {
        B.card(DX, DY + 35, 790, 270, g2, OK);
        ctag('② 秒杀名题：任意方阵 A 与转置 Aᵀ 必相似！', DX, DY - 55, { px: 28, a: g2, color: OK, font: F.serif });
        texAt('at_sim', DX, DY + 30, 32, { alpha: g2 * gin(T.g2S) });
        ctag('每块 Jᵣ(λ)ᵀ 用反序置换矩阵 S 一夹变回 Jᵣ(λ) → 相同标准形！', DX, DY + 115, { px: 24, a: g2 * gin(T.g2S), color: C.peri });
      }
    }

    const gS = a * gin(T.sum - 0.2) * (1 - gin(T.end - 0.2));
    [
      ['不同特征值分房直和：ℂⁿ = ⊕ K_{λᵢ}', OK, T.sum],
      ['任意复方阵若尔当标准形存在且唯一（不计块序）', C.peri, cue('C18', '存在且唯一')],
      ['四阶以上判相似：别忘了多算 rank((A − λI)²)', C.free, cue('C18', '高次幂的秩')],
    ].forEach(([txt, col, t0], i) => ctag(txt, DX, DY - 190 + i * 95, { px: 32, a: gS * gin(t0), color: col, font: F.serif }));

    const gE = a * gin(T.end - 0.2);
    ctag('下一节', DX, DY - 130, { px: 32, a: gE, color: C.inkMid });
    ctag('凯莱–哈密顿与极小多项式', DX, DY - 20, { px: 64, a: gE * gin(T.end + 0.4, 0.5), color: C.peri, font: F.serif });
    ctag('一枪熄灭整张矩阵的最低次多项式！', DX, DY + 80, { px: 32, a: gE * gin(T.end + 0.9), color: OK });
  }

  const SECS = [
    { t0: T.sp - 0.2, t1: T.ex - 0.3, head: '分房直和', items: [['K_λ = ker((A−λI)^m)', T.sp, { color: OK }], ['ℂⁿ = ⊕ K_{λᵢ} 互不打架', T.dir, { color: C.peri }]] },
    { t0: T.ex - 0.2, t1: T.thm - 0.3, head: '混合块实战', items: [['λ=3 单人房，λ=2 双人房', T.r2], ['A, B 同化 diag(J₂(2), 3)', T.pB, { color: OK }]] },
    { t0: T.thm - 0.2, t1: T.d1 - 0.3, head: '存在与唯一', items: [['复方阵必有唯一 J', T.uniq, { color: C.peri }], ['相似 DNA：A~B ⇔ 同 J', T.dna, { color: OK }]] },
    { t0: T.d1 - 0.2, t1: T.g1 - 0.3, head: '四阶双胞胎', items: [['特征多项式/几何重数全同', T.geo], ['rank((A−2I)²): 1 vs 0', T.rk2Z, { color: C.free }]] },
    { t0: T.g1 - 0.2, t1: 1e9, head: '推论与小结', items: [['复数域 ℂ 前提', T.g1, { color: C.i }], ['秒证 A 与 Aᵀ 必相似', T.g2S, { color: OK }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotA(); shotB(); shotC(); shotD(); shotE(); B.left(SECS); });
  }
  return { TL, draw };
}
