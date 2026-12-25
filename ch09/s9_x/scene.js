// 第 9 章 复习 · 判断题 8 道 + 计算题 2 道 + 全 9 章终极收官（Leon 9th Online Ch9 Test A/B 风格 [待核对 Leon Online Ch8/Ch9 原书]）。
// 判断题 8 道答案：1F 2F 3T 4T 5F 6T 7F 8F；大肥鱼 4 / 8（对 1、3、5、8；错 2、4、6、7）。
// 计算题 2 道：1）3×3 亏损阵 A_1 = [[2,1,-1],[-1,4,1],[0,0,1]] 求 J = diag(J_2(3), 1) 与 P；
//              2）2×2 亏损阵 A_2 = [[4,1],[-1,2]] 一次算 A_2^5 与 e^(tA_2)。
// 全 9 章大收官：9 座山峰知识星图依次点亮合龙，AI 娘线性代数课全 9 章终极完结。
import { base, C, F, lerp, prog, smooth, smoother, outCubic, outBack, DX, DY, LX, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_happy', 'ds_proud', 'ds_think', 'ds_confused', 'gpt_explain'],
};

export async function setup(R) {
  const QD = [
    [1, 'C02', 'D02', '错', false, 'C03', '同特征多项式 ⇒ 必相似？'],
    [2, 'C04', 'D03', '对', false, 'C05', '同特征多项式且同极小多项式 ⇒ 必相似？'],
    [3, 'C06', 'D04', '对', true, 'C07', '可对角化 ⇔ 极小多项式无重根？'],
    [4, 'C08', 'D05', '错', true, 'C09', '任意复方阵 A 必与 Aᵀ 相似？'],
    [5, 'C10', 'D06', '错', false, 'C11', '幂零阵 N³ = O ⇒ N = O？'],
    [6, 'C12', 'D07', '错', true, 'C13', 'A 可逆 ⇒ A⁻¹ 是 A 的多项式？'],
    [7, 'C14', 'D08', '对', false, 'C15', '任意实方阵有实特征值若尔当形？'],
    [8, 'C16', 'D09', '错', false, 'C17', '10⁻¹⁰ 扰动几乎不改若尔当块？'],
  ];

  const pre = {}, post = {};
  QD.forEach(q => { pre[q[1]] = 0.45; pre[q[5]] = 0.25; post[q[5]] = 0.45; });
  Object.assign(pre, { D10: 0.4, C19: 0.6, C25: 0.6, G01: 0.5, C29: 0.8, C32: 0.5 });
  Object.assign(post, { C01: 0.5, C18: 0.5, C24: 0.6, C28: 0.6, G01: 0.6, C29: 0.6, C30: 0.5, C31: 0.5, G02: 0.5 });

  let QS;
  const B = base(R, {
    assets,
    label: '第九章 · 终极复习',
    title: '复习与全九章收官',
    hi: 5,
    en: 'CHAPTER 9 REVIEW & FINALE',
    titleEnd: () => QS[0].s,
    titlePx: 84,
    pre,
    post,
    tail: 2.5,
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;

  QS = QD.map(([n, q, ds, ans, truth, v, zh]) => ({ n, q, ds, ans, truth, v, zh, key: 'q' + n }));
  QS.forEach((Q, i) => {
    Q.s = L(Q.q).s - 0.4;
    Q.da = L(Q.ds).s + 0.15;
    Q.vt = L(Q.v).s + 0.15;
    Q.e = i < QS.length - 1 ? L(QS[i + 1].q).s - 0.45 : L('D10').s - 0.35;
    Q.right = (Q.ans === '对') === Q.truth;
  });

  const T = {
    hi: cue('D01', '终极考卷'),
    rule: cue('C01', '八道专治'),
    sc: L('D10').s,
    qsum: L('C18').s,
    s1: cue('C18', '四阶同极小'),
    s2: cue('C18', '方阵和转置'),
    s3: cue('C18', '可逆阵的逆'),
    s4: cue('C18', '依赖复数域'),
    c1: L('C19').s,
    c1a: L('C20').s,
    c1b: L('C21').s,
    c1c: L('C22').s,
    c1d: L('C23').s,
    c1e: L('C24').s,
    c2: L('C25').s,
    c2a: L('C26').s,
    c2b: L('C27').s,
    c2c: L('C28').s,
    g1: L('G01').s,
    g1b: cue('G01', '三步走'),
    fin: L('C29').s,
    rc1: L('C30').s,
    rc2: L('C31').s,
    d11: L('D11').s,
    g2: L('G02').s,
    bye: L('C32').s,
    bye2: cue('C32', '保持好奇'),
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('sting', T.hi, 0.28);
  QS.forEach(Q => {
    TL.sfx('whoosh', Q.s, 0.26);
    TL.sfx('pop', Q.da + 0.18, 0.24);
    TL.sfx(Q.truth ? 'ding_hi' : 'stamp', Q.vt, 0.34);
    TL.sfx(Q.right ? 'sparkle' : 'buzz', Q.vt + 0.42, 0.18);
  });
  TL.sfx('ding_lo', T.sc + 0.2, 0.26);
  [T.s1, T.s2, T.s3, T.s4].forEach(x => TL.sfx('pluck', x, 0.22));
  TL.sfx('whoosh', T.c1, 0.3);
  TL.sfx('pop', T.c1b, 0.26);
  TL.sfx('ding', T.c1d, 0.28);
  TL.sfx('ding_hi', T.c1e, 0.3);
  TL.sfx('whoosh', T.c2, 0.3);
  TL.sfx('pop', T.c2a, 0.26);
  TL.sfx('ding', T.c2b, 0.28);
  TL.sfx('ding_hi', T.c2c, 0.32);
  TL.sfx('bell_soft', T.g1, 0.3);
  TL.sfx('bell_soft', T.fin, 0.35);
  for (let k = 0; k < 9; k++) TL.sfx('marimba_hi', (k < 6 ? T.rc1 + 0.4 + k * 0.95 : T.rc2 + 0.4 + (k - 6) * 1.35), 0.2);
  TL.sfx('sparkle', T.d11, 0.32);
  TL.sfx('shimmer', T.bye, 0.4);
  TL.sfx('shimmer', T.bye2, 0.42);

  function drawIntro() {
    const a = 1 - gin(QS[0].s - 0.2, 0.45); if (a <= 0) return;
    ctag('幂零链 · 洋葱核空间 · 若尔当块 · 极小多项式 · 矩阵指数 · 舒尔分解', DX, DY - 135, { px: 25, a: a * gin(T.hi - 1.2, 0.4), color: C.inkMid });
    ctag('① 8 道高能判断题（含 4 阶经典陷阱）', DX, DY - 30, { px: 35, a: a * gin(T.rule, 0.4), color: OK });
    ctag('② 2 道完整实战计算题（求 J, P 与 A⁵, e^(tA)）', DX, DY + 50, { px: 35, a: a * gin(T.rule + 0.8, 0.4), color: C.peri });
    ctag('③ 全 9 章线性代数终极收官！', DX, DY + 130, { px: 35, a: a * gin(T.rule + 1.5, 0.4), color: C.k });
  }

  const BODY = {
    1: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 720, 118, a, C.free); texAt('a1', DX, DY + 30, 32, { alpha: a });
      ctag('决定相似的是完整的若尔当标准形！', DX, DY + 148, { px: 28, a, color: C.peri });
    },
    2: a => {
      if (a <= 0) return;
      B.card(DX, DY + 10, 840, 88, a, C.free); texAt('a2', DX, DY + 10, 28, { alpha: a });
      B.youngDiagram(DX - 190, DY + 175, [2, 2], { a, cell: 38, title: '2 + 2（秩 2）', col: C.peri });
      B.youngDiagram(DX + 190, DY + 175, [3, 1], { a, cell: 38, title: '2 + 1 + 1（秩 1）', col: C.free });
    },
    3: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 680, 96, a, OK); texAt('a3', DX, DY + 30, 34, { alpha: a });
      ctag('最大块全是 1 阶 ⇔ J 是对角矩阵', DX, DY + 145, { px: 28, a, color: OK });
    },
    4: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 760, 134, a, OK); texAt('a4', DX, DY + 30, 30, { alpha: a });
      ctag('反序置换阵翻转每块 ⇒ A 与 Aᵀ 永远相似！', DX, DY + 160, { px: 27, a, color: OK });
    },
    5: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 700, 134, a, C.free); texAt('a5', DX, DY + 30, 30, { alpha: a });
      ctag('非零矩阵的幂可以是零矩阵！', DX, DY + 160, { px: 28, a, color: C.peri });
    },
    6: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 820, 102, a, OK); texAt('a6', DX, DY + 30, 29, { alpha: a });
      ctag('凯莱–哈密顿移项再提 A → 多项式表示 A⁻¹！', DX, DY + 148, { px: 27, a, color: OK });
    },
    7: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 700, 118, a, C.free); texAt('a7', DX, DY + 30, 32, { alpha: a });
      ctag('前提是复数域 ℂ！实数域只能化成实规范旋转块', DX, DY + 152, { px: 27, a, color: C.free });
    },
    8: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 740, 118, a, C.free); texAt('a8', DX, DY + 30, 31, { alpha: a });
      ctag('10⁻¹⁰ 扰动直接把二阶块炸裂成两个一阶块！', DX, DY + 152, { px: 27, a, color: C.free });
    },
  };

  function drawQ(Q) {
    const a = B.win(Q.s, Q.e, 0.35, 0.3); if (a <= 0) return;
    BODY[Q.n](a * gin(Q.vt + 0.22, 0.45));
    const g = gin(Q.s + 0.08, 0.4);
    ctag(`判断题 · 第 ${Q.n} / 8 题`, DX, DY - 365, { px: 32, a: a * g, color: C.peri, font: F.serif });
    ctag(Q.zh, DX, DY - 310, { px: 26, a: a * g, color: C.inkMid });
    texAt(Q.key, DX, DY - 230, 30, { alpha: a * g, reveal: prog(B.t, Q.s + 0.15, L(Q.q).e - 0.2) });
    B.bubble(DX - 205, DY - 130, `大肥鱼：${Q.ans}！`, a * gin(Q.da) * (1 - 0.55 * gin(Q.vt + 1.4)));
    B.stamp(DX + 245, DY - 132, Q.truth, prog(B.t, Q.vt - 0.05, Q.vt + 0.35), a * (1 - 0.45 * gin(Q.vt + 2.6)));
  }

  function drawQSum() {
    const a = B.win(T.sc - 0.15, T.c1 - 0.3); if (a <= 0) return;
    ctag('4 / 8', DX, DY - 310, { px: 108, a: a * gin(T.sc + 0.15, 0.4), color: C.ds, font: F.serif });
    ctag('踩过的四个坑 = 考研级四大宝藏', DX, DY - 205, { px: 30, a: a * gin(T.qsum), color: C.peri });
    const items = [
      ['第 2 题', '四阶起：同极小多项式未必相似', T.s1, C.free],
      ['第 4 题', '任意复方阵 A 必与 Aᵀ 相似', T.s2, OK],
      ['第 6 题', '可逆矩阵 A⁻¹ 可写成 A 的多项式', T.s3, C.i],
      ['第 7 题', '若尔当标准形依赖复数域 ℂ', T.s4, C.k],
    ];
    items.forEach(([h, b, t0, col], i) => {
      const y = DY - 110 + i * 86, g = a * gin(t0);
      B.card(DX, y, 680, 70, g, col);
      ctag(h, DX - 225, y, { px: 26, a: g, color: col, font: F.serif });
      ctag(b, DX + 55, y, { px: 27, a: g, color: C.ink });
    });
  }

  // ── 计算题一：3×3 亏损阵求 J 与 P ──
  function drawCalc1() {
    const a = B.win(T.c1 - 0.2, T.c2 - 0.3); if (a <= 0) return;
    ctag('计算题一 · 求三阶矩阵的 J 与 P', DX, DY - 395, { px: 32, a, color: C.peri, font: F.serif });
    texAt('c1A', DX, DY - 295, 29, { alpha: a * gin(T.c1) });
    ctag('① 特征值：λ = 3（二重），λ = 1（单根）', DX, DY - 185, { px: 26, a: a * gin(T.c1a), color: C.i, font: F.serif });
    ctag('② rank(A₁ − 3I) = 2 ⇒ dim ker = 1 ⇒ 必为 J₂(3)！', DX, DY - 125, { px: 26, a: a * gin(T.c1b), color: C.peri, font: F.serif });
    // 自顶向下链条动画
    const gCh = a * gin(T.c1c);
    if (gCh > 0) {
      B.dominoChain(DX, DY - 5, ['v₂=(0,1,0)', 'v₁=(1,1,0)', '0'], smoother(prog(B.t, T.c1c, T.c1d + 0.8)) * 2, {
        a: gCh, gap: 245, r: 46, opLabel: 'A₁−3I', nodePx: 20, title: '自顶向下拉链 + 单根 v₃ = (1, 0, 1)ᵀ',
      });
    }
    B.card(DX, DY + 195, 840, 145, a * gin(T.c1e), OK);
    texAt('c1P', DX, DY + 195, 28, { alpha: a * gin(T.c1e), reveal: rv(T.c1e, 1.8) });
  }

  // ── 计算题二：2×2 亏损阵求 A₂⁵ 与 e^(tA₂) ──
  function drawCalc2() {
    const a = B.win(T.c2 - 0.2, T.fin - 0.3); if (a <= 0) return;
    const g0 = a * (1 - gin(T.g1 - 0.2));
    if (g0 > 0) {
      ctag('计算题二 · 一次算出 A₂⁵ 与 e^(tA₂)', DX, DY - 395, { px: 32, a: g0, color: C.peri, font: F.serif });
      texAt('c2A', DX, DY - 290, 29, { alpha: g0 * gin(T.c2) });
      ctag('λ = 3 二重根，v₂=(0,1)ᵀ → v₁=(1,−1)ᵀ ⇒ P₂⁻¹A₂P₂ = J₂(3)', DX, DY - 185, { px: 25, a: g0 * gin(T.c2a), color: C.i });
      B.card(DX, DY - 40, 820, 130, g0 * gin(T.c2b), C.peri);
      texAt('c2p', DX, DY - 40, 30, { alpha: g0 * gin(T.c2b), reveal: rv(T.c2b, 2.0) });
      B.card(DX, DY + 145, 840, 130, g0 * gin(T.c2c), OK);
      texAt('c2e', DX, DY + 145, 29, { alpha: g0 * gin(T.c2c), reveal: rv(T.c2c, 2.0) });
    }
    const g1 = a * gin(T.g1 - 0.2);
    if (g1 > 0) {
      ctag('GPT 第九章总收束 · 永远“三步走”', DX, DY - 320, { px: 34, a: g1, color: C.gpt, font: F.serif });
      [
        ['第一步 · 求谱', '求特征值与代数重数 m_λ', C.i],
        ['第二步 · 定块', '算 rank((A − λI)ᵏ) 读出杨图块长，锁定 J', C.peri],
        ['第三步 · 拉链', '自顶向下拉广义特征向量链拼 P；算 Aᵏ / e^(tA) 用 λI+N 截断', OK],
      ].forEach(([h, b, col], i) => {
        const y = DY - 160 + i * 145, gc = g1 * gin(T.g1b + i * 0.7);
        B.card(DX, y, 800, 112, gc, col);
        ctag(h, DX, y - 24, { px: 30, a: gc, color: col, font: F.serif });
        ctag(b, DX, y + 26, { px: 24, a: gc, color: C.ink });
      });
    }
  }

  // ── 全 9 章知识星图大收官 ──
  const CH9 = [
    ['1', '方程组与矩阵'],
    ['2', '行列式'],
    ['3', '向量空间'],
    ['4', '线性变换'],
    ['5', '正交最小二乘'],
    ['6', '特征值 SVD'],
    ['7', '数值线代'],
    ['8', '迭代法'],
    ['9', '若尔当形'],
  ];
  function drawFinale() {
    const a = B.win(T.fin - 0.2, 1e9); if (a <= 0) return;
    const g0 = a * (1 - gin(T.bye - 0.2));
    if (g0 > 0) {
      ctag('AI 娘线性代数课 · 全九章星图合龙', DX, DY - 385, { px: 38, a: g0, color: C.peri, font: F.serif });
      const ts = [0, 1, 2, 3, 4, 5].map(k => T.rc1 + 0.4 + k * 0.95).concat([0, 1, 2].map(k => T.rc2 + 0.4 + k * 1.35));
      const R9 = 260;
      CH9.forEach(([n, s], k) => {
        const ang = -Math.PI / 2 + k * 2 * Math.PI / 9;
        const cx = DX + R9 * Math.cos(ang), cy = DY + 5 + R9 * Math.sin(ang);
        const g = g0 * gin(ts[k]);
        if (k > 0) {
          const prevA = -Math.PI / 2 + (k - 1) * 2 * Math.PI / 9;
          B.line2([DX + R9 * Math.cos(prevA), DY + 5 + R9 * Math.sin(prevA)], [cx, cy], C.peri, g * 0.65, 3);
        }
        const sc = outBack(prog(B.t, ts[k], ts[k] + 0.4), 1.9);
        ctx.save(); ctx.globalAlpha = g;
        ctx.fillStyle = k === 8 ? C.peri : C.disc;
        ctx.strokeStyle = k >= 6 ? OK : C.peri;
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(cx, cy, 40 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
        ctag(n, cx, cy, { px: 34, a: g, color: k === 8 ? C.paperHi : (k >= 6 ? OK : C.peri), font: F.serif });
        ctag(s, cx, cy + 56, { px: 20, a: g, color: C.ink });
      });
      // 第 9 章连回第 1 章，星图闭合！
      const gl = g0 * gin(T.d11);
      if (gl > 0) {
        const a8 = -Math.PI / 2 + 8 * 2 * Math.PI / 9;
        B.line2([DX + R9 * Math.cos(a8), DY + 5 + R9 * Math.sin(a8)], [DX, DY + 5 - R9], OK, gl * 0.85, 4);
      }
      ctag('从两条直线交点到若尔当标准形，整片星空全连上了！', DX, DY + 345, { px: 26, a: g0 * gin(T.d11), color: C.ds, font: F.serif });
    }
    const g1 = a * gin(T.bye - 0.2);
    if (g1 > 0) {
      ctag('AI 娘线性代数课 · 全九章', DX, DY - 210, { px: 42, a: g1, color: C.inkMid, font: F.serif });
      const sc = outBack(prog(B.t, T.bye + 0.3, T.bye + 0.9), 1.8);
      ctx.save(); ctx.translate(DX, DY - 65); ctx.scale(lerp(0.82, 1, sc), lerp(0.82, 1, sc));
      ctag('终极完结', 0, 0, { px: 118, a: g1 * gin(T.bye + 0.2, 0.5), color: C.peri, font: F.serif });
      ctx.restore();
      ctag('感谢一路相伴 · 愿你在更大的数学世界继续保持好奇！', DX, DY + 80, { px: 34, a: g1 * gin(T.bye2 - 0.5), color: OK, font: F.serif });
      ctag('Ch 1 – Ch 9 · COMPLETE', DX, DY + 160, { px: 28, a: g1 * gin(T.bye2), color: C.k, font: F.serif });
    }
  }

  function drawLeft() {
    const t = B.t;
    const aQ = B.win(QS[0].s, T.c1 - 0.35, 0.4, 0.35);
    if (aQ > 0) {
      ctx.save(); ctx.globalAlpha = aQ; B.K.head('大肥鱼答题卡', 210, 1, 1);
      QS.forEach((Q, i) => {
        if (t < Q.s - 0.2) return;
        const x = LX + 10 + Math.floor(i / 4) * 215, y = 275 + (i % 4) * 48, cur = t >= Q.s && t < Q.e;
        B.tag(`${Q.n}.`, x, y, { px: 26, a: cur ? 1 : 0.72, color: cur ? C.peri : C.inkMid });
        if (t > Q.da) B.tag(Q.ans, x + 48, y, { px: 26, a: 0.88, color: C.ds });
        if (t > Q.vt) {
          B.tag(Q.truth ? '真' : '假', x + 94, y, { px: 24, a: 0.88, color: Q.truth ? OK : C.free });
          B.tag(Q.right ? '✓' : '✗', x + 138, y, { px: 28, a: gin(Q.vt + 0.35), color: Q.right ? OK : C.free });
        }
      });
      if (t > T.sc) B.tag('4 / 8', LX + 330, 210, { px: 40, a: gin(T.sc + 0.25), color: C.ds, font: F.serif });
      ctx.restore();
    }
  }

  const SECS = [
    {
      t0: T.c1 - 0.2, t1: T.c2 - 0.3, head: '计算题一',
      items: [
        ['特征值 3（二重）、1', T.c1a],
        ['rank(A₁−3I)=2 ⇒ J₂(3)', T.c1b, { color: C.peri }],
        ['v₂=(0,1,0) → v₁=(1,1,0)', T.c1d],
        ['J = diag(J₂(3), 1)', T.c1e, { color: OK }],
      ],
    },
    {
      t0: T.c2 - 0.2, t1: T.fin - 0.3, head: '计算题二',
      items: [
        ['P₂⁻¹A₂P₂ = J₂(3)', T.c2a],
        ['A₂⁵ = (648 405; −405 −162)', T.c2b, { color: C.peri }],
        ['e^(tA₂) = e^(3t)(1+t t; −t 1−t)', T.c2c, { color: OK }],
        ['三步走：求谱·定块·拉链', T.g1b, { color: C.gpt }],
      ],
    },
    {
      t0: T.fin - 0.2, t1: 1e9, head: '全九章收官',
      items: [
        ['Ch1–Ch6：核心线代', T.rc1],
        ['Ch7–Ch9：数值·迭代·若尔当', T.rc2, { color: OK }],
        ['全课终极完结！', T.bye, { color: C.peri }],
      ],
    },
  ];

  function draw(t) {
    B.frame(t, () => {
      drawIntro();
      QS.forEach(Q => drawQ(Q));
      drawQSum();
      drawCalc1();
      drawCalc2();
      drawFinale();
      drawLeft();
      B.left(SECS);
    });
  }
  return { TL, draw };
}
