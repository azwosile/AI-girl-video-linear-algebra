// 第 9 章 9.3 广义特征向量与若尔当链（100% Canvas 2D，无 WebGL）：
// N = A − λI 与广义特征向量 → 传送带方程 Av_j = λv_j + v_{j-1} → 整数三阶单块 A=(2 0 1;1 1 2;1 -1 3) 完整实战
//（特征值三重根 2、剥出 N、秩序列 3→2→1→0、自顶向下选 v₃=(1,0,0)ᵀ → v₂=(0,1,1)ᵀ → v₁=(1,1,0)ᵀ → 拼 P 验 P⁻¹AP=J₃(2)）
// → 大肥鱼避坑：自底向上在 J₂(2)⊕J₁(2) 上撞墙无解 vs 自顶向下必满血 → 列顺序口诀与小结。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_confused', 'ds_happy', 'gpt_explain'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第九章 · 若尔当标准形',
    title: '9.3 若尔当链实战',
    hi: 3,
    en: 'GENERALIZED EIGENVECTORS',
    titleEnd: () => B.L('C02').s,
    pre: { C02: 0.25, C07: 0.3, C12: 0.3, D01: 0.25, G01: 0.3, D02: 0.25 },
    post: { C01: 0.3, C06: 0.4, C11: 0.35, C15: 0.4, C18: 0.35, G01: 0.3 },
  });
  const { L, cue, TL, gin, rv, texAt, ctag } = B;
  const T = {
    o: L('C01').s, c2: L('C02').s, gen: L('C03').s, gen2: cue('C03', '广义特征向量'),
    ch: L('C04').s, belt: L('C05').s, beltG: L('C06').s,
    ex: L('C07').s, eig: L('C08').s, matN: L('C09').s, rk1: L('C10').s, rk2: L('C11').s, rk3: cue('C11', '三阶若尔当块'),
    top: L('C12').s, pick: L('C13').s, pv2: cue('C13', '算出v二'), pv1: cue('C13', '算出v一'), pv0: cue('C13', '稳稳落地'),
    matP: L('C14').s, chkJ: L('C15').s,
    d1: L('D01').s, pit: L('C16').s, pitEx: L('C17').s, pitNo: cue('C17', '压根无解'), topWin: L('C18').s,
    g1: L('G01').s, d2: L('D02').s, end: L('C19').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', T.gen2, 0.28); TL.sfx('whoosh', T.belt, 0.28); TL.sfx('ding', T.beltG, 0.28);
  TL.sfx('pop', T.ex, 0.28); TL.sfx('click', T.eig, 0.25); TL.sfx('pop', T.matN, 0.28); TL.sfx('click', T.rk1, 0.25); TL.sfx('ding_hi', T.rk3, 0.3);
  TL.sfx('pop', T.pick, 0.26); TL.sfx('click', T.pv2, 0.25); TL.sfx('click', T.pv1, 0.25); TL.sfx('ding', T.pv0, 0.28);
  TL.sfx('whoosh', T.matP, 0.28); TL.sfx('ding_hi', T.chkJ, 0.32);
  TL.sfx('pluck', T.d1, 0.28); TL.sfx('crack', T.pitNo, 0.32); TL.sfx('ding_hi', T.topWin, 0.3);
  TL.sfx('bell_soft', T.g1, 0.3); TL.sfx('shimmer', T.d2, 0.32); TL.sfx('shimmer', L('C19').e + 0.2, 0.36);

  // ── Shot A：广义特征向量与多米诺传送带 ──
  function shotA() {
    const a = B.win(T.o - 0.2, T.ex - 0.3); if (a <= 0) return;
    ctag('一般特征值 λ ≠ 0：减掉 λI 回到幂零！', DX, DY - 385, { px: 34, a: a * gin(T.c2), color: C.peri, font: F.serif });
    B.card(DX, DY - 295, 740, 88, a * gin(T.gen), OK);
    texAt('gen_def', DX, DY - 295, 34, { alpha: a * gin(T.gen) });

    const st = smoother(prog(B.t, T.ch, T.belt)) * 3;
    B.dominoChain(DX, DY - 125, ['v₃', 'v₂', 'v₁', '0'], st, {
      a: a * gin(T.ch), gap: 190, r: 38, opLabel: 'A−λI',
      subLabels: ['链头', '中间节', '普通特征向量', '归零'],
    });

    const gB = a * gin(T.belt);
    if (gB > 0) {
      B.card(DX, DY + 95, 810, 110, gB, C.peri);
      texAt('belt_eq', DX, DY + 95, 29, { alpha: gB, reveal: rv(T.belt, 1.4) });
      ctag('每根基向量：原地缩放 λ 倍 + 把影子弹给前一位！', DX, DY + 210, { px: 27, a: gB * gin(T.beltG), color: OK, font: F.serif });
    }
  }

  // ── Shot B：整数三阶单块 A = (2 0 1; 1 1 2; 1 −1 3) 剥洋葱定块型 ──
  function shotB() {
    const a = B.win(T.ex - 0.2, T.top - 0.3); if (a <= 0) return;
    ctag('三阶单块实战：先定特征值与秩序列', DX, DY - 385, { px: 34, a, color: C.peri, font: F.serif });
    texAt('ex_a3', DX, DY - 270, 30, { alpha: a });

    const gN = a * gin(T.matN);
    if (gN > 0) {
      texAt('ex_n', DX, DY - 75, 25, { alpha: gN, reveal: rv(T.matN, 1.4) });
    }
    const gR = a * gin(T.rk1);
    if (gR > 0) {
      // 左侧秩阶梯，右侧预判标准形 J₃(2)
      B.youngDiagram(DX - 195, DY + 165, [1, 1, 1], {
        a: gR * gin(T.rk2), cell: 40, title: 'rank: 3 → 2 → 1 → 0', titleCol: C.inkMid,
      });
      B.jordanBlock(DX + 195, DY + 165, [{ lam: '2', size: 3, col: C.peri, label: 'J₃(2)' }], {
        a: gR * gin(T.rk3), cell: 48, title: '锁死单块 3 阶！', titleCol: OK,
      });
    }
  }

  // ── Shot C：自顶向下拎出整条链 v₃→v₂→v₁→0，拼出 P 验证 P⁻¹AP = J₃(2) ──
  function shotC() {
    const a = B.win(T.top - 0.2, T.d1 - 0.3); if (a <= 0) return;
    ctag('自顶向下：挑链头 v₃，顺推整条链！', DX, DY - 385, { px: 34, a, color: OK, font: F.serif });

    let st = 0;
    if (B.t >= T.pv2) st = lerp(0, 1, smoother(prog(B.t, T.pv2, T.pv2 + 0.9)));
    if (B.t >= T.pv1) st = lerp(1, 2, smoother(prog(B.t, T.pv1, T.pv1 + 0.9)));
    if (B.t >= T.pv0) st = lerp(2, 3, smoother(prog(B.t, T.pv0, T.pv0 + 0.8)));
    B.dominoChain(DX, DY - 210, ['v₃', 'v₂', 'v₁', '0'], st, {
      a, gap: 195, r: 38, opLabel: 'A−2I', col: OK,
      subLabels: ['(1, 0, 0)ᵀ', '(0, 1, 1)ᵀ', '(1, 1, 0)ᵀ', '(0, 0, 0)ᵀ'],
    });

    const gP = a * gin(T.matP);
    if (gP > 0) {
      B.card(DX, DY + 20, 790, 130, gP, C.peri);
      texAt('p_mat', DX, DY + 20, 30, { alpha: gP });
    }
    const gJ = a * gin(T.chkJ);
    if (gJ > 0) {
      B.card(DX, DY + 195, 790, 145, gJ, OK);
      texAt('pap_j3', DX, DY + 195, 30, { alpha: gJ, reveal: rv(T.chkJ, 1.2) });
    }
  }

  // ── Shot D：大肥鱼避坑——自底向上撞墙无解 vs 自顶向下必满血 ──
  function shotD() {
    const a = B.win(T.d1 - 0.2, T.g1 - 0.3); if (a <= 0) return;
    ctag('避坑：为什么“自顶向下”吊打“自底向上”？', DX, DY - 385, { px: 32, a, color: C.free, font: F.serif });

    // 左：J₂(2) ⊕ J₁(2) 双链结构图
    const gPit = a * gin(T.pit);
    if (gPit > 0) {
      B.jordanBlock(DX - 220, DY - 155, [{ lam: '2', size: 2, col: C.peri }, { lam: '2', size: 1, col: C.free }], {
        a: gPit, cell: 52, title: '两链并存：J₂(2) ⊕ J₁(2)', titleCol: C.ink,
      });
      // 右：展示短链 e₃ 往上撞墙
      B.card(DX + 195, DY - 155, 420, 215, gPit * gin(T.pitEx), C.free);
      ctag('从底向上硬爬（踩坑！）', DX + 195, DY - 230, { px: 26, a: gPit * gin(T.pitEx), color: C.free, font: F.serif });
      texAt('trap_sys', DX + 195, DY - 150, 22, { alpha: gPit * gin(T.pitEx) });
      ctag('e₃ 头顶没人 → 方程无解撞墙 ✗', DX + 195, DY - 75, { px: 24, a: gPit * gin(T.pitNo), color: C.free, font: F.serif });
    }

    // 下：自顶向下黄金法则
    const gW = a * gin(T.topWin);
    if (gW > 0) {
      B.card(DX, DY + 135, 810, 175, gW, OK);
      ctag('自顶向下黄金法则 ✓', DX, DY + 80, { px: 30, a: gW, color: OK, font: F.serif });
      ctag('先在最高层 ker(Nᵐ) \\ ker(Nᵐ⁻¹) 抓链头 vᵣ', DX, DY + 138, { px: 26, a: gW, color: C.ink });
      ctag('一路往下乘 N 自动生成全链：免解方程，条条满血！', DX, DY + 188, { px: 26, a: gW, color: C.peri, font: F.serif });
    }
  }

  // ── Shot E：列顺序口诀 + 小结 + 下一节预告 ──
  function shotE() {
    const a = B.win(T.g1 - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.end - 0.2));
    if (g1 > 0) {
      ctag('实战铁律：求链与拼 P 方向正好相反！', DX, DY - 365, { px: 34, a: g1, color: C.gpt, font: F.serif });
      B.card(DX - 210, DY - 135, 390, 210, g1, OK);
      ctag('① 求链：自顶向下', DX - 210, DY - 195, { px: 30, a: g1, color: OK, font: F.serif });
      ctag('v₃ → v₂ → v₁ → 0', DX - 210, DY - 130, { px: 28, a: g1, color: C.ink, font: F.serif });
      ctag('乘 N 往下推，绝不撞墙', DX - 210, DY - 75, { px: 24, a: g1, color: C.inkMid });

      B.card(DX + 210, DY - 135, 390, 210, g1, C.peri);
      ctag('② 拼 P：从底到顶', DX + 210, DY - 195, { px: 30, a: g1, color: C.peri, font: F.serif });
      ctag('P = [ v₁, v₂, v₃ ]', DX + 210, DY - 130, { px: 28, a: g1, color: C.ink, font: F.serif });
      ctag('对齐上副对角线上的 1！', DX + 210, DY - 75, { px: 24, a: g1, color: C.inkMid });

      ctag('排反会把上三角的 1 翻到下三角去！', DX, DY + 85, { px: 28, a: g1 * gin(T.d2), color: C.free, font: F.serif });
    }

    const g2 = a * gin(T.end - 0.2);
    ctag('下一节', DX, DY - 130, { px: 32, a: g2, color: C.inkMid });
    ctag('存在与唯一性定理', DX, DY - 20, { px: 76, a: g2 * gin(T.end + 0.4, 0.5), color: C.peri, font: F.serif });
    ctag('多特征值分房住 + 四阶双胞胎终极辨析！', DX, DY + 80, { px: 32, a: g2 * gin(T.end + 0.9), color: OK });
  }

  const SECS = [
    { t0: T.c2 - 0.2, t1: T.ex - 0.3, head: '传送带方程', items: [['(A−λI)ᵏv = 0', T.gen2, { color: OK }], ['Avⱼ = λvⱼ + vⱼ₋₁', T.belt, { color: C.peri }]] },
    { t0: T.ex - 0.2, t1: T.top - 0.3, head: '三阶单块定型', items: [['三重根 λ = 2', T.eig], ['N = A − 2I 秩 (2,1,0)', T.rk2], ['标准形必为 J₃(2)', T.rk3, { color: OK }]] },
    { t0: T.top - 0.2, t1: T.d1 - 0.3, head: '自顶向下算 P', items: [['选 v₃=(1,0,0)ᵀ', T.pick], ['推 v₂=(0,1,1)ᵀ, v₁=(1,1,0)ᵀ', T.pv1, { color: OK }], ['P⁻¹AP = J₃(2) ✓', T.chkJ, { color: C.peri }]] },
    { t0: T.d1 - 0.2, t1: T.g1 - 0.3, head: '避坑指南', items: [['自底向上可能无解撞墙', T.pitNo, { color: C.free }], ['自顶向下免方程必满血', T.topWin, { color: OK }]] },
    { t0: T.g1 - 0.2, t1: 1e9, head: '实战口诀', items: [['求链自顶向下', T.d2, { color: OK }], ['拼 P 从底到顶 [v₁,v₂,v₃]', T.g1, { color: C.peri }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotA(); shotB(); shotC(); shotD(); shotE(); B.left(SECS); });
  }
  return { TL, draw };
}
