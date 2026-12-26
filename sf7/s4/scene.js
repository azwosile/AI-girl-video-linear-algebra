// 期末分专题精讲 7 · 第 4 段 s4：2025 最新卷 120 分钟整卷实战导航（100% 纯 Canvas 2D，含四波 30 分钟进度条与 8 分钟止损线可视化，零左栏叠字）。
import { base, C, F, lerp, prog, smoother, rgba, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_confused', 'ds_shock', 'ds_proud',
    'gpt_point', 'gpt_explain', 'gpt_cross',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 7 · 判断填空与整卷导航',
    title: '7.4 2025 卷 120 分钟导航',
    hi: 4,
    en: '120-MIN EXAM STRATEGY & STOP-LOSS',
    titleEnd: () => B.L('C03').s,
    titlePx: 68,
    lead: 1.8,
    pre: { C03: 0.25, C06: 0.25, C11: 0.25, C15: 0.25, C17: 0.25 },
    post: { C02: 0.25, G01: 0.25, C10: 0.25, G03: 0.25, G04: 0.25, D03: 0.25 },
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
    c1: s('C01'), d1: s('D01'), c2: s('C02'), c2w: cue('C02', '四波攻势'),
    c3: s('C03'), c3p: cue('C03', '先稳拿四十分压舱'),
    c4: s('C04'), c5: s('C05'), g1: s('G01'), g1j: cue('G01', '必须给出理由'),
    c6: s('C06'), c6p: cue('C06', '再进账三十三分'),
    c7: s('C07'), c8: s('C08'), c8ok: cue('C08', '九分直接落袋'),
    c9: s('C09'), g2: s('G02'), g2c: cue('G02', '免费验算闭环'),
    c10: s('C10'), c10ok: cue('C10', '一秒验真'),
    c11: s('C11'), c11p: cue('C11', '攥稳七十三分'),
    d2: s('D02'), c12: s('C12'), c12b: cue('C12', '缩水成二阶'),
    c13: s('C13'), c14: s('C14'), g3: s('G03'), g3a: cue('G03', '一一对齐'),
    c15: s('C15'), c15t: cue('C15', '留足十五到二十分钟'),
    c16: s('C16'), g4: s('G04'), g4iff: cue('G04', '双向充要条件'),
    c17: s('C17'), c17stop: cue('C17', '卡壳超八分钟立刻跳题'),
    d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('pop', T.c2w, 0.28);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('ding_hi', T.c3p, 0.3);
  TL.sfx('bell_soft', T.g1j, 0.28);
  TL.sfx('swoosh_in', T.c6, 0.32);
  TL.sfx('ding', T.c8ok, 0.28);
  TL.sfx('sparkle', T.g2c, 0.3);
  TL.sfx('ding_hi', T.c10ok, 0.32);
  TL.sfx('swoosh_in', T.c11, 0.32);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('warp', T.c12b, 0.3);
  TL.sfx('ding_hi', T.g3a, 0.32);
  TL.sfx('swoosh_in', T.c15, 0.32);
  TL.sfx('buzz', T.g4iff, 0.3);
  TL.sfx('sting', T.c17stop, 0.34);
  TL.sfx('sparkle', T.d3, 0.34);

  // 辅助：120 分钟四波 30 分钟实时战术进度条（含累计得分与 8 分钟止损警示）
  function drawTimelineBar(activeWave, scoreText, a, { y = DY - 245, showStopLoss = false } = {}) {
    if (a <= 0) return;
    const x0 = DX - 395, totalW = 790, segW = totalW / 4, h = 64;
    const waves = [
      { tag: '0–30m', title: 'Q1+Q2', pts: '+40分', col: C.peri },
      { tag: '30–60m', title: 'Q5+Q4+Q6', pts: '+33分', col: C.i },
      { tag: '60–90m', title: 'Q3 分块', pts: '+17分', col: C.gpt },
      { tag: '90–120m', title: 'Q7+20m验算', pts: '+10分', col: OK },
    ];
    ctx.save();
    ctx.globalAlpha = a;
    waves.forEach((w, i) => {
      const rx = x0 + i * segW;
      const done = i < activeWave;
      const cur = i === activeWave;
      ctx.fillStyle = cur ? rgba(w.col, 0.28) : (done ? rgba(OK, 0.16) : rgba(C.paperHi, 0.85));
      ctx.strokeStyle = cur ? w.col : (done ? OK : C.inkMid);
      ctx.lineWidth = cur ? 4 : 2;
      ctx.fillRect(rx + 2, y - h / 2, segW - 4, h);
      ctx.strokeRect(rx + 2, y - h / 2, segW - 4, h);
      ctag(`${w.tag} · ${w.pts}`, rx + segW / 2, y - 13, { px: 17, a: cur || done ? a : a * 0.6, color: cur ? w.col : C.inkMid, font: F.serif });
      ctag(w.title, rx + segW / 2, y + 14, { px: 20, a: cur || done ? a : a * 0.6, color: C.ink, font: F.serif });
    });
    // 累计得分徽标
    if (scoreText) {
      ctag(scoreText, DX, y + h / 2 + 22, { px: 21, a, color: OK, font: F.serif });
    }
    // 8 分钟止损红标
    if (showStopLoss) {
      const stopX = x0 + totalW * (8 / 120);
      ctx.strokeStyle = C.free;
      ctx.lineWidth = 4;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(stopX, y - h / 2 - 12);
      ctx.lineTo(stopX, y + h / 2 + 12);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  // Shot 1: 开场四波 30 分钟全景节奏
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    B.qhead('2025 最新整卷 120 分钟：绝不按题号傻冲，打四波高性价比攻势！', a, C.peri);
    drawTimelineBar(B.t >= T.c2w ? 0 : -1, '目标：90 分钟拿齐 100 分，富裕 20 分钟全卷验算！', a * gin(T.c1 + 0.3), { y: DY - 120, showStopLoss: true });
    B.xcard('血泪教训：在 4 阶求逆死磕 25 分钟 → 后面送分大题没看完就收卷！', DX, DY + 35, 800, 82, a * gin(T.d1), C.free, 22);
    B.xcard('第一铁律：发卷先花 2 分钟通扫全卷，按性价比从高到低收割！', DX, DY + 150, 800, 82, a * gin(T.c2), OK, 22);
  }

  // Shot 2: 第一波 0–30 min (Q1 30分 + Q2 10分 = 40分)
  function shotWave1() {
    const a = B.win(T.c3 - 0.1, T.c6 - 0.15); if (a <= 0) return;
    B.qhead('第一波 (0–30 min)：稳收 Q1 填空 30 分 + Q2 判断 10 分！', a, C.peri);
    drawTimelineBar(0, '当前累计入袋：40 / 100 分', a, { y: DY - 235 });
    B.card(DX, DY - 85, 810, 92, a * gin(T.c4), C.i);
    texAt('w1_q1', DX, DY - 85, 22, { alpha: a * gin(T.c4), reveal: rv(T.c4, 1.8) });
    B.xcard('Q1(5)–(7) 秒写：k=−2 · S⊥=Span{(−1,4,2)ᵀ} · 2x+3y+4z = 13', DX, DY + 45, 800, 74, a * gin(T.c5), OK, 21);
    B.xcard('⚠ Q2 踩分红线：必须写 justify 理由（代 0, π/2 与 x₃=4x₁−2x₂），光写 T/F 扣一半！', DX, DY + 165, 810, 84, a * gin(T.g1), C.free, 20);
  }

  // Shot 3: 第二波 30–60 min (跳 Q3 先扫 Q5 + Q4 + Q6 = +33分 → 73分)
  function shotWave2() {
    const a = B.win(T.c6 - 0.1, T.c11 - 0.15); if (a <= 0) return;
    B.qhead('第二波 (30–60 min)：跳过四阶 Q3，横扫 Q5(9)+Q4(12)+Q6(12)！', a, C.i);
    drawTimelineBar(1, '当前累计入袋：40 + 33 = 73 / 100 分', a, { y: DY - 235 });

    const gQ5 = a * B.win(T.c7, T.c9 - 0.1);
    if (gQ5 > 0) {
      B.card(DX, DY - 55, 810, 125, gQ5, OK);
      texAt('w2_q5', DX, DY - 55, 24, { alpha: gQ5, reveal: rv(T.c7, 1.8) });
      B.xcard('5 分钟速拿 Q5 (9 分) + 10 秒验残差 Aᵀr = 0 直接落袋 ✓', DX, DY + 100, 790, 78, gQ5 * gin(T.c8ok), OK, 22);
    }

    const gQ46 = a * gin(T.c9 - 0.1);
    if (gQ46 > 0) {
      B.card(DX, DY - 65, 810, 128, gQ46, C.peri);
      texAt('w2_q46', DX, DY - 65, 22, { alpha: gQ46, reveal: rv(T.c9, 1.8) });
      B.xcard('Q4 自检闭环：V A (3,2)ᵀ = (0,17)ᵀ = L(v₃) 严丝合缝 ✓', DX, DY + 65, 800, 72, gQ46 * gin(T.g2c), C.gpt, 21);
      B.xcard('Q6 守住铁律：英文卷 P₄ 为 4 维，ker(L)=Span{1}, L(S)=P₃, 3+1=4 ✓', DX, DY + 165, 800, 72, gQ46 * gin(T.c10), OK, 21);
    }
  }

  // Shot 4: 第三波 60–90 min (回头分块降维拿 Q3 17分 → 90分)
  function shotWave3() {
    const a = B.win(T.c11 - 0.1, T.c15 - 0.15); if (a <= 0) return;
    B.qhead('第三波 (60–90 min)：手握 73 分轻松回头，分块降维秒杀 Q3 (17 分)！', a, C.gpt);
    drawTimelineBar(2, '当前累计入袋：73 + 17 = 90 / 100 分', a, { y: DY - 235 });
    B.card(DX, DY - 75, 810, 130, a * gin(T.c12), C.i);
    texAt('w3_q3a', DX, DY - 75, 19, { alpha: a * gin(T.c12), reveal: rv(T.c12b, 2.0) });
    const gQ3b = a * gin(T.c14);
    if (gQ3b > 0) {
      B.card(DX, DY + 85, 810, 128, gQ3b, OK);
      texAt('w3_q3b', DX, DY + 85, 23, { alpha: gQ3b, reveal: rv(T.c14, 1.8) });
      B.xcard('踩分点：写清 x = Qu 且 Q 的列顺序与 D = diag(1,1,4,2) 严格对齐 ✓', DX, DY + 215, 800, 68, gQ3b * gin(T.g3a), C.gpt, 21);
    }
  }

  // Shot 5: 第四波 90–120 min (Q7 证明 10分 + 20m 四大廉价验算 + 8m 止损线)
  function shotWave4() {
    const a = B.win(T.c15 - 0.1, 1e9); if (a <= 0) return;
    B.qhead('第四波 (90–120 min)：10 分压轴证明 + 20 分钟四大廉价验算！', a, OK);
    drawTimelineBar(3, '累计：100 / 100 分 + 20 分钟全卷验算闭环！', a, { y: DY - 235, showStopLoss: B.t >= T.c17 });

    const gPf = a * B.win(T.c15, T.c17 - 0.1);
    if (gPf > 0) {
      B.card(DX, DY - 65, 810, 98, gPf * gin(T.c16), OK);
      texAt('w4_q7', DX, DY - 65, 21, { alpha: gPf * gin(T.c16), reveal: rv(T.c16, 1.8) });
      B.xcard('Q7(2) 踩分红线：英文写 if and only if，必须分“必要性”与“充分性”两段写！', DX, DY + 75, 810, 84, gPf * gin(T.g4iff), C.free, 21);
    }

    const gChk = a * gin(T.c17 - 0.1);
    if (gChk > 0) {
      [
        '① 方程解回代原式  ·  ② 矩阵逆乘回得 I',
        '③ 最小二乘验 Aᵀr = 0  ·  ④ 正交阵验 QᵀQ = I 与 tr/det',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 75 + i * 86, 800, 68, gChk * gin(T.c17 + i * 0.7), OK, 22);
      });
      B.xcard('🚨 考场生死止损线：单题卡壳超 8 分钟，立刻标记跳题！', DX, DY + 115, 800, 82, gChk * gin(T.c17stop), C.free, 24);
      ctag('终章 7.5：三张统帅总表 +《考前避坑十二条》大收官 →', DX, DY + 230, { px: 27, a: gChk * gin(T.d3), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotWave1(); shotWave2(); shotWave3(); shotWave4(); });
  }
  return { TL, draw };
}
