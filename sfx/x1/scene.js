// 特别篇 · 期末速成 x1：线性变换与相似（100% 纯 Canvas 2D，零 WebGL，零版权扫描图依赖）：
// 2025 Q4（L(v₃) 与基下矩阵 A=V⁻¹[L(v₁),L(v₂)] + 闭环验算）→ 2025 Q6（P₄ 维数排雷 + L(p)=p″+p′ 核像）
// → 2023A Q6（L(p)=xp′(x) 基下矩阵 + 四角交换图 S⁻¹MS 验算）→ 回看卡 + 套路卡 ①②。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK, Plane, arrow } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_confused', 'ds_ask', 'ds_happy', 'ds_shock', 'ds_think', 'ds_proud', 'gpt_cross', 'gpt_explain', 'gpt_point'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '特别篇 · 期末速成',
    title: '一 · 线性变换与相似',
    hi: 3,
    en: 'LINEAR TRANSFORMATIONS',
    titleEnd: () => B.L('C03').s,
    pre: { C03: 0.3, C09: 0.25, C14: 0.3, C24: 0.3, C30: 0.3 },
    post: { C02: 0.3, C08: 0.35, C13: 0.35, G02: 0.3, C23: 0.35, G04: 0.3, G06: 0.3, C30: 0.3 },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', s('C03'), 0.28); TL.sfx('click', s('C07'), 0.24); TL.sfx('ding_hi', cue('C08', '第一问秒杀'), 0.3);
  TL.sfx('crack', s('G01'), 0.3); TL.sfx('pop', s('C10'), 0.26); TL.sfx('ding', s('C13'), 0.28); TL.sfx('ding_hi', s('G02'), 0.32);
  TL.sfx('pop', s('C14'), 0.28); TL.sfx('sting', s('G03'), 0.3); TL.sfx('click', s('C18'), 0.25); TL.sfx('ding', s('C20'), 0.28); TL.sfx('ding_hi', s('C23'), 0.3);
  TL.sfx('pop', s('C24'), 0.28); TL.sfx('click', s('C28'), 0.25); TL.sfx('ding_hi', s('G06'), 0.32);
  TL.sfx('whoosh', s('C30'), 0.28); TL.sfx('bell_soft', s('C31'), 0.3); TL.sfx('bell_soft', s('C32'), 0.3); TL.sfx('shimmer', L('D06').e + 0.15, 0.36);

  // ── 题 1：2025 Q4 ──
  const P2 = new Plane({ ox: DX - 230, oy: DY + 190, u: 55, R: 6 });
  function shotQ1(D) {
    const a = B.win(s('C03') - 0.2, s('C14') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C06') - 0.3, s('C06') + 0.4));
    B.examCard('2025 期末 · Q4 · 12 分', '线性算子与基下矩阵', [
      'L: ℝ² → ℝ²，v₁=(1,1)ᵀ, v₂=(−1,2)ᵀ, v₃=(1,7)ᵀ',
      '已知 L(v₁) = (2, 5)ᵀ，L(v₂) = (−3, 1)ᵀ',
      '!求：(1) L(v₃)； (2) L 关于基 [v₁, v₂] 的矩阵 A',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C06') - 0.1, s('C06') + 0.4)); if (wA <= 0) return;
    B.qhead('2025 最新卷 Q4：线性拆解 + 左乘目标基的逆', wA);

    // 第一问阶段 (C06-C08)
    const g1 = wA * (1 - gin(s('C09') - 0.2));
    if (g1 > 0) {
      ctx.save(); B.K.clip(D);
      P2.grid(ctx, { color: C.gridOld, width: 1.2, alpha: 0.15 * g1 });
      P2.axes(ctx, { color: C.inkMid, width: 2, alpha: 0.55 * g1 });
      ctx.restore();
      const O = P2.S([0, 0]);
      arrow(ctx, O, P2.S([1, 1]), { color: C.i, width: 5, head: 15, alpha: g1 });
      arrow(ctx, O, P2.S([-1, 2]), { color: C.j, width: 5, head: 15, alpha: g1 });
      arrow(ctx, O, P2.S([1, 7].map(v => v * 0.5)), { color: C.peri, width: 6, head: 18, alpha: g1 * gin(s('C07')) });
      ctag('v₁=(1,1)', P2.S([1, 1])[0] + 50, P2.S([1, 1])[1] + 18, { px: 22, a: g1, color: C.i, font: F.serif });
      ctag('v₂=(−1,2)', P2.S([-1, 2])[0] - 60, P2.S([-1, 2])[1] - 10, { px: 22, a: g1, color: C.j, font: F.serif });
      ctag('v₃ = 3v₁ + 2v₂', DX + 165, DY - 200, { px: 32, a: g1 * gin(s('C07')), color: C.peri, font: F.serif });
      B.card(DX, DY + 190, 810, 130, g1 * gin(s('C08')), OK);
      texAt('q1_lin', DX, DY + 190, 26, { alpha: g1 * gin(s('C08')), reveal: rv(s('C08'), 1.3) });
    }

    // 第二问阶段 (C09-D04)
    const g2 = wA * gin(s('C09') - 0.2);
    if (g2 > 0) {
      const gTrap = g2 * B.win(s('D03'), s('C10') + 0.2);
      if (gTrap > 0) {
        B.card(DX, DY - 230, 760, 100, gTrap, C.free);
        ctag('避坑：直接拼 [L(v₁), L(v₂)] 忘了乘 V⁻¹ ✗', DX, DY - 230, { px: 28, a: gTrap, color: C.free, font: F.serif });
      }
      B.card(DX, DY - 65, 810, 155, g2 * gin(s('C10')), C.peri);
      texAt('q1_mat', DX, DY - 65, 25, { alpha: g2 * gin(s('C10')), reveal: rv(s('C11'), 1.5) });

      const gC = g2 * gin(s('G02'));
      if (gC > 0) {
        B.card(DX, DY + 165, 800, 140, gC, OK);
        ctag('两问闭环秒验 ✓', DX, DY + 115, { px: 24, a: gC, color: OK, font: F.serif });
        texAt('q1_chk', DX, DY + 178, 25, { alpha: gC });
      }
    }
  }

  // ── 题 2：2025 Q6（P₄ 微分算子）──
  function shotQ2() {
    const a = B.win(s('C14') - 0.2, s('C24') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C16') - 0.3, s('C16') + 0.4));
    B.examCard('2025 期末 · Q6 · 12 分', '多项式空间微分算子', [
      'S = { p ∈ P₄ | p(0) = 0 }，L(p) = p″ + p′',
      '!注意：Leon P₄ = {次数 < 4}，维数是 4！',
      '?(1) 证 S 是子空间； (2) 求 ker(L) 与 L(S)',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C16') - 0.1, s('C16') + 0.4)); if (wA <= 0) return;
    B.qhead('2025 最新卷 Q6：翻译成系数向量 + 秩零化度验算', wA);

    // 坐标翻译柱与展开式
    B.card(DX, DY - 245, 790, 96, wA * gin(s('C17')), C.peri);
    texAt('q2_lp', DX, DY - 245, 30, { alpha: wA * gin(s('C18')), reveal: rv(s('C18'), 1.2) });

    // 上三角坐标矩阵（对应 L(x), L(x²), L(x³)）
    const gM = wA * gin(s('C21'));
    if (gM > 0) {
      ctag('S 基 {x, x², x³} 的像坐标（上三角满秩！）', DX, DY - 125, { px: 25, a: gM, color: C.i });
      B.mat(DX, DY - 10, [[1, 2, 0], [0, 2, 6], [0, 0, 3]], {
        px: 34, a: gM,
        cell: (i, j) => ({ col: i === j ? OK : C.ink }),
      });
    } else {
      const gK = wA * gin(s('C19'));
      if (gK > 0) {
        B.card(DX, DY - 40, 740, 120, gK, C.i);
        ctag('令三系数全 0 → a₃ = a₂ = a₁ = 0，仅常数项 a₀ 自由！', DX, DY - 40, { px: 27, a: gK, color: C.i, font: F.serif });
      }
    }

    const gAns = wA * gin(s('C20'));
    if (gAns > 0) {
      B.card(DX, DY + 170, 810, 118, gAns, OK);
      texAt('q2_ker', DX, DY + 170, 24, { alpha: gAns });
      ctag('秩–零化度验证：dim ker(L) + dim Im(L) = 1 + 3 = 4 = dim P₄ ✓', DX, DY + 265, { px: 24, a: gAns * gin(s('G04')), color: C.gpt, font: F.serif });
    }
  }

  // ── 题 3：2023A Q6（P₃ 算子 xp'(x) 与四角交换图相似验算）──
  function shotQ3() {
    const a = B.win(s('C24') - 0.2, s('C30') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C26') - 0.3, s('C26') + 0.4));
    B.examCard('2023A 期末 · Q6 · 12 分', '多项式算子与相似换基', [
      'P₃ 上算子 L(p) = x·p′(x)，新基 F = [1, x, 1 + x²]',
      '?(1) 证明 L 是线性算子',
      '!(2) 求 L 关于基 F 的矩阵 A（并用相似验算）',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C26') - 0.1, s('C26') + 0.4)); if (wA <= 0) return;
    B.qhead('2023A Q6：按列读坐标 + 四角交换图 S⁻¹MS 秒验', wA);

    texAt('q3_lin', DX, DY - 275, 28, { alpha: wA * gin(s('C26')) });

    const gCols = wA * gin(s('C27')) * (1 - gin(s('G05') - 0.2));
    if (gCols > 0) {
      [
        ['L(1) = 0', '→ (0, 0, 0)ᵀ', C.inkMid, s('C27')],
        ['L(x) = x', '→ (0, 1, 0)ᵀ', C.i, cue('C27', 'L x等于x')],
        ['L(1+x²) = 2x² = −2(1) + 2(1+x²)', '→ (−2, 0, 2)ᵀ', C.peri, s('C28')],
      ].forEach(([l1, l2, col, t0], i) => {
        const ga = gCols * gin(t0);
        B.card(DX, DY - 135 + i * 95, 790, 78, ga, col);
        ctag(`${l1}    ${l2}`, DX, DY - 135 + i * 95, { px: 26, a: ga, color: col, font: F.serif });
      });
    }

    // 四角交换图（标准基 M ↔ 新基 A）
    const gCD = wA * gin(s('G05') - 0.2);
    if (gCD > 0) {
      B.cd(DX, DY - 40, 420, 210, gCD, {
        cw: 200, ch: 78,
        corners: {
          tl: { text: '基 E（标准）', col: C.i, at: s('G05') },
          tr: { text: '基 E（标准）', col: C.i, at: s('G05') },
          bl: { text: '基 F', col: C.peri, at: s('G05') },
          br: { text: '基 F', col: C.peri, at: s('G05') },
        },
        arrows: [
          { f: 'tl', t: 'tr', label: 'M = diag(0,1,2)', col: C.i, at: s('G05') },
          { f: 'bl', t: 'br', label: 'A = S⁻¹MS', col: C.peri, side: 1, at: s('G06') },
          { f: 'bl', t: 'tl', label: 'S', col: OK, at: s('G05') },
          { f: 'tr', t: 'br', label: 'S⁻¹', col: OK, side: 1, at: s('G06') },
        ],
      });
    }

    const gMat = wA * gin(s('C29'));
    if (gMat > 0) {
      B.card(DX, DY + 215, 810, 125, gMat, OK);
      texAt('q3_mat', DX, DY + 215, 24, { alpha: gMat });
    }
  }

  // ── 回看卡 + 套路卡 ①② ──
  function shotOutro() {
    const a = B.win(s('C30') - 0.2, 1e9); if (a <= 0) return;
    const gRec = a * (1 - gin(s('C31') - 0.2));
    if (gRec > 0) {
      B.recapCard('2018A Q4 · 2020A Q3(1)(2)', '正片第 4 集复习下 s4_xb', [
        'L(x) = (x₂−x₁, x₃−x₂, x₃−x₁)ᵀ 的核与像（Test B 3）',
        '双基过渡矩阵与相似矩阵 S⁻¹AS（Test B 9 同数据）',
      ], gRec);
    }

    const gC = a * gin(s('C31') - 0.2);
    if (gC > 0) {
      B.card(DX, DY - 140, 810, 165, gC, C.peri);
      ctag('套路卡 ① · 基下矩阵铁律', DX, DY - 190, { px: 28, a: gC, color: C.peri, font: F.serif });
      ctag('A = B⁻¹ [ L(u₁) … L(uₙ) ]，每列是像在目标基下的坐标', DX, DY - 125, { px: 27, a: gC, color: C.ink, font: F.serif });
      ctag('千万别忘了左乘目标基的逆矩阵 B⁻¹！', DX, DY - 80, { px: 24, a: gC, color: C.free });

      const gC2 = gC * gin(s('C32'));
      B.card(DX, DY + 85, 810, 165, gC2, OK);
      ctag('套路卡 ② · 多项式算子与秒验', DX, DY + 35, { px: 28, a: gC2, color: OK, font: F.serif });
      ctag('先按 Leon 维数译成系数向量：核靠齐次方程，像靠基向量落点', DX, DY + 95, { px: 25, a: gC2, color: C.ink });
      ctag('双保险秒验：秩–零化度 + 相似不变量（tr, det, λ）', DX, DY + 140, { px: 24, a: gC2, color: C.gpt });
    }
  }

  function draw(t) {
    B.frame(t, D => { shotQ1(D); shotQ2(); shotQ3(); shotOutro(); });
  }
  return { TL, draw };
}
