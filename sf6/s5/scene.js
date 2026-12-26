// 期末分专题精讲 6 · 第 5 段 s5：拓展衔接——SVD 与数值线代 5 分钟导航卡（100% 纯 Canvas 2D，零叠字，零版权扫描图依赖）。
import { base, C, F, prog, smooth, smoother, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'ds_happy', 'claude_explain', 'claude_point',
    'gpt_explain', 'gpt_point', 'ds_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 6 · 综合、等价与秩证明',
    title: '6.5 SVD 与数值导航',
    hi: 3,
    en: 'SVD & NUMERICAL LINEAR ALGEBRA',
    titleEnd: () => B.L('C03').s,
    titlePx: 72,
    lead: 1.8,
    pre: { C03: 0.25, C05: 0.25, C09: 0.25 },
    post: { C02: 0.25, G01: 0.25, D02: 0.25 },
    tail: 0.8,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, TL, gin, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('ding_hi', s('C01') + 2.0, 0.3);
  TL.sfx('swoosh_in', s('C03'), 0.3);
  TL.sfx('sparkle', s('C04'), 0.3);
  TL.sfx('swoosh_in', s('C05'), 0.3);
  TL.sfx('impact', s('G02'), 0.32);
  TL.sfx('bell_soft', s('C09'), 0.3);
  TL.sfx('shimmer', L('C09').e + 0.1, 0.36);

  // ── 开场：定心丸（本校期末 0 考频）──
  function shotIntro() {
    const a = B.win(s('C01'), s('C03') - 0.15); if (a <= 0) return;
    B.card(DX, DY - 135, 810, 145, a * gin(s('C01') + 0.2), OK);
    ctag('考前定心丸：11 套正卷 + 3 套模拟卷 + 官方课件实盘核验', DX, DY - 168, { px: 25, a: a * gin(s('C01') + 0.2), color: OK, font: F.serif });
    ctag('Leon §6.5 SVD 与 Ch7 数值线代：本校期末考频 = 0 / 11！', DX, DY - 102, { px: 29, a: a * gin(s('C01') + 0.2), color: C.peri, font: F.serif });
    B.xcard('考后 2 小时无缝升级“工程线代”：机器学习 · 图像压缩 · 科学计算', DX, DY + 75, 810, 88, a * gin(s('C02')), C.i, 24);
  }

  // ── 第一站：SVD 奇异值分解导航 ──
  function shotSVD() {
    const a = B.win(s('C03') - 0.1, s('C05') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C04') - 0.25, s('C04') + 0.45));
    B.examCard('正片直达 · 第 6 集 s6_5', '奇异值分解 SVD 导航卡', [
      '任意 m × n 长方形矩阵 A = U Σ Vᵀ',
      '几何意义：旋转(Vᵀ) → 拉伸(Σ) → 再旋转(U)',
      '?应用：PCA · 图像压缩 · 伪逆 A⁺ 秩亏最小二乘',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C04') - 0.1, s('C04') + 0.4)); if (wA <= 0) return;
    B.qhead('第一站 s6_5：从实对称方阵解放到任意长方形矩阵！', wA);

    B.answer('q1_svd', DX, DY - 105, 22, wA, { w: 820, h: 120, col: OK });
    B.xcard('引例 A = [[3, 0], [4, 5]]：把单位圆拉成半轴 3√5 与 √5 的椭圆！', DX, DY + 55, 810, 78, wA * gin(s('G01')), C.i, 23);
    B.xcard('非零奇异值取倒数得伪逆 A⁺ = VΣ⁺Uᵀ，一把搞定秩亏最小范数解 ✓', DX, DY + 160, 810, 78, wA * gin(s('G01') + 2.5), C.gpt, 22);
  }

  // ── 第二站：第 7 章数值线代导航 ──
  function shotNum() {
    const a = B.win(s('C05') - 0.1, s('C09') - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C06') - 0.25, s('C06') + 0.45));
    B.examCard('正片直达 · 第 7 集 s7_1–s7_7', '数值线性代数三大基石', [
      's7_1–s7_3：浮点舍入、灾难性抵消、部分主元 PA = LU',
      's7_4–s7_5 & s7_7：条件数与 Householder / Givens QR',
      '?s7_6：幂法与 Francis QR 迭代求大规模特征值',
    ], a, { dock, col: C.i, pxSide: 20 });

    const wA = a * smooth(prog(B.t, s('C06') - 0.1, s('C06') + 0.4)); if (wA <= 0) return;
    B.qhead('第二站 Ch7：浮点主元 + 条件数 + 正交 QR 避平方爆炸！', wA);

    B.answer('q2_cond', DX, DY - 140, 20, wA * gin(s('C07')), { w: 820, h: 118, col: C.peri });
    B.xcard('工程真相：正规方程 AᵀA 会把条件数平方 → 工业界改用正交 QR（cond=1）！', DX, DY + 20, 820, 80, wA * gin(s('G02')), C.free, 22);
    B.xcard('千阶矩阵求特征值：幂法抓主根 + Francis QR 迭代稳出全部特征值 ✓', DX, DY + 135, 820, 78, wA * gin(s('C08')), OK, 22);
  }

  // ── SF6 收官与 SF7 终极预告 ──
  function shotOutro() {
    const a = B.win(s('C09') - 0.1, 1e9); if (a <= 0) return;
    B.qhead('SF6 全五段通关 · 下一站终极收官 SF7！', a, OK);
    B.card(DX, DY - 25, 820, 220, a, C.peri);
    ctag('下一集 SF7《判断填空闪电战、模拟卷点睛与整卷导航》', DX, DY - 85, { px: 28, a, color: C.peri, font: F.serif });
    ctag('· 2018–2025 高频易错判断/填空极小反例连击', DX, DY - 25, { px: 24, a, color: C.ink });
    ctag('· 三套模拟卷独有好题 + 2025 最新卷 120 分钟实战配时', DX, DY + 22, { px: 24, a, color: C.ink });
    ctag('· 终极避坑十二条 + 等价/相似/合同与可逆九等价总表！', DX, DY + 68, { px: 24, a, color: OK, font: F.serif });
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotSVD(); shotNum(); shotOutro(); });
  }
  return { TL, draw };
}
