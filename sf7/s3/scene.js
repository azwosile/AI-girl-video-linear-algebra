// 期末分专题精讲 7 · 第 3 段 s3：三套模拟卷独有好题点睛（100% 纯 Canvas 2D，零左栏叠字，零版权扫描图依赖）。
import { base, C, F, prog, smoother, arrow, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'ds_think', 'ds_happy', 'ds_confused', 'ds_proud',
    'gpt_cross', 'gpt_point', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 7 · 判断填空与整卷导航',
    title: '7.3 三套模拟卷独门点睛',
    hi: 4,
    en: 'MOCK EXAMS UNIQUE GEMS & PROOFS',
    titleEnd: () => B.L('C02').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C02: 0.25, C04: 0.25, C08: 0.25, C11: 0.25, C13: 0.25 },
    post: { C01: 0.25, C03: 0.25, G02: 0.25, G03: 0.25, G04: 0.25, D04: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  const T = {
    c1: s('C01'), c2: s('C02'), d1: s('D01'), d1ok: cue('D01', '所以判断为对'),
    g1: s('G01'), g1no: cue('G01', '绝对推不出S的核为零'),
    c3: s('C03'), c3no: cue('C03', '互不蕴含'),
    c4: s('C04'), c5: s('C05'), c5sub: cue('C05', '第二行减第一行'),
    c6: s('C06'), c6sq: cue('C06', '平方差公式'),
    c7: s('C07'), c7mul: cue('C07', '后减前的连乘积'),
    d2: s('D02'), g2: s('G02'), g2val: cue('G02', '连乘等于负六'),
    c8: s('C08'), d3: s('D03'),
    c9: s('C09'), c9z: cue('C09', '点积为零'),
    c10: s('C10'), c10r: cue('C10', '后面两个元素全是零'),
    g3: s('G03'), g3ok: cue('G03', '一箭双雕'),
    c11: s('C11'), c12: s('C12'), c12a: cue('C12', '脱帽倒序'), c12b: cue('C12', '共享整个z轴'),
    g4: s('G04'), g4a: cue('G04', '判断为对'), g4b: cue('G04', '判断为错'),
    c13: s('C13'), c14: s('C14'), c14a: cue('C14', '正好等于正交补之交'),
    c15: s('C15'), c15b: cue('C15', '一行秒出交集的正交补'),
    d4: s('D04'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('swoosh_in', T.c2, 0.3);
  TL.sfx('ding_hi', T.d1ok, 0.3);
  TL.sfx('buzz', T.g1no, 0.32);
  TL.sfx('slam', T.c3no, 0.3);
  TL.sfx('swoosh_in', T.c4, 0.32);
  TL.sfx('pop', T.c5sub, 0.28);
  TL.sfx('pop', T.c6sq, 0.28);
  TL.sfx('ding_hi', T.c7mul, 0.32);
  TL.sfx('sparkle', T.g2val, 0.34);
  TL.sfx('swoosh_in', T.c8, 0.32);
  TL.sfx('ding', T.c9z, 0.28);
  TL.sfx('pop', T.c10r, 0.28);
  TL.sfx('sparkle', T.g3ok, 0.32);
  TL.sfx('swoosh_in', T.c11, 0.3);
  TL.sfx('ding_hi', T.c12a, 0.3);
  TL.sfx('slam', T.c12b, 0.32);
  TL.sfx('ding', T.g4a, 0.28);
  TL.sfx('slam', T.g4b, 0.3);
  TL.sfx('swoosh_in', T.c13, 0.32);
  TL.sfx('ding', T.c14a, 0.3);
  TL.sfx('sparkle', T.c15b, 0.34);
  TL.sfx('ding_hi', T.d4, 0.3);

  // Shot 1: 模1 Q1(4)(5) 复合映射核方向陷阱 + 可对角化≠可逆
  function shotMock1() {
    const a = B.win(T.c1, T.c4 - 0.15); if (a <= 0) return;
    const gIntro = a * (1 - gin(T.c2 - 0.1));
    if (gIntro > 0) {
      B.qhead('三套官方模拟卷六道压箱底独门好题！', gIntro, C.peri);
      ['① 模1 Q1(4) 复合核方向陷阱', '② 模2 Q2 范德蒙证明与算值', '③ 模2 Q6(4) 特征基阵 X = QR', '④ 模3 Q8 正交补德摩根对偶律'].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 150 + i * 95, 760, 72, gIntro * gin(T.c1 + 0.3 + i * 0.4), i % 2 === 0 ? C.peri : OK, 23);
      });
    }

    const g1 = a * gin(T.c2 - 0.1);
    if (g1 > 0) {
      const dock = smoother(prog(B.t, T.d1 - 0.2, T.d1 + 0.6));
      B.examCard('模拟卷一 · Q1(4) & Q1(5)', '复合核方向与可对角化≠可逆', [
        'Q1(4)：ker(S ∘ T) = {0} ⇒ ker(T) = {0}？',
        '!陷阱：能否推出 ker(S) = {0}？',
        '?Q1(5)：可对角化必可逆？',
      ], g1, { dock, ySide: 280 });

      const gSol = g1 * gin(T.d1);
      if (gSol > 0) {
        B.qhead('V →ᵀ W →ˢ Z：只能锁死第一步 T 单射，绝锁不住 S！', gSol, C.peri);
        B.card(DX, DY - 150, 810, 102, gSol, OK);
        texAt('ker_st', DX, DY - 150, 21, { alpha: gSol, reveal: rv(T.d1ok, 1.6) });
        B.xcard('反例：T(x)=(x,0)ᵀ, S(a,b)=a ⇒ S(T(x))=x 但 (0,1) ∈ ker(S)！', DX, DY - 10, 810, 78, gSol * gin(T.g1no), C.free, 21);
        B.xcard('Q1(5) ✗ 错：diag(1, 0) 与 O 已对角却不可逆！可对角化与可逆互不蕴含！', DX, DY + 115, 810, 84, gSol * gin(T.c3no), C.gpt, 21);
      }
    }
  }

  // Shot 2: 模2 Q2 范德蒙行列式逐行相减动效 + 4×4 勘误
  function shotVandermonde() {
    const a = B.win(T.c4 - 0.1, T.c8 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c5 - 0.2, T.c5 + 0.6));
    B.examCard('模拟卷二 · Q2 · 10 分', '范德蒙行列式证明与速算', [
      '证 det V(x₁,x₂,x₃) = (x₂−x₁)(x₃−x₁)(x₃−x₂)',
      '!求 det([[1,1,1],[1,4,3],[1,16,9]])',
      '?勘误：原卷英文误印 4×4，实为 3×3！',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c5);
    if (g1 > 0) {
      B.qhead('绝不硬展六项！R₂−R₁, R₃−R₁ 消首列 → 平方差提公因子！', g1, C.peri);
      // 3 步演进卡（compSq 风格步进）
      const st = B.t < T.c6 ? 0 : (B.t < T.c7 ? 1 : 2);
      B.compSq([
        { tag: '① 消第一列', expr: 'R₂ − R₁, R₃ − R₁  →  降阶成 2×2 [[x₂−x₁, x₂²−x₁²], [x₃−x₁, x₃²−x₁²]]', note: '切忌直接展开 6 项', col: C.i },
        { tag: '② 平方差提因', expr: '(x₂−x₁)(x₃−x₁) · det [[1, x₂+x₁], [1, x₃+x₁]]', note: '两行各自提公因子', col: C.peri },
        { tag: '③ 交叉一减', expr: '(x₂ − x₁)(x₃ − x₁)(x₃ − x₂)  【口诀：所有后减前连乘】', note: '一步得证！', col: OK },
      ], st, g1, { y: DY - 195, rowH: 76, gap: 12, px: 20 });

      B.card(DX, DY + 90, 810, 128, g1 * gin(T.c7), OK);
      texAt('vdm_pf', DX, DY + 90, 21, { alpha: g1 * gin(T.c7) });

      const gVal = g1 * gin(T.g2);
      if (gVal > 0) {
        B.answer('vdm_val', DX, DY + 235, 25, gVal, { w: 780, h: 82, col: OK });
        B.burst(DX, DY + 235, T.g2val, OK, { r1: 180 });
      }
    }
  }

  // Shot 3: 模2 Q6(4) 实对称特征向量阵 X = QR 一箭双雕
  function shotXQR() {
    const a = B.win(T.c8 - 0.1, T.c11 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c9 - 0.2, T.c9 + 0.6));
    B.examCard('模拟卷二 · Q6(4) · 20 分压轴', '对称阵特征基 X 的 QR 彩蛋！', [
      'A = [[1,2,2],[2,1,2],[2,2,1]] (λ = 5, −1, −1)',
      'X = [[1,−1,−1],[1,1,0],[1,0,1]]',
      '!求 X = QR！',
    ], a, { dock, ySide: 280, col: OK });

    const g1 = a * gin(T.c9);
    if (g1 > 0) {
      B.qhead('天然正交红利：r₁₂ = r₁₃ = 0，只需在二重根内部做一次 GS！', g1, OK);
      B.xcard('λ=5 特征向量 (1,1,1)ᵀ 天生垂直于 λ=−1 的全部向量 ⇒ R 首行后两格全 0！', DX, DY - 170, 810, 78, g1 * gin(T.c9z), C.i, 21);
      B.card(DX, DY + 10, 810, 185, g1 * gin(T.c10), OK);
      texAt('x_qr', DX, DY + 10, 21, { alpha: g1 * gin(T.c10), reveal: rv(T.c10r, 2.0) });
      B.xcard('一箭双雕：同一个 Q 既完成 X = QR，又同步完成 QᵀAQ = diag(5,−1,−1) ✓', DX, DY + 185, 810, 78, g1 * gin(T.g3ok), C.gpt, 21);
    }
  }

  // Shot 4: 模2/模3 概念判断四连 + 模3 Q8 正交补德摩根对偶律
  function shotMock3() {
    const a = B.win(T.c11 - 0.1, 1e9); if (a <= 0) return;
    const g4 = a * B.win(T.c11, T.c13 - 0.1);
    if (g4 > 0) {
      B.qhead('模拟卷二 & 三精悍判断四连发！', g4, C.peri);
      B.card(DX, DY - 175, 810, 92, g4 * gin(T.c12a), OK);
      texAt('sym_comm', DX, DY - 175, 22, { alpha: g4 * gin(T.c12a) });
      B.xcard('模2 Q1(4) ✗ 错：x 轴 ⊥ y 轴，但 yz 面与 xz 面共享整条 z 轴！', DX, DY - 40, 810, 78, g4 * gin(T.c12b), C.free, 21);
      B.xcard('模3 Q1(3) ✓ 对：单射性与基的选择无关，任意基下矩阵均有 N(A) = {0}！', DX, DY + 65, 810, 78, g4 * gin(T.g4a), OK, 21);
      B.xcard('模3 Q1(10) ✗ 错：xᵀAy 定义内积必同时对称且正定（−I₂ 让内积为负）！', DX, DY + 170, 810, 78, g4 * gin(T.g4b), C.free, 21);
    }

    const g8 = a * gin(T.c13 - 0.1);
    if (g8 > 0) {
      const dock = smoother(prog(B.t, T.c14 - 0.2, T.c14 + 0.6));
      B.examCard('模拟卷三 · Q8 · 压轴证明', '正交补德摩根对偶律', [
        '有限维内积空间子空间 U, W，证明：',
        '!(1) (U + W)⊥ = U⊥ ∩ W⊥',
        '!(2) (U ∩ W)⊥ = U⊥ + W⊥',
      ], g8, { dock, ySide: 280, col: OK });

      const gPf = g8 * gin(T.c14);
      if (gPf > 0) {
        B.qhead('两步神级证明：第一条双向充要，第二条代换 (S⊥)⊥ = S 秒出！', gPf, OK);
        B.card(DX, DY - 160, 810, 98, gPf, OK);
        texAt('demorgan', DX, DY - 160, 23, { alpha: gPf });
        B.xcard('① 证 (U+W)⊥ = U⊥∩W⊥：分别令 w=0 / u=0 得正向；内积线性性立得反向 ✓', DX, DY - 15, 810, 80, gPf * gin(T.c14a), C.i, 20);
        arrow(ctx, [DX, DY + 35], [DX, DY + 72], { color: OK, width: 5, head: 14, alpha: gPf * gin(T.c15) });
        B.xcard('② 把 U, W 换成 U⊥, W⊥：(U⊥+W⊥)⊥ = U⊥⊥∩W⊥⊥ = U∩W → 两边再取 ⊥ 秒出！', DX, DY + 125, 810, 84, gPf * gin(T.c15b), OK, 20);
        ctag('下一段 7.4：2025 最新整卷 120 分钟四波实战导航 →', DX, DY + 235, { px: 27, a: gPf * gin(T.d4), color: C.ds, font: F.serif });
      }
    }
  }

  function draw(t) {
    B.frame(t, () => { shotMock1(); shotVandermonde(); shotXQR(); shotMock3(); });
  }
  return { TL, draw };
}
