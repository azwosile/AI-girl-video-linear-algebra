// 第 8 章 复习 · 判断题 8 道 + 计算题 2 道 + 第 9 集预告（Leon 9th Online Ch8 Test A/B 风格 [待核对 Leon Online Ch8/Ch9 原书]）。
// 判断题 8 道：1F 2F 3T 4F 5T 6F 7T 8F；大肥鱼 4 / 8（对 2、3、5、7；错 1、4、6、8）。
// 计算题 2 道：1）3×3 三对角 SDD 手算 2 步 Jacobi / GS；2）2×2 SPD 勾股数阵（先验界 14 步 → GS 7 步 → 最优 SOR ω=10/9, ρ=1/9 仅 3–4 步）。
// 片尾预告：由 Q2 的 [[1/2,1],[0,1/2]] 与计算 2 的不可对角化最优 SOR 矩阵 T_{10/9} 丝滑引出第 9 集《规范形与若尔当标准形》。
import { base, C, F, lerp, prog, smooth, smoother, outCubic, outBack, DX, DY, LX, OK } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_happy', 'ds_proud', 'ds_think', 'ds_confused', 'gpt_explain'],
};

export async function setup(R) {
  const QD = [
    [1, 'C02', 'D02', '对', false, 'C03', 'Jacobi 收敛 ⇒ 严格对角占优？'],
    [2, 'C04', 'D03', '错', false, 'C05', '‖T‖_∞ > 1 ⇒ 一定发散？'],
    [3, 'C06', 'D04', '对', true, 'C07', '严格对角占优 ⇒ Jacobi 与 GS 均收敛？'],
    [4, 'C08', 'D05', '对', false, 'C09', 'Jacobi 收敛 ⇒ GS 必收敛且更快？'],
    [5, 'C10', 'D06', '对', true, 'C11', 'SPD + 0 < ω < 2 ⇒ SOR/GS 必收敛？'],
    [6, 'C12', 'D07', '对', false, 'C13', '温和矩阵取 ω = 2.1 可能收敛？'],
    [7, 'C14', 'D08', '对', true, 'C15', 'ρ(T) < 1 ⇒ 中途小误差自动衰减？'],
    [8, 'C16', 'D09', '对', false, 'C17', '残差 < 10⁻⁸ ⇒ 误差 < 10⁻⁸？'],
  ];

  const pre = {}, post = {};
  QD.forEach(q => { pre[q[1]] = 0.5; pre[q[5]] = 0.25; post[q[5]] = 0.45; });
  Object.assign(pre, { D10: 0.4, C19: 0.6, C24: 0.6, G01: 0.5, C29: 0.6, C30: 0.5, C32: 0.4 });
  Object.assign(post, { C01: 0.5, C18: 0.5, C21: 0.6, C23: 0.6, C26: 0.6, C28: 0.7, G01: 0.5, C29: 0.5, C31: 0.5 });

  let QS;
  const B = base(R, {
    assets,
    label: '第八章 · 复习',
    title: '判断 8 道 + 计算 2 道',
    hi: 5,
    en: 'CHAPTER 8 REVIEW',
    titleEnd: () => QS[0].s,
    titlePx: 86,
    pre,
    post,
    tail: 2.0,
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;

  QS = QD.map(([n, q, ds, ans, truth, v, zh]) => ({ n, q, ds, ans, truth, v, zh, key: 'q' + n }));
  QS.forEach((Q, i) => {
    Q.s = L(Q.q).s - 0.45;
    Q.da = L(Q.ds).s + 0.15;
    Q.vt = L(Q.v).s + 0.15;
    Q.e = i < QS.length - 1 ? L(QS[i + 1].q).s - 0.5 : L('D10').s - 0.35;
    Q.right = (Q.ans === '对') === Q.truth;
  });

  const T = {
    hi: cue('D01', '快出题考我'),
    rule: cue('C01', '永远成立'),
    ce: cue('C01', '最小反例'),
    sc: L('D10').s,
    qsum: L('C18').s,
    s1: cue('C18', '对角占优充分非必要'),
    s2: cue('C18', '高斯赛德尔不绝对优于'),
    s3: cue('C18', '欧米伽等于二'),
    s4: cue('C18', '残差小不等于'),
    c1: L('C19').s,
    c1s: L('C20').s,
    c1j: L('C21').s,
    c1j2: cue('C21', '八分之七'),
    c1g1: L('C22').s,
    c1g2: L('C23').s,
    c1g3: cue('C23', '零点九九'),
    d11: L('D11').s,
    c2: L('C24').s,
    c2a: L('C25').s,
    c2b: L('C26').s,
    c2b2: cue('C26', '十四步'),
    c2c: L('C27').s,
    c2d: L('C28').s,
    c2d2: cue('C28', '九分之十'),
    c2d3: cue('C28', '三四步'),
    g1: L('G01').s,
    g1b: cue('G01', '三板斧'),
    fin: L('C29').s,
    j1: L('C30').s,
    j2: L('C31').s,
    j2b: cue('C31', '不能对角化'),
    d12: L('D12').s,
    next: L('C32').s,
    next2: cue('C32', '若尔当标准形'),
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('sting', T.hi, 0.28);
  TL.sfx('pop', T.rule, 0.26);
  QS.forEach(Q => {
    TL.sfx('whoosh', Q.s, 0.28);
    TL.sfx('pop', Q.da + 0.2, 0.25);
    TL.sfx(Q.truth ? 'ding_hi' : 'stamp', Q.vt, 0.35);
    TL.sfx(Q.right ? 'sparkle' : 'buzz', Q.vt + 0.45, 0.18);
  });
  TL.sfx('ding_lo', T.sc + 0.2, 0.28);
  [T.s1, T.s2, T.s3, T.s4].forEach(x => TL.sfx('pluck', x, 0.22));
  TL.sfx('whoosh', T.c1, 0.3);
  TL.sfx('ding', T.c1s, 0.26);
  TL.sfx('pop', T.c1j2, 0.26);
  TL.sfx('pop', T.c1g1, 0.26);
  TL.sfx('ding_hi', T.c1g3, 0.3);
  TL.sfx('pluck', T.d11, 0.26);
  TL.sfx('whoosh', T.c2, 0.3);
  TL.sfx('pop', T.c2a, 0.26);
  TL.sfx('ding', T.c2b2, 0.28);
  TL.sfx('pop', T.c2c, 0.26);
  TL.sfx('ding_hi', T.c2d3, 0.32);
  TL.sfx('bell_soft', T.g1, 0.3);
  TL.sfx('shimmer', T.fin, 0.32);
  TL.sfx('sting', T.j2b, 0.32);
  TL.sfx('pluck', T.d12, 0.26);
  TL.sfx('shimmer', T.next2, 0.4);

  // ── Intro ──
  function drawIntro() {
    const a = 1 - gin(QS[0].s - 0.2, 0.45); if (a <= 0) return;
    ctag('雅可比 · 高斯–赛德尔 · 谱半径 · 对角占优 · SOR · CG', DX, DY - 135, { px: 28, a: a * gin(T.hi - 1.2, 0.4), color: C.inkMid });
    ctag('① 8 道判断题（对给理由，错给反例）', DX, DY - 30, { px: 36, a: a * gin(T.rule, 0.4), color: OK });
    ctag('② 2 道完整计算题（手算 + 误差界 + SOR）', DX, DY + 50, { px: 36, a: a * gin(T.ce, 0.4), color: C.peri });
    ctag('③ 揭晓第 9 集悬念', DX, DY + 130, { px: 34, a: a * gin(T.ce + 0.8, 0.4), color: C.k });
  }

  // ── 8 道判断题详解体 ──
  const BODY = {
    1: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 740, 118, a, C.free); texAt('a1', DX, DY + 30, 32, { alpha: a });
      ctag('严格对角占优：充分条件，非必要！', DX, DY + 150, { px: 28, a, color: C.peri });
      ctag('T_J² = O → 两步精确收敛', DX, DY + 205, { px: 26, a, color: OK });
    },
    2: a => {
      if (a <= 0) return;
      B.card(DX, DY + 20, 760, 118, a, OK); texAt('a2', DX, DY + 20, 32, { alpha: a });
      B.specCircle(DX, DY + 200, 82, [[0.5, 0, '1/2']], a, { title: 'ρ(T) = 1/2 < 1', showBadge: false });
      ctag('记住这个 2×2 亏损矩阵，片尾再见！', DX, DY + 315, { px: 24, a, color: C.k });
    },
    3: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 660, 96, a, OK); texAt('a3', DX, DY + 30, 34, { alpha: a });
      ctag('严格对角占优 = Jacobi 与 GS 双重安全绿卡', DX, DY + 145, { px: 28, a, color: OK });
    },
    4: a => {
      if (a <= 0) return;
      B.card(DX, DY + 15, 780, 134, a, C.free); texAt('a4', DX, DY + 15, 30, { alpha: a });
      ctag('Jacobi 三步收敛（T_J³ = O）', DX - 185, DY + 145, { px: 26, a, color: OK });
      ctag('GS 特征值 0, 2, 2 直接炸飞！', DX + 185, DY + 145, { px: 26, a, color: C.free });
    },
    5: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 720, 96, a, OK); texAt('a5', DX, DY + 30, 34, { alpha: a });
      ctag('奥斯特洛夫斯基–赖希定理（ω = 1 即 GS）', DX, DY + 135, { px: 28, a, color: OK });
      ctag('提醒：SPD 并不保证 Jacobi 一定收敛', DX, DY + 195, { px: 25, a, color: C.i });
    },
    6: a => {
      if (a <= 0) return;
      B.card(DX, DY + 25, 760, 96, a, C.free); texAt('a6', DX, DY + 25, 32, { alpha: a });
      ctag('卡汉定理对任意矩阵成立：0 < ω < 2 是铁红线！', DX, DY + 140, { px: 28, a, color: C.free });
    },
    7: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 680, 96, a, OK); texAt('a7', DX, DY + 30, 34, { alpha: a });
      ctag('旧误差 = 换新初值 → 后续被 Tᵏ 压扁归零', DX, DY + 145, { px: 28, a, color: OK });
    },
    8: a => {
      if (a <= 0) return;
      B.card(DX, DY + 30, 620, 108, a, C.free); texAt('a8', DX, DY + 30, 34, { alpha: a });
      ctag('残差小 ≠ 误差小：病态时条件数会把残差放大！', DX, DY + 150, { px: 28, a, color: C.free });
    },
  };

  function drawQ(Q) {
    const a = B.win(Q.s, Q.e, 0.35, 0.3); if (a <= 0) return;
    BODY[Q.n](a * gin(Q.vt + 0.25, 0.45));
    const g = gin(Q.s + 0.08, 0.4);
    ctag(`判断题 · 第 ${Q.n} / 8 题`, DX, DY - 365, { px: 32, a: a * g, color: C.peri, font: F.serif });
    ctag(Q.zh, DX, DY - 310, { px: 26, a: a * g, color: C.inkMid });
    texAt(Q.key, DX, DY - 230, 30, { alpha: a * g, reveal: prog(B.t, Q.s + 0.15, L(Q.q).e - 0.2) });
    B.bubble(DX - 205, DY - 130, `大肥鱼：${Q.ans}！`, a * gin(Q.da) * (1 - 0.55 * gin(Q.vt + 1.4)));
    B.stamp(DX + 245, DY - 132, Q.truth, prog(B.t, Q.vt - 0.05, Q.vt + 0.35), a * (1 - 0.45 * gin(Q.vt + 2.6)));
  }

  // ── 判断题小结 4/8 ──
  function drawQSum() {
    const a = B.win(T.sc - 0.15, T.c1 - 0.3); if (a <= 0) return;
    ctag('4 / 8', DX, DY - 310, { px: 108, a: a * gin(T.sc + 0.15, 0.4), color: C.ds, font: F.serif });
    ctag('错的四道 = 全章四大核心提醒', DX, DY - 205, { px: 30, a: a * gin(T.qsum), color: C.peri });
    const items = [
      ['第 1 题', '严格对角占优：充分非必要', T.s1, C.i],
      ['第 4 题', 'GS 不绝对优于 Jacobi', T.s2, C.free],
      ['第 6 题', 'ω = 2 铁红线碰不得', T.s3, C.k],
      ['第 8 题', '残差小 ≠ 误差小（防病态）', T.s4, C.peri],
    ];
    items.forEach(([h, b, t0, col], i) => {
      const y = DY - 110 + i * 86, g = a * gin(t0);
      B.card(DX, y, 660, 70, g, col);
      ctag(h, DX - 220, y, { px: 26, a: g, color: col, font: F.serif });
      ctag(b, DX + 55, y, { px: 28, a: g, color: C.ink });
    });
  }

  // ── 计算题一：3×3 三对角 SDD 两步手算 ──
  function drawCalc1() {
    const a = B.win(T.c1 - 0.2, T.c2 - 0.3); if (a <= 0) return;
    ctag('计算题一 · 三阶三对角手算 2 步', DX, DY - 395, { px: 32, a, color: C.peri, font: F.serif });
    texAt('c1A', DX, DY - 295, 29, { alpha: a * gin(T.c1) });
    ctag('✓ 严格对角占优：4 > 1, 4 > 2, 4 > 1　⇒　‖T_J‖_∞ = 1/2 < 1', DX, DY - 180, { px: 25, a: a * gin(T.c1s), color: OK });
    B.card(DX, DY - 65, 820, 128, a * gin(T.c1j), C.peri);
    ctag('Jacobi（同时代入旧值）', DX - 240, DY - 102, { px: 22, a: a * gin(T.c1j), color: C.peri });
    texAt('c1J', DX, DY - 50, 27, { alpha: a * gin(T.c1j), reveal: rv(T.c1j, 2.5) });
    B.card(DX, DY + 95, 820, 134, a * gin(T.c1g1), OK);
    ctag('Gauss–Seidel（算完立刻用）', DX - 225, DY + 54, { px: 22, a: a * gin(T.c1g1), color: OK });
    texAt('c1GS', DX, DY + 110, 27, { alpha: a * gin(T.c1g1), reveal: rv(T.c1g1, 3.0) });
    ctag('2 步误差：Jacobi 0.125 vs GS 0.078（x₃ 已冲到 0.990！）', DX, DY + 235, { px: 27, a: a * gin(T.c1g3), color: OK, font: F.serif });
    ctag('GS 直接甩开 Jacobi 一大截！', DX, DY + 295, { px: 26, a: a * gin(T.d11), color: C.ds });
  }

  // ── 计算题二：2×2 SPD 勾股数阵（先验界 + GS + 最优 SOR） ──
  function drawCalc2() {
    const a = B.win(T.c2 - 0.2, T.fin - 0.3); if (a <= 0) return;
    const g0 = a * (1 - gin(T.g1 - 0.2));
    if (g0 > 0) {
      ctag('计算题二 · 谱半径、先验误差界与最优 SOR', DX, DY - 395, { px: 32, a: g0, color: C.peri, font: F.serif });
      texAt('c2A', DX, DY - 295, 29, { alpha: g0 * gin(T.c2) });
      ctag('① SPD 且 SDD：‖T_J‖_∞ = ρ(T_J) = 3/5 = 0.6', DX, DY - 190, { px: 27, a: g0 * gin(T.c2a), color: C.i, font: F.serif });
      B.card(DX, DY - 95, 760, 88, g0 * gin(T.c2b), C.peri);
      texAt('c2e', DX, DY - 95, 30, { alpha: g0 * gin(T.c2b), reveal: rv(T.c2b, 2.2) });
      texAt('c2gs', DX, DY + 20, 28, { alpha: g0 * gin(T.c2c) });
      B.card(DX, DY + 135, 800, 96, g0 * gin(T.c2d), OK);
      texAt('c2sor', DX, DY + 135, 30, { alpha: g0 * gin(T.c2d), reveal: rv(T.c2d, 2.2) });
      B.bars(DX, DY + 315, [14, 7, 4], 15, g0 * gin(T.c2d3 - 0.3), {
        cols: [C.i, C.j, OK], labels: ['Jacobi 14步', 'GS ≈7步', 'SOR 3–4步'],
        w: 84, gap: 60, hMax: 92, fmt: v => `${v}步`,
      });
    }
    const g1 = a * gin(T.g1 - 0.2);
    if (g1 > 0) {
      ctag('GPT 考试套路 · 迭代法计算“三板斧”', DX, DY - 310, { px: 34, a: g1, color: C.gpt, font: F.serif });
      [
        ['第一斧 · 查保底', '先查严格对角占优（SDD）或对称正定（SPD）', OK],
        ['第二斧 · 拆分裂', '拆出 D、L、U，写出 T_J / T_GS / T_ω 算谱半径', C.peri],
        ['第三斧 · 套公式', '先验/后验误差界估步数，或套 ω_opt = 2/(1+√(1−ρ_J²))', C.i],
      ].forEach(([h, b, col], i) => {
        const y = DY - 150 + i * 145, gc = g1 * gin(T.g1b + i * 0.7);
        B.card(DX, y, 780, 112, gc, col);
        ctag(h, DX, y - 24, { px: 30, a: gc, color: col, font: F.serif });
        ctag(b, DX, y + 26, { px: 25, a: gc, color: C.ink });
      });
    }
  }

  // ── 全章收官 + 不可对角化亏损阵 → 第 9 集 Jordan 标准形预告 ──
  function drawEnd() {
    const a = B.win(T.fin - 0.2, 1e9); if (a <= 0) return;
    const g0 = a * (1 - gin(T.j1 - 0.2));
    if (g0 > 0) {
      ctag('第八章 · 迭代法 · 收官', DX, DY - 300, { px: 44, a: g0, color: C.peri, font: F.serif });
      const nodes = ['8.1 Jacobi', '8.2 GS', '8.3 谱半径', '8.4 停机尺', '8.5 SOR', '8.6 CG'];
      nodes.forEach((s, i) => {
        const cx = DX - 325 + i * 130, cy = DY - 60 + (i % 2 ? 55 : -55);
        if (i > 0) B.line2([DX - 325 + (i - 1) * 130, DY - 60 + ((i - 1) % 2 ? 55 : -55)], [cx, cy], C.peri, g0 * 0.65, 3);
        ctx.save(); ctx.globalAlpha = g0; ctx.fillStyle = C.disc; ctx.strokeStyle = C.peri; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
        ctag(s, cx, cy, { px: 21, a: g0, color: C.ink, font: F.serif });
      });
      ctag('分裂 → 谱半径 < 1 → SOR 加速 → 共轭梯度法', DX, DY + 145, { px: 30, a: g0, color: OK, font: F.serif });
    }
    const g1 = a * gin(T.j1 - 0.2) * (1 - gin(T.next - 0.2));
    if (g1 > 0) {
      ctag('片尾伏笔：两个藏在今天题里的“亏损矩阵”', DX, DY - 340, { px: 32, a: g1, color: C.k, font: F.serif });
      B.card(DX, DY - 175, 860, 150, g1, C.peri);
      texAt('jord', DX, DY - 175, 30, { alpha: g1, reveal: rv(T.j1, 2.2) });
      ctag('都有二重特征值，却只有 1 个线性无关的特征向量！', DX, DY - 20, { px: 29, a: g1 * gin(T.j2), color: C.free, font: F.serif });
      ctag('不能对角化 → 怎么剥开一般矩阵的结构与幂？', DX, DY + 55, { px: 28, a: g1 * gin(T.j2b), color: C.ink });
      ctag('连最优 SOR 矩阵里都藏着亏损矩阵？！', DX, DY + 145, { px: 28, a: g1 * gin(T.d12), color: C.ds });
    }
    const g2 = a * gin(T.next - 0.2);
    if (g2 > 0) {
      ctag('下一集 · 第 9 集', DX, DY - 200, { px: 36, a: g2, color: C.inkMid });
      const sc = outBack(prog(B.t, T.next2, T.next2 + 0.55), 1.8);
      ctx.save(); ctx.translate(DX, DY - 60); ctx.scale(lerp(0.85, 1, sc), lerp(0.85, 1, sc));
      ctag('规范形与若尔当标准形', 0, 0, { px: 76, a: g2 * gin(T.next + 0.2, 0.5), color: C.peri, font: F.serif });
      ctx.restore();
      ctag('CANONICAL FORMS & JORDAN BLOCKS', DX, DY + 55, { px: 28, a: g2 * gin(T.next2), color: C.k, font: F.serif });
      ctag('彻底拆解亏损矩阵 · 我们下集见！', DX, DY + 145, { px: 34, a: g2 * gin(T.next2 + 0.6), color: OK });
    }
  }

  // ── 左栏：判断题答题卡（s..c1）+ 计算题/收官要点（c1..） ──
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
        ['3×3 三对角 SDD：‖T_J‖_∞ = 1/2', T.c1s, { color: OK }],
        ['Jacobi 2 步：(7/8, 7/8, 7/8)', T.c1j2, { color: C.peri }],
        ['GS 2 步：(0.922, 0.961, 0.990)', T.c1g2, { color: OK }],
      ],
    },
    {
      t0: T.c2 - 0.2, t1: T.fin - 0.3, head: '计算题二',
      items: [
        ['ρ(T_J) = 0.6，先验界 ≥ 14 步', T.c2b2, { color: C.peri }],
        ['ρ(T_GS) = 0.36（≈ 7 步）', T.c2c, { color: C.j }],
        ['ω_opt = 10/9，ρ = 1/9（3–4步）', T.c2d2, { color: OK }],
        ['三板斧：保底·分裂·套公式', T.g1b, { color: C.gpt }],
      ],
    },
    {
      t0: T.fin - 0.2, t1: 1e9, head: '下集预告',
      items: [
        ['第八章 · 迭代法完结', T.fin, { color: C.peri }],
        ['亏损矩阵 → 第 9 集 Jordan 形', T.j2b, { color: C.k }],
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
      drawEnd();
      drawLeft();
      B.left(SECS);
    });
  }
  return { TL, draw };
}
