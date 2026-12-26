// 期末分专题精讲 2 · 第 5 段 s5：正交矩阵与正交组理论证明（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_point', 'gpt_cross',
    'ds_shock', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 2 · 正交性与 QR 分解',
    title: '2.5 正交阵与证明',
    hi: 3,
    en: 'ORTHOGONAL PROOFS',
    titleEnd: () => B.L('C02').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C02: 0.25, C05: 0.25, C09: 0.25, C16: 0.25, C20: 0.25 },
    post: { C01: 0.25, C04: 0.25, C08: 0.25, G02: 0.25, D01: 0.25 },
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
  TL.sfx('swoosh_in', s('C02'), 0.3);
  TL.sfx('ding_hi', s('C04'), 0.32);
  TL.sfx('swoosh_in', s('C05'), 0.3);
  TL.sfx('ding', s('C07'), 0.28);
  TL.sfx('ding_hi', s('C08'), 0.32);
  TL.sfx('swoosh_in', s('C09'), 0.3);
  TL.sfx('ding_hi', s('C12'), 0.32);
  TL.sfx('sparkle', s('G01'), 0.28);
  TL.sfx('ding_hi', s('C15'), 0.32);
  TL.sfx('crack', s('G02'), 0.32);
  TL.sfx('swoosh_in', s('C16'), 0.3);
  TL.sfx('ding', s('C18'), 0.28);
  TL.sfx('ding_hi', s('C19'), 0.32);
  TL.sfx('bell_soft', s('C20'), 0.3);
  TL.sfx('shimmer', L('D02').e + 0.1, 0.36);

  // ── 题 1：2015A Q2（旋转矩阵 R⁻¹ = Rᵀ）──
  function shotQ1() {
    const a = B.win(s('C02') - 0.1, s('C05') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C03') - 0.25, s('C03') + 0.45));
    B.examCard('2015A 期末 · Q2 · 10 分', '二维旋转矩阵正交性', [
      'R = [[cos θ, −sin θ], [sin θ, cos θ]]',
      '!证明：R 可逆且 R⁻¹ = Rᵀ',
    ], a, { dock, col: C.i });

    const wA = a * smooth(prog(B.t, s('C03') - 0.1, s('C03') + 0.4)); if (wA <= 0) return;
    B.qhead('2015A Q2：两行直接乘 RᵀR = I₂ 同时证可逆与 R⁻¹ = Rᵀ', wA);

    B.answer('q1_rot', DX, DY - 25, 22, wA, { w: 820, h: 155, col: OK });
    ctag('主对角 cos²θ + sin²θ = 1，非对角抵消为 0，det R = 1 ≠ 0 ✓', DX, DY + 135, { px: 25, a: wA * gin(s('C04')), color: OK, font: F.serif });
  }

  // ── 题 2：2015B Q7（标准正交基展开与帕塞瓦尔恒等式）──
  function shotQ2() {
    const a = B.win(s('C05') - 0.1, s('C09') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C06') - 0.25, s('C06') + 0.45));
    B.examCard('2015B 期末 · Q7 · 15 分', '标准正交基展开与帕塞瓦尔', [
      'x₁ = (cos θ, sin θ)ᵀ，x₂ = (−sin θ, cos θ)ᵀ',
      '?(a) 证标准正交基； (b) y = c₁x₁ + c₂x₂',
      '!(c) 验证 c₁² + c₂² = ‖y‖² = y₁² + y₂²',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C06') - 0.1, s('C06') + 0.4)); if (wA <= 0) return;
    B.qhead('2015B Q7：左乘 xᵢᵀ 免求逆读系数 + 旋转保长度', wA);

    B.xcard('(a) ‖x₁‖ = ‖x₂‖ = 1，x₁ᵀx₂ = 0 ⇒ 标准正交基 ✓', DX, DY - 175, 790, 76, wA, C.i, 24);
    B.answer('q2_par', DX, DY + 15, 22, wA * gin(s('C07')), { w: 820, h: 135, col: OK });
    ctag('交叉项 2c₁c₂(x₁ᵀx₂) = 0 瞬间消失，刚性旋转绝不改长度 ✓', DX, DY + 165, { px: 25, a: wA * gin(s('C08')), color: OK, font: F.serif });
  }

  // ── 题 3：2022A Q7 & 2015A Q9（|λ|=1, |det Q|=1, 非零正交组无关）──
  function shotQ3() {
    const a = B.win(s('C09') - 0.1, s('C16') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C11') - 0.25, s('C11') + 0.45));
    B.examCard('2022A Q7 · 2015A Q9', '正交阵特征值与正交组无关', [
      '(a) Q 为正交阵，证特征值满足 |λ| = 1（且 |det Q| = 1）',
      '!(b) 证非零正交向量组 {v₁, …, vₙ} 必线性无关',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C11') - 0.1, s('C11') + 0.4)); if (wA <= 0) return;
    B.qhead('2022A Q7 & 2015A Q9：QᵀQ=I 保长度 + 取内积消交叉项', wA);

    const g1 = wA * (1 - gin(s('C13') - 0.2));
    if (g1 > 0) {
      B.card(DX, DY - 125, 820, 125, g1, C.peri);
      texAt('q3_eig', DX, DY - 125, 22, { alpha: g1, reveal: rv(s('C11'), 1.3) });
      B.xcard('必写前提：特征向量 x ≠ 0 ⇒ ‖x‖² > 0 可安全约去！', DX, DY + 25, 790, 74, g1 * gin(s('C12')), OK, 24);
      B.xcard('2015A Q9(b)：det(QᵀQ) = (det Q)² = 1 ⇒ det Q = ±1 ✓', DX, DY + 130, 790, 74, g1 * gin(s('G01')), C.gpt, 24);
    }

    const g2 = wA * gin(s('C13') - 0.2);
    if (g2 > 0) {
      B.card(DX, DY - 125, 820, 130, g2, OK);
      texAt('q3_ind', DX, DY - 125, 22, { alpha: g2, reveal: rv(s('C15'), 1.2) });
      B.xcard('排雷！答案 p.32 误写 ⟨vᵢ,vᵢ⟩ = 1 ✗ → 应写 ⟨vᵢ,vᵢ⟩ = ‖vᵢ‖² > 0 ✓', DX, DY + 65, 810, 82, g2 * gin(s('G02')), C.free, 23);
      ctag('一旦混入零向量就线性相关，所以“非零”前提必不可少！', DX, DY + 175, { px: 24, a: g2 * gin(s('G02')), color: C.gpt, font: F.serif });
    }
  }

  // ── 题 4：模3 Q8（(U+W)⊥ = U⊥ ∩ W⊥ 双向包含证明）──
  function shotQ4() {
    const a = B.win(s('C16') - 0.1, s('C20') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C17') - 0.25, s('C17') + 0.45));
    B.examCard('官方模拟卷(3) · Q8', '正交补对偶律证明', [
      'U, W 为内积空间 V 的两个子空间',
      '!证明：(U + W)⊥ = U⊥ ∩ W⊥',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C17') - 0.1, s('C17') + 0.4)); if (wA <= 0) return;
    B.qhead('模3 Q8：双向包含 + 分别取 w=0 与 u=0 拆解和空间！', wA);

    B.answer('q4_dual', DX, DY - 195, 24, wA, { w: 800, h: 100, col: OK });
    B.xcard('(⊆) 设 x ∈ (U+W)⊥：取 w=0∈W ⇒ ⟨x,u⟩=0 ⇒ x∈U⊥；取 u=0∈U ⇒ x∈W⊥ ✓', DX, DY - 35, 820, 84, wA * gin(s('C18')), C.i, 21);
    B.xcard('(⊇) 设 x ∈ U⊥∩W⊥：⟨x, u+w⟩ = ⟨x,u⟩ + ⟨x,w⟩ = 0 + 0 = 0 ⇒ x∈(U+W)⊥ ✓', DX, DY + 85, 820, 84, wA * gin(s('C19')), OK, 21);
    ctag('有限维姐妹式：(U ∩ W)⊥ = U⊥ + W⊥', DX, DY + 195, { px: 25, a: wA * gin(s('C19')), color: C.peri, font: F.serif });
  }

  // ── SF2 全集总检清单 ──
  function shotOutro() {
    const a = B.win(s('C20') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('SF2《正交性与 QR 分解精讲》全五段考前总检', a, C.peri);
    [
      '① 投影分母必写 ‖w‖²；三点求平面叉积出 N 后三点全代回验真',
      '② 求 S⊥ 永远把生成向量横排成行解 Ax = 0，验点积为 0 与维数和',
      '③ GS 先查秩删相关列，同济“先正交、化整、后单位化”防根号出错',
      '④ A = QR 必查 R 主对角全正、QᵀQ = I 且 QᵀA = R；证明紧扣保长度与取内积',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 180 + i * 95, 820, 74, a * gin(s('C20') + i * 0.45), i % 2 === 0 ? C.peri : OK, 22);
    });
    ctag('下一集 SF3：近九年全勤的最小二乘与数据拟合精讲 →', DX, DY + 235, { px: 28, a: a * gin(s('D02')), color: C.ds, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotQ1(); shotQ2(); shotQ3(); shotQ4(); shotOutro(); });
  }
  return { TL, draw };
}
