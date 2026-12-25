// 第 8 章 8.6 直接法 vs 迭代法与工程视野（Leon 9th Online §8.1 总结 [待核对 Leon Online Ch8/Ch9 原书]）。
// 分镜：大肥鱼问迭代法是否全面碾压 → 五维雷达图总览（LU / Cholesky / Jacobi / GS / SOR）→ 第一回合：稠密 vs 百万阶稀疏（sparseGrid 填满 vs 保零 + 内存算力柱）
//       → 第二回合：多右端项 LU 反杀 → 第三回合：迭代天然自纠错（扰动 0.1 经 3 步压回 <0.003）vs 条件数制约 + GPU 并行与红黑染色
//       → 现代视野：Krylov 与共轭梯度法 CG（正定椭圆碗面：普通梯度下降之字碰壁 vs CG 2 步直插 (1,1)）+ 预处理/GMRES → 同济选型口诀与小结。
import { base, C, F, lerp, prog, smooth, smoother, outCubic, DX, DY, OK, Plane, arrow } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_confused', 'ds_think', 'ds_happy', 'gpt_explain', 'gpt_point'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '第八章 · 迭代法',
    title: '8.6 直接法 vs 迭代法',
    hi: 3,
    en: 'DIRECT VS ITERATIVE · ENGINEERING',
    titleEnd: () => B.L('C02').s,
    titlePx: 88,
    pre: { C01: 0.3, C02: 0.4, C04: 0.4, C07: 0.5, D02: 0.4, C09: 0.3, C12: 0.4, C13: 0.4, C14: 0.5, C16: 0.4, G01: 0.5, C20: 0.5 },
    post: { D01: 0.3, C03: 0.5, C05: 0.6, C06: 0.6, C08: 0.6, C10: 0.5, C11: 0.6, C12: 0.6, C13: 0.5, C15: 0.5, C17: 0.5, C18: 0.7, C19: 0.5, G02: 0.5, C20: 0.5 },
    tail: 0.8,
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;

  const T = {
    d1: L('D01').s,
    o: L('C01').s,
    o2: cue('C01', '同一张雷达图'),
    r1: L('C02').s,
    r1b: cue('C02', '三分之一n的立方'),
    ch: L('C03').s,
    ch2: cue('C03', '六分之一n的立方'),
    sp: L('C04').s,
    sp2: cue('C04', '五万个非零元'),
    sp3: L('C05').s,
    sp4: cue('C05', '快了三万多倍'),
    sp5: L('C06').s,
    sp6: cue('C06', '八个T B'),
    r2: L('C07').s,
    r2b: cue('C07', '瞬间反杀'),
    r2c: L('C08').s,
    r2d: cue('C08', '将近两百倍'),
    d2: L('D02').s,
    r3: L('C09').s,
    r3b: cue('C09', '自纠错'),
    r3c: L('C10').s,
    r3d: cue('C10', '略微不同的初值'),
    r3e: L('C11').s,
    r3f: cue('C11', '零点零零三'),
    cd: L('C12').s,
    cd2: cue('C12', '牢牢卡住'),
    hw: L('C13').s,
    hw2: cue('C13', '红黑染色排序'),
    kr: L('C14').s,
    kr2: L('C15').s,
    kr3: cue('C15', '共轭梯度法'),
    bw: L('C16').s,
    bw2: cue('C16', '最低点'),
    cg: L('C17').s,
    cg2: cue('C17', '彼此A共轭'),
    cg3: L('C18').s,
    cg4: cue('C18', '精确命中'),
    pr: L('C19').s,
    pr2: cue('C19', '广义极小残差法'),
    d3: L('D03').s,
    g1: L('G01').s,
    g2: L('G02').s,
    g2b: cue('G02', '大型稀疏'),
    g2c: cue('G02', '先看对称正定'),
    sum: L('C20').s,
    end: L('C21').s,
  };

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pluck', T.d1, 0.28);
  TL.sfx('pop', T.o2, 0.28);
  TL.sfx('pop', T.r1b, 0.26);
  TL.sfx('ding', T.ch2, 0.28);
  TL.sfx('whoosh', T.sp, 0.28);
  TL.sfx('ding_hi', T.sp4, 0.32);
  TL.sfx('impact', T.sp6, 0.3);
  TL.sfx('sting', T.r2b, 0.3);
  TL.sfx('ding', T.r2d, 0.28);
  TL.sfx('pluck', T.d2, 0.28);
  TL.sfx('sparkle', T.r3b, 0.3);
  TL.sfx('ding', T.r3f, 0.3);
  TL.sfx('buzz', T.cd2, 0.22);
  TL.sfx('pop', T.hw2, 0.28);
  TL.sfx('sting', T.kr3, 0.32);
  TL.sfx('pop', T.bw2, 0.28);
  TL.sfx('warp', T.cg2, 0.3);
  TL.sfx('ding_hi', T.cg4, 0.35);
  TL.sfx('pop', T.pr2, 0.28);
  TL.sfx('pluck', T.d3, 0.28);
  TL.sfx('bell_soft', T.g1, 0.3);
  TL.sfx('pop', T.g2b, 0.28);
  TL.sfx('shimmer', T.sum, 0.34);
  TL.sfx('shimmer', L('C21').e + 0.2, 0.38);

  // 五维雷达图助手（纯 Canvas 绘制，用于总览 LU / Cholesky / 迭代）
  function drawRadar(cx, cy, r, a, series) {
    if (a <= 0) return;
    const axes = ['大稀疏速度', '省内存', '多右端复利', '抗旧舍入', '易并行'];
    const n = axes.length;
    ctx.save(); ctx.globalAlpha = a;
    for (let ring = 1; ring <= 4; ring++) {
      const rr = r * ring / 4;
      ctx.strokeStyle = C.inkMid; ctx.globalAlpha = a * (ring === 4 ? 0.42 : 0.18); ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const th = -Math.PI / 2 + i * 2 * Math.PI / n;
        const x = cx + rr * Math.cos(th), y = cy + rr * Math.sin(th);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.closePath(); ctx.stroke();
    }
    for (let i = 0; i < n; i++) {
      const th = -Math.PI / 2 + i * 2 * Math.PI / n;
      B.line2([cx, cy], [cx + r * Math.cos(th), cy + r * Math.sin(th)], C.inkMid, a * 0.32, 1.5);
      ctag(axes[i], cx + (r + 52) * Math.cos(th), cy + (r + 36) * Math.sin(th), { px: 22, a, color: C.ink });
    }
    for (const s of series) {
      if (s.a <= 0) continue;
      ctx.save();
      ctx.beginPath();
      s.vals.forEach((v, i) => {
        const th = -Math.PI / 2 + i * 2 * Math.PI / n;
        const x = cx + r * v * Math.cos(th), y = cy + r * v * Math.sin(th);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.closePath();
      ctx.globalAlpha = a * s.a * 0.22; ctx.fillStyle = s.col; ctx.fill();
      ctx.globalAlpha = a * s.a; ctx.strokeStyle = s.col; ctx.lineWidth = 4; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // ── A：雷达总览 + 第一回合（稠密 LU/Cholesky vs 大稀疏） ──
  function shotA() {
    const a = B.win(T.d1 - 0.2, T.r2 - 0.3); if (a <= 0) return;
    // 子镜 A1：雷达图与稠密直接法（d1 → sp）
    const g1 = a * (1 - gin(T.sp - 0.2));
    if (g1 > 0) {
      ctag('直接法 vs 迭代法 · 能力雷达图', DX, DY - 395, { px: 34, a: g1 * gin(T.o), color: C.peri, font: F.serif });
      drawRadar(DX, DY - 60, 210, g1 * gin(T.o2 - 0.2), [
        { vals: [0.22, 0.25, 0.96, 0.55, 0.45], col: C.i, a: gin(T.r1 - 0.4) },
        { vals: [0.35, 0.42, 0.98, 0.72, 0.52], col: OK, a: gin(T.ch) },
        { vals: [0.96, 0.95, 0.25, 0.95, 0.85], col: C.peri, a: gin(T.o2) },
      ]);
      ctag('■ LU 直接法　　■ Cholesky (SPD)　　■ 迭代法', DX, DY + 215, { px: 24, a: g1 * gin(T.r1), color: C.inkMid });
      B.card(DX, DY + 295, 760, 82, g1 * gin(T.r1b), C.peri);
      texAt('lu', DX, DY + 295, 32, { alpha: g1 * gin(T.r1b) });
    }
    // 子镜 A2：大型稀疏逆转（sparseGrid 填满 vs 保零 + 算力内存对比）
    const g2 = a * gin(T.sp - 0.2);
    if (g2 > 0) {
      ctag('第一回合：大型稀疏系统，迭代法瞬间逆转', DX, DY - 395, { px: 32, a: g2, color: C.peri, font: F.serif });
      const fill = smoother(prog(B.t, T.sp3, T.sp3 + 1.6));
      B.sparseGrid(DX - 220, DY - 135, 270, fill, g2, { label: 'LU 消元：零被填满！', labelCol: C.free, labelPx: 24 });
      B.sparseGrid(DX + 220, DY - 135, 270, 0, g2, { label: '迭代法：零永远是零', labelCol: OK, labelPx: 24 });
      texAt('sp', DX, DY + 70, 30, { alpha: g2 * gin(T.sp2) });
      const g3 = g2 * gin(T.sp3);
      if (g3 > 0) {
        B.card(DX - 210, DY + 210, 390, 145, g3, C.free);
        ctag('n = 10⁴ 稠密 LU', DX - 210, DY + 170, { px: 26, a: g3, color: C.free, font: F.serif });
        ctag('3.3 × 10¹¹ 次 · 800 MB', DX - 210, DY + 215, { px: 24, a: g3, color: C.ink });
        ctag('n = 10⁶：8 TB 爆内存！', DX - 210, DY + 255, { px: 24, a: g3 * gin(T.sp6), color: C.free });

        B.card(DX + 210, DY + 210, 390, 145, g3, OK);
        ctag('稀疏迭代（每行 5 非零）', DX + 210, DY + 170, { px: 26, a: g3, color: OK, font: F.serif });
        ctag('200 步仅 10⁷ 次 · < 1 MB', DX + 210, DY + 215, { px: 24, a: g3, color: C.ink });
        ctag('快三万多倍！百万阶仅几秒', DX + 210, DY + 255, { px: 24, a: g3 * gin(T.sp4), color: OK });
      }
    }
  }

  // ── B：第二回合（多右端反杀）+ 第三回合（自纠错 vs 条件数 + 红黑并行） ──
  function shotB() {
    const a = B.win(T.r2 - 0.2, T.kr - 0.3); if (a <= 0) return;
    // 子镜 B1：多右端项 LU 反杀
    const g1 = a * (1 - gin(T.d2 - 0.2));
    if (g1 > 0) {
      ctag('第二回合：多右端项（n = 500，m = 100 个 b）', DX, DY - 390, { px: 32, a: g1, color: C.i, font: F.serif });
      B.card(DX, DY - 285, 820, 88, g1 * gin(T.r2c), C.i);
      texAt('mrhs', DX, DY - 285, 30, { alpha: g1 * gin(T.r2c) });
      // 柱状对比（6.67e7 vs 1.25e10，示意高度）
      const s = smoother(prog(B.t, T.r2c, T.r2d + 0.5)), y0 = DY + 185;
      ctx.save(); ctx.globalAlpha = g1 * gin(T.r2c) * 0.88;
      ctx.fillStyle = OK; ctx.fillRect(DX - 210, y0 - 24 * s, 140, Math.max(6, 24 * s));
      ctx.fillStyle = C.free; ctx.fillRect(DX + 70, y0 - 270 * s, 140, 270 * s);
      ctx.restore();
      ctag('LU 分解一次', DX - 140, y0 + 34, { px: 26, a: g1 * gin(T.r2c), color: OK, font: F.serif });
      ctag('6.7 × 10⁷ 次', DX - 140, y0 - 52, { px: 26, a: g1 * gin(T.r2c), color: OK, font: F.serif });
      ctag('迭代重跑 100 次', DX + 140, y0 + 34, { px: 26, a: g1 * gin(T.r2c), color: C.free, font: F.serif });
      ctag('1.25 × 10¹⁰ 次', DX + 140, y0 - 295, { px: 26, a: g1 * gin(T.r2c), color: C.free, font: F.serif });
      ctag('直接法反杀近 200 倍！', DX, DY + 275, { px: 34, a: g1 * gin(T.r2d), color: OK, font: F.serif });
    }
    // 子镜 B2：自纠错 + 条件数制约
    const g2 = a * gin(T.d2 - 0.2) * (1 - gin(T.hw - 0.2));
    if (g2 > 0) {
      ctag('第三回合：迭代法天然“自纠错”', DX, DY - 390, { px: 34, a: g2 * gin(T.r3), color: OK, font: F.serif });
      B.card(DX, DY - 290, 820, 88, g2 * gin(T.r3c), OK);
      texAt('self', DX, DY - 290, 30, { alpha: g2 * gin(T.r3c), reveal: rv(T.r3c, 1.8) });
      // 噪声针刺衰减柱：δ=0.1 → 0.033 → 0.0083 → 0.0028
      const vals = [0.1, 0.0333, 0.0083, 0.0028], lbs = ['塞入 δ', '+1步', '+2步', '+3步'];
      const gn = g2 * gin(T.r3e - 0.2);
      if (gn > 0) {
        B.bars(DX - 170, DY + 80, vals, 0.11, gn, {
          cols: [C.free, C.peri, C.i, OK], labels: lbs, w: 66, gap: 34, hMax: 185, fmt: v => v.toFixed(3),
        });
        ctag('3 步压回 < 0.003！', DX - 170, DY + 150, { px: 28, a: gn * gin(T.r3f), color: OK, font: F.serif });
      }
      const gcd = g2 * gin(T.cd);
      if (gcd > 0) {
        B.card(DX + 215, DY - 35, 360, 210, gcd, C.free);
        ctag('⚠ 但避不开条件数', DX + 215, DY - 100, { px: 26, a: gcd, color: C.free, font: F.serif });
        texAt('cond', DX + 215, DY - 25, 25, { alpha: gcd });
        ctag('病态 → 慢如蜗牛 + 误差上限大', DX + 215, DY + 40, { px: 22, a: gcd * gin(T.cd2), color: C.ink });
      }
    }
    // 子镜 B3：GPU 并行 vs 红黑染色排序
    const g3 = a * gin(T.hw - 0.2);
    if (g3 > 0) {
      ctag('硬件与并行性：GPU 并行 vs 红黑染色', DX, DY - 385, { px: 34, a: g3, color: C.peri, font: F.serif });
      // 左：Jacobi 同时更新网格
      ctag('Jacobi：全格同时并行', DX - 220, DY - 265, { px: 26, a: g3, color: OK, font: F.serif });
      const sz = 54, n = 4;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = DX - 220 + (j - 1.5) * sz, y = DY - 85 + (i - 1.5) * sz;
        ctx.save(); ctx.globalAlpha = g3 * 0.78; ctx.fillStyle = OK; ctx.fillRect(x - 22, y - 22, 44, 44); ctx.restore();
      }
      ctag('各分量互不依赖 → 天生适合 GPU', DX - 220, DY + 80, { px: 24, a: g3, color: C.inkMid });
      // 右：红黑棋盘格（GS / SOR 并行）
      const grb = g3 * gin(T.hw2 - 0.3);
      ctag('GS / SOR：红黑染色分组并行', DX + 220, DY - 265, { px: 26, a: grb, color: C.free, font: F.serif });
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = DX + 220 + (j - 1.5) * sz, y = DY - 85 + (i - 1.5) * sz;
        const red = (i + j) % 2 === 0;
        ctx.save(); ctx.globalAlpha = grb * 0.85; ctx.fillStyle = red ? C.free : C.inkMid; ctx.fillRect(x - 22, y - 22, 44, 44); ctx.restore();
      }
      ctag('先同步算红格，再同步算黑格', DX + 220, DY + 80, { px: 24, a: grb, color: C.inkMid });
    }
  }

  // ── C：Krylov 与共轭梯度法 CG（正定椭圆碗 + 2 步直达 (1,1)） ──
  const PCG = new Plane({ ox: DX - 165, oy: DY + 215, u: 165, R: 2.5 });
  const A1 = [[4, 1], [1, 3]];
  // 普通梯度下降（最速下降）从 (0,0) 出发的之字路径 vs CG 精确 2 步路径
  const SD_PTS = [[0, 0], [1.0904, 0.8723], [0.9718, 1.0206], [1.0074, 0.9922], [0.9980, 1.0016], [1, 1]];
  const CG_PTS = [[0, 0], [205 / 188, 41 / 47], [1, 1]];
  function shotC(D) {
    const a = B.win(T.kr - 0.2, T.g1 - 0.3); if (a <= 0) return;
    ctag('现代主力：克里洛夫子空间 · 共轭梯度法（CG）', DX, DY - 395, { px: 32, a: a * gin(T.kr), color: C.peri, font: F.serif });
    texAt('quad', DX, DY - 315, 29, { alpha: a * gin(T.bw) * (1 - gin(T.cg3 - 0.2)) });
    texAt('cg2', DX, DY - 315, 28, { alpha: a * gin(T.cg3 - 0.2) });
    // 左：椭圆等高线（以真解 (1,1) 为中心）+ SD 之字 vs CG 两步直达
    const gp = a * gin(T.bw - 0.1);
    if (gp > 0) {
      B.line2(PCG.S([-0.4, 0]), PCG.S([2.2, 0]), C.inkMid, gp * 0.45, 2);
      B.line2(PCG.S([0, -0.35]), PCG.S([0, 1.8]), C.inkMid, gp * 0.45, 2);
      // 手绘平移到 (1,1) 的椭圆等高线 (x-1)^T A (x-1) = c
      ctx.save(); B.K.clip(D);
      for (const c of [0.35, 1.4, 3.6, 7.0]) {
        ctx.globalAlpha = gp * 0.35; ctx.strokeStyle = C.i; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const th = Math.PI * 2 * i / 120, u0 = Math.cos(th), u1 = Math.sin(th);
          const q = A1[0][0] * u0 * u0 + 2 * A1[0][1] * u0 * u1 + A1[1][1] * u1 * u1;
          const r = Math.sqrt(c / q), p = PCG.S([1 + r * u0, 1 + r * u1]);
          i ? ctx.lineTo(...p) : ctx.moveTo(...p);
        }
        ctx.closePath(); ctx.stroke();
      }
      ctx.restore();
      B.dot(...PCG.S([1, 1]), 10, OK, gp); B.tag('碗底 x*=(1,1)', PCG.S([1, 1])[0] + 16, PCG.S([1, 1])[1] - 22, { px: 22, a: gp, color: OK, font: F.serif });
      // 普通梯度下降之字
      const sdProg = smoother(prog(B.t, T.cg, T.cg + 1.5)) * (SD_PTS.length - 1);
      if (B.t >= T.cg) B.iterPath(PCG, SD_PTS, sdProg, C.free, gp * 0.65, { width: 3, labels: false, disc: D });
      // CG 2 步直达
      const cgProg = smoother(prog(B.t, T.cg3, T.cg4 + 0.4)) * 2;
      if (B.t >= T.cg2) B.iterPath(PCG, CG_PTS, Math.max(0.01, cgProg), OK, gp, { width: 6, customLabels: ['x⁽⁰⁾', 'x⁽¹⁾', 'x⁽²⁾=x*'], disc: D });
    }
    // 右侧要点卡
    const gr = a * gin(T.cg2);
    if (gr > 0) {
      B.card(DX + 245, DY - 105, 340, 120, gr, OK);
      ctag('A-共轭方向', DX + 245, DY - 135, { px: 28, a: gr, color: OK, font: F.serif });
      ctag('pᵢᵀ A pⱼ = 0 · 不走回头路', DX + 245, DY - 82, { px: 22, a: gr, color: C.ink });
      ctag('精确算术 ≤ n 步直达！', DX + 245, DY + 10, { px: 26, a: gr * gin(T.cg3), color: C.peri, font: F.serif });
      B.card(DX + 245, DY + 125, 340, 130, gr * gin(T.pr), C.k);
      ctag('工程标配：预处理 PCG', DX + 245, DY + 95, { px: 26, a: gr * gin(T.pr), color: C.k, font: F.serif });
      ctag('不对称矩阵 → GMRES', DX + 245, DY + 148, { px: 24, a: gr * gin(T.pr2), color: C.ink });
    }
    ctag('从消元到超松弛与共轭梯度，全图亮起！', DX, DY + 315, { px: 26, a: a * gin(T.d3), color: C.ds });
  }

  // ── D：同济工具箱 + 三句选型口诀 + 小结与复习预告 ──
  function shotD() {
    const a = B.win(T.g1 - 0.2, 1e9); if (a <= 0) return;
    const g1 = a * (1 - gin(T.sum - 0.2));
    if (g1 > 0) {
      ctag('同济第三章（手工车床）→ 现代求解器工具箱', DX, DY - 340, { px: 30, a: g1, color: C.gpt, font: F.serif });
      const cards = [
        ['① 中小稠密 / 多右端', '直接法：一般 LU · 正定 Cholesky', C.i, T.g2],
        ['② 大型稀疏 / 省内存', '迭代法：经典 SOR · 正定实战预处理 CG', C.peri, T.g2b],
        ['③ 动手前先体检', '先看对称正定 + 条件数 cond(A)', OK, T.g2c],
      ];
      cards.forEach(([h, b, col, t0], i) => {
        const y = DY - 195 + i * 145, gc = g1 * gin(t0);
        B.card(DX, y, 780, 110, gc, col);
        ctag(h, DX, y - 22, { px: 30, a: gc, color: col, font: F.serif });
        ctag(b, DX, y + 26, { px: 26, a: gc, color: C.ink });
      });
    }
    const g2 = a * gin(T.sum - 0.2) * (1 - gin(T.end - 0.2));
    if (g2 > 0) {
      [
        ['直接法：胜在中小稠密与多右端', C.i, T.sum],
        ['迭代法：统治大型稀疏，且天然抗旧舍入', C.peri, cue('C20', '迭代法统治')],
        ['现代主力：预处理共轭梯度（PCG）/ GMRES', OK, cue('C20', '预处理共轭梯度法')],
      ].forEach(([s, col, t0], i) => ctag(s, DX, DY - 180 + i * 105, { px: 36, a: g2 * gin(t0), color: col, font: F.serif }));
    }
    const g3 = a * gin(T.end - 0.2);
    if (g3 > 0) {
      ctag('第八章新内容全部讲完', DX, DY - 140, { px: 32, a: g3, color: C.inkMid });
      ctag('复习实战', DX, DY - 30, { px: 88, a: g3 * gin(T.end + 0.3, 0.5), color: C.peri, font: F.serif });
      ctag('8 道判断题 · 2 道计算题 · 第 9 集伏笔', DX, DY + 85, { px: 32, a: g3 * gin(T.end + 0.8), color: C.ink });
    }
  }

  const SECS = [
    {
      t0: T.r1 - 0.2, t1: T.r2 - 0.3, head: '规模与稀疏',
      items: [
        ['中小稠密：LU ⅓n³ / Cholesky ⅙n³', T.ch2, { color: C.i }],
        ['大型稀疏：O(k·nnz) 省内存', T.sp2, { color: OK }],
        ['10⁴ 稀疏快三万倍；10⁶ 避 8TB', T.sp6, { color: C.peri }],
      ],
    },
    {
      t0: T.r2 - 0.2, t1: T.kr - 0.3, head: '多右端与误差',
      items: [
        ['多右端项：LU 分解一次反杀', T.r2b, { color: OK }],
        ['迭代天然自纠错（不累积旧舍入）', T.r3b, { color: OK }],
        ['仍受 cond(A) 制约', T.cd, { color: C.free }],
        ['Jacobi 并行 / 红黑排序', T.hw2, { color: C.k }],
      ],
    },
    {
      t0: T.kr - 0.2, t1: T.sum - 0.3, head: '现代视野',
      items: [
        ['Krylov 子空间 · 共轭梯度 CG', T.kr3, { color: C.peri }],
        ['SPD 二次碗 + A-共轭方向', T.cg2, { color: OK }],
        ['2×2 例两步精确命中 (1,1)', T.cg4, { color: OK }],
        ['预处理 PCG / 不对称 GMRES', T.pr2, { color: C.k }],
      ],
    },
    { t0: T.sum - 0.2, t1: 1e9, head: '小结', items: [['先看稀疏、正定与条件数', T.sum, { color: C.peri }]] },
  ];

  function draw(t) {
    B.frame(t, D => { shotA(); shotB(); shotC(D); shotD(); B.left(SECS); });
  }
  return { TL, draw };
}
