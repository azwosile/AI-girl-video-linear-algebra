// 特别篇 · 期末速成 x8：判断/填空 12 题闪电战 + 全片 12 张套路卡《期末考前十二条》+ 120 分钟黄金配时收官。
// 100% 纯 Canvas 2D 矢量渲染，零版权扫描图依赖。
import {
  base, C, F, lerp, prog, smooth, smoother, outCubic,
  rgba, arrow, DX, DY, OK,
} from '../common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_happy', 'ds_proud', 'ds_shock', 'ds_think',
    'gpt_explain', 'gpt_point', 'gpt_cross', 'gpt_proud',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '特别篇 · 期末速成 x8',
    title: '闪电战与考前十二条',
    hi: 3,
    en: 'BLITZ QUIZ & TWELVE RULES',
    titleEnd: () => B.L('C02').s,
    titlePx: 76,
    lead: 1.8,
    pre: { C02: 0.25, C05: 0.2, C08: 0.2, C11: 0.2, C14: 0.2, C15: 0.3, G06: 0.2, C21: 0.25 },
    post: { D01: 0.2, D02: 0.2, G01: 0.2, D03: 0.2, C06: 0.2, G02: 0.2, G03: 0.2, C10: 0.2, D05: 0.2, C13: 0.2, G04: 0.25, G06: 0.25 },
    tail: 1.0,
    dir: {
      C: { x: 250, y: 1095, h: 470, in: [0.8, 1.5] },
      D: { x: 1738, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
      G: { x: 1716, y: 1095, h: 500, pre: 0.35, post: 0.55, merge: 1.5 },
    },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  // 10 个展示卡（覆盖 12 题：Q8+Q9、Q10+Q11 双联发）
  const CARDS = [
    { t0: s('C02'), t1: s('C03'), tv: s('D02') + 0.15, ok: false, stamp: '✗ 错', tag: 'Q1 · 2018B 判断', q: 'q1', r: 'r1', note: '行列式按行线性，整体非线性', cnt: 1 },
    { t0: s('C03'), t1: s('C04'), tv: cue('G01', '判断为对'), ok: true, stamp: '✓ 对', tag: 'Q2 · 2018B / 模3', q: 'q2', r: 'r2', note: '比迹即矛盾：tr(A+I) = tr A + n', cnt: 2 },
    { t0: s('C04'), t1: s('C05'), tv: s('D03') + 0.15, ok: false, stamp: '✗ 错', tag: 'Q3 · 2020A 高频坑', q: 'q3', r: 'r3', note: '−I₂ 是负定倒扣碗！', cnt: 3 },
    { t0: s('C05'), t1: s('C07'), tv: cue('C06', '秩等于一'), ok: true, stamp: 'r = 1', tag: 'Q4 · 2023A / 2024A 填空', q: 'q4', r: 'r4', note: '2024A 数据：det=0, 迹=3 ⇒ λ = 3, 0, 0', cnt: 4 },
    { t0: s('C07'), t1: s('C08'), tv: cue('G02', '等于八'), ok: true, stamp: '8 & 3', tag: 'Q5 · 2022A / 2023A 双联', q: 'q5', r: 'r5', note: 'A·adj A = |A|I₃ · 多项式直接代 λ', cnt: 5 },
    { t0: s('C08'), t1: s('C09'), tv: cue('D04', '判断为对'), ok: true, stamp: '✓ 对', tag: 'Q6 · 模拟卷一 方向陷阱', q: 'q6', r: 'r6', note: '只锁里层 ker(T)={0}，绝推不出 ker(S)={0}！', cnt: 6 },
    { t0: s('C09'), t1: s('C11'), tv: cue('C10', '判断为对'), ok: true, stamp: '✓ 对', tag: 'Q7 · 2018B 神题', q: 'q7', r: 'r7', note: '奇数阶无实解；偶数阶 90° 旋转阵成立', cnt: 7 },
    { t0: s('C11'), t1: s('C12'), tv: cue('D05', '第八题对'), ok: true, stamp: '✓ / ✗', tag: 'Q8–Q9 · 正规方程 & 正交阵集', q: 'q89', r: 'r89', note: 'Q8 投影恒存在 ✓ · Q9 零阵不在且加法不闭 ✗', cnt: 9 },
    { t0: s('C12'), t1: s('C14'), tv: cue('C13', '两题全错'), ok: false, stamp: '✗ / ✗', tag: 'Q10–Q11 · 相似向量 & 重根', q: 'q1011', r: 'r1011', note: '相似换基变 S⁻¹v · 若尔当块仅 1 个特征向量', cnt: 11 },
    { t0: s('C14'), t1: s('C15'), tv: cue('G04', '判断为对'), ok: true, stamp: '✓ / −3', tag: 'Q12 · 转置特征值 & 2024A 迹', q: 'q12', r: 'r12', note: 'A 与 Aᵀ 同特征多项式 · 特征值和 = tr A = −3', cnt: 12 },
  ];

  const tRules = [
    cue('C16', '第一条'), cue('C16', '第二条'),
    cue('C17', '第三条'), cue('C17', '第四条'),
    cue('C18', '第五条'), cue('C18', '第六条'),
    cue('C19', '第七条'), cue('C19', '第八条'),
    cue('C20', '第九条'), cue('C20', '第十条'),
    cue('G05', '第十一条'), cue('G06', '第十二条'),
  ];

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('count_go', s('D01') + 0.2, 0.3);
  CARDS.forEach(c => {
    TL.sfx('swoosh_in', c.t0 + 0.1, 0.28);
    TL.sfx('slam', c.tv, 0.34);
    TL.sfx(c.ok ? 'ding_hi' : 'buzz', c.tv + 0.1, c.ok ? 0.3 : 0.22);
  });
  TL.sfx('sparkle', s('C15'), 0.35);
  tRules.forEach(t => TL.sfx('tick2', t, 0.24));
  TL.sfx('shimmer', s('D06'), 0.34);
  TL.sfx('swell', s('C21'), 0.32);

  // ── 开场：12 题闪电战启动 ──
  function shotIntro() {
    const a = B.win(s('C01'), s('C02') - 0.1); if (a <= 0) return;
    ctag('2018–2025 高频判断 / 填空闪电战', DX, DY - 130, { px: 38, a: a * gin(s('C01') + 0.4), color: C.peri, font: F.serif });
    const g = a * gin(s('D01'));
    if (g > 0) {
      ctag('12 连击 · 30 秒一题！', DX, DY + 20, { px: lerp(92, 62, outCubic(Math.min(1, (B.t - s('D01')) / 0.45))), a: g, color: OK, font: F.serif });
      B.xcard('对 → 一句话证明 · 错 → 3 秒最小反例', DX, DY + 165, 620, 74, g, C.i, 28);
    }
  }

  // ── 闪电战题卡 ──
  function shotCards() {
    CARDS.forEach((c, idx) => {
      const a = B.win(c.t0, c.t1 - 0.12); if (a <= 0) return;
      const sl = outCubic(Math.min(1, Math.max(0, (B.t - c.t0) / 0.45)));
      const x = lerp(DX + 620, DX, sl);
      ctag(c.tag, x, DY - 335, { px: 30, a, color: C.peri, font: F.serif });

      // 题面卡
      B.card(x, DY - 210, 840, 142, a, C.inkMid);
      texAt(c.q, x, DY - 210, idx >= 4 ? 26 : 34, { alpha: a });

      // 判定印章 + 屏闪
      const st = gin(c.tv, 0.32);
      if (st > 0) {
        B.stamp(DX + 305, DY - 55, c.ok, st, a * st, c.stamp);
        B.flash(c.tv, 0.18, 0.28, c.ok ? OK : C.free);
      }

      // 反例 / 证明卡
      const gr = a * gin(c.tv + 0.4);
      if (gr > 0) {
        const col = c.ok ? OK : C.free;
        B.card(DX, DY + 110, 840, 146, gr, col);
        texAt(c.r, DX, DY + 110, idx >= 4 ? 25 : 30, { alpha: gr, reveal: rv(c.tv + 0.4, 1.5) });
        B.xcard(c.note, DX, DY + 255, 760, 66, gr, C.gpt, 24);
      }

      // Q6 复合管道小图（方向陷阱）
      if (idx === 5) {
        const gp = a * gin(s('D04'));
        if (gp > 0) {
          B.xcard('V', DX - 250, DY - 55, 76, 54, gp, C.i, 24);
          arrow(ctx, [DX - 205, DY - 55], [DX - 105, DY - 55], { color: OK, width: 5, head: 14, alpha: gp });
          ctag('T（必单）', DX - 155, DY - 85, { px: 20, a: gp, color: OK });
          B.xcard('W', DX - 60, DY - 55, 76, 54, gp, C.i, 24);
          arrow(ctx, [DX - 15, DY - 55], [DX + 85, DY - 55], { color: C.free, width: 5, head: 14, alpha: gp });
          ctag('S（可压扁）', DX + 35, DY - 85, { px: 20, a: gp, color: C.free });
          B.xcard('Z', DX + 130, DY - 55, 76, 54, gp, C.i, 24);
        }
      }
    });

    // 右上角 COMBO 连击计数器
    let curN = 0, lastTv = 0;
    for (const c of CARDS) if (B.t >= c.tv) { curN = c.cnt; lastTv = c.tv; }
    const aCombo = B.win(CARDS[0].tv, s('C15') - 0.2);
    B.combo(curN, DX + 470, DY - 335, lastTv, aCombo, '连击');
  }

  // ── 《期末考前十二条》两栏清单 + 120 分钟黄金配时条 ──
  const RULES = [
    '基下矩阵 A = B⁻¹[L(uⱼ)]',
    '多项式先译坐标 · Pₙ 维数 n',
    'S⊥ 横排求核 · GS 与 QR 验正',
    '最小二乘三条路 · 验残差正交',
    'λ 双验迹/det · φ(A) 直接代 λ',
    '实对称交叉 ÷ 2 · 重根先施密特',
    '含参赫尔维茨 · 配方验 det C ≠ 0',
    '等价秩 · 相似 λ · 合同 (p, q)',
    '期中看分块 · 解方程禁用列变换',
    '五大证明五把第一行破题钥匙',
    '速览极小反例库（−I₂/剪切块）',
    '120 分钟黄金配时 · 卡 5 分跳过',
  ];

  function shotTwelve() {
    const a = B.win(s('C15') - 0.1, s('C21') - 0.15); if (a <= 0) return;
    ctag('《期末考前十二条》· 全片套路卡总汇', DX, DY - 370, { px: 42, a: a * gin(s('C15')), color: C.peri, font: F.serif });
    B.burst(DX, DY - 370, s('C15') + 0.15, C.peri, { r1: 240, n: 20 });

    const gList = a * (1 - gin(s('G06') - 0.15) * 0.35);
    RULES.forEach((txt, k) => {
      const col = k < 6 ? 0 : 1, row = k % 6;
      const x = DX - 430 + col * 445, y = DY - 275 + row * 74;
      const g = gList * gin(tRules[k] - 0.25);
      if (g <= 0) return;
      const active = B.t >= tRules[k] - 0.1 && (k === 11 || B.t < tRules[k + 1]);
      B.card(x + 205, y, 425, 58, g * (active ? 0.96 : 0.72), active ? C.peri : OK);
      ctag(`${k + 1}.`, x + 18, y, { px: 24, a: g, color: active ? C.peri : OK, font: F.serif, align: 'left' });
      ctag(txt, x + 56, y, { px: 22, a: g, color: C.ink, align: 'left' });
      ctag('✓', x + 398, y, { px: 24, a: g * gin(tRules[k] + 0.5), color: OK });
    });

    // 第 12 条：120 分钟黄金配时进度条
    const gBar = a * gin(s('G06') - 0.1);
    if (gBar > 0) {
      const bx0 = DX - 410, by = DY + 225, bw = 820, bh = 58;
      const segs = [
        { frac: 30 / 120, col: C.i, label: '30m 选填闪电战' },
        { frac: 35 / 120, col: C.peri, label: '35m 线变/正交/最小二乘' },
        { frac: 35 / 120, col: OK, label: '35m 特征值/二次型' },
        { frac: 20 / 120, col: C.k, label: '20m 证明+验算' },
      ];
      let cx = bx0;
      const grow = smoother(prog(B.t, s('G06'), s('G06') + 2.2));
      ctx.save();
      segs.forEach(sg => {
        const sw = bw * sg.frac * grow;
        ctx.globalAlpha = gBar * 0.88;
        ctx.fillStyle = sg.col;
        ctx.fillRect(cx, by - bh / 2, Math.max(0, sw - 4), bh);
        if (sw > 80) {
          ctag(sg.label, cx + sw / 2, by, { px: 19, a: gBar, color: C.paperHi, font: F.sans });
        }
        cx += bw * sg.frac;
      });
      ctx.restore();
      ctag('120 分钟考场黄金配时 · 卡壳超 5 分钟立刻跳过保大局！', DX, by + 56, { px: 24, a: gBar, color: C.gpt, font: F.serif });
    }
  }

  // ── 收官胜利卡 ──
  function shotBye() {
    const a = B.win(s('C21') - 0.1, 1e9); if (a <= 0) return;
    ctag('期末速成版 · 全篇通关', DX, DY - 120, { px: 72, a: a * gin(s('C21')), color: C.peri, font: F.serif });
    B.card(DX, DY + 20, 760, 110, a * gin(s('C21') + 0.5), OK);
    ctag('从高斯消元到实对称二次型 · 同一张几何图景', DX, DY + 20, { px: 30, a: a * gin(s('C21') + 0.5), color: C.ink, font: F.serif });
    ctag('祝你期末旗开得胜，我们高分见！', DX, DY + 165, { px: 46, a: a * gin(cue('C21', '祝你期末')), color: OK, font: F.serif });
    B.burst(DX, DY + 165, cue('C21', '祝你期末'), OK, { r1: 300, n: 26 });
  }

  const SECS = [
    {
      t0: s('C02'), t1: s('C08') - 0.2, head: '闪电战 Q1–Q5',
      items: [
        ['Q1 det 非线性（反例 2I₂）', s('D02'), { color: C.free }],
        ['Q2 A ≁ A+I（比迹多 n）', s('G01'), { color: OK }],
        ['Q3 −I₂ 对称 det>0 不正定', s('D03'), { color: C.free }],
        ['Q4 xyᵀ 秩 1 · Q5 伴随与多项式', s('C06'), { color: C.i }],
      ],
    },
    {
      t0: s('C08') - 0.1, t1: s('C15') - 0.2, head: '闪电战 Q6–Q12',
      items: [
        ['Q6 ker(ST)={0} 只锁里层 T', s('G03'), { color: C.peri }],
        ['Q7 奇阶无 A²=−I₃ · Q8 恒相容', s('C10'), { color: OK }],
        ['Q9–11 正交集/相似向量/剪切块', s('C13'), { color: C.free }],
        ['Q12 A 与 Aᵀ 同特征值 · 迹 = −3', s('G04'), { color: OK }],
      ],
    },
    {
      t0: s('C15') - 0.1, t1: 1e9, head: '考前十二条',
      items: [
        ['12 张套路卡全景总汇', s('C15'), { color: C.peri }],
        ['极小反例库考前速览', s('G05'), { color: C.free }],
        ['120 分钟黄金配时收官', s('G06'), { color: OK }],
      ],
    },
  ];

  function draw(t) {
    B.frame(t, () => {
      shotIntro();
      shotCards();
      shotTwelve();
      shotBye();
      B.left(SECS);
    });
  }
  return { TL, draw };
}
