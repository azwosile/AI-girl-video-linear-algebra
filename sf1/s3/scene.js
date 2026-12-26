// 期末分专题精讲 1 · 第 3 段 s3：标准矩阵与任意两基下的矩阵（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK, Plane, arrow } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_point', 'gpt_cross', 'gpt_explain',
    'ds_ask', 'ds_happy', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 1 · 线性变换与相似',
    title: '1.3 两基下的矩阵',
    hi: 3,
    en: 'MATRIX REPRESENTATIONS',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C07: 0.25, C16: 0.25, C20: 0.25, C23: 0.25 },
    post: { G01: 0.25, C06: 0.25, G04: 0.25, G06: 0.25, C22: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('ding', s('C02'), 0.28);
  TL.sfx('sparkle', s('G01'), 0.28);
  TL.sfx('swoosh_in', s('C03'), 0.3);
  TL.sfx('crack', s('G02'), 0.3);
  TL.sfx('ding_hi', s('C05'), 0.3);
  TL.sfx('swoosh_in', s('C07'), 0.3);
  TL.sfx('ding', s('C10'), 0.28);
  TL.sfx('pop', s('C12'), 0.26);
  TL.sfx('ding_hi', s('C15'), 0.32);
  TL.sfx('swoosh_in', s('C16'), 0.3);
  TL.sfx('ding', s('C17'), 0.28);
  TL.sfx('crack', s('G05'), 0.3);
  TL.sfx('ding_hi', s('C19'), 0.3);
  TL.sfx('ding_hi', s('G06'), 0.32);
  TL.sfx('whoosh', s('C20'), 0.28);
  TL.sfx('ding', s('C22'), 0.28);
  TL.sfx('bell_soft', s('C23'), 0.3);
  TL.sfx('shimmer', L('D03').e + 0.1, 0.35);

  const P2 = new Plane({ ox: DX - 220, oy: DY + 195, u: 52, R: 6 });

  // ── 开场：黄金公式与一步增广 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C03') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 150, 810, 145, a * gin(s('C02')), C.peri);
    ctag('黄金公式：输入基 U = [u₁,…,uₙ]，输出基 B = [b₁,…,bₘ]', DX, DY - 185, { px: 26, a: a * gin(s('C02')), color: C.peri, font: F.serif });
    ctag('M = B⁻¹ [ L(u₁)  L(u₂)  …  L(uₙ) ]', DX, DY - 122, { px: 34, a: a * gin(s('C02')), color: C.ink, font: F.serif });

    const gAug = a * gin(s('G01'));
    if (gAug > 0) {
      B.card(DX, DY + 95, 800, 130, gAug, OK);
      ctag('免求逆一步增广法：', DX, DY + 62, { px: 25, a: gAug, color: OK, font: F.serif });
      ctag('[ B  |  L(u₁) … L(uₙ) ]   ——行变换——→   [ I  |  M ]', DX, DY + 118, { px: 28, a: gAug, color: C.ink, font: F.serif });
    }
  }

  // ── 题 1：2019B Q4（直读系数 vs 标准矩阵）──
  function shotQ1() {
    const a = B.win(s('C03') - 0.1, s('C07') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.25, s('C04') + 0.45));
    B.examCard('2019B 期末 · Q4 · 10 分', '看清输出基直接读列', [
      'b₁=(1,1,0)ᵀ, b₂=(1,0,1)ᵀ, b₃=(0,1,1)ᵀ',
      'L(x) = x₁b₁ + x₂b₂ + (x₁ + x₂)b₃',
      '!求：关于 {e₁, e₂} 与 {b₁, b₂, b₃} 的矩阵 A',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('2019B Q4：输出基已是 {b₁,b₂,b₃}，系数直读立省 5 分钟！', wA);

    B.card(DX, DY - 175, 790, 100, wA * gin(s('G02')), OK);
    ctag('不要绕去算 B⁻¹！表达式已是 b₁, b₂, b₃ 的线性组合！', DX, DY - 175, { px: 26, a: wA * gin(s('G02')), color: OK, font: F.serif });

    B.card(DX, DY + 25, 810, 175, wA * gin(s('C05')), C.peri);
    texAt('q1_ab', DX, DY + 25, 25, { alpha: wA * gin(s('C05')), reveal: rv(s('C05'), 1.3) });
    ctag('L(e₁) = b₁ + b₃ ⇒ (1,0,1)ᵀ；只有求“标准矩阵”才需乘回 B！', DX, DY + 195, { px: 24, a: wA * gin(s('C06')), color: C.i, font: F.serif });
  }

  // ── 题 2：2018B Q2（15 分大题：过渡矩阵 S + 两基矩阵 B = S A）──
  function shotQ2() {
    const a = B.win(s('C07') - 0.1, s('C16') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C08') - 0.25, s('C08') + 0.45));
    B.examCard('2018B 期末 · Q2 · 15 分', '三维双基过渡与矩阵表示', [
      'V = [(1,0,1)ᵀ, (1,1,0)ᵀ, (0,1,1)ᵀ]',
      'U = [(2,3,1)ᵀ, (1,2,0)ᵀ, (2,0,3)ᵀ]',
      '!(1) 求 V→U 过渡阵 S；(2) 求基 V 矩阵 A 与 (V,U) 矩阵 B',
    ], a, { dock, col: C.peri, pxSide: 20 });

    const wA = a * smooth(prog(B.t, s('C08') - 0.1, s('C08') + 0.4)); if (wA <= 0) return;
    B.qhead('2018B Q2：Leon S = U⁻¹V + 上三角列累加直接出 B = SA', wA);

    const g1 = wA * (1 - gin(s('C11') - 0.2));
    if (g1 > 0) {
      B.card(DX, DY - 200, 770, 96, g1, C.i);
      ctag('Leon 约定：S[x]_V = [x]_U  ⇒  US = V  ⇒  S = U⁻¹V', DX, DY - 200, { px: 28, a: g1, color: C.i, font: F.serif });
      B.card(DX, DY + 5, 820, 175, g1 * gin(s('C09')), C.peri);
      texAt('q2_s', DX, DY + 5, 22, { alpha: g1 * gin(s('C09')), reveal: rv(s('C10'), 1.3) });
      ctag('抽检第一列：−2u₁ + 3u₂ + 1u₃ = (1, 0, 1)ᵀ = v₁ ✓', DX, DY + 175, { px: 25, a: g1 * gin(s('G03')), color: OK, font: F.serif });
    }

    const g2 = wA * gin(s('C11') - 0.2);
    if (g2 > 0) {
      ctag('L 关于 V 的矩阵 A（单位上三角）：', DX - 180, DY - 210, { px: 24, a: g2 * gin(s('C12')), color: C.i, font: F.serif });
      B.mat(DX + 215, DY - 210, [[1, 1, 1], [0, 1, 1], [0, 0, 1]], { px: 32, a: g2 * gin(s('C12')), col: OK });

      B.answer('q2_b', DX, DY + 35, 22, g2 * gin(s('C13')), { w: 820, h: 175, col: OK });
      ctag('右乘全 1 上三角 = 列前缀和；一步增广 [U | VA] → [I | B] 同解 ✓', DX, DY + 205, { px: 24, a: g2 * gin(s('G04')), color: C.gpt, font: F.serif });
    }
  }

  // ── 题 3：2025 Q4（L(v3) + V^{-1}[L(v1),L(v2)] + 闭环验算）──
  function shotQ3(D) {
    const a = B.win(s('C16') - 0.1, s('C20') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C17') - 0.25, s('C17') + 0.45));
    B.examCard('2025 期末 · Q4 · 12 分', '非标准基算子与闭环验算', [
      'v₁=(1,1)ᵀ, v₂=(−1,2)ᵀ, v₃=(1,7)ᵀ',
      '已知 L(v₁) = (2, 5)ᵀ，L(v₂) = (−3, 1)ᵀ',
      '!求：(1) L(v₃)； (2) L 关于基 V = [v₁, v₂] 的矩阵 A',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C17') - 0.1, s('C17') + 0.4)); if (wA <= 0) return;
    B.qhead('2025 Q4：线性拆解秒出 (1) · 左乘 V⁻¹ 防踩坑算出 (2)', wA);

    const g1 = wA * (1 - gin(s('D02') - 0.2));
    if (g1 > 0) {
      ctx.save(); B.K.clip(D);
      P2.grid(ctx, { color: C.gridOld, width: 1.2, alpha: 0.14 * g1 });
      P2.axes(ctx, { color: C.inkMid, width: 2, alpha: 0.5 * g1 });
      ctx.restore();
      const O = P2.S([0, 0]);
      arrow(ctx, O, P2.S([1, 1]), { color: C.i, width: 5, head: 15, alpha: g1 });
      arrow(ctx, O, P2.S([-1, 2]), { color: C.j, width: 5, head: 15, alpha: g1 });
      arrow(ctx, O, P2.S([0.5, 3.5]), { color: C.peri, width: 6, head: 18, alpha: g1 });
      ctag('v₃ = 3v₁ + 2v₂', DX + 165, DY - 170, { px: 30, a: g1, color: C.peri, font: F.serif });
      B.card(DX, DY + 185, 810, 140, g1, OK);
      texAt('q3_lin', DX, DY + 185, 25, { alpha: g1, reveal: rv(s('C17'), 1.2) });
    }

    const g2 = wA * gin(s('D02') - 0.2);
    if (g2 > 0) {
      const gTrap = g2 * B.win(s('D02'), s('C18') + 0.2);
      if (gTrap > 0) {
        B.card(DX, DY - 235, 760, 96, gTrap, C.free);
        ctag('避坑：直接拼 [L(v₁), L(v₂)] 忘了乘 V⁻¹ ✗', DX, DY - 235, { px: 26, a: gTrap, color: C.free, font: F.serif });
      }
      B.card(DX, DY - 70, 810, 145, g2 * gin(s('C18')), C.peri);
      texAt('q3_mat', DX, DY - 70, 23, { alpha: g2 * gin(s('C18')), reveal: rv(s('C19'), 1.3) });

      const gChk = g2 * gin(s('G06'));
      if (gChk > 0) {
        B.card(DX, DY + 160, 810, 145, gChk, OK);
        ctag('两问闭环验算 ✓', DX, DY + 112, { px: 24, a: gChk, color: OK, font: F.serif });
        texAt('q3_chk', DX, DY + 172, 23, { alpha: gChk });
      }
    }
  }

  // ── 样卷点睛：模1 Q3 & 模2 Q5 ──
  function shotSpot() {
    const a = B.win(s('C20') - 0.1, s('C23') - 0.15); if (a <= 0) return;
    B.qhead('官方模拟卷点睛 · 模1 Q3 & 模2 Q5', a, C.i);

    const g1 = a * (1 - gin(s('C22') - 0.2));
    if (g1 > 0) {
      B.card(DX, DY - 125, 810, 165, g1, C.i);
      ctag('模1 Q3：标准矩阵 A 与 {e}→{b} 矩阵 B 同题双考', DX, DY - 175, { px: 25, a: g1, color: C.i, font: F.serif });
      texAt('q4_m1', DX, DY - 108, 25, { alpha: g1 * gin(s('C21')) });
      ctag('L(Span{e₁}) = Span{(1, 1)ᵀ}  ·  [b₁, b₂] B = A ✓', DX, DY + 65, { px: 26, a: g1 * gin(s('C21')), color: OK, font: F.serif });
    }

    const g2 = a * gin(s('C22') - 0.2);
    if (g2 > 0) {
      B.card(DX, DY - 95, 810, 175, g2, C.peri);
      ctag('模2 Q5：2019B Q4 换输入基 u₁=(1,1)ᵀ, u₂=(−1,1)ᵀ', DX, DY - 155, { px: 25, a: g2, color: C.peri, font: F.serif });
      texAt('q4_m2', DX, DY - 80, 24, { alpha: g2 });
      ctag('rank(A) = 2 ⇒ ker(L) = {0}  ·  标准基→{b} 过渡矩阵即 B⁻¹', DX, DY + 85, { px: 25, a: g2, color: OK, font: F.serif });
    }
  }

  // ── 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C23') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('1.3 两基矩阵 · 考场操作口诀', a, C.peri);
    [
      '① 输入基送进 L，算好 L(u₁), …, L(uₙ)',
      '② 输出基放左边拼增广：[ B | L(u₁)…L(uₙ) ] → [ I | M ]',
      '③ 若题目已写成目标基组合，直接读系数免求逆！',
      '④ 算完拿非基向量 v₃ 走一圈 V(A[v₃]_V) 闭环检验！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 810, 74, a * gin(s('C23') + i * 0.45), i % 2 === 0 ? C.peri : OK, 23);
    });
    ctag('下一段 1.4：彻底终结 S⁻¹AS 与 SAS⁻¹ 换基方向混乱 →', DX, DY + 235, { px: 28, a: a * gin(s('D03')), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, D => { shotIntro(); shotQ1(); shotQ2(); shotQ3(D); shotSpot(); shotOutro(); });
  }
  return { TL, draw };
}
