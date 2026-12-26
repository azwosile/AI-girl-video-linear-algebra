// 期末分专题精讲 1 · 第 4 段 s4：换基相似 B = S⁻¹AS 综合（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'ds_confused', 'gpt_point',
    'claude_explain', 'claude_point', 'ds_shock',
    'gpt_explain', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 1 · 线性变换与相似',
    title: '1.4 换基相似综合',
    hi: 3,
    en: 'CHANGE OF BASIS & SIMILARITY',
    titleEnd: () => B.L('C03').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C03: 0.25, C12: 0.25, C17: 0.25, C21: 0.25, C23: 0.25 },
    post: { C02: 0.25, C11: 0.25, C16: 0.25, G03: 0.25, G04: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, TL, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', s('D01'), 0.25);
  TL.sfx('ding_hi', s('G01'), 0.32);
  TL.sfx('ding', s('C02'), 0.26);
  TL.sfx('swoosh_in', s('C03'), 0.3);
  TL.sfx('sparkle', s('C06'), 0.3);
  TL.sfx('ding', s('C08'), 0.28);
  TL.sfx('whoosh', s('C10'), 0.28);
  TL.sfx('ding_hi', s('C11'), 0.32);
  TL.sfx('swoosh_in', s('C12'), 0.3);
  TL.sfx('click', s('C14'), 0.25);
  TL.sfx('ding_hi', s('C16'), 0.32);
  TL.sfx('swoosh_in', s('C17'), 0.3);
  TL.sfx('impact', s('G02'), 0.32);
  TL.sfx('ding_hi', s('C20'), 0.3);
  TL.sfx('check', s('G03'), 0.28);
  TL.sfx('swoosh_in', s('C21'), 0.3);
  TL.sfx('ding', s('G04'), 0.28);
  TL.sfx('bell_soft', s('C23'), 0.3);
  TL.sfx('shimmer', L('D03').e + 0.1, 0.35);

  // ── 开场：终结 S⁻¹AS vs SAS⁻¹ 方向混乱 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C03') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 205, 790, 100, a * gin(s('C01') + 0.2), C.peri);
    ctag('千古难题：换基矩阵到底是 P⁻¹AP 还是 SAS⁻¹ ？', DX, DY - 205, { px: 29, a: a * gin(s('C01') + 0.2), color: C.peri, font: F.serif });

    const gR = a * gin(s('G01'));
    if (gR > 0) {
      B.card(DX - 210, DY - 15, 380, 170, gR, C.i);
      ctag('情形 ①：旧 = P · 新', DX - 210, DY - 55, { px: 26, a: gR, color: C.i, font: F.serif });
      ctag('A_新 = P⁻¹ A_旧 P', DX - 210, DY + 18, { px: 30, a: gR, color: C.ink, font: F.serif });

      B.card(DX + 210, DY - 15, 380, 170, gR, OK);
      ctag('情形 ②：新 = S · 旧', DX + 210, DY - 55, { px: 26, a: gR, color: OK, font: F.serif });
      ctag('A_新 = S A_旧 S⁻¹', DX + 210, DY + 18, { px: 30, a: gR, color: C.ink, font: F.serif });

      ctag('铁律：新坐标 → 逆翻回旧基 → 套 A_旧 → 再翻回新基（从右往左写）', DX, DY + 165, { px: 24, a: a * gin(s('C02')), color: C.gpt, font: F.serif });
    }
  }

  // ── 题 1：2015A Q7（xp'(x)+p''(x) 对角化 + L^n(p)）──
  function shotQ1() {
    const a = B.win(s('C03') - 0.1, s('C12') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.25, s('C04') + 0.45));
    B.examCard('2015A 期末 · Q7 · 10 分', '多项式算子对角化与 Lⁿ(p)', [
      'P₃ 上 L(p) = x·p′(x) + p″(x)，基 F = [1, x, 1 + x²]',
      '(a)(b) 求 E 与 F 下矩阵 A, B； (c) 找 S 使 B = S⁻¹AS',
      '!(d) 对 p = a₀+a₁x+a₂(1+x²)，求 Lⁿ(p(x)) (n ≥ 1)',
    ], a, { dock, col: C.peri, pxSide: 20 });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('2015A Q7：换到特征基变成 diag(0,1,2) · 求 Lⁿ 一秒乘方！', wA);

    const g1 = wA * (1 - gin(s('C09') - 0.2));
    if (g1 > 0) {
      B.card(DX, DY - 210, 810, 145, g1, C.i);
      texAt('q1_ab', DX, DY - 210, 24, { alpha: g1, reveal: rv(s('C05'), 1.3) });

      const gSim = g1 * gin(s('C07'));
      if (gSim > 0) {
        B.card(DX, DY + 45, 810, 180, gSim, OK);
        ctag('[p]_E = S [p]_F  ⇒  B = S⁻¹ A S ✓', DX, DY - 12, { px: 25, a: gSim, color: OK, font: F.serif });
        texAt('q1_sim', DX, DY + 62, 23, { alpha: gSim });
      }
    }

    const gPow = wA * gin(s('C09') - 0.2);
    if (gPow > 0) {
      const nCur = Math.round(lerp(1, 8, smoother(prog(B.t, s('C10'), s('C10') + 1.8))));
      B.card(DX, DY - 135, 790, 115, gPow, C.i);
      ctag(`在特征基 F 下连乘 n 次：B^${nCur} = diag(0, 1, 2^${nCur})`, DX, DY - 135, { px: 29, a: gPow * gin(s('C10')), color: C.peri, font: F.serif });
      B.answer('q1_ln', DX, DY + 65, 25, gPow * gin(s('C10')), { w: 810, h: 145, col: OK });
      ctag('代入 n = 1 还原：L(p) = a₁x + 2a₂(1+x²) ✓', DX, DY + 205, { px: 25, a: gPow * gin(s('C11')), color: OK, font: F.serif });
    }
  }

  // ── 题 2：2020A Q3(2)(b)（坐标链条四步直出 L(v1-v2)）──
  function shotQ2() {
    const a = B.win(s('C12') - 0.1, s('C17') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C13') - 0.25, s('C13') + 0.45));
    B.examCard('2020A 期末 · Q3(2)(b) · 10 分', '坐标链条法直出 L(v₁−v₂)', [
      'u₁=(3,1)ᵀ, u₂=(5,2)ᵀ； v₁=(1,−2)ᵀ, v₂=(1,−1)ᵀ',
      'A_u = [[2, 1], [3, 2]]，S(v→u) = [[12, 7], [−7, −4]]',
      '!(a) 回看第 4 集 s4_xb； (b) 求 L(v₁ − v₂)',
    ], a, { dock, col: OK, pxSide: 20 });

    const wA = a * smooth(prog(B.t, s('C13') - 0.1, s('C13') + 0.4)); if (wA <= 0) return;
    B.qhead('2020A Q3(2)(b)：免求标准矩阵，坐标链条四步秒杀', wA);

    B.recapCard('2020A Q3(2)(a)', '第 4 集 s4_xb', [
      'U⁻¹ = [[2, −5], [−1, 3]]  ⇒  S = U⁻¹V = [[12, 7], [−7, −4]]（同 Test B 9）',
    ], wA * (1 - gin(s('C14') - 0.2)), { y: DY - 10, w: 800 });

    const gChain = wA * gin(s('C14') - 0.2);
    if (gChain > 0) {
      B.card(DX, DY - 110, 820, 175, gChain, C.peri);
      texAt('q2_chain', DX, DY - 110, 24, { alpha: gChain, reveal: rv(s('C14'), 1.8) });
      B.xcard('中途口算校验：5u₁ − 3u₂ = (0, −1)ᵀ = v₁ − v₂ ✓', DX, DY + 55, 790, 76, gChain * gin(s('C15')), C.gpt, 24);
      B.xcard('最终结果：7(3, 1)ᵀ + 9(5, 2)ᵀ = (66, 25)ᵀ ✓', DX, DY + 165, 790, 84, gChain * gin(s('C16')), OK, 28);
    }
  }

  // ── 题 3：模3 Q2（正面示范 SBS⁻¹）──
  function shotQ3() {
    const a = B.win(s('C17') - 0.1, s('C21') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C18') - 0.25, s('C18') + 0.45));
    B.examCard('官方模拟卷(3) · Q2', '正面示范 A = S B S⁻¹', [
      'u₁=(1,1)ᵀ, u₂=(−1,1)ᵀ； v₁=(2,1)ᵀ, v₂=(1,0)ᵀ',
      'L(x) = (−x₁, x₂)ᵀ，先求 u 基矩阵 B 与 u→v 过渡阵 S',
      '!再用 SBS⁻¹ 求 v 基下的矩阵 A！',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C18') - 0.1, s('C18') + 0.4)); if (wA <= 0) return;
    B.qhead('模3 Q2：为什么写 SBS⁻¹？因为 S 把 u 坐标变到 v 坐标！', wA);

    B.card(DX, DY - 215, 810, 145, wA, C.i);
    texAt('q3_bs', DX, DY - 215, 24, { alpha: wA, reveal: rv(s('C19'), 1.2) });

    const gWhy = wA * gin(s('G02'));
    if (gWhy > 0) {
      B.card(DX, DY - 45, 800, 88, gWhy, C.peri);
      ctag('[x]_v = S[x]_u（新 = S·旧）⇒ [L(x)]_v = (S B S⁻¹) [x]_v ！', DX, DY - 45, { px: 26, a: gWhy, color: C.peri, font: F.serif });
    }

    const gAns = wA * gin(s('C20'));
    if (gAns > 0) {
      B.answer('q3_a', DX, DY + 125, 24, gAns, { w: 810, h: 145, col: OK });
      ctag('不变量三连检：tr = 0，det = −1，A² = B² = I₂ ✓', DX, DY + 245, { px: 25, a: gAns * gin(s('G03')), color: OK, font: F.serif });
    }
  }

  // ── 题 4：模3 Q5（三维 F⁻¹ M F）──
  function shotQ4() {
    const a = B.win(s('C21') - 0.1, s('C23') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C22') - 0.25, s('C22') + 0.45));
    B.examCard('官方模拟卷(3) · Q5', '三维前缀和算子与换基相似', [
      'L(x) = (x₁, x₁+x₂, x₁+x₂+x₃)ᵀ',
      'F = [e₁, e₁+e₂, e₁+e₂+e₃]',
      '!证满射、写标准矩阵 M、求 E→F 过渡阵与基 F 下矩阵',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C22') - 0.1, s('C22') + 0.4)); if (wA <= 0) return;
    B.qhead('模3 Q5：上三角 F 求逆 + F⁻¹MF 迹与行列式双验', wA);

    B.card(DX, DY - 175, 790, 92, wA, OK);
    ctag('det M = 1 ≠ 0 ⇒ 满射 ℝ³； [x]_E = F[x]_F ⇒ E→F 过渡矩阵 S = F⁻¹', DX, DY - 175, { px: 24, a: wA, color: OK, font: F.serif });
    B.answer('q4_fmf', DX, DY + 15, 22, wA, { w: 820, h: 175, col: C.peri });
    ctag('相似守恒秒检：tr(M) = 1+1+1 = 3 = 0+0+3 = tr(F⁻¹MF)，det = 1 ✓', DX, DY + 185, { px: 24, a: wA * gin(s('G04')), color: C.gpt, font: F.serif });
  }

  // ── 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C23') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('1.4 换基相似综合 · 永不背反四铁律', a, C.peri);
    [
      '① 先写坐标式再乘矩阵：旧 = P·新 ⇒ P⁻¹AP；新 = S·旧 ⇒ SAS⁻¹',
      '② 相似连乘永远遵循“逆翻回旧 → 作用 A_旧 → 翻回新基”',
      '③ 算完必验双不变量：tr(B) = tr(A) 且 det(B) = det(A)',
      '④ 换到对角基求 Lⁿ(p) 直接对角元乘方，代 n=1 秒还原验真！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 810, 74, a * gin(s('C23') + i * 0.45), i % 2 === 0 ? C.peri : OK, 23);
    });
    ctag('下一段 1.5 压轴：单射、满射、无限维反例与同构衔接证明 →', DX, DY + 235, { px: 27, a: a * gin(s('D03')), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
