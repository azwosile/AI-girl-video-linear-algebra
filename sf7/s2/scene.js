// 期末分专题精讲 7 · 第 2 段 s2：2022–2025 威海卷填空秒杀集（100% 纯 Canvas 2D，零左栏叠字，零版权扫描图依赖）。
import { base, C, F, prog, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_shock', 'ds_happy', 'ds_ask', 'ds_proud',
    'gpt_cross', 'gpt_proud', 'gpt_explain', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 7 · 判断填空与整卷导航',
    title: '7.2 22–25 威海填空秒杀集',
    hi: 4,
    en: 'WEIHAI 2022–2025 GAP-FILLING BLITZ',
    titleEnd: () => B.L('C02').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C02: 0.25, C04: 0.25, C07: 0.25, C10: 0.25, C16: 0.25 },
    post: { C01: 0.25, G01: 0.25, C06: 0.25, G03: 0.25, D04: 0.25, C16: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'), c2: s('C02'), c3: s('C03'), c3n: cue('C03', '零空间维数是n减一'),
    d1: s('D01'), g1: s('G01'), g1n: cue('G01', '满分答案必须写n减一'),
    c4: s('C04'), c5: s('C05'), c5a: cue('C05', '立方等于八'), c5b: cue('C05', '连乘就是三'),
    c6: s('C06'), c6rk: cue('C06', '秩立刻等于三'),
    c7: s('C07'), d2: s('D02'), g2: s('G02'), g2sym: cue('G02', '实对称矩阵'),
    c8: s('C08'), c8eq: cue('C08', '正好等于A三二'),
    c9: s('C09'), c9z: cue('C09', '行列式秒出零'),
    g3: s('G03'), g3ok: cue('G03', '严丝合缝'),
    c10: s('C10'), c11: s('C11'), c11a: cue('C11', 'x加y等于二'),
    d3: s('D03'), c12: s('C12'), c12ok: cue('C12', '先确认相容有解'),
    c13: s('C13'), g4: s('G04'), g4c: cue('G04', '绝不保列空间'),
    c14: s('C14'), c14p: cue('C14', '十三'),
    c15: s('C15'), c15i: cue('C15', '线性无关'), c15d: cue('C15', '线性相关'),
    d4: s('D04'), c16: s('C16'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', T.c2, 0.32);
  TL.sfx('ding_hi', T.c3n, 0.32);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('buzz', T.g1n, 0.32);
  TL.sfx('swoosh_in', T.c4, 0.32);
  TL.sfx('ding', T.c5a, 0.28);
  TL.sfx('ding_hi', T.c5b, 0.3);
  TL.sfx('sparkle', T.c6rk, 0.32);
  TL.sfx('sting', T.c7, 0.32);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('pop', T.g2sym, 0.28);
  TL.sfx('warp', T.c8eq, 0.3);
  TL.sfx('sparkle', T.c9z, 0.34);
  TL.sfx('ding_hi', T.g3ok, 0.32);
  TL.sfx('swoosh_in', T.c10, 0.32);
  TL.sfx('ding', T.c11a, 0.28);
  TL.sfx('buzz', T.c12ok, 0.3);
  TL.sfx('bell_soft', T.g4c, 0.3);
  TL.sfx('ding', T.c14p, 0.28);
  TL.sfx('pop', T.c15i, 0.28);
  TL.sfx('slam', T.c15d, 0.3);
  TL.sfx('shimmer', T.c16, 0.32);

  // Shot 1: 四大填空秒杀板块预览
  function shotIntro() {
    const a = B.win(T.c1, T.c2 - 0.15); if (a <= 0) return;
    B.qhead('2022–2025 威海卷填空四大秒杀板块（每卷高达 30 分！）', a, C.peri);
    [
      '板块 ① · 秩 1 矩阵 A = xyᵀ（含 n=1 边界与 2023 答案勘误）',
      '板块 ② · 伴随行列式 · 矩阵多项式 · 准对角块 5 秒速杀',
      '板块 ③ · 2023A Q1(9) 漏印神题：对称阵代数余子式偷梁换柱',
      '板块 ④ · 含参奇异 · 列关系直读解集 · 几何与函数无关',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 170 + i * 100, 800, 76, a * gin(T.c1 + 0.3 + i * 0.45), i === 2 ? OK : C.peri, 21);
    });
  }

  // Shot 2: 板块一 秩 1 矩阵 xy^T + n=1 边界雷
  function shotRank1() {
    const a = B.win(T.c2 - 0.1, T.c4 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c3 - 0.2, T.c3 + 0.6));
    B.examCard('2023A Q1(5) · 2024A Q1(5)', '连续两年霸榜：秩一矩阵 A = xyᵀ', [
      '2023A：x, y ∈ ℝⁿ 非零，求 dim N(xyᵀ)',
      '2024A：x = (1,2,3)ᵀ, y = (1,1/2,1/3)ᵀ，求 det(xyᵀ)',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c3);
    if (g1 > 0) {
      B.qhead('秩一矩阵全自动结论 + 警惕 n = 1 与 2023 答案 PDF 勘误！', g1, C.peri);
      B.card(DX, DY - 140, 810, 108, g1, OK);
      texAt('rank1', DX, DY - 140, 21, { alpha: g1, reveal: rv(T.c3, 1.8) });
      B.xcard('特征值清单：1 个非零迹 λ₁ = yᵀx + (n − 1) 个零特征值！', DX, DY + 5, 800, 74, g1 * gin(T.c3n), C.i, 22);
      B.xcard('⚠ 边界雷：n = 1 时 xyᵀ 是非零实数反而可逆！', DX, DY + 115, 800, 74, g1 * gin(T.g1), C.free, 22);
      B.xcard('勘误：2023 答案 PDF 写死 2，原题为 ℝⁿ 满分必须写 n − 1！', DX, DY + 215, 800, 74, g1 * gin(T.g1n), C.gpt, 22);
    }
  }

  // Shot 3: 板块二 行列式与特征值五秒速杀团
  function shotFastDet() {
    const a = B.win(T.c4 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c5 - 0.2, T.c5 + 0.6));
    B.examCard('2022A · 2023A · 2025 速杀团', '伴随 · 多项式 · 分块与相似平移', [
      '22A Q1(1)：|A|=2 (3阶) ⇒ |A·adj A| = ?',
      '23A Q1(8)：λ = 0,1,2 ⇒ det(A²−A+I) = ?',
      '!25 Q1(2)–(4)：|A²B|, Ax=λx, rank(A−2I)',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c5);
    if (g1 > 0) {
      B.qhead('五秒出数：绝不硬算矩阵乘法或伴随！', g1, OK);
      B.card(DX, DY - 135, 810, 108, g1, OK);
      texAt('det_fast', DX, DY - 135, 22, { alpha: g1, reveal: rv(T.c5, 2.0) });
      B.xcard('22A Q1(7) 迹补根：已知 2, −7，tr = −3 ⇒ 第三根立刻为 2 ✓', DX, DY - 15, 800, 70, g1 * gin(T.c5b + 1.5), C.i, 22);
      const g25 = g1 * gin(T.c6);
      if (g25 > 0) {
        B.card(DX, DY + 115, 810, 112, g25, C.peri);
        texAt('q25_fast', DX, DY + 115, 21, { alpha: g25, reveal: rv(T.c6, 2.0) });
        ctag('2025 Q1(2)–(4) 全部 15 秒拿下 ✓', DX, DY + 220, { px: 24, a: g25 * gin(T.c6rk), color: OK, font: F.serif });
      }
    }
  }

  // Shot 4: 板块三 2023A Q1(9) 漏印神题（对称阵 A23=A32 偷梁换柱）
  function shotCofactor() {
    const a = B.win(T.c7 - 0.1, T.c10 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.d2 - 0.2, T.d2 + 0.6));
    B.examCard('2023A 期末 · Q1(9) · 答案漏印！', '镇段神题：代数余子式偷梁换柱', [
      'A = [[1, −2, 2], [−2, −2, 4], [2, 4, −2]]',
      '!求 A₁₂ + 2A₂₂ − A₂₃ = ?',
      '?陷阱：前两项在第二列，A₂₃ 却在第二行第三列！',
    ], a, { dock, ySide: 280, col: C.gpt });

    const g1 = a * gin(T.g2 - 0.05);
    if (g1 > 0) {
      B.qhead('绝妙破局：A 对称 ⇒ A₂₃ = A₃₂ → 瞬间全归第二列！', g1, OK);
      B.xcard('第 1 步：扫一眼 A = Aᵀ 对称 ⇒ 把 A₂₃ 合法替换成 A₃₂！', DX, DY - 195, 800, 74, g1 * gin(T.g2sym), C.gpt, 23);
      B.card(DX, DY - 20, 810, 175, g1 * gin(T.c8), OK);
      texAt('cof_swap', DX, DY - 20, 19, { alpha: g1 * gin(T.c8), reveal: rv(T.c8eq, 2.2) });
      B.xcard('第 2 步：第三列 (2,4,−2)ᵀ = 2 × 第二列 (1,2,−1)ᵀ ⇒ det 秒出 0！', DX, DY + 135, 800, 72, g1 * gin(T.c9z), OK, 22);
      B.xcard('硬算双保险：A₁₂=4, A₂₂=−6, A₂₃=−8 ⇒ 4 + 2(−6) − (−8) = 0 ✓', DX, DY + 230, 800, 70, g1 * gin(T.g3ok), C.i, 22);
    }
  }

  // Shot 5: 板块四 含参奇异 · 列关系 · 几何与函数无关 + 收尾
  function shotMod4Outro() {
    const a = B.win(T.c10 - 0.1, 1e9); if (a <= 0) return;
    // C10–G04: 含参无穷解 + 自由变量陷阱 + 列关系直读
    const g4a = a * B.win(T.c10, T.c14 - 0.1);
    if (g4a > 0) {
      B.qhead('含参无穷解 · 自由变量误区 · 列关系直读零空间！', g4a, C.peri);
      B.card(DX, DY - 175, 810, 96, g4a * gin(T.c11), C.i);
      texAt('aug_inf', DX, DY - 175, 24, { alpha: g4a * gin(T.c11), reveal: rv(T.c11, 1.6) });
      B.xcard('22A Q1(8) ✗：有自由变量不保证无穷解（需先保证相容 0 = 0！）', DX, DY - 40, 810, 76, g4a * gin(T.c12ok), C.free, 21);
      B.xcard('23A / 24A Q1(1) 列关系直读：两式相减即零空间基，一步写通解！', DX, DY + 65, 810, 76, g4a * gin(T.c13), OK, 21);
      B.xcard('24A Q1(8) 红线：行等价保 R(Aᵀ) 与 N(A)，绝不保列空间 R(A)！', DX, DY + 170, 810, 76, g4a * gin(T.g4c), C.gpt, 21);
    }

    // C14–C16: 2025 几何 + 函数无关三连记 + 预告 s3
    const g4b = a * gin(T.c14 - 0.1);
    if (g4b > 0) {
      B.qhead('几何秒杀 + 函数线性无关三连记！', g4b, OK);
      B.xcard('2025 Q1(5)–(7)：k=−2 · S⊥=Span{(−1,4,2)ᵀ} · 2x+3y+4z = 13', DX, DY - 175, 810, 76, g4b, C.i, 21);
      B.card(DX, DY - 45, 810, 102, g4b * gin(T.c15), C.peri);
      texAt('fn_indep', DX, DY - 45, 23, { alpha: g4b * gin(T.c15), reveal: rv(T.c15i, 1.8) });
      B.xcard('25 Q2(1) sin/cos 无关 ✓ · Q2(2) x₃=4x₁−2x₂ 秩=2 ✗ · 22A Q1(9) A⁻¹正定 ✓', DX, DY + 100, 810, 80, g4b * gin(T.d4), OK, 20);
      ctag('下一段 7.3：三套官方模拟卷独门压箱底好题点睛 →', DX, DY + 225, { px: 27, a: g4b * gin(T.c16), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotRank1(); shotFastDet(); shotCofactor(); shotMod4Outro(); });
  }
  return { TL, draw };
}
