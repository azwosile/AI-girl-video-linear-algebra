// 期末分专题精讲 1 · 第 5 段 s5：单射、满射与同构衔接证明（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_point', 'claude_explain',
    'gpt_point', 'ds_ask', 'gpt_cross',
    'ds_shock', 'ds_think', 'gpt_explain', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 1 · 线性变换与相似',
    title: '1.5 单满射与同构',
    hi: 3,
    en: 'INJECTIVE, SURJECTIVE & ISOMORPHISM',
    titleEnd: () => B.L('C02').s,
    titlePx: 74,
    lead: 1.8,
    pre: { C02: 0.25, C11: 0.25, C14: 0.25, C17: 0.25 },
    post: { C01: 0.25, G01: 0.25, D02: 0.25, G03: 0.25, G04: 0.25 },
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
  TL.sfx('ding', s('C04'), 0.28);
  TL.sfx('ding_hi', s('C06'), 0.32);
  TL.sfx('click', s('C07'), 0.26);
  TL.sfx('ding_hi', s('C08'), 0.32);
  TL.sfx('sting', s('G02'), 0.32);
  TL.sfx('crack', s('C10'), 0.28);
  TL.sfx('swoosh_in', s('C11'), 0.3);
  TL.sfx('stamp', s('C12'), 0.3);
  TL.sfx('ding', s('G03'), 0.28);
  TL.sfx('swoosh_in', s('C14'), 0.3);
  TL.sfx('stamp', s('C15'), 0.3);
  TL.sfx('sparkle', s('C17'), 0.3);
  TL.sfx('ding_hi', s('C18'), 0.32);
  TL.sfx('bell_soft', s('G05'), 0.3);
  TL.sfx('shimmer', L('D04').e + 0.1, 0.36);

  // ── 题 1：2018A Q5 & 模3 Q9（单射 <=> ker={0}, 有限维 V=W 单射 <=> 满射 + 无限维反例）──
  function shotQ1() {
    const a = B.win(s('C02') - 0.1, s('C11') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.25, s('C04') + 0.45));
    B.examCard('2018A Q5 · 模3 Q9', '单射、满射核心理论证明', [
      '设 T: V → W 为线性变换',
      '?(1) 证：T 单射 ⇔ ker(T) = {0}',
      '!(2) 证：当 V = W（有限维）时，T 单射 ⇔ T 满射',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('2018A Q5 & 模3 Q9：线性性破题 + 维数天平 + 无限维反例', wA);

    // 阶段 1：(1) 正反两向 (C04-C06)
    const g1 = wA * (1 - gin(s('C07') - 0.2));
    if (g1 > 0) {
      B.card(DX, DY - 185, 790, 120, g1, C.i);
      ctag('正向 (⇒)：v ∈ ker(T) ⇒ T(v) = 0 = T(0) ⇒ v = 0（单射定义）✓', DX, DY - 185, { px: 24, a: g1, color: C.i, font: F.serif });
      B.card(DX, DY + 30, 810, 165, g1 * gin(s('C05')), OK);
      ctag('反向 (⇐) 破题句：T(v₁) = T(v₂) 移项合并！', DX, DY - 20, { px: 25, a: g1 * gin(s('C05')), color: OK, font: F.serif });
      texAt('q1_inj', DX, DY + 52, 23, { alpha: g1 * gin(s('C05')), reveal: rv(s('C06'), 1.0) });
    }

    // 阶段 2：(2) 有限维单射 <=> 满射 (C07-G01)
    const g2 = wA * gin(s('C07') - 0.2) * (1 - gin(s('D01') - 0.2));
    if (g2 > 0) {
      B.card(DX, DY - 165, 800, 125, g2, C.peri);
      ctag('有限维天平 · 秩–零化度定理：', DX, DY - 202, { px: 24, a: g2, color: C.peri, font: F.serif });
      texAt('q1_rn', DX, DY - 142, 28, { alpha: g2 });

      const gChain = g2 * gin(s('C08'));
      if (gChain > 0) {
        B.card(DX, DY + 55, 810, 160, gChain, OK);
        ctag('T 单射 ⇔ dim ker(T) = 0 ⇔ dim Im(T) = n = dim V', DX, DY + 20, { px: 25, a: gChain, color: C.ink, font: F.serif });
        ctag('（加上 Im(T) 是 V 的子空间）⇔ Im(T) = V ⇔ T 满射 ✓', DX, DY + 82, { px: 24, a: gChain * gin(s('G01')), color: OK, font: F.serif });
      }
    }

    // 阶段 3：无限维反例排雷 (D01-D02)
    const g3 = wA * gin(s('D01') - 0.2);
    if (g3 > 0) {
      B.card(DX, DY - 210, 790, 96, g3, C.free);
      ctag('警报！模3 Q9 漏写“有限维”——无限维空间单满立即分家！', DX, DY - 210, { px: 25, a: g3, color: C.free, font: F.serif });
      B.card(DX, DY - 40, 810, 125, g3 * gin(s('C09')), C.i);
      texAt('q1_inf', DX, DY - 40, 22, { alpha: g3 * gin(s('C09')) });
      B.xcard('D(p)=p′：任意多项式可积分(满)，但常数求导=0(不单) ✗', DX, DY + 110, 800, 72, g3 * gin(s('C09')), C.i, 22);
      B.xcard('R(p)=xp(x)：xp=0必有p=0(单)，但常数1无原像(不满) ✗', DX, DY + 205, 800, 72, g3 * gin(s('C10')), C.peri, 22);
    }
  }

  // ── 题 2：模3 Q1(3)（基无关性判断：TRUE + 三例证）──
  function shotQ2() {
    const a = B.win(s('C11') - 0.1, s('C14') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C12') - 0.25, s('C12') + 0.45));
    B.examCard('官方模拟卷(3) · Q1(3)', '概念判断：基无关性', [
      'T: ℝⁿ → ℝᵐ 单射 ⇔ 对任意基 α, β，',
      '表示矩阵 A 均满足 N(A) = {0}。',
      '!判断：正确还是错误？',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C12') - 0.1, s('C12') + 0.4)); if (wA <= 0) return;
    B.qhead('模3 Q1(3)：坐标映射是同构，换基不改 N(A) 零化度！', wA);

    B.stamp(DX + 305, DY - 245, true, prog(B.t, s('C12'), s('C12') + 0.45), wA, '✓ 对');
    B.card(DX - 55, DY - 175, 680, 125, wA, OK);
    texAt('q2_iso', DX - 55, DY - 175, 22, { alpha: wA });

    const gEx = wA * gin(s('G03'));
    if (gEx > 0) {
      B.card(DX, DY + 55, 820, 185, gEx, C.i);
      texAt('q2_ex', DX, DY + 55, 20, { alpha: gEx });
      ctag('A₁ 单不满 · A₂ 满不单 · A₃ 既单又满（同构）', DX, DY + 195, { px: 25, a: gEx, color: OK, font: F.serif });
    }
  }

  // ── 题 3：2018B Q1(4)（det 是否线性变换：FALSE）──
  function shotQ3() {
    const a = B.win(s('C14') - 0.1, s('C17') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C15') - 0.25, s('C15') + 0.45));
    B.examCard('2018B 期末 · Q1(4)', '概念判断：行列式是否线性', [
      '映射 det: ℝⁿˣⁿ → ℝ 是线性变换吗？',
      '!检验：det(kA) = k·det(A) ?  det(A+B) = det A + det B ?',
    ], a, { dock, col: C.free });

    const wA = a * smooth(prog(B.t, s('C15') - 0.1, s('C15') + 0.4)); if (wA <= 0) return;
    B.qhead('2018B Q1(4)：n ≥ 2 时行列式是多重线性，绝非整体线性！', wA);

    B.stamp(DX + 305, DY - 245, false, prog(B.t, s('C15'), s('C15') + 0.45), wA, '✗ 错');
    B.card(DX, DY - 40, 820, 165, wA, C.free);
    texAt('q3_det', DX, DY - 40, 22, { alpha: wA, reveal: rv(s('C16'), 1.2) });
    B.xcard('仅当 n = 1 时 det([a]) = a 线性；对 n ≥ 2 数乘与加法全失效！', DX, DY + 165, 800, 84, wA * gin(s('G04')), C.gpt, 24);
  }

  // ── 同济同构衔接 + SF1 总检清单 ──
  function shotOutro() {
    const a = B.win(s('C17') - 0.1, 1e9); if (a <= 0) return;
    const gIso = a * (1 - gin(s('G05') - 0.2));
    if (gIso > 0) {
      B.qhead('同济第六版同构衔接：坐标系串联全集五段！', gIso, OK);
      B.answer('q4_iso', DX, DY - 175, 29, gIso, { w: 780, h: 112, col: OK });
      [
        's2 多项式算子：Pₙ ≅ ℝⁿ  ⇒  把导数算子压成坐标矩阵',
        's3 两基矩阵：M = B⁻¹[L(uⱼ)]  ⇒  双端坐标同构翻译',
        's4 换基相似：B = S⁻¹AS  ⇒  算子高次幂变矩阵乘方',
        's5 单射判定：ker(T) = {0}  ⇔  任意基下 N(A) = {0}',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 20 + i * 74, 810, 62, gIso * gin(s('C19') + i * 0.35), i % 2 === 0 ? C.i : C.peri, 22);
      });
    }

    const gFin = a * gin(s('G05') - 0.2);
    if (gFin > 0) {
      B.qhead('SF1《线性变换与相似精讲》考前总检清单', gFin, C.peri);
      [
        '① 核像用标准矩阵 A，求子空间像 L(S) 必代全部基向量防压扁',
        '② 英文卷 Pₙ 维数为 n；两基写矩阵牢记左乘目标基逆 B⁻¹',
        '③ 换基相似先写坐标式定方向（P⁻¹AP vs SAS⁻¹），算完验 tr / det',
        '④ 理论证明紧扣“线性性 + 秩–零化度 + 有限维”，无限维用 P_∞ 反例',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 180 + i * 95, 810, 74, gFin * gin(s('G05') + i * 0.35), i % 2 === 0 ? C.peri : OK, 23);
      });
      ctag('下一集 SF2：正交补、格拉姆施密特与 QR 分解精讲 →', DX, DY + 235, { px: 28, a: gFin * gin(s('D04')), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotQ1(); shotQ2(); shotQ3(); shotOutro(); });
  }
  return { TL, draw };
}
