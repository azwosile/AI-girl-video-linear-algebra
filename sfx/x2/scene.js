// 特别篇 · 期末速成 x2：正交补、Gram–Schmidt 与 QR 分解（100% 纯 Canvas 2D，零 WebGL，零版权扫描图依赖）：
// 2025 Q1(5)(6)（正交补与秒杀标准正交基）→ 2022A Q4（3×2 完整 GS 减影子 + R 逐格落点 + QR 验算）
// → 2021A Q3（先查秩删线性相关向量 a₃=2a₁+a₂ 再用同济“先正交去分母后单位化”）→ 2018A Q7 回看卡 + 套路卡 ③④。
import { base, C, F, lerp, prog, smooth, smoother, DX, DY, OK, arrow } from '../common.js';

export const assets = {
  chars: ['claude_smile', 'claude_explain', 'claude_point', 'ds_confused', 'ds_ask', 'ds_happy', 'ds_proud', 'gpt_cross', 'gpt_explain'],
};

export async function setup(R) {
  const B = base(R, {
    assets,
    label: '特别篇 · 期末速成',
    title: '二 · 正交与 QR 分解',
    hi: 3,
    en: 'ORTHOGONALITY & QR',
    titleEnd: () => B.L('C03').s,
    pre: { C03: 0.3, C08: 0.25, C11: 0.3, C19: 0.3, C26: 0.3 },
    post: { C02: 0.3, C07: 0.3, C10: 0.3, G02: 0.35, C25: 0.35, C26: 0.3 },
  });
  const { L, cue, TL, ctx, gin, rv, texAt, ctag } = B;
  const s = id => L(id).s;

  TL.sfx('swoosh_in', 0.3, 0.45);
  TL.sfx('pop', s('C03'), 0.26); TL.sfx('ding', s('C05'), 0.26); TL.sfx('ding_hi', s('C07'), 0.3);
  TL.sfx('pop', s('C08'), 0.26); TL.sfx('ding_hi', s('C10'), 0.3);
  TL.sfx('pop', s('C11'), 0.28); TL.sfx('click', s('C13'), 0.25); TL.sfx('click', s('C14'), 0.25);
  TL.sfx('pluck', s('D02'), 0.26); TL.sfx('crack', s('G01'), 0.28);
  TL.sfx('click', s('C15'), 0.25); TL.sfx('ding', s('C17'), 0.28); TL.sfx('ding_hi', s('G02'), 0.32);
  TL.sfx('pop', s('C19'), 0.28); TL.sfx('sting', s('C21'), 0.3); TL.sfx('click', s('C24'), 0.25); TL.sfx('ding_hi', s('C25'), 0.32);
  TL.sfx('whoosh', s('C26'), 0.28); TL.sfx('bell_soft', s('C27'), 0.3); TL.sfx('bell_soft', s('C28'), 0.3); TL.sfx('shimmer', L('D04').e + 0.15, 0.36);

  // ── 题 1：2025 Q1(5)(6) ──
  function shotQ1() {
    const a = B.win(s('C03') - 0.2, s('C11') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C05') - 0.3, s('C05') + 0.4));
    B.examCard('2025 期末 · Q1(5)(6)', '正交补与标准正交基秒杀', [
      '(5) u=(2,−1,3)ᵀ, v=(4,2,k)ᵀ 正交，求 k 与 S⊥',
      '?(6) α=(1,1,0)ᵀ, β=(1,1,1)ᵀ，求 Span(α,β) 标准正交基',
    ], a, { dock, col: OK });

    const wA = a * smooth(prog(B.t, s('C05') - 0.1, s('C05') + 0.4)); if (wA <= 0) return;
    B.qhead('2025 Q1(5)(6)：点积定参 + 叉积秒出正交补', wA);

    const g5 = wA * (1 - gin(s('C08') - 0.2));
    if (g5 > 0) {
      B.card(DX, DY - 150, 790, 125, g5, C.peri);
      texAt('q1_perp', DX, DY - 150, 26, { alpha: g5, reveal: rv(s('C05'), 1.5) });
      B.card(DX, DY + 45, 760, 145, g5 * gin(s('C06')), OK);
      ctag('三维快捷招：u × v = (−4, 16, 8)ᵀ  →  约掉 4 得 (−1, 4, 2)ᵀ', DX, DY + 20, { px: 26, a: g5 * gin(s('C06')), color: OK, font: F.serif });
      ctag('验算：(−1,4,2)·u = 0 ✓   (−1,4,2)·v = 0 ✓', DX, DY + 75, { px: 25, a: g5 * gin(s('C07')), color: C.ink });
    }

    const g6 = wA * gin(s('C08') - 0.2);
    if (g6 > 0) {
      B.card(DX, DY - 140, 780, 115, g6, C.i);
      ctag('β − α = (0, 0, 1)ᵀ 直接垂直于 α=(1,1,0)ᵀ 且长度为 1！', DX, DY - 140, { px: 27, a: g6 * gin(s('C09')), color: C.i, font: F.serif });
      B.card(DX, DY + 50, 780, 128, g6 * gin(s('C09')), OK);
      texAt('q1_gs', DX, DY + 50, 30, { alpha: g6 * gin(s('C09')) });
    }
  }

  // ── 题 2：2022A Q4（完整 3×2 GS + QR）──
  function shotQ2() {
    const a = B.win(s('C11') - 0.2, s('C19') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C13') - 0.3, s('C13') + 0.4));
    B.examCard('2022A 期末 · Q4 · 12 分', '3×2 完整 GS 与 QR 分解', [
      'A = [ a₁, a₂ ]，a₁=(2,1,2)ᵀ，a₂=(1,1,1)ᵀ',
      '!求列空间标准正交基，并分解 A = Q R',
      '?注：清晰真源取自 2022–23 清晰版卷面',
    ], a, { dock, col: C.peri });

    const wA = a * smooth(prog(B.t, s('C13') - 0.1, s('C13') + 0.4)); if (wA <= 0) return;
    B.qhead('2022A Q4：减影子 → 去分母单位化 → 系数填入上三角 R', wA);

    // 几何减影子示意（2D 截面：a₁/q₁ 水平，a₂ 斜向，投影 r₁₂q₁ 与残余垂直向量 w₂）
    const gGeo = wA * (1 - gin(s('C18') - 0.2));
    if (gGeo > 0) {
      const ox = DX - 270, oy = DY - 75;
      arrow(ctx, [ox, oy], [ox + 260, oy], { color: OK, width: 5, head: 16, alpha: gGeo });
      ctag('q₁ (r₁₁=3)', ox + 210, oy + 26, { px: 21, a: gGeo, color: OK, font: F.serif });
      arrow(ctx, [ox, oy], [ox + 180, oy - 130], { color: C.i, width: 5, head: 16, alpha: gGeo * gin(s('C14')) });
      ctag('a₂', ox + 195, oy - 135, { px: 24, a: gGeo * gin(s('C14')), color: C.i, font: F.serif });
      // 投影虚线 + 垂直分量 w₂
      const gW = gGeo * gin(s('C15'));
      if (gW > 0) {
        B.line2([ox + 180, oy - 130], [ox + 180, oy], C.inkMid, gW * 0.7, 2.5, [6, 5]);
        arrow(ctx, [ox, oy], [ox + 180, oy], { color: C.peri, width: 6, head: 14, alpha: gW * 0.9 });
        ctag('r₁₂q₁ (5/3)', ox + 90, oy + 26, { px: 20, a: gW, color: C.peri, font: F.serif });
        arrow(ctx, [ox, oy], [ox, oy - 130], { color: C.free, width: 6, head: 16, alpha: gW });
        ctag('w₂ ⊥ q₁', ox - 56, oy - 70, { px: 22, a: gW, color: C.free, font: F.serif });
      }

      // 右侧分步公式
      texAt('q2_step1', DX + 165, DY - 155, 22, { alpha: gGeo });
      texAt('q2_step2', DX + 165, DY + 10, 22, { alpha: gGeo * gin(s('C15')) });

      const gWarn = gGeo * B.win(s('D02'), s('C15') + 0.3);
      if (gWarn > 0) {
        B.card(DX, DY + 180, 790, 96, gWarn, C.free);
        ctag('排雷：点乘单位向量 q₁ 就减 (q₁ᵀa₂)q₁；用原向量 a₁ 必须除 ‖a₁‖²！', DX, DY + 180, { px: 24, a: gWarn, color: C.free, font: F.serif });
      }
      const gTip = gGeo * gin(s('C16'));
      if (gTip > 0) {
        B.card(DX, DY + 185, 790, 96, gTip, OK);
        ctag('提速招：拎出 1/9，把 (−1, 4, −1)ᵀ 除以 3√2 → q₂ = (−√2/6, 2√2/3, −√2/6)ᵀ', DX, DY + 185, { px: 24, a: gTip, color: OK, font: F.serif });
      }
    }

    // 最终 A = QR 展示与两步验算
    const gQR = wA * gin(s('C18') - 0.2);
    if (gQR > 0) {
      B.card(DX, DY - 40, 810, 235, gQR, OK);
      texAt('q2_qr', DX, DY - 40, 27, { alpha: gQR });
      B.card(DX, DY + 175, 800, 115, gQR * gin(s('G02')), C.gpt);
      ctag('两秒钟验算：q₁ᵀq₂ = 0 ✓   且   (5/3)q₁ + (√2/3)q₂ = (1,1,1)ᵀ = a₂ ✓', DX, DY + 175, { px: 25, a: gQR * gin(s('G02')), color: C.gpt, font: F.serif });
    }
  }

  // ── 题 3：2021A Q3（先查秩删相关向量再 GS）──
  function shotQ3() {
    const a = B.win(s('C19') - 0.2, s('C26') - 0.2); if (a <= 0) return;
    const dock = smoother(prog(B.t, s('C21') - 0.3, s('C21') + 0.4));
    B.examCard('2021A 期末 · Q3 · 10 分', '先查相关性再做 GS（暗坑题）', [
      'a₁=(0,1,1)ᵀ，a₂=(1,0,1)ᵀ，a₃=(1,2,3)ᵀ',
      '!求 Span(a₁, a₂, a₃) 的维数与一组标准正交基',
    ], a, { dock, col: C.free });

    const wA = a * smooth(prog(B.t, s('C21') - 0.1, s('C21') + 0.4)); if (wA <= 0) return;
    B.qhead('2021A Q3：一眼发现 a₃ = 2a₁ + a₂，先删再正交化！', wA);

    B.card(DX, DY - 245, 760, 96, wA, C.free);
    texAt('q3_dep', DX, DY - 245, 32, { alpha: wA });
    ctag('删去多余的 a₃！只保留线性无关基 {a₁, a₂}（dim = 2）', DX, DY - 150, { px: 26, a: wA * gin(s('C22')), color: C.peri, font: F.serif });

    const gGS = wA * gin(s('C23'));
    if (gGS > 0) {
      B.card(DX, DY - 30, 790, 118, gGS, C.i);
      ctag('同济“先正交、去分母、后单位化”', DX, DY - 62, { px: 25, a: gGS, color: C.i, font: F.serif });
      ctag('b₁=(0,1,1)ᵀ  ·  b₂ = a₂ − ½b₁ = (1, −½, ½)ᵀ  →  同向整数 (2, −1, 1)ᵀ（长 √6）', DX, DY - 6, { px: 23, a: gGS * gin(s('C24')), color: C.ink, font: F.serif });
    }

    const gEnd = wA * gin(s('C25'));
    if (gEnd > 0) {
      B.card(DX, DY + 165, 790, 165, gEnd, OK);
      texAt('q3_onb', DX, DY + 165, 28, { alpha: gEnd });
    }
  }

  // ── 回看卡 + 套路卡 ③④ ──
  function shotOutro() {
    const a = B.win(s('C26') - 0.2, 1e9); if (a <= 0) return;
    const gRec = a * (1 - gin(s('C27') - 0.2));
    if (gRec > 0) {
      B.recapCard('2018A 期末 Q7（15 分）', '正片第 5 集复习下 s5_xb', [
        '已知前两列 q₁, q₂, r₁, r₂，补全 q₃, r₃ 并用 QR 解最小二乘',
        'Leon 第五章测验 B 第 10 题同型原题',
      ], gRec);
    }

    const gC = a * gin(s('C27') - 0.2);
    if (gC > 0) {
      B.card(DX, DY - 140, 810, 165, gC, OK);
      ctag('套路卡 ③ · 正交补与 GS 提速', DX, DY - 190, { px: 28, a: gC, color: OK, font: F.serif });
      ctag('求 S⊥：生成向量排成行解零空间（三维可叉积秒杀）', DX, DY - 128, { px: 26, a: gC, color: C.ink });
      ctag('求标准正交基：先查秩删相关向量 → 先正交去分母 → 最后统一单位化', DX, DY - 80, { px: 24, a: gC, color: C.peri });

      const gC2 = gC * gin(s('C28'));
      B.card(DX, DY + 85, 810, 165, gC2, C.peri);
      ctag('套路卡 ④ · 完整 QR 分解与秒验', DX, DY + 35, { px: 28, a: gC2, color: C.peri, font: F.serif });
      ctag('rⱼⱼ = ‖wⱼ‖ > 0，rᵢⱼ = qᵢᵀaⱼ 填上三角，下三角全 0', DX, DY + 95, { px: 26, a: gC2, color: C.ink, font: F.serif });
      ctag('考场两秒验：qᵢᵀqⱼ = 0 且 QR 还原 A 的每一列！', DX, DY + 142, { px: 24, a: gC2, color: OK });
    }
  }

  function draw(t) {
    B.frame(t, () => { shotQ1(); shotQ2(); shotQ3(); shotOutro(); });
  }
  return { TL, draw };
}
