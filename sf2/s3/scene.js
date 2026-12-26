// 期末分专题精讲 2 · 第 3 段 s3：Gram–Schmidt 构造标准正交基（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_happy', 'ds_proud',
    'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 2 · 正交性与 QR 分解',
    title: '2.3 Gram–Schmidt 正交化',
    hi: 3,
    en: 'GRAM-SCHMIDT PROCESS',
    titleEnd: () => B.L('C03').s,
    titlePx: 66,
    lead: 1.8,
    pre: { C03: 0.25, C08: 0.25, C11: 0.25, C16: 0.25, C20: 0.25 },
    post: { C02: 0.25, C07: 0.25, C10: 0.25, C15: 0.25, C19: 0.25 },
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
  TL.sfx('ding', s('C02'), 0.28);
  TL.sfx('swoosh_in', s('C03'), 0.3);
  TL.sfx('crack', s('G01'), 0.32);
  TL.sfx('click', s('C06'), 0.26);
  TL.sfx('ding_hi', s('C07'), 0.32);
  TL.sfx('swoosh_in', s('C08'), 0.3);
  TL.sfx('crack', s('G02'), 0.32);
  TL.sfx('ding_hi', s('C10'), 0.3);
  TL.sfx('swoosh_in', s('C11'), 0.3);
  TL.sfx('click', s('C13'), 0.26);
  TL.sfx('click', s('C14'), 0.26);
  TL.sfx('ding_hi', s('C15'), 0.32);
  TL.sfx('swoosh_in', s('C16'), 0.3);
  TL.sfx('sparkle', s('C18'), 0.3);
  TL.sfx('ding_hi', s('C19'), 0.32);
  TL.sfx('bell_soft', s('C20'), 0.3);
  TL.sfx('shimmer', L('D02').e + 0.1, 0.35);

  // ── 开场：同济化整提速法 + 2025 Q1(6) 热身 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C03') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 175, 810, 110, a * gin(s('C01') + 0.2), C.peri);
    ctag('同济提速口诀：先正交 → 乘公倍数化整 → 最后一步统一单位化！', DX, DY - 175, { px: 25, a: a * gin(s('C01') + 0.2), color: C.peri, font: F.serif });
    const g25 = a * gin(s('C02'));
    if (g25 > 0) {
      B.card(DX, DY + 35, 800, 155, g25, OK);
      ctag('热身 2025 Q1(6)：α=(1,1,0)ᵀ, β=(1,1,1)ᵀ', DX, DY - 5, { px: 26, a: g25, color: C.i, font: F.serif });
      ctag('q₁ = (√2/2, √2/2, 0)ᵀ，β − α = (0, 0, 1)ᵀ 直接是单位向量 ✓', DX, DY + 62, { px: 25, a: g25, color: OK, font: F.serif });
    }
  }

  // ── 题 1：2021A Q3（先删相关列 + 同济化整法）──
  function shotQ1() {
    const a = B.win(s('C03') - 0.1, s('C08') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C05') - 0.25, s('C05') + 0.45));
    B.examCard('2021A 期末 · Q3 · 10 分', '先删相关向量再做 GS！', [
      'a₁=(0,1,1)ᵀ, a₂=(1,0,1)ᵀ, a₃=(1,2,3)ᵀ',
      '!求张成子空间的维数与一组标准正交基',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C05') - 0.1, s('C05') + 0.4)); if (wA <= 0) return;
    B.qhead('2021A Q3：2a₁ + a₂ = a₃ 先删冗余列，再整数化 GS', wA);

    B.xcard('排雷：rank([a₁, a₂, a₃]) = 2，直接删去多余的 a₃！（否则算出零向量）', DX, DY - 210, 810, 78, wA, C.free, 23);
    B.card(DX, DY - 60, 810, 115, wA * gin(s('C06')), C.i);
    texAt('q1_gs', DX, DY - 60, 24, { alpha: wA * gin(s('C06')), reveal: rv(s('C06'), 1.2) });
    B.answer('q1_onb', DX, DY + 115, 22, wA * gin(s('C07')), { w: 810, h: 112, col: OK });
  }

  // ── 题 2：2023A Q3(b)（列空间取原矩阵主元列）──
  function shotQ2() {
    const a = B.win(s('C08') - 0.1, s('C11') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C09') - 0.25, s('C09') + 0.45));
    B.examCard('2023A 期末 · Q3(b)', '列空间 R(A) 的标准正交基', [
      'A = [[1, 1, 2], [0, 1, 1], [0, 2, 2]]',
      '!求 rank(A) 与 R(A) 的一组标准正交基',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C09') - 0.1, s('C09') + 0.4)); if (wA <= 0) return;
    B.qhead('2023A Q3(b)：R(A) 必回原矩阵取主元列！', wA);

    B.xcard('高危红线：RREF 仅定主元列号 (1, 2)，基向量必取原矩阵 a₁=(1,0,0)ᵀ, a₂=(1,1,2)ᵀ！', DX, DY - 165, 820, 82, wA * gin(s('G02')), C.free, 22);
    B.answer('q2_ra', DX, DY + 15, 23, wA * gin(s('C10')), { w: 810, h: 120, col: OK });
    ctag('标准正交基：{(1, 0, 0)ᵀ, (0, √5/5, 2√5/5)ᵀ} ✓', DX, DY + 155, { px: 26, a: wA * gin(s('C10')), color: OK, font: F.serif });
  }

  // ── 题 3：2018B Q5(3)（4D 三步整数化 GS）──
  function shotQ3() {
    const a = B.win(s('C11') - 0.1, s('C16') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C12') - 0.25, s('C12') + 0.45));
    B.examCard('2018B 期末 · Q5(3)', '4D 行空间三步整数化 GS', [
      'A 的 RREF 为 [[1,0,0,−1], [0,1,0,1], [0,0,1,−1]]',
      '!求行空间 R(Aᵀ) 的一组标准正交基',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C12') - 0.1, s('C12') + 0.4)); if (wA <= 0) return;
    B.qhead('2018B Q5(3)：行变换保行空间 + 三步全整数运算！', wA);

    B.card(DX, DY - 150, 820, 118, wA * gin(s('C13')), C.i);
    texAt('q3_int', DX, DY - 150, 21, { alpha: wA * gin(s('C13')), reveal: rv(s('C14'), 1.3) });
    B.answer('q3_onb', DX, DY + 25, 26, wA * gin(s('C15')), { w: 780, h: 105, col: OK });
    ctag('各除长度得 u₁, u₂, u₃ ∈ ℝ⁴，点积两两为 0 ✓', DX, DY + 155, { px: 25, a: wA * gin(s('C15')), color: OK, font: F.serif });
  }

  // ── 题 4：模2 Q4（R(Aᵀ) + N(A) 拼 ℝ⁴ 标准正交基）──
  function shotQ4() {
    const a = B.win(s('C16') - 0.1, s('C20') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C17') - 0.25, s('C17') + 0.45));
    B.examCard('官方模拟卷(2) · Q4 · 10 分', 'R(Aᵀ) 与 N(A) 拼 ℝ⁴ 正交基', [
      'A = [[1, 2, −3, 1], [−2, −4, 6, 3]]',
      '!求 N(A) 与 R(Aᵀ) 的基，并正交化为 ℝ⁴ 标准正交基',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C17') - 0.1, s('C17') + 0.4)); if (wA <= 0) return;
    B.qhead('模2 Q4：R(Aᵀ) 两行天生正交免算，N(A) 仅做一步 GS！', wA);

    B.card(DX, DY - 115, 820, 115, wA * gin(s('C18')), C.i);
    texAt('q4_r4', DX, DY - 115, 21, { alpha: wA * gin(s('C18')) });
    B.answer('q4_na', DX, DY + 65, 20, wA * gin(s('C19')), { w: 820, h: 120, col: OK });
    ctag('两空间天生正交 ⇒ 四根合一即 ℝ⁴ 标准正交基 ✓', DX, DY + 195, { px: 25, a: wA * gin(s('C19')), color: OK, font: F.serif });
  }

  // ── 套路卡收尾 ──
  function shotOutro() {
    const a = B.win(s('C20') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('2.3 Gram–Schmidt · 黄金三步防错卡', a, C.peri);
    [
      '① 先查秩删线性相关列（R(A) 取原矩阵列，R(Aᵀ) 取 RREF 行）',
      '② 逐根减影子 bₖ = vₖ − Σ(bⱼᵀvₖ / bⱼᵀbⱼ)bⱼ，立刻乘公倍数变整数！',
      '③ 最后一步一次性全部除以 ‖bₖ‖ 单位化并有理化',
      '④ 必验：每对 qᵢᵀqⱼ = 0 且每根 ‖qᵢ‖² = 1！',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 810, 74, a * gin(s('C20') + i * 0.45), i % 2 === 0 ? C.peri : OK, 23);
    });
    ctag('下一段 2.4：把 GS 系数全装进上三角 R，完整拿下 A = QR！→', DX, DY + 235, { px: 27, a: a * gin(s('D02')), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotQ1(); shotQ2(); shotQ3(); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
