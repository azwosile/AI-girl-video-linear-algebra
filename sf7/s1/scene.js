// 期末分专题精讲 7 · 第 1 段 s1：2018–2021 判断与单选高频错题集（100% 纯 Canvas 2D，连击计分牌 + T/F 印章反例弹窗，零左栏叠字）。
import { base, C, F, prog, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_proud', 'ds_shock', 'ds_happy',
    'gpt_cross', 'gpt_point', 'gpt_explain',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 7 · 判断填空与整卷导航',
    title: '7.1 18–21 判断单选闪电战',
    hi: 4,
    en: 'TRUE / FALSE BLITZ & COUNTEREXAMPLE KIT',
    titleEnd: () => B.L('C03').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C03: 0.25, C08: 0.25, C12: 0.25, C14: 0.25, C15: 0.25 },
    post: { C02: 0.25, G02: 0.25, C11: 0.25, C13: 0.25, D05: 0.25, C15: 0.25 },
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
    c1: s('C01'), d1: s('D01'), c2: s('C02'), c2box: cue('C02', '二阶极小反例工具箱'),
    c3: s('C03'), d2: s('D02'), d2no: cue('D02', '整体绝不线性'),
    c4: s('C04'), c4ok: cue('C04', '铁打的对'),
    c5: s('C05'), g1: s('G01'), g1e: cue('G01', '行列式是二'),
    c6: s('C06'), c7: s('C07'), c7ab: cue('C07', 'B乘A却不等于零'), c7sq: cue('C07', '实数平方绝不能为负'),
    g2: s('G02'), g2r: cue('G02', '九十度旋转阵'),
    c8: s('C08'), c9: s('C09'), c9a: cue('C09', '唯一解而不是有解'), c9b: cue('C09', '完全同步'),
    c10: s('C10'), d3: s('D03'), g3: s('G03'), g3tri: cue('G03', '对加法不封闭'),
    c11: s('C11'), c11rk: cue('C11', '秩只有一'),
    c12: s('C12'), g4: s('G04'), g4no: cue('G04', '第三问为错'), g4ok: cue('G04', '第四问为对'),
    c13: s('C13'), c13w: cue('C13', '处处非零'),
    c14: s('C14'), d4: s('D04'), d4a: cue('D04', '第一句错'),
    d5: s('D05'), d5b: cue('D05', '第二句对'), d5c: cue('D05', '第三句错'), d5d: cue('D05', '第四句错'),
    c15: s('C15'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('sparkle', T.c2box, 0.32);
  TL.sfx('swoosh_in', T.c3, 0.3);
  TL.sfx('slam', T.d2no, 0.32);
  TL.sfx('ding_hi', T.c4ok, 0.32);
  TL.sfx('buzz', T.g1e, 0.32);
  TL.sfx('slam', T.c7ab, 0.3);
  TL.sfx('ding_hi', T.c7sq, 0.32);
  TL.sfx('bell_soft', T.g2r, 0.28);
  TL.sfx('swoosh_in', T.c8, 0.3);
  TL.sfx('slam', T.c9a, 0.3);
  TL.sfx('ding_hi', T.c9b, 0.32);
  TL.sfx('buzz', T.g3tri, 0.32);
  TL.sfx('slam', T.c11rk, 0.3);
  TL.sfx('sting', T.c12, 0.3);
  TL.sfx('slam', T.g4no, 0.3);
  TL.sfx('ding_hi', T.g4ok, 0.32);
  TL.sfx('sparkle', T.c13w, 0.32);
  TL.sfx('swoosh_in', T.c14, 0.3);
  TL.sfx('slam', T.d4a, 0.3);
  TL.sfx('ding_hi', T.d5b, 0.3);
  TL.sfx('slam', T.d5c, 0.3);
  TL.sfx('slam', T.d5d, 0.32);
  TL.sfx('shimmer', T.c15, 0.34);

  // 18 题连击计数表（右上角实时弹跳 COMBO ×N）
  const COMBOS = [
    [T.d2no, 2], [T.c4ok, 3], [T.g1e, 5], [T.c7ab, 6], [T.c7sq, 7],
    [T.c9a, 8], [T.c9b, 9], [T.g3tri, 10], [T.c11, 12], [T.c11rk, 13],
    [T.g4no, 14], [T.g4ok, 15], [T.c13w, 16], [T.d4a, 17], [T.d5d, 18],
  ];
  function drawCombo() {
    const a = B.win(T.d2no - 0.05, T.c15 - 0.15); if (a <= 0) return;
    let cur = 0, tPop = 0;
    for (const [tt, n] of COMBOS) { if (B.t >= tt) { cur = n; tPop = tt; } }
    if (cur > 0) B.combo(cur, 1855, 168, tPop, a, '连刷 / 18 题');
  }

  // Shot 1: 开场二阶极小反例工具箱
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('考前判断单选护身符：二阶极小反例工具箱（18 题连刷）', a, C.peri);
    [
      '零矩阵 O · 2I₂（打假 det 线性）',
      '负单位阵 −I₂（打假 det > 0 必正定）',
      '剪切块 [[2,1],[0,2]]（打假重根可对角化）',
      '零积阵 [[0,1],[0,0]]（打假 AB=O 推 BA=O）',
      '旋转阵 [[0,−1],[1,0]]（区分奇/偶阶实根）',
    ].forEach((tx, i) => {
      B.xcard(tx, DX, DY - 195 + i * 88, 780, 68, a * gin(T.c2box + i * 0.4), i % 2 === 0 ? C.peri : OK, 22);
    });
  }

  // Shot 2: 第一组 行列式与矩阵运算 (C03–G02)
  function shotGroup1() {
    const a = B.win(T.c3 - 0.1, T.c8 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.d2 - 0.2, T.d2 + 0.6));
    B.examCard('第一组 · 2018–2020 五连击', '行列式线性性 · 行等价 · 零积与奇偶阶', [
      '① 2018B Q1(1)(4)：det(A+B)=det A+det B？',
      '② 2018A Q1(2)/19B Q1(1)：det(cI−A)=det(cI−Aᵀ)？',
      '!③ 19B Q1(2)/20A Q2(4)：det E=±1 / 行等价同 det？',
      '?④ 20A Q2(3)/18B Q1(3)：AB=O⇒BA=O / A²=−I₃？',
    ], a, { dock, ySide: 290 });

    // C03–C04: det 线性双错 + 转置不变对
    const g1a = a * B.win(T.d2 - 0.05, T.c5 - 0.1);
    if (g1a > 0) {
      B.qhead('反例 2I₂ 打假 det 线性 · 转置不改行列式铁打的对！', g1a, C.peri);
      B.card(DX, DY - 105, 800, 108, g1a, C.free);
      texAt('ce_det', DX, DY - 105, 28, { alpha: g1a, reveal: rv(T.d2, 1.5) });
      B.stamp(DX + 305, DY - 105, false, gin(T.d2no, 0.35), g1a * gin(T.d2no), '✗ 双错');
      const gOk = g1a * gin(T.c4);
      if (gOk > 0) {
        B.xcard('(cI − A)ᵀ = cI − Aᵀ ⇒ det(cI − A) = det(cI − Aᵀ)', DX - 70, DY + 90, 620, 88, gOk, OK, 23);
        B.stamp(DX + 305, DY + 90, true, gin(T.c4ok, 0.35), gOk * gin(T.c4ok), '✓ 对');
      }
    }

    // C05–G01: 初等矩阵与行等价双错
    const g1b = a * B.win(T.c5 - 0.05, T.c6 - 0.1);
    if (g1b > 0) {
      B.qhead('行变换大坑：第二类倍乘初等阵会改变行列式！', g1b, C.free);
      B.card(DX, DY - 45, 800, 138, g1b * gin(T.g1), C.free);
      texAt('ce_elem', DX, DY - 45, 26, { alpha: g1b * gin(T.g1), reveal: rv(T.g1, 1.6) });
      B.stamp(DX, DY + 115, false, gin(T.g1e, 0.35), g1b * gin(T.g1e), '✗ 全错');
    }

    // C06–G02: AB=O vs BA=O & A^2 = -I_3 vs -I_2
    const g1c = a * gin(T.c6 - 0.05);
    if (g1c > 0) {
      B.qhead('矩阵乘法不可交换 · 奇数阶 (det A)² = −1 无实解！', g1c, C.peri);
      B.card(DX, DY - 135, 810, 132, g1c * gin(T.c7), C.free);
      texAt('ce_ab', DX, DY - 135, 21, { alpha: g1c * gin(T.c7), reveal: rv(T.c7, 1.6) });
      B.stamp(DX + 305, DY - 135, false, gin(T.c7ab, 0.35), g1c * gin(T.c7ab), '✗ 错');
      B.xcard('3 阶：(det A)² = (−1)³ = −1 无实解 ✓   |   2 阶：[[0,−1],[1,0]]² = −I₂ 有解！', DX, DY + 85, 810, 92, g1c * gin(T.c7sq), OK, 21);
      B.stamp(DX, DY + 210, true, gin(T.c7sq, 0.35), g1c * gin(T.c7sq), '✓ 奇数阶对');
    }
  }

  // Shot 3: 第二组 方程组、子空间、民间勘误与朗斯基 (C08–C13)
  function shotGroup2() {
    const a = B.win(T.c8 - 0.1, T.c14 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c9 - 0.2, T.c9 + 0.6));
    B.examCard('第二组 · 方程组与子空间七连击', '行等价列关系 · 全体三角阵雷 · 2019B 勘误', [
      '① 18A Q1(1)：有解 ⇔ det A≠0 (✗) · 18B Q1(2)：列无关同步 (✓)',
      '② 18A Q1(3)(4) / 20A Q2(2)：m>n / 正交阵 / 全体三角阵 (✗)',
      '!③ 19B Q1(3)(4) 纠偏民间扫描卷真假写反！',
      '?④ 21A Q8(a)：1, x, eˣ 朗斯基行列式 eˣ ≠ 0 (✓)',
    ], a, { dock, ySide: 295 });

    const g2a = a * B.win(T.c9 - 0.05, T.c12 - 0.1);
    if (g2a > 0) {
      B.qhead('子空间三大假命题：必查含零与加法封闭性！', g2a, C.free);
      B.xcard('18A Q1(1) ✗：det≠0 是唯一解  |  18B Q1(2) ✓：行变换保列线性关系', DX, DY - 195, 810, 74, g2a, C.i, 21);
      B.card(DX, DY - 25, 810, 140, g2a * gin(T.g3), C.free);
      texAt('ce_tri', DX, DY - 25, 22, { alpha: g2a * gin(T.g3), reveal: rv(T.g3, 1.8) });
      B.stamp(DX + 305, DY - 25, false, gin(T.g3tri, 0.35), g2a * gin(T.g3tri), '✗ 不封闭');
      B.xcard('零映射(m>n 核非零) · 正交阵不含 O · 20A Q2(1) 三共线向量秩=1', DX, DY + 140, 810, 84, g2a * gin(T.c11), C.peri, 21);
    }

    const g2b = a * gin(T.c12 - 0.05);
    if (g2b > 0) {
      B.qhead('重磅纠偏 2019B 民间手写卷真假颠倒 + 朗斯基秒杀！', g2b, C.gpt);
      B.xcard('2019B Q1(3) ✗ 错：α={e₁}, β={2e₁} 各自无关，并集 {e₁,2e₁} 成倍相关！', DX, DY - 140, 810, 86, g2b * gin(T.g4no), C.free, 21);
      B.xcard('2019B Q1(4) ✓ 对：b 在列空间投影恒存在 ⇒ AᵀAx = Aᵀb 永远有解！', DX, DY - 15, 810, 86, g2b * gin(T.g4ok), OK, 21);
      B.xcard('2021A Q8(a) ✓ 对：W(1, x, eˣ) = det upper(1, 1, eˣ) = eˣ ≠ 0 线性无关！', DX, DY + 115, 810, 86, g2b * gin(T.c13w), C.i, 21);
      B.stamp(DX, DY + 230, true, gin(T.c13w, 0.35), g2b * gin(T.c13w), '✓ 纠偏完毕');
    }
  }

  // Shot 4: 第三组 相似、特征值与正定四连击 + 口诀总收尾 (C14–C15)
  function shotGroup3Outro() {
    const a = B.win(T.c14 - 0.1, 1e9); if (a <= 0) return;
    const g3 = a * (1 - gin(T.c15 - 0.15));
    if (g3 > 0) {
      B.qhead('压轴四连击：相似、迹、亏损剪切块与 −I₂ 终极反例！', g3, C.peri);
      B.card(DX, DY - 175, 810, 96, g3 * gin(T.d4), C.i);
      texAt('ce_sim', DX, DY - 175, 24, { alpha: g3 * gin(T.d4) });
      B.card(DX, DY - 20, 810, 140, g3 * gin(T.d5c), C.free);
      texAt('ce_box', DX, DY - 20, 22, { alpha: g3 * gin(T.d5c), reveal: rv(T.d5c, 1.6) });
      [
        ['18A Q1(5) 相似同特征向量', '✗ 错 (变为 S⁻¹x)', C.free, T.d4a],
        ['18B Q1(5) A 不相似于 A+I', '✓ 对 (比迹差 n)', OK, T.d5b],
        ['19B Q1(5) k重根必k向量', '✗ 错 (剪切块 J)', C.free, T.d5c],
        ['20A Q2(5) det>0 必正定', '✗ 错 (反例 −I₂)', C.free, T.d5d],
      ].forEach(([l, r, col, tt], i) => {
        const colIdx = i % 2, rowIdx = Math.floor(i / 2);
        B.xcard(`${l}  ${r}`, DX - 202 + colIdx * 404, DY + 125 + rowIdx * 90, 386, 72, g3 * gin(tt), col, 18);
      });
    }

    const gEnd = a * gin(T.c15 - 0.15);
    if (gEnd > 0) {
      B.qhead('18 道高频错题通关！极小反例五句口诀', gEnd, OK);
      [
        '遇线性看 2I₂  ·  遇乘积看零积阵 [[0,1],[0,0]]',
        '遇重根看剪切块 [[2,1],[0,2]]  ·  遇正定看 −I₂',
        '遇相似先比迹 tr(A)  ·  下一段：2022–2025 威海卷填空秒杀集 →',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 115 + i * 110, 800, 82, gEnd * gin(T.c15 + i * 0.6), i === 2 ? OK : C.peri, 23);
      });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotGroup1(); shotGroup2(); shotGroup3Outro(); drawCombo(); });
  }
  return { TL, draw };
}
