// 第 9 章 9.1 亏损矩阵与幂零算子（100% Canvas 2D，无 WebGL）：
// 承接第 8 集片尾亏损阵 → 二维剪切加伸缩 A=(2 1;0 2) 剥离 2I 得 N=(0 1;0 0)（N²=O）→ 幂零定义与指数
// → 三阶标准幂零链 N₃ 多米诺传送带 e₃→e₂→e₁→0 与高次幂右移归零 → 幂零阵特征值全 0 证明
// → 穿马甲的伪装幂零阵 M = P N₃ P⁻¹（非上三角仍 M³=O）与非零幂零阵不可对角化 → 同济“规范形”辨析与小结。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_confused', 'ds_shock', 'ds_think', 'gpt_explain', 'gpt_point'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第九章 · 若尔当标准形',
    title: '9.1 亏损与幂零',
    hi: 3,
    en: 'DEFECTIVE & NILPOTENT',
    titleEnd: () => B.L('C02').s,
    pre: { C02: 0.25, C05: 0.3, C09: 0.3, C11: 0.3, C14: 0.3, C15: 0.3, G01: 0.3, C18: 0.3 },
    post: { C01: 0.3, C04: 0.35, C08: 0.35, C10: 0.35, C13: 0.35, C14: 0.35, C17: 0.35, G02: 0.3, C18: 0.35 },
  });
  const { L, cue, TL, gin, rv, texAt, ctag } = B;
  const T = {
    o: L('C01').s, c2: L('C02').s, ch9: cue('C02', '若尔当标准形'), d1: L('D01').s,
    main: L('C03').s, main2: cue('C03', '广义特征向量链'), c4: L('C04').s,
    sh: L('C05').s, shE: cue('C05', '横轴这一条线'), sh2: L('C06').s, shPush: cue('C06', '偷偷推了一格'),
    strip: L('C07').s, stripP: cue('C07', '把e二推到e一'), n2z: L('C08').s, d2: L('D02').s,
    def: L('C09').s, defN: cue('C09', '幂零矩阵'), idx: L('C10').s, idx2: cue('C10', '幂零指数'),
    n3: L('C11').s, chain: L('C12').s, ch1: cue('C12', '推成e二'), ch2: cue('C12', '推成e一'), ch3: cue('C12', '推进原点零'),
    pow: L('C13').s, pow2: cue('C13', 'N三的平方'), pow3: cue('C13', 'N三的三次方'),
    eig: L('C14').s, eigZ: cue('C14', '拉姆达只能等于零'),
    d3: L('D03').s, msk: L('C15').s, mskP: L('C16').s, msk3: cue('C16', 'M的三次方'),
    nd: L('C17').s, nd2: cue('C17', '直接矛盾'),
    g1: L('G01').s, g2: L('G02').s, g2C: cue('G02', '相似标准形'),
    sum: L('C18').s, end: L('C19').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', T.ch9, 0.28); TL.sfx('pluck', T.d1, 0.28); TL.sfx('ding_hi', T.main2, 0.3);
  TL.sfx('pop', T.sh, 0.28); TL.sfx('whoosh', T.shPush, 0.28); TL.sfx('sting', T.strip, 0.3); TL.sfx('crack', T.n2z, 0.28);
  TL.sfx('pluck', T.d2, 0.28); TL.sfx('ding', T.defN, 0.28); TL.sfx('pop', T.idx2, 0.26);
  TL.sfx('pop', T.n3, 0.26); TL.sfx('click', T.ch1, 0.25); TL.sfx('click', T.ch2, 0.25); TL.sfx('ding', T.ch3, 0.28);
  TL.sfx('click', T.pow2, 0.25); TL.sfx('ding_hi', T.pow3, 0.3);
  TL.sfx('sting', T.eigZ, 0.3); TL.sfx('pluck', T.d3, 0.28); TL.sfx('pop', T.msk, 0.28); TL.sfx('ding_hi', T.msk3, 0.3);
  TL.sfx('crack', T.nd2, 0.3); TL.sfx('bell_soft', T.g1, 0.3); TL.sfx('pop', T.g2C, 0.26);
  TL.sfx('shimmer', T.sum, 0.32); TL.sfx('shimmer', L('C19').e + 0.2, 0.36);

  // ── Shot A：承接第 8 集片尾亏损阵 + 第 9 章总主线 ──
  function shotA() {
    const a = B.win(T.o - 0.2, T.sh - 0.3); if (a <= 0) return;
    ctag('Leon 第 9 版官网终章 · 规范形', DX, DY - 365, { px: 32, a: a * gin(T.o), color: C.inkMid });
    B.card(DX, DY - 240, 740, 128, a * gin(T.o), C.peri);
    texAt('ch8_rem', DX, DY - 240, 32, { alpha: a * gin(T.o) });
    ctag('二重特征值，却只有 1 根特征向量 → 不可对角化', DX, DY - 130, { px: 26, a: a * gin(T.c2), color: C.free });

    const gM = a * gin(T.main);
    if (gM > 0) {
      B.card(DX, DY + 35, 810, 145, gM, OK);
      ctag('全章总主线', DX, DY - 8, { px: 26, a: gM, color: OK, font: F.serif });
      ctag('补上“广义特征向量链” → 任何复方阵都相似于若尔当标准形', DX, DY + 50, { px: 28, a: gM * gin(T.main2), color: C.ink, font: F.serif });
    }
    const gB = a * gin(T.c4);
    if (gB > 0) {
      B.jordanBlock(DX, DY + 215, [{ lam: 'λ', size: 2, col: C.peri }, { lam: 'μ', size: 1, col: OK }], { a: gB, cell: 48, title: null });
    }
  }

  // ── Shot B：二维剪切 A = (2 1; 0 2) 剥离 2I 得到幂零阵 N = (0 1; 0 0) ──
  function shotB() {
    const a = B.win(T.sh - 0.2, T.n3 - 0.3); if (a <= 0) return;
    const tWarp = smoother(prog(B.t, T.sh + 0.8, T.shPush + 0.8));
    const gStrip = gin(T.strip - 0.2);

    // 左：原剪切加伸缩网格 A = (2 1; 0 2)
    B.shearGrid(gStrip > 0.05 ? DX - 220 : DX, DY - 75, 2, tWarp, {
      a, r: 175, u: 56,
      title: 'A = (2 1; 0 2)：拉伸 2 倍 + 偷推一格', titleCol: C.peri,
    });
    texAt('shear_a', gStrip > 0.05 ? DX - 220 : DX, DY + 165, 25, { alpha: a * gin(T.sh2) });

    // 右：剥掉 2I 后的纯幂零推格 N = (0 1; 0 0)
    if (gStrip > 0) {
      const tN = smoother(prog(B.t, T.stripP, T.n2z + 0.6));
      B.shearGrid(DX + 220, DY - 75, 0, tN, {
        a: a * gStrip, r: 175, u: 56,
        title: '剥去 2I：N = (0 1; 0 0) 两步归零！', titleCol: OK,
      });
      texAt('nil_n2', DX + 220, DY + 165, 22, { alpha: a * gStrip * gin(T.strip) });
    }

    // 底部：幂零矩阵正式定义卡
    const gDef = a * gin(T.def);
    if (gDef > 0) {
      B.card(DX, DY + 265, 780, 88, gDef, C.peri);
      texAt('nil_def', DX - 180, DY + 265, 30, { alpha: gDef });
      ctag('最小 m = 幂零指数（本例 m = 2）', DX + 165, DY + 265, { px: 24, a: gDef * gin(T.idx), color: OK, font: F.serif });
    }
  }

  // ── Shot C：三阶标准幂零链 N₃ 多米诺传送带 + 高次幂右移 + 特征值全 0 ──
  function shotC() {
    const a = B.win(T.n3 - 0.2, T.d3 - 0.3); if (a <= 0) return;
    ctag('三阶标准幂零链：多米诺传送带', DX, DY - 385, { px: 34, a, color: C.peri, font: F.serif });

    // 多米诺链动画：e₃ → e₂ → e₁ → 0
    let st = 0;
    if (B.t >= T.ch1) st = lerp(0, 1, smoother(prog(B.t, T.ch1, T.ch1 + 0.8)));
    if (B.t >= T.ch2) st = lerp(1, 2, smoother(prog(B.t, T.ch2, T.ch2 + 0.8)));
    if (B.t >= T.ch3) st = lerp(2, 3, smoother(prog(B.t, T.ch3, T.ch3 + 0.8)));
    B.dominoChain(DX, DY - 215, ['e₃', 'e₂', 'e₁', '0'], st, {
      a: a * gin(T.n3), gap: 190, r: 38, opLabel: 'N₃',
      subLabels: ['3 步归零', '2 步归零', '1 步归零', '原点'],
    });

    // 高次幂右移展示
    const gP = a * gin(T.pow) * (1 - gin(T.eig - 0.2));
    if (gP > 0) {
      texAt('n3_pow', DX, DY + 35, 30, { alpha: gP, reveal: rv(T.pow, 1.4) });
      // 阶梯视觉高亮：N₃ 的 1 往右上跳格出界
      const pStage = B.t < T.pow2 ? 1 : B.t < T.pow3 ? 2 : 3;
      ctag(
        pStage === 1 ? 'N₃：副对角线两个 1' : pStage === 2 ? 'N₃²：右上角只剩一个 1' : 'N₃³ = O：最后一个 1 滑出边界（指数 m = 3）！',
        DX, DY + 195, { px: 28, a: gP, color: pStage === 3 ? OK : C.peri, font: F.serif },
      );
    }

    // 特征值全 0 铁律证明卡
    const gE = a * gin(T.eig);
    if (gE > 0) {
      B.card(DX, DY + 85, 810, 165, gE, OK);
      ctag('幂零矩阵铁律：所有特征值必全为 0！', DX, DY + 35, { px: 30, a: gE, color: OK, font: F.serif });
      texAt('eig_pf', DX, DY + 108, 30, { alpha: gE, reveal: rv(T.eig, 1.4) });
    }
  }

  // ── Shot D：穿马甲的伪装幂零阵 M = P N₃ P⁻¹ 与非零幂零不可对角化 ──
  function shotD() {
    const a = B.win(T.d3 - 0.2, T.g1 - 0.3); if (a <= 0) return;
    ctag('穿了马甲的幂零矩阵：M = P N₃ P⁻¹', DX, DY - 385, { px: 34, a, color: C.peri, font: F.serif });
    texAt('mask_m', DX, DY - 255, 32, { alpha: a * gin(T.msk) });
    ctag('对角线有 −1 和 1，表面绝非上三角！', DX, DY - 135, { px: 26, a: a * gin(T.msk + 1.2), color: C.free });

    const gP = a * gin(T.mskP);
    if (gP > 0) {
      texAt('mask_pow', DX, DY - 20, 30, { alpha: gP, reveal: rv(T.mskP, 1.4) });
      ctag('tr(M)=0，det(M)=0，算到 M³ 瞬间归零！', DX, DY + 95, { px: 28, a: gP * gin(T.msk3), color: OK, font: F.serif });
    }

    const gN = a * gin(T.nd);
    if (gN > 0) {
      B.card(DX, DY + 215, 790, 118, gN, C.free);
      ctag('避坑：非零幂零矩阵绝不可能对角化！', DX, DY + 185, { px: 28, a: gN, color: C.free, font: F.serif });
      texAt('nodiag_pf', DX, DY + 240, 30, { alpha: gN * gin(T.nd2 - 0.4) });
    }
  }

  // ── Shot E：同济“规范形”辨析 + 小结 + 下一节预告 ──
  function shotE() {
    const a = B.win(T.g1 - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.sum - 0.2));
    if (g1 > 0) {
      ctag('同济第六版边界与撞名辨析', DX, DY - 365, { px: 34, a: g1, color: C.gpt, font: F.serif });
      B.card(DX, DY - 235, 780, 108, g1, C.gpt);
      ctag('同济第五章 §3 判定“不可对角化”后即止步；本章从这里继续深挖', DX, DY - 235, { px: 26, a: g1, color: C.ink });

      const g2 = g1 * gin(T.g2);
      B.card(DX - 210, DY - 20, 380, 180, g2, C.i);
      ctag('同济二次型 · 规范形', DX - 210, DY - 70, { px: 28, a: g2, color: C.i, font: F.serif });
      ctag('合同标准形：CᵀAC', DX - 210, DY - 15, { px: 25, a: g2, color: C.ink });
      ctag('对角线只留 +1, −1, 0', DX - 210, DY + 35, { px: 24, a: g2, color: C.inkMid });

      B.card(DX + 210, DY - 20, 380, 180, g2 * gin(T.g2C), C.peri);
      ctag('本章 · Canonical Form', DX + 210, DY - 70, { px: 28, a: g2 * gin(T.g2C), color: C.peri, font: F.serif });
      ctag('相似标准形：P⁻¹AP', DX + 210, DY - 15, { px: 25, a: g2 * gin(T.g2C), color: C.ink });
      ctag('分块对角若尔当块', DX + 210, DY + 35, { px: 24, a: g2 * gin(T.g2C), color: OK });
    }

    const gS = a * gin(T.sum - 0.2) * (1 - gin(T.end - 0.2));
    [
      ['亏损矩阵剥去 λI → 核心零件是幂零算子 Nᵐ = O', C.peri, T.sum],
      ['几何直觉：多米诺传送带，逐格推入原点', OK, cue('C18', '多米诺传送带')],
      ['铁律：特征值全为 0；非零幂零阵绝不可对角化', C.free, cue('C18', '绝不可对角化')],
    ].forEach(([txt, col, t0], i) => ctag(txt, DX, DY - 190 + i * 95, { px: 32, a: gS * gin(t0), color: col, font: F.serif }));

    const gE = a * gin(T.end - 0.2);
    ctag('下一节', DX, DY - 130, { px: 32, a: gE, color: C.inkMid });
    ctag('循环子空间与幂零分解', DX, DY - 20, { px: 70, a: gE * gin(T.end + 0.4, 0.5), color: C.peri, font: F.serif });
    ctag('剥开核空间洋葱圈，用杨图一眼读出块长！', DX, DY + 80, { px: 32, a: gE * gin(T.end + 0.9), color: OK });
  }

  const SECS = [
    { t0: T.c2 - 0.2, t1: T.sh - 0.3, head: '终章主线', items: [['补广义特征向量链', T.main2, { color: OK }], ['化为若尔当标准形', T.ch9, { color: C.peri }]] },
    { t0: T.sh - 0.2, t1: T.n3 - 0.3, head: '剪切与幂零', items: [['A = 2I + N（剥离主伸缩）', T.strip], ['N ≠ O 但 N² = O', T.n2z, { color: C.peri }], ['最小 m = 幂零指数', T.idx2, { color: OK }]] },
    { t0: T.n3 - 0.2, t1: T.d3 - 0.3, head: '多米诺链', items: [['N₃: e₃→e₂→e₁→0', T.ch3, { color: C.peri }], ['N₃³ = O，指数 3', T.pow3], ['特征值必全为 0', T.eigZ, { color: OK }]] },
    { t0: T.d3 - 0.2, t1: T.g1 - 0.3, head: '伪装与避坑', items: [['M = PN₃P⁻¹ 非上三角', T.msk], ['算 M³ = O 照样现形', T.msk3, { color: OK }], ['非零幂零不可对角化', T.nd2, { color: C.free }]] },
    { t0: T.g1 - 0.2, t1: 1e9, head: '辨析与小结', items: [['合同规范形 ≠ 相似规范形', T.g2C, { color: C.gpt }], ['核心零件：Nᵐ = O', T.sum, { color: C.peri }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotA(); shotB(); shotC(); shotD(); shotE(); B.left(SECS); });
  }
  return { TL, draw };
}
