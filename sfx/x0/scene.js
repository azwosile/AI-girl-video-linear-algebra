// 特别篇 · 期末速成 x0：开场 + 11 卷 × 8 板块考点热力图 + 8 段路线图 + 四拍与 12 套路卡（100% Canvas 2D，零 WebGL）。
import { base, C, F, lerp, prog, smooth, smoother, outBack, DX, DY, OK, rgba } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_shock', 'ds_think', 'ds_ask', 'ds_proud', 'gpt_point', 'gpt_cross', 'gpt_explain'],
};

// 11 套独立历年期末正卷（docs/特别篇_期末题目索引与考点频率.md 真源）：2=大题/重点(✓)，1=小题(△)，0=未考(—)
const YEARS = ['15A', '15B', '18A', '18B', '19B', '20A', '21A', '22A', '23A', '24A', '25'];
const TOPICS = [
  '特征值与对角化',
  '线性变换与相似',
  '正交补 / GS / QR',
  '最小二乘与拟合',
  '实对称·二次型·正定',
  '期中延续 Ch1–3',
  '判断 / 填空综合',
  '理论证明压轴',
];
const HEAT = [
  [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], // 11/11
  [2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2], // 11/11
  [2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2], // 11/11
  [2, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2], // 10/11 (近9年9/9)
  [0, 0, 0, 0, 2, 1, 0, 1, 2, 2, 2], // 6/11 (近4年4/4)
  [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], // 11/11
  [0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2], // 9/11
  [2, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2], // 10/11
];
const FREQ = ['11/11', '11/11', '11/11', '10/11', '近4年4/4', '11/11', '9/11', '10/11'];

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '特别篇 · 期末速成',
    title: '期末速成 · 开场',
    hi: 4,
    en: 'FINAL CRASH COURSE',
    titleEnd: () => B.L('G01').s,
    pre: { C02: 0.3, C06: 0.3, C09: 0.3, C12: 0.3 },
    post: { C01: 0.3, G01: 0.35, C04: 0.35, G02: 0.35, C05: 0.35, G03: 0.35, C11: 0.35, G04: 0.3 },
  });
  const { L, cue, TL, ctx, gin, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('buzz', s('D01') + 0.3, 0.22);
  TL.sfx('ding_hi', cue('G01', '出现次数都是零'), 0.32);
  YEARS.forEach((_, j) => TL.sfx('click', s('C02') + 0.8 + j * 0.16, 0.18));
  TL.sfx('impact', cue('C03', '三大主角'), 0.3);
  TL.sfx('sting', cue('C04', '百分之百必考'), 0.3);
  TL.sfx('pluck', s('D02'), 0.26);
  TL.sfx('crack', s('G02'), 0.28);
  TL.sfx('pop', s('C05'), 0.26);
  TL.sfx('whoosh', s('C06'), 0.28);
  [0, 1, 2, 3].forEach(i => TL.sfx('click', s('C07') + 0.2 + i * 1.6, 0.22));
  [0, 1, 2, 3].forEach(i => TL.sfx('click', s('C08') + 0.2 + i * 1.6, 0.22));
  TL.sfx('bell_soft', s('G03'), 0.3);
  [0, 1, 2, 3].forEach(i => TL.sfx('pop', cue('C09', ['原题上屏', '一句话套路', '动画演示', '答案'][i]), 0.26));
  TL.sfx('pop', s('C10'), 0.26);
  TL.sfx('pluck', s('D03'), 0.26);
  TL.sfx('ding', s('C11'), 0.28);
  TL.sfx('shimmer', s('G04'), 0.32);
  TL.sfx('ding_hi', s('D04'), 0.3);
  TL.sfx('shimmer', L('C12').e + 0.15, 0.36);

  // ── Shot A：开场定心丸（SVD & Ch7 = 0/11）──
  function shotIntro() {
    const a = B.win(s('C01') - 0.2, s('C02') - 0.2); if (a <= 0) return;
    ctag('11 套历年期末正卷 + 3 套官方样卷', DX, DY - 240, { px: 32, a: a * gin(s('C01')), color: C.inkMid });
    B.card(DX, DY - 105, 760, 118, a * gin(s('C01') + 1.0), C.peri);
    ctag('80 分钟拿下全卷 85%+ 高频必考分', DX, DY - 105, { px: 36, a: a * gin(s('C01') + 1.0), color: C.peri, font: F.serif });

    const g0 = a * gin(s('G01'));
    if (g0 > 0) {
      B.card(DX, DY + 95, 760, 168, g0, OK);
      ctag('定心丸：实盘拆卷结果', DX, DY + 45, { px: 26, a: g0, color: OK, font: F.serif });
      texAt('zero_hit', DX, DY + 115, 38, { alpha: g0 * gin(cue('G01', '出现次数都是零')) });
    }
  }

  // ── Shot B：11 份期末正卷 × 8 大板块热力图 ──
  const GX = DX - 255, GY = DY - 255, CW = 52, RH = 56;
  const cx = j => GX + CW * (j + 0.5), cy = i => GY + RH * (i + 0.5);
  function shotHeat() {
    const a = B.win(s('C02') - 0.2, s('C06') - 0.2); if (a <= 0) return;
    const t0 = s('C02') + 0.8;
    ctag('2015–2025 共 11 份期末正卷考点热力图', DX, GY - 76, { px: 30, a, color: C.peri, font: F.serif });
    YEARS.forEach((yr, j) => ctag(yr, cx(j), GY - 22, { px: 19, a: a * gin(t0 + j * 0.16 - 0.2), color: C.inkMid }));
    TOPICS.forEach((tp, i) => ctag(tp, GX - 14, cy(i), { px: 21, a: a * gin(s('C02') + 0.2 + i * 0.06), color: C.ink, align: 'right' }));

    const hiTop3 = B.t >= cue('C03', '三大主角') && B.t < s('C04');
    const hiQuad = B.t >= s('C04') && B.t < s('D02');
    const hiMid = B.t >= s('G02') && B.t < s('C05');
    const hiTail = B.t >= s('C05');

    for (let i = 0; i < 8; i++) {
      const rowBoost = (hiTop3 && i <= 3) || (hiQuad && i === 4) || (hiMid && i === 5) || (hiTail && i >= 6);
      for (let j = 0; j < 11; j++) {
        const v = HEAT[i][j];
        const tc = t0 + j * 0.16 + i * 0.03;
        const g = a * gin(tc, 0.3); if (g <= 0) continue;
        const col = v === 2 ? (i <= 3 ? C.peri : i === 4 ? OK : C.i) : v === 1 ? C.j : C.ink;
        ctx.save();
        ctx.globalAlpha = g * (v === 2 ? (rowBoost ? 0.92 : 0.72) : v === 1 ? 0.45 : 0.09);
        ctx.fillStyle = col;
        ctx.fillRect(cx(j) - CW / 2 + 3, cy(i) - RH / 2 + 4, CW - 6, RH - 8);
        if (rowBoost && v > 0) {
          ctx.globalAlpha = g; ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
          ctx.strokeRect(cx(j) - CW / 2 + 3, cy(i) - RH / 2 + 4, CW - 6, RH - 8);
        }
        ctx.restore();
        if (v > 0) ctag(v === 2 ? '✓' : '△', cx(j), cy(i), { px: 20, a: g, color: C.paperHi, font: F.serif });
      }
      const fCol = i <= 3 ? C.peri : i === 4 ? OK : C.i;
      ctag(FREQ[i], GX + CW * 11 + 52, cy(i), { px: 20, a: a * gin(s('C03') - 0.1), color: rowBoost ? fCol : C.inkMid, font: F.serif });
    }

    // 底部权重公式与高光提示
    texAt('weight', DX, GY + RH * 8 + 56, 30, { alpha: a * gin(s('C03')) });
  }

  // ── Shot C：8 段实战路线图 + 同济四大缺口嵌入式标注 ──
  const ST = [
    ['x1', '线性变换'], ['x2', '正交与 QR'], ['x3', '最小二乘'], ['x4', '特征与高次幂'],
    ['x5', '二次型+配方法'], ['x6', '期中+等价形'], ['x7', '五大证明'], ['x8', '闪电战+12条'],
  ];
  const tk = k => (k < 4 ? s('C07') + 0.2 + k * 1.6 : s('C08') + 0.2 + (k - 4) * 1.6);
  const pos = k => { const row = k < 4 ? 0 : 1, c = row ? 7 - k : k; return [DX - 315 + c * 210, DY - 175 + row * 215]; };
  function shotRoad() {
    const a = B.win(s('C06') - 0.2, s('C09') - 0.2); if (a <= 0) return;
    ctag('期末速成 · 8 段实战路线图', DX, DY - 365, { px: 34, a, color: C.peri, font: F.serif });
    ctx.save(); ctx.globalAlpha = a * 0.45; ctx.strokeStyle = C.inkMid; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
    ctx.beginPath();
    for (let k = 0; k < 8; k++) { const [x, y] = pos(k); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke(); ctx.restore();

    ST.forEach(([id, nm], k) => {
      const [x, y] = pos(k), g = a * gin(tk(k)), lit = B.t >= tk(k);
      const col = (k === 4 || k === 5) && B.t >= s('G03') ? OK : C.peri;
      ctx.save(); ctx.globalAlpha = g;
      ctx.fillStyle = lit ? rgba(col, 0.24) : rgba(C.ink, 0.06);
      ctx.strokeStyle = lit ? col : C.inkMid; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
      ctag(id, x, y, { px: 30, a: g, color: col, font: F.serif });
      ctag(nm, x, y + 70, { px: 24, a: g, color: C.ink });
    });

    const gT = a * gin(s('G03'));
    if (gT > 0) {
      B.card(DX, DY + 240, 810, 96, gT, OK);
      ctag('同济/考研四大高频演练：配方法 · 合同 · 规范形 · 等价标准形（嵌于 x5 / x6）', DX, DY + 240, { px: 24, a: gT, color: OK, font: F.serif });
    }
  }

  // ── Shot D：四拍讲法 + 验算守则 + 12 张套路卡扇形展开 + 开打预告 ──
  function shotOutro() {
    const a = B.win(s('C09') - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(s('G04') - 0.2));
    if (g1 > 0) {
      const labs = ['原题上屏', '一句话套路', '动画演示', '答案·验算'], cols = [C.inkMid, C.peri, C.j, OK];
      labs.forEach((lb, i) => {
        const t0 = cue('C09', ['原题上屏', '一句话套路', '动画演示', '答案'][i]), g = g1 * gin(t0);
        const x = DX - 315 + i * 210;
        B.card(x, DY - 210, 185, 130, g, cols[i]);
        ctag(`${i + 1}`, x, DY - 245, { px: 34, a: g, color: cols[i], font: F.serif });
        ctag(lb, x, DY - 180, { px: 25, a: g, color: C.ink });
      });
      const gR = g1 * gin(s('C10'));
      if (gR > 0) {
        B.card(DX, DY - 30, 790, 92, gR, C.i);
        ctag('去重原则：正片已讲透原题只给回看卡，时间全留给新真题！', DX, DY - 30, { px: 26, a: gR, color: C.i, font: F.serif });
      }
      const gC = g1 * gin(s('C11'));
      if (gC > 0) {
        B.card(DX, DY + 135, 790, 165, gC, OK);
        ctag('考场 2 分钟便宜验算 + 证明踩分法', DX, DY + 85, { px: 28, a: gC, color: OK, font: F.serif });
        ctag('特征值验 tr & det  ·  最小二乘验 Aᵀr=0  ·  基下矩阵代回原向量', DX, DY + 140, { px: 23, a: gC, color: C.ink });
        ctag('证明题先写清定义式 → 第一步直接拿一半步骤分！', DX, DY + 188, { px: 23, a: gC, color: C.peri });
      }
    }

    // 12 张套路卡扇形展开
    const gFan = a * gin(s('G04') - 0.2) * (1 - gin(s('C12') - 0.2));
    if (gFan > 0) {
      const nums = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫'];
      const sp = smoother(prog(B.t, s('G04'), s('G04') + 1.4));
      for (let k = 0; k < 12; k++) {
        const th = lerp(0, (k - 5.5) * 0.115, sp);
        const col = [C.peri, C.i, OK, C.j][k % 4];
        ctx.save(); ctx.globalAlpha = gFan;
        ctx.translate(DX, DY + 250); ctx.rotate(th); ctx.translate(0, -295);
        B.card(0, 0, 120, 170, 1, col);
        ctag('套路卡', 0, -40, { px: 19, a: 1, color: C.inkMid });
        ctag(nums[k], 0, 18, { px: 48, a: 1, color: col, font: F.serif });
        ctx.restore();
      }
      ctag('全片 12 张期末套路卡 · 看到原题先暂停写 2 分钟！', DX, DY + 295, { px: 28, a: gFan, color: C.gpt, font: F.serif });
    }

    // 第一段出发
    const gGo = a * gin(s('C12') - 0.2);
    if (gGo > 0) {
      const k = outBack(Math.min(1, Math.max(0, (B.t - s('C12')) / 0.55)), 1.6);
      ctag('第一段 · 出发', DX, DY - 105, { px: 34, a: gGo, color: C.inkMid });
      ctag('线性变换与相似', DX, DY - 5, { px: 82 * Math.max(0.05, k), a: gGo, color: C.peri, font: F.serif });
    }
  }

  const SECS = [
    { t0: s('G01') - 0.2, t1: s('C02') - 0.2, head: '考纲边界', items: [['SVD / Ch7 出现 0 次', cue('G01', '出现次数都是零'), { color: OK }]] },
    { t0: s('C02') - 0.2, t1: s('C06') - 0.2, head: '11 卷热力图', items: [['三大主角占 ~70%', cue('C03', '三大主角'), { color: C.peri }], ['二次型/正定近 4 年全考', s('C04'), { color: OK }], ['Ch1–3 仍占 25–35%', s('G02'), { color: C.i }]] },
    { t0: s('C06') - 0.2, t1: s('C09') - 0.2, head: '8 段路线', items: [['x1–x4：线变/正交/拟合/特征', s('C07')], ['x5–x8：二次型/回炉/证明/闪电', s('C08')], ['嵌同济四大核心演练', s('G03'), { color: OK }]] },
    { t0: s('C09') - 0.2, t1: 1e9, head: '四拍与 12 卡', items: [['原题→套路→动画→验算', s('C09'), { color: C.peri }], ['正片已讲给回看卡', s('C10'), { color: C.i }], ['全片 12 张套路卡', s('G04'), { color: OK }]] },
  ];

  function draw(t) {
    B.frame(t, () => { shotIntro(); shotHeat(); shotRoad(); shotOutro(); B.left(SECS); });
  }
  return { TL, draw };
}
