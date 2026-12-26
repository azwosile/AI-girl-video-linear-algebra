// 期末分专题精讲 5 · 第 2 段 s2：正定二次型与含参正定判定（100% 纯 Canvas 2D，零左栏叠字，零版权扫描图依赖）。
import { base, C, F, lerp, prog, smoother, rgba, DX, DY, OK } from '../../sfx/common.js';

export const assets = {
  chars: [
    'claude_smile', 'claude_explain', 'claude_point',
    'ds_ask', 'ds_confused', 'ds_proud',
    'gpt_explain', 'gpt_point',
  ],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '期末专题 5 · 实对称、二次型与正定',
    title: '5.2 正定与含参范围',
    hi: 4,
    en: 'POSITIVE DEFINITE & PARAMETERS',
    titleEnd: () => B.L('C03').s,
    titlePx: 72,
    lead: 1.8,
    pre: { C03: 0.25, G01: 0.25, C07: 0.25, C11: 0.25, C12: 0.25 },
    post: { C02: 0.25, C06: 0.25, G01: 0.25, G03: 0.25, D03: 0.25 },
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
    c1: s('C01'), d1: s('D01'), c2: s('C02'), c2gate: cue('C02', '免费门槛'),
    c3: s('C03'), c4: s('C04'), c4row: cue('C04', '一模一样'), c4d2: cue('C04', '二阶顺序主子式'),
    c5: s('C05'), c5tr: cue('C05', '相加等于七'), c6: s('C06'), c6no: cue('C06', '不是正定'),
    g1: s('G01'),
    c7: s('C07'), d2: s('D02'), g2: s('G02'), g2h: cue('G02', '连立一阶'),
    c8: s('C08'), c9: s('C09'), c10: s('C10'), c10ans: cue('C10', '最终答案'),
    g3: s('G03'),
    c11: s('C11'), c11bad: cue('C11', '半正定'),
    c12: s('C12'), d3: s('D03'),
  };

  TL.sfx('swoosh_in', 0.3, 0.42);
  TL.sfx('pluck', T.d1, 0.25);
  TL.sfx('ding', T.c2gate, 0.28);
  TL.sfx('swoosh_in', T.c3, 0.32);
  TL.sfx('pop', T.c4row, 0.28);
  TL.sfx('ding_hi', T.c5tr, 0.3);
  TL.sfx('slam', T.c6no, 0.34);
  TL.sfx('swoosh_soft', T.g1, 0.28);
  TL.sfx('swoosh_in', T.c7, 0.32);
  TL.sfx('pluck', T.d2, 0.25);
  TL.sfx('pop', T.g2h, 0.28);
  TL.sfx('ding', T.c8 + 0.8, 0.28);
  TL.sfx('ding_hi', T.c10ans, 0.34);
  TL.sfx('bell_soft', T.g3, 0.28);
  TL.sfx('buzz', T.c11bad, 0.32);
  TL.sfx('shimmer', T.c12, 0.32);
  TL.sfx('ding_hi', T.d3, 0.3);

  function drawBowl(cx, cy, a) {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(cx, cy);
    // 透视等高椭圆模拟能量大碗
    for (let k = 1; k <= 4; k++) {
      const rx = 55 * k, ry = 22 * k;
      const yy = 90 - k * 34;
      ctx.strokeStyle = rgba(OK, 0.25 + k * 0.16);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, yy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // 两侧抛物碗壁
    ctx.strokeStyle = C.peri;
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = -20; i <= 20; i++) {
      const xx = i * 11, yy = 90 - (xx * xx) * 0.0042;
      if (i === -20) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    B.dot(0, 90, 8, OK, a);
    ctag('最低点在原点 (z = 0)，其余全 > 0', 0, 128, { px: 22, a, color: OK, font: F.serif });
    ctx.restore();
  }

  // Shot 1: 能量大碗与正定等价判据
  function shotIntro() {
    const a = B.win(T.c1, T.c3 - 0.15); if (a <= 0) return;
    drawBowl(DX, DY - 135, a * gin(T.c1 + 0.3));
    B.card(DX, DY + 35, 790, 82, a * gin(T.c1 + 0.5), C.peri);
    texAt('pd_def', DX, DY + 35, 25, { alpha: a * gin(T.c1 + 0.5) });
    [
      '考场首选：赫尔维茨 Δₖ > 0',
      '消元速算：纯倍加主元 > 0',
      '免费门槛：aᵢᵢ > 0 且 det A > 0',
    ].forEach((t, i) => {
      B.xcard(t, DX - 265 + i * 265, DY + 195, 248, 86, a * gin(T.c2 + i * 0.55), i === 0 ? OK : C.i, 21);
    });
  }

  // Shot 2: 2024A Q4(1)
  function shot2024() {
    const a = B.win(T.c3 - 0.1, T.g1 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.c4 - 0.2, T.c4 + 0.6));
    B.examCard('2024A 期末 · Q4(1) · 24 分前半', '特征值与正定双路径判定', [
      'A = [[1, 1, −3], [1, 1, −3], [−3, −3, 5]]',
      '!求 A 的全部特征值，并判断 A 是否正定。',
    ], a, { dock, ySide: 280 });

    const g1 = a * gin(T.c4);
    if (g1 > 0) {
      B.qhead('2024A Q4(1) · 扫前两行秒判奇异，再算全套特征值！', g1, C.peri);
      B.card(DX, DY - 175, 420, 195, g1, C.i);
      // 行 1 与 行 2 相同高亮框
      const hr = gin(T.c4row);
      if (hr > 0) {
        ctx.save();
        ctx.globalAlpha = hr * g1 * 0.22;
        ctx.fillStyle = C.free;
        ctx.fillRect(DX - 180, DY - 248, 360, 92);
        ctx.restore();
      }
      B.mat(DX, DY - 175, [[1, 1, -3], [1, 1, -3], [-3, -3, 5]], { px: 34, a: g1 });
      ctag('前两行完全相同 ⇒ Δ₂ = 0 且 λ₁ = 0！', DX, DY - 35, {
        px: 26, a: g1 * gin(T.c4d2), color: C.free, font: F.serif,
      });

      const g2 = g1 * gin(T.c5);
      if (g2 > 0) {
        B.card(DX, DY + 70, 790, 96, g2, C.peri);
        texAt('char24', DX, DY + 70, 24, { alpha: g2, reveal: rv(T.c5, 1.8) });
        ctag('验迹：0 + 8 + (−1) = 7 = 1 + 1 + 5 ✓', DX, DY + 150, {
          px: 24, a: g2 * gin(T.c5tr), color: OK, font: F.serif,
        });
      }
      const gn = g1 * gin(T.c6no);
      if (gn > 0) {
        B.stamp(DX + 280, DY + 235, false, gin(T.c6no, 0.35), gn, '✗ 不正定');
        B.xcard('存在 λ₃ = −1 < 0 且 λ₁ = 0', DX - 105, DY + 235, 500, 70, gn, C.free, 24);
      }
    }
  }

  // Shot 3: 2023A Q5 回看卡
  function shotRecap() {
    const a = B.win(T.g1 - 0.1, T.c7 - 0.15); if (a <= 0) return;
    B.recapCard('2023A · Q5 · 12 分', '第 6 集 s6_7', [
      'A = [[4, 2, −2], [2, 10, 2], [−2, 2, 5]]（Leon 6.7 例 1 原阵）',
      '顺序主子式 Δ₁ = 4, Δ₂ = 36, Δ₃ = 108 全 > 0 ⇒ 正定',
      '无理数特征值免算，三行直接拿满 12 分！',
    ], a);
  }

  // Shot 4: 2022A Q1(6) 含参正定 + s6_7 姊妹题
  function shot2022() {
    const a = B.win(T.c7 - 0.1, T.c11 - 0.15); if (a <= 0) return;
    const dock = smoother(prog(B.t, T.g2 - 0.2, T.g2 + 0.6));
    B.examCard('2022A · Q1(6) · 填空压轴', '含参正定：赫尔维茨顺序主子式', [
      'f = x₁² + 4x₂² + 4x₃² + 2tx₁x₂ − 2x₁x₃ + 4x₂x₃',
      '!正定，求参数 t 的取值范围。',
    ], a, { dock, ySide: 280 });

    const gs = a * gin(T.g2);
    if (gs > 0) {
      B.qhead('含参绝不求特征值：连立 Δ₁ > 0, Δ₂ > 0, Δ₃ > 0 求交集！', gs, C.peri);
      B.card(DX, DY - 245, 380, 145, gs, C.i);
      texAt('a22', DX, DY - 245, 25, { alpha: gs });
      B.card(DX, DY - 100, 810, 74, gs * gin(T.c8), C.peri);
      texAt('hur22', DX, DY - 100, 21, { alpha: gs * gin(T.c8), reveal: rv(T.c8, 2.2) });

      // 数轴与参数滑块
      const axY = DY + 35, x0 = DX - 310, x1 = DX + 310;
      const mapT = v => lerp(x0, x1, (v + 3) / 6);
      const ga = gs * gin(T.c9);
      if (ga > 0) {
        B.line2([x0, axY], [x1, axY], C.inkMid, ga, 4);
        [-2, 0, 1, 2].forEach(v => {
          const px = mapT(v);
          B.line2([px, axY - 10], [px, axY + 10], C.ink, ga, 3);
          ctag(String(v), px, axY + 28, { px: 22, a: ga, color: C.ink });
        });
      }
      const gInt = gs * gin(T.c10ans);
      if (gInt > 0) {
        B.line2([mapT(-2), axY], [mapT(1), axY], OK, gInt, 10);
        ctx.save(); ctx.globalAlpha = gInt; ctx.fillStyle = C.paperHi; ctx.strokeStyle = OK; ctx.lineWidth = 4;
        for (const v of [-2, 1]) { ctx.beginPath(); ctx.arc(mapT(v), axY, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
        ctx.restore();
        const tv = lerp(-1.6, 0.8, 0.5 + 0.5 * Math.sin(B.t * 1.4));
        B.dot(mapT(tv), axY, 10, C.peri, gInt);
        const d3v = -4 * (tv + 2) * (tv - 1);
        ctag(`中点 t = ${tv.toFixed(1)} ⇒ Δ₃ = ${d3v.toFixed(1)} > 0 · 端点 −2, 1 均归零 ✓`, DX, axY - 36, {
          px: 22, a: gInt, color: OK, font: F.serif,
        });
        B.answer('ans22', DX, DY + 140, 34, gInt, { w: 460, h: 72, col: OK });
      }
      const gSis = gs * gin(T.g3);
      if (gSis > 0) {
        B.card(DX, DY + 245, 810, 74, gSis, C.gpt);
        texAt('sis_s67', DX, DY + 245, 22, { alpha: gSis });
      }
    }
  }

  // Shot 5: 半正定致命反例 + 套路卡
  function shotTrapOutro() {
    const a = B.win(T.c11 - 0.1, 1e9); if (a <= 0) return;
    const gTrap = a * (1 - gin(T.c12 - 0.15));
    if (gTrap > 0) {
      B.qhead('致命大坑：半正定不能只看“顺序主子式 ≥ 0”！', gTrap, C.free);
      B.card(DX, DY - 65, 800, 140, gTrap, C.free);
      texAt('semi_bad', DX, DY - 65, 26, { alpha: gTrap, reveal: rv(T.c11bad, 1.4) });
      B.stamp(DX, DY + 100, false, gin(T.c11bad, 0.35), gTrap, '✗ 非半正定');
      B.xcard('正解：半正定看“所有主子式 ≥ 0”或“特征值全 ≥ 0”！', DX, DY + 225, 780, 78, gTrap * gin(T.c11 + 5.0), OK, 24);
    }

    const gEnd = a * gin(T.c12 - 0.15);
    if (gEnd > 0) {
      B.qhead('5.2 正定与含参范围 · 考场套路卡', gEnd, C.peri);
      [
        '① 先扫主对角元 aᵢᵢ > 0 与 det A > 0（必要门槛秒杀）',
        '② 含参正定一律用赫尔维茨 Δ₁, …, Δₙ > 0 连立求交集 + 验端点',
        '③ 半正定禁止只用顺序主子式 ≥ 0，必须查特征值或全主子式',
      ].forEach((tx, i) => {
        B.xcard(tx, DX, DY - 135 + i * 105, 800, 78, gEnd * gin(T.c12 + i * 0.6), i === 1 ? OK : C.peri, 23);
      });
      ctag('下一段 5.3：LDLᵀ 与乔列斯基分解一鱼四吃 →', DX, DY + 235, { px: 29, a: gEnd * gin(T.d3), color: C.ds, font: F.serif });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotIntro(); shot2024(); shotRecap(); shot2022(); shotTrapOutro(); });
  }
  return { TL, draw };
}
