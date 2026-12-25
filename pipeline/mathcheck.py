"""数学复核：用 sympy 独立验算 <段>/math.json 里的每一个数字。
用法: python pipeline/mathcheck.py ch01/s1_2b   → 末行 MATHCHECK PASS / FAIL n
检查项（有哪个字段就查哪个）：
  steps   — 逐步行变换 ops 的结果
  rref / rref_aug — 系数矩阵 / 增广矩阵的简化行阶梯形
  sol     — 参数解（含 t）代入 A x = b 恒成立；free 变量 = t
  nullity — n − rank(A)
  pick    — 取 t 的具体值后的数
  atoms   — 化学方程两边原子守恒（取 pick.x）
  inter   — 车流每个路口 进 = 出（取 pick.x）
  planes.line — 与每个法向量正交（n1、n2、n3share），且与 n3 不正交
  consistent: false — rank(A) < rank([A|b])
  products[] {A, x, Ax, terms?} / scal[] {k, A, kA} / adds[] {A, B, sum} / combos[] {c, vecs, result}
  vec {v, scal: [[k, kv]]}
"""
import json, sys
from pathlib import Path
import sympy as sp

seg = Path(sys.argv[1]); M = json.loads((seg / 'math.json').read_text(encoding='utf-8'))
bad = []; ok = 0
def chk(cond, msg):
    global ok
    if cond: ok += 1
    else: bad.append(msg)

t = sp.Symbol('t')
for name, S in M.get('systems', {}).items():
    A = sp.Matrix(S['A']); n = A.cols
    b = sp.Matrix(S.get('b', [0] * A.rows))
    if 'steps' in S:
        cur = sp.Matrix([[sp.nsimplify(v) for v in r] for r in S['A']])
        for k, (op, *args) in enumerate(S['ops']):
            if op == 'add': d, s_, c = args; cur[d, :] = cur[d, :] + sp.nsimplify(c) * cur[s_, :]
            elif op == 'swap': i, j = args; cur.row_swap(i, j)
            elif op == 'scale': i, c = args; cur[i, :] = sp.nsimplify(c) * cur[i, :]
            chk(cur == sp.Matrix([[sp.nsimplify(v) for v in r] for r in S['steps'][k]]), f'{name}: 第 {k+1} 步 {op}{args} 得 {cur.tolist()}，math.json 写的是 {S["steps"][k]}')
    if 'rref' in S:
        R = A.rref()[0]; chk(R == sp.Matrix(S['rref']), f'{name}: rref(A) = {R.tolist()}')
    if 'rref_aug' in S:
        R = A.row_join(b).rref()[0]; chk(R == sp.Matrix(S['rref_aug']), f'{name}: rref([A|b]) = {R.tolist()}')
    if 'nullity' in S:
        chk(n - A.rank() == S['nullity'], f'{name}: nullity = {n - A.rank()}，写的是 {S["nullity"]}')
    if 'sol' in S:
        x = sp.Matrix([sp.sympify(e, locals={'t': t}) for e in S['sol']])
        chk(sp.simplify(A * x - b) == sp.zeros(A.rows, 1), f'{name}: 解 {S["sol"]} 代入后 A x − b = {sp.simplify(A*x-b).T}')
        for v in S.get('free', []):
            chk(x[S['vars'].index(v)] == t, f'{name}: 自由变量 {v} 应等于 t')
        if 'pick' in S:
            xv = x.subs(t, S['pick']['t']); chk(list(xv) == S['pick']['x'], f'{name}: t={S["pick"]["t"]} 得 {list(xv)}')
    if 'atoms' in S and 'pick' in S:
        mol = list(S['atoms']); xv = S['pick']['x']
        for el in 'CHO':
            L = sum(xv[i] * S['atoms'][mol[i]].get(el, 0) for i in (0, 1))
            Rr = sum(xv[i] * S['atoms'][mol[i]].get(el, 0) for i in (2, 3))
            chk(L == Rr, f'{name}: {el} 原子 左 {L} ≠ 右 {Rr}')
    if 'inter' in S and 'pick' in S:
        x1, x2, x3, x4 = S['pick']['x']; I = S['inter']
        flows = {'A': (x1 + I['A'][0], x2 + I['A'][1]), 'B': (x2 + I['B'][0], x3 + I['B'][1]),
                 'C': (x3 + I['C'][0], x4 + I['C'][1]), 'D': (x4 + I['D'][0], x1 + I['D'][1])}
        for k, (i_, o_) in flows.items(): chk(i_ == o_, f'{name}: 路口 {k} 进 {i_} ≠ 出 {o_}')
        chk(all(v >= 0 for v in S['pick']['x']), f'{name}: 车流出现负数')

    if S.get('consistent') is False:
        r1, r2 = A.rank(), A.row_join(b).rank(); chk(r1 < r2, f'{name}: 应无解，但 rank(A)={r1}，rank([A|b])={r2}')

Q = lambda v: sp.nsimplify(v) if isinstance(v, str) else v
Mx = lambda X: sp.Matrix([[Q(v) for v in row] for row in X]) if isinstance(X[0], list) else sp.Matrix([Q(v) for v in X])
for k, pr in enumerate(M.get('products', [])):
    A, x = Mx(pr['A']), Mx(pr['x']); chk(A * x == Mx(pr['Ax']), f'products[{k}] {pr.get("desc","")}: Ax = {list(A*x)}')
    if 'terms' in pr: chk([A[0, j] * x[j] for j in range(A.cols)] == pr['terms'], f'products[{k}]: 逐项乘积不对')
for k, sc in enumerate(M.get('scal', [])):
    chk(Q(sc['k']) * Mx(sc['A']) == Mx(sc['kA']), f'scal[{k}] {sc.get("desc","")}: kA = {(Q(sc["k"]) * Mx(sc["A"])).tolist()}')
for k, ad in enumerate(M.get('adds', [])):
    chk(Mx(ad['A']) + Mx(ad['B']) == Mx(ad['sum']), f'adds[{k}] {ad.get("desc","")}: 和 = {(Mx(ad["A"]) + Mx(ad["B"])).tolist()}')
for k, cb in enumerate(M.get('combos', [])):
    r = sum((Q(c) * Mx(v) for c, v in zip(cb['c'], cb['vecs'])), sp.zeros(len(cb['vecs'][0]), 1))
    chk(r == Mx(cb['result']), f'combos[{k}] {cb.get("desc","")}: = {list(r)}')
if 'vec' in M:
    v = Mx(M['vec']['v'])
    for kk, kv in M['vec'].get('scal', []): chk(Q(kk) * v == Mx(kv), f'vec: {kk}·v = {list(Q(kk)*v)}')

P = M.get('planes')
if P and 'line' in P:
    d = sp.Matrix(P['line'])
    for k in ('n1', 'n2', 'n3share'):
        if k in P: chk(sp.Matrix(P[k]).dot(d) == 0, f'planes: line 不在平面 {k} 上')
    if 'n3' in P: chk(sp.Matrix(P['n3']).dot(d) != 0, 'planes: n3 本应不含交线')
    if 'n1' in P and 'n2' in P:
        c = sp.Matrix(P['n1']).cross(sp.Matrix(P['n2'])); chk(c.cross(d) == sp.zeros(3, 1), f'planes: n1×n2 = {c.T} 与 line 不平行')
    # 与 systems 对齐
    S = M['systems']
    if 'ex2' in S: chk(S['ex2']['A'] == [P['n1'], P['n2']], 'planes: n1/n2 与 ex2.A 不一致')
    if 'ex3' in S: chk(S['ex3']['A'][2] == P['n3'], 'planes: n3 与 ex3.A 不一致')
    if 'ex3share' in S: chk(S['ex3share']['A'][2] == P['n3share'], 'planes: n3share 与 ex3share.A 不一致')

# ── 1.4–1.6 扩展：逆、奇异、转置、对称、幂、邻接图、初等矩阵、LU、分块 ──
def isElem(E):
    n = E.rows; I = sp.eye(n); D = E - I; nz = [(i, j) for i in range(n) for j in range(n) if D[i, j] != 0]
    if not nz: return True
    if len(nz) == 1: i, j = nz[0]; return i != j or E[i, i] != 0          # 倍加 或 倍乘
    if len(nz) == 4:                                                        # 交换
        r = sorted({i for i, _ in nz}); return len(r) == 2 and E == I.elementary_row_op('n<->m', row1=r[0], row2=r[1])
    return False
for k, iv in enumerate(M.get('inverses', [])):
    A, B = Mx(iv['A']), Mx(iv['inv']); I = sp.eye(A.rows)
    chk(A * B == I and B * A == I, f'inverses[{k}] {iv.get("desc","")}: A⁻¹ 应为 {A.inv().tolist() if A.det() != 0 else "不存在"}')
for k, sg in enumerate(M.get('singular', [])):
    chk(Mx(sg['A']).det() == 0, f'singular[{k}] {sg.get("desc","")}: det = {Mx(sg["A"]).det()} ≠ 0')
for k, tr in enumerate(M.get('transposes', [])):
    chk(Mx(tr['A']).T == Mx(tr['AT']), f'transposes[{k}] {tr.get("desc","")}: Aᵀ = {Mx(tr["A"]).T.tolist()}')
for k, sy in enumerate(M.get('symmetric', [])):
    chk(Mx(sy['A']) == Mx(sy['A']).T, f'symmetric[{k}] {sy.get("desc","")}: 不对称')
for k, pw in enumerate(M.get('powers', [])):
    chk(Mx(pw['A']) ** pw['n'] == Mx(pw['An']), f'powers[{k}] {pw.get("desc","")}: Aⁿ = {(Mx(pw["A"]) ** pw["n"]).tolist()}')
G = M.get('graph')
if G:
    n = len(G['A']); Adj = sp.zeros(n, n)
    for a, b in G['edges']: Adj[a - 1, b - 1] = Adj[b - 1, a - 1] = 1
    chk(Adj == sp.Matrix(G['A']), f'graph: 由边得邻接矩阵 {Adj.tolist()}')
    if 'walks11' in G:
        A2 = Adj ** 2; chk(len(G['walks11']) == A2[0, 0], f'graph: (A²)₁₁ = {A2[0,0]}，列出的路线 {len(G["walks11"])} 条')
        for w in G['walks11']: chk(all(Adj[w[i] - 1, w[i + 1] - 1] == 1 for i in range(len(w) - 1)), f'graph: 路线 {w} 不连通')
SY = {}
def MxS(X):
    out = []
    for row in X:
        r = []
        for v in row:
            if isinstance(v, str) and v.isidentifier(): SY.setdefault(v, sp.Symbol(v)); r.append(SY[v])
            elif isinstance(v, str) and any(ch.isalpha() for ch in v): r.append(sp.sympify(v, locals=SY))   # 表达式，如 'a+p'
            else: r.append(Q(v))
        out.append(r)
    return sp.Matrix(out)
for k, el in enumerate(M.get('elementary', [])):
    E = MxS(el['E']); d = el.get('desc', '')
    chk(isElem(E) if el.get('elem', True) else not isElem(E), f'elementary[{k}] {d}: E 不是初等矩阵')
    if 'A' in el and 'EA' in el: chk(E * MxS(el['A']) == MxS(el['EA']), f'elementary[{k}] {d}: EA = {(E*MxS(el["A"])).tolist()}')
    if 'inv' in el: chk(E * MxS(el['inv']) == sp.eye(E.rows), f'elementary[{k}] {d}: E⁻¹ 应为 {E.inv().tolist()}')
for k, lu in enumerate(M.get('lu', [])):
    A, Lm, U = Mx(lu['A']), Mx(lu['L']), Mx(lu['U']); n = A.rows; d = lu.get('desc', '')
    chk(Lm * U == A, f'lu[{k}] {d}: LU = {(Lm*U).tolist()}')
    chk(all(Lm[i, j] == 0 for i in range(n) for j in range(i + 1, n)) and all(Lm[i, i] == 1 for i in range(n)), f'lu[{k}] {d}: L 不是单位下三角')
    chk(all(U[i, j] == 0 for i in range(n) for j in range(i)), f'lu[{k}] {d}: U 不是上三角')
for k, bl in enumerate(M.get('blocks', [])):
    A, B = Mx(bl['A']), Mx(bl['B']); d = bl.get('desc', '')
    if 'AB' in bl: chk(A * B == Mx(bl['AB']), f'blocks[{k}] {d}: AB = {(A*B).tolist()}')
    def parts(n, c):
        e = [0]; [e.append(e[-1] + x) for x in c]; e.append(n) if e[-1] != n else None; return list(zip(e[:-1], e[1:]))
    R, K, C2 = parts(A.rows, bl['rows']), parts(A.cols, bl['inner']), parts(B.cols, bl['cols'])
    blk = sp.zeros(A.rows, B.cols)
    for r0, r1 in R:
        for c0, c1 in C2:
            blk[r0:r1, c0:c1] = sum((A[r0:r1, k0:k1] * B[k0:k1, c0:c1] for k0, k1 in K), sp.zeros(r1 - r0, c1 - c0))
    chk(blk == A * B, f'blocks[{k}] {d}: 按块相乘与直接相乘不一致')

# ── 第二章：行列式 ──
#   dets[] {A, det}            — det(A)（A 可含符号，det 写成字符串表达式）
#   cofactors[] {A, i, j, minor, cof}  — 第 i 行第 j 列（从 1 起）的余子式 det(M_ij) 与代数余子式 A_ij
#   expand[] {A, along: 'row'|'col', k, terms: [..], det}  — 按第 k 行 / 列展开的每一项 a·A
#   adjs[] {A, adj}            — 伴随矩阵
#   cramer[] {A, b, dets: [det A1..], det, x}
#   detsteps {A, ops, steps, sign, diag, det}  — 消元求行列式：ops 逐步，最后 det = sign · ∏diag
for k, mm in enumerate(M.get('matmul', [])):                       # 矩阵乘积 {A, B, AB}
    chk(Mx(mm['A']) * Mx(mm['B']) == Mx(mm['AB']), f'matmul[{k}] {mm.get("desc","")}: AB = {(Mx(mm["A"]) * Mx(mm["B"])).tolist()}')
for k, dd in enumerate(M.get('dets', [])):
    A = MxS(dd['A']); want = sp.sympify(dd['det'], locals=SY) if isinstance(dd['det'], str) else dd['det']
    chk(sp.simplify(A.det() - want) == 0, f'dets[{k}] {dd.get("desc","")}: det = {sp.factor(A.det())}，写的是 {dd["det"]}')
for k, cf in enumerate(M.get('cofactors', [])):
    A = MxS(cf['A']); i, j = cf['i'] - 1, cf['j'] - 1; mn = A.minor_submatrix(i, j).det()
    if 'minor' in cf: chk(mn == Q(cf['minor']), f'cofactors[{k}] {cf.get("desc","")}: M{i+1}{j+1} = {mn}')
    if 'cof' in cf: chk(A.cofactor(i, j) == Q(cf['cof']), f'cofactors[{k}] {cf.get("desc","")}: A{i+1}{j+1} = {A.cofactor(i, j)}')
for k, ex in enumerate(M.get('expand', [])):
    A = MxS(ex['A']); kk = ex['k'] - 1; n = A.rows
    terms = [A[kk, j] * A.cofactor(kk, j) for j in range(n)] if ex['along'] == 'row' else [A[i, kk] * A.cofactor(i, kk) for i in range(n)]
    chk([sp.simplify(a - Q(b)) == 0 for a, b in zip(terms, ex['terms'])] == [True] * n, f'expand[{k}] {ex.get("desc","")}: 各项 = {terms}')
    chk(sum(terms) == Q(ex['det']) == A.det(), f'expand[{k}] {ex.get("desc","")}: 和 = {sum(terms)}，det = {A.det()}')
for k, ad in enumerate(M.get('adjs', [])):
    A = MxS(ad['A']); chk(A.adjugate() == MxS(ad['adj']), f'adjs[{k}] {ad.get("desc","")}: adj = {A.adjugate().tolist()}')
    chk(A * A.adjugate() == A.det() * sp.eye(A.rows), f'adjs[{k}]: A·adj A ≠ det(A) I')
for k, cr in enumerate(M.get('cramer', [])):
    A = Mx(cr['A']); b = Mx(cr['b']); n = A.rows; dA = A.det()
    chk(dA == Q(cr['det']), f'cramer[{k}] {cr.get("desc","")}: det A = {dA}')
    for i in range(n):
        Ai = A.copy(); Ai[:, i] = b; chk(Ai.det() == Q(cr['dets'][i]), f'cramer[{k}]: det A{i+1} = {Ai.det()}')
    chk(list(A.solve(b)) == [Q(v) for v in cr['x']], f'cramer[{k}]: x = {list(A.solve(b))}')
DS = M.get('detsteps', {})
for name, S in (DS.items() if isinstance(DS, dict) else []):
    cur = sp.Matrix([[sp.nsimplify(v) for v in r] for r in S['A']]); sign = 1; scale = 1
    for kk, (op, *args) in enumerate(S['ops']):
        if op == 'add': d, s_, c = args; cur[d, :] = cur[d, :] + sp.nsimplify(c) * cur[s_, :]
        elif op == 'swap': i, j = args; cur.row_swap(i, j); sign = -sign
        elif op == 'scale': i, c = args; cur[i, :] = sp.nsimplify(c) * cur[i, :]; scale *= sp.nsimplify(c)
        chk(cur == sp.Matrix([[sp.nsimplify(v) for v in r] for r in S['steps'][kk]]), f'detsteps.{name}: 第 {kk+1} 步 {op}{args} 得 {cur.tolist()}')
    D0 = sp.Matrix([[sp.nsimplify(v) for v in r] for r in S['A']]).det()
    if 'det' in S: chk(D0 == Q(S['det']), f'detsteps.{name}: det = {D0}')
    if 'sign' in S: chk(sign == S['sign'], f'detsteps.{name}: 交换次数的符号应为 {sign}')
    if 'diag' in S: chk([cur[i, i] for i in range(cur.rows)] == [Q(v) for v in S['diag']] and sp.prod([cur[i, i] for i in range(cur.rows)]) * sign / scale == D0, f'detsteps.{name}: 对角元 {[cur[i,i] for i in range(cur.rows)]}')

# ── 第三章：向量空间 ──
#   nulls[] {A, basis}        — basis 每个向量都在 N(A) 里、个数 = n − rank、彼此无关
#   ranks[] {A, rank}
#   indep[] {vecs, indep}     — vecs 为向量列表（按列拼成矩阵判秩）
#   coords[] {basis, x, c}    — x = Σ c_i b_i
#   trans[] {U, V, S}         — Leon 记法：从 {u} 到 {v} 的过渡矩阵 S = V⁻¹U，[x]_v = S[x]_u
#   inspan[] {vecs, x, in, c?}— x 是否属于 Span(vecs)；给了 c 就核对 x = Σ c_i v_i
#   colbasis[] {A, cols}      — 主元列号（1 起）；rowbasis[] {A, rows} 非零行（RREF 的行）
cols = lambda vs: sp.Matrix.hstack(*[MxS([[q] for q in v]) for v in vs])
for k, nl in enumerate(M.get('nulls', [])):
    A = MxS(nl['A']); B = [MxS([[q] for q in v]) for v in nl['basis']]
    chk(all(A * b == sp.zeros(A.rows, 1) for b in B), f'nulls[{k}] {nl.get("desc","")}: 有向量不在 N(A) 里')
    chk(len(B) == A.cols - A.rank() and (not B or cols(nl['basis']).rank() == len(B)), f'nulls[{k}]: 零化度 = {A.cols - A.rank()}，给了 {len(B)} 个')
for k, rk in enumerate(M.get('ranks', [])):
    chk(MxS(rk['A']).rank() == rk['rank'], f'ranks[{k}] {rk.get("desc","")}: rank = {MxS(rk["A"]).rank()}')
for k, ind in enumerate(M.get('indep', [])):
    r = cols(ind['vecs']).rank(); chk((r == len(ind['vecs'])) == ind['indep'], f'indep[{k}] {ind.get("desc","")}: 秩 {r} / {len(ind["vecs"])} 个')
for k, co in enumerate(M.get('coords', [])):
    Bm = cols(co['basis']); x = MxS([[q] for q in co['x']]); c = MxS([[q] for q in co['c']])
    chk(Bm * c == x, f'coords[{k}] {co.get("desc","")}: Σc·b = {list(Bm*c)}，应为 {co["x"]}（正确坐标 {list(Bm.solve(x)) if Bm.is_square and Bm.det()!=0 else "?"}）')
for k, tr in enumerate(M.get('trans', [])):
    U = cols(tr['U']); V = cols(tr['V']); S = V.inv() * U
    chk(S == MxS(tr['S']), f'trans[{k}] {tr.get("desc","")}: S = V⁻¹U = {S.tolist()}')
for k, isp in enumerate(M.get('inspan', [])):
    Vm = cols(isp['vecs']); x = MxS([[q] for q in isp['x']])
    chk((sp.Matrix.hstack(Vm, x).rank() == Vm.rank()) == isp['in'], f'inspan[{k}] {isp.get("desc","")}: 属于 = {sp.Matrix.hstack(Vm, x).rank() == Vm.rank()}')
    if 'c' in isp: chk(Vm * MxS([[q] for q in isp['c']]) == x, f'inspan[{k}]: Σc·v = {list(Vm*MxS([[q] for q in isp["c"]]))}')
for k, cb in enumerate(M.get('colbasis', [])):
    A = MxS(cb['A']); piv = [i + 1 for i in A.rref()[1]]
    chk(piv == cb['cols'], f'colbasis[{k}] {cb.get("desc","")}: 主元列 = {piv}')
for k, rb in enumerate(M.get('rowbasis', [])):
    R = MxS(rb['A']).rref()[0]; nz = [list(R.row(i)) for i in range(R.rows) if any(R.row(i))]
    chk(nz == [[Q(q) for q in r] for r in rb['rows']], f'rowbasis[{k}] {rb.get("desc","")}: RREF 非零行 = {[[str(q) for q in r] for r in nz]}')

for k, ev in enumerate(M.get('evals', [])):                         # 通用数值 {expr, val[, approx]}：sympy 精确比较；approx=True 时相对误差 < 1%
    got = sp.sympify(ev['expr']); want = sp.sympify(str(ev['val']))
    okv = abs(float(got) - float(want)) <= 0.01 * abs(float(want)) if ev.get('approx') else sp.simplify(got - want) == 0
    chk(okv, f'evals[{k}] {ev.get("desc","")}: {ev["expr"]} = {got}，写的是 {ev["val"]}')

for k, cx in enumerate(M.get('cross', [])):                         # 叉积 {x, y, xy[, w, wxy]}：xy = x × y；可选 w·(x×y) = det(w;x;y) = wxy
    x, y = Mx(cx['x']).reshape(3, 1), Mx(cx['y']).reshape(3, 1); xy = x.cross(y)
    chk(xy == Mx(cx['xy']).reshape(3, 1), f'cross[{k}] {cx.get("desc","")}: x×y = {list(xy)}')
    chk(x.dot(xy) == 0 and y.dot(xy) == 0, f'cross[{k}] 不垂直')
    if 'w' in cx:
        w = Mx(cx['w']).reshape(3, 1); dv = sp.Matrix.hstack(w, x, y).T.det()
        chk(w.dot(xy) == dv == Q(cx['wxy']), f'cross[{k}] w·(x×y) = {w.dot(xy)}, det = {dv}')

# —— 第四章 ——
#   lintrans[] {A, x, Lx}        — 线性变换的矩阵：A·x = L(x)（元素可写 "sqrt(3)/2" 等字符串）
#   stdmat[]  {images, A}        — 标准矩阵：A 的第 j 列 = L(e_j)（images 按 j 顺序给出）
#   similar[] {A, S, B}          — B = S⁻¹AS；同时自动校验 tr、det 相同
for k, lt in enumerate(M.get('lintrans', [])):
    A = MxS(lt['A']); x = MxS([[q] for q in lt['x']]); y = MxS([[q] for q in lt['Lx']])
    chk(sp.simplify(A * x - y) == sp.zeros(*y.shape), f'lintrans[{k}] {lt.get("desc","")}: Ax = {list(sp.simplify(A*x))}')
for k, sm in enumerate(M.get('stdmat', [])):
    A = MxS(sm['A']); cols_ = sp.Matrix.hstack(*[MxS([[q] for q in im]) for im in sm['images']])
    chk(sp.simplify(A - cols_) == sp.zeros(*A.shape), f'stdmat[{k}] {sm.get("desc","")}: 列应为 {cols_.tolist()}')
for k, si in enumerate(M.get('similar', [])):
    A, S, Bm = MxS(si['A']), MxS(si['S']), MxS(si['B'])
    chk(S.det() != 0, f'similar[{k}] S 奇异')
    if S.det() != 0:
        chk(sp.simplify(S.inv() * A * S - Bm) == sp.zeros(*A.shape), f'similar[{k}] {si.get("desc","")}: S⁻¹AS = {sp.simplify(S.inv()*A*S).tolist()}')
    chk(sp.simplify(A.trace() - Bm.trace()) == 0 and sp.simplify(A.det() - Bm.det()) == 0, f'similar[{k}] 迹 / 行列式不同')

# —— 第五章 ——
#   dots[]  {x, y, dot}               — xᵀy
#   norms[] {x, p: 1|2|"inf", val}    — 向量范数（val 可写 "5*sqrt(2)"）
#   projs[] {x, y, p}                 — p = (xᵀy/yᵀy) y，并自动验 (x − p) ⊥ y
#   lsq[]   {A, b, AtA?, Atb?, xhat}  — 正规方程；自动验 Aᵀ(b − Ax̂) = 0；rank = n 时 x̂ 唯一
#   orth[]  {vecs, unit?}             — 两两正交（unit=True 时还要求单位长度）
#   qr[]    {A, Q, R}                 — QR = A、QᵀQ = I、R 上三角且对角为正
#   perp[]  {S, comp}                 — comp 的每个向量与 S 的每个向量正交，且 dim S + dim comp = n
#   pmat[]  {A, P}                    — P = A(AᵀA)⁻¹Aᵀ（A 的列张成的子空间上的投影矩阵）
#   orthmat[] {Q, orth}               — 方阵是否正交矩阵
#   integrals[] {f, a, b, val}        — 定积分（函数内积 / 范数）
for k, d in enumerate(M.get('dots', [])):
    x, y = Mx(d['x']), Mx(d['y']); chk(sp.simplify(x.dot(y) - Q(d['dot'])) == 0, f'dots[{k}] {d.get("desc","")}: xᵀy = {x.dot(y)}')
for k, d in enumerate(M.get('norms', [])):
    x = Mx(d['x']); pp = d['p']
    v = sum(abs(t) for t in x) if pp == 1 else (max(abs(t) for t in x) if pp == 'inf' else sp.sqrt(x.dot(x)))
    chk(sp.simplify(v - sp.sympify(str(d['val']))) == 0, f'norms[{k}] {d.get("desc","")}: ‖x‖_{pp} = {v}')
for k, d in enumerate(M.get('projs', [])):
    x, y = Mx(d['x']), Mx(d['y']); p_ = (x.dot(y) / y.dot(y)) * y
    chk(sp.simplify(p_ - Mx(d['p'])) == sp.zeros(*p_.shape), f'projs[{k}] {d.get("desc","")}: p = {list(p_)}')
    chk(sp.simplify((x - p_).dot(y)) == 0, f'projs[{k}]: x − p 不垂直于 y')
for k, d in enumerate(M.get('lsq', [])):
    A, b = Mx(d['A']), Mx(d['b']); x = Mx(d['xhat']); dd = d.get('desc', '')
    if 'AtA' in d: chk(A.T * A == Mx(d['AtA']), f'lsq[{k}] {dd}: AᵀA = {(A.T*A).tolist()}')
    if 'Atb' in d: chk(A.T * b == Mx(d['Atb']), f'lsq[{k}] {dd}: Aᵀb = {list(A.T*b)}')
    chk(sp.simplify(A.T * (b - A * x)) == sp.zeros(A.cols, 1), f'lsq[{k}] {dd}: Aᵀ(b − Ax̂) = {list(sp.simplify(A.T*(b-A*x)))}')
    if 'res' in d: chk(sp.simplify(b - A * x - Mx(d['res'])) == sp.zeros(A.rows, 1), f'lsq[{k}] {dd}: 残差 = {list(b-A*x)}')
    if 'ss' in d: chk(sp.simplify((b - A * x).dot(b - A * x) - Q(d['ss'])) == 0, f'lsq[{k}] {dd}: 残差平方和 = {(b-A*x).dot(b-A*x)}')
for k, d in enumerate(M.get('orth', [])):
    V = [Mx(v) for v in d['vecs']]
    chk(all(sp.simplify(V[i].dot(V[j])) == 0 for i in range(len(V)) for j in range(i + 1, len(V))), f'orth[{k}] {d.get("desc","")}: 不两两正交')
    if d.get('unit'): chk(all(sp.simplify(v.dot(v) - 1) == 0 for v in V), f'orth[{k}]: 不是单位向量')
for k, d in enumerate(M.get('qr', [])):
    A, Qm, Rm = Mx(d['A']), Mx(d['Q']), Mx(d['R']); dd = d.get('desc', '')
    chk(sp.simplify(Qm * Rm - A) == sp.zeros(*A.shape), f'qr[{k}] {dd}: QR = {sp.simplify(Qm*Rm).tolist()}')
    chk(sp.simplify(Qm.T * Qm - sp.eye(Qm.cols)) == sp.zeros(Qm.cols, Qm.cols), f'qr[{k}] {dd}: QᵀQ ≠ I')
    chk(all(Rm[i, j] == 0 for i in range(Rm.rows) for j in range(i)) and all(Rm[i, i] > 0 for i in range(Rm.rows)), f'qr[{k}] {dd}: R 不是对角为正的上三角')
for k, d in enumerate(M.get('perp', [])):
    S = [Mx(v) for v in d['S']]; Cc = [Mx(v) for v in d['comp']]; n = S[0].rows
    chk(all(s_.dot(c_) == 0 for s_ in S for c_ in Cc), f'perp[{k}] {d.get("desc","")}: 有向量不正交')
    chk(sp.Matrix.hstack(*S).rank() + sp.Matrix.hstack(*Cc).rank() == n, f'perp[{k}]: 维数不互补')
for k, d in enumerate(M.get('pmat', [])):
    A = Mx(d['A']); Pm = A * (A.T * A).inv() * A.T
    chk(sp.simplify(Pm - Mx(d['P'])) == sp.zeros(*Pm.shape), f'pmat[{k}] {d.get("desc","")}: P = {Pm.tolist()}')
for k, d in enumerate(M.get('orthmat', [])):
    Qm = Mx(d['Q']); isO = sp.simplify(Qm.T * Qm - sp.eye(Qm.rows)) == sp.zeros(Qm.rows, Qm.rows)
    chk(isO == d.get('orth', True), f'orthmat[{k}] {d.get("desc","")}: 正交 = {isO}')

xs = sp.Symbol('x')
for k, d in enumerate(M.get('integrals', [])):
    v = sp.integrate(sp.sympify(d['f'], locals={'x': xs}), (xs, sp.sympify(str(d['a'])), sp.sympify(str(d['b']))))
    chk(sp.simplify(v - sp.sympify(str(d['val']))) == 0, f'integrals[{k}] {d.get("desc","")}: = {sp.simplify(v)}')

# —— 第六章 ——
#   eigs[]  {A, pairs: [[λ, v], ...], charpoly?: 'expr in l', evals?: [...]}  — A v = λ v（v ≠ 0）；特征多项式 det(A − lI)；特征值多重集
#   diag[]  {A, X, D}                — X 可逆且 X D X⁻¹ = A（D 对角）
#   expm[]  {A, val, t?: true}       — e^{A}（t=true 时 e^{tA}）；val 可写 'E'、'exp(6*t)' 等
#   ivp[]   {A, Y0, Y}               — Y(t) 满足 Y′ = AY 且 Y(0) = Y0
#   svd[]   {A, U, S, V}             — U、V 正交，S 非负对角且递减，UΣVᵀ = A
#   posdef[] {A, minors?, pd}        — 顺序主子式；是否正定（用特征值 / Cholesky 判定）
#   chol[]  {A, L}                   — L 下三角对角为正，LLᵀ = A
#   ldl[]   {A, L, D}                — L 单位下三角，LDLᵀ = A
#   hess[]  {f, at, H, kind}         — 黑塞矩阵与驻点类型 min/max/saddle
lam = sp.Symbol('l')
def MxE(X):
    return sp.Matrix([[sp.sympify(str(v), locals={'t': t, 'I': sp.I, 'E': sp.E}) for v in row] for row in X])
def VxE(v): return sp.Matrix([sp.sympify(str(q), locals={'t': t, 'I': sp.I, 'E': sp.E}) for q in v])
for k, d in enumerate(M.get('eigs', [])):
    A = MxE(d['A']); dd = d.get('desc', '')
    for lv, v in d.get('pairs', []):
        lv = sp.sympify(str(lv), locals={'I': sp.I}); v = VxE(v)
        chk(any(q != 0 for q in v) and sp.simplify(A * v - lv * v) == sp.zeros(A.rows, 1), f'eigs[{k}] {dd}: A v ≠ λ v（λ = {lv}, v = {list(v)}, Av = {list(sp.simplify(A*v))}）')
    if 'charpoly' in d:
        cp = (A - lam * sp.eye(A.rows)).det(); chk(sp.expand(cp - sp.sympify(d['charpoly'], locals={'l': lam})) == 0, f'eigs[{k}] {dd}: det(A − λI) = {sp.factor(cp)}')
    if 'evals' in d:
        ev = A.eigenvals(); got = sorted([str(sp.nsimplify(x)) for x, m in ev.items() for _ in range(m)]); want = sorted([str(sp.nsimplify(sp.sympify(str(x), locals={'I': sp.I}))) for x in d['evals']])
        chk(got == want, f'eigs[{k}] {dd}: 特征值 = {got}')
for k, d in enumerate(M.get('diag', [])):
    A, X, D = MxE(d['A']), MxE(d['X']), MxE(d['D']); dd = d.get('desc', '')
    chk(X.det() != 0 and D == sp.diag(*[D[i, i] for i in range(D.rows)]), f'diag[{k}] {dd}: X 奇异或 D 非对角')
    if X.det() != 0: chk(sp.simplify(X * D * X.inv() - A) == sp.zeros(*A.shape), f'diag[{k}] {dd}: XDX⁻¹ = {sp.simplify(X*D*X.inv()).tolist()}')
for k, d in enumerate(M.get('expm', [])):
    A = MxE(d['A']); E_ = (A * t).exp() if d.get('t') else A.exp()
    chk(sp.simplify(E_ - MxE(d['val'])) == sp.zeros(*A.shape), f'expm[{k}] {d.get("desc","")}: e^A = {sp.simplify(E_).tolist()}')
for k, d in enumerate(M.get('ivp', [])):
    A, Y0, Y = MxE(d['A']), VxE(d['Y0']), VxE(d['Y']); dd = d.get('desc', '')
    chk(sp.simplify(Y.diff(t) - A * Y) == sp.zeros(A.rows, 1), f'ivp[{k}] {dd}: Y′ ≠ AY')
    chk(sp.simplify(Y.subs(t, 0) - Y0) == sp.zeros(A.rows, 1), f'ivp[{k}] {dd}: Y(0) = {list(Y.subs(t, 0))}')
for k, d in enumerate(M.get('svd', [])):
    A, U, S_, V = MxE(d['A']), MxE(d['U']), MxE(d['S']), MxE(d['V']); dd = d.get('desc', '')
    chk(sp.simplify(U.T * U - sp.eye(U.cols)) == sp.zeros(U.cols, U.cols) and sp.simplify(V.T * V - sp.eye(V.cols)) == sp.zeros(V.cols, V.cols), f'svd[{k}] {dd}: U 或 V 不正交')
    sg = [S_[i, i] for i in range(min(S_.shape))]
    chk(all(S_[i, j] == 0 for i in range(S_.rows) for j in range(S_.cols) if i != j) and all(sp.simplify(x) >= 0 for x in sg) and all(sp.simplify(sg[i] - sg[i + 1]) >= 0 for i in range(len(sg) - 1)), f'svd[{k}] {dd}: Σ 不是非负递减对角')
    chk(sp.simplify(U * S_ * V.T - A) == sp.zeros(*A.shape), f'svd[{k}] {dd}: UΣVᵀ = {sp.simplify(U*S_*V.T).tolist()}')
for k, d in enumerate(M.get('posdef', [])):
    A = MxE(d['A']); dd = d.get('desc', '')
    if 'minors' in d: mn = [A[:i, :i].det() for i in range(1, A.rows + 1)]; chk([sp.simplify(x) for x in mn] == [sp.sympify(str(x)) for x in d['minors']], f'posdef[{k}] {dd}: 顺序主子式 = {mn}')
    chk(bool(A.is_positive_definite) == d['pd'], f'posdef[{k}] {dd}: 正定 = {A.is_positive_definite}')
for k, d in enumerate(M.get('chol', [])):
    A, Lm = MxE(d['A']), MxE(d['L']); dd = d.get('desc', '')
    chk(all(Lm[i, j] == 0 for i in range(Lm.rows) for j in range(i + 1, Lm.cols)) and all(sp.simplify(Lm[i, i]) > 0 for i in range(Lm.rows)), f'chol[{k}] {dd}: L 不是对角为正的下三角')
    chk(sp.simplify(Lm * Lm.T - A) == sp.zeros(*A.shape), f'chol[{k}] {dd}: LLᵀ = {sp.simplify(Lm*Lm.T).tolist()}')
for k, d in enumerate(M.get('ldl', [])):
    A, Lm, D = MxE(d['A']), MxE(d['L']), MxE(d['D']); dd = d.get('desc', '')
    chk(all(Lm[i, i] == 1 for i in range(Lm.rows)) and all(Lm[i, j] == 0 for i in range(Lm.rows) for j in range(i + 1, Lm.cols)), f'ldl[{k}] {dd}: L 不是单位下三角')
    chk(sp.simplify(Lm * D * Lm.T - A) == sp.zeros(*A.shape), f'ldl[{k}] {dd}: LDLᵀ = {sp.simplify(Lm*D*Lm.T).tolist()}')
for k, d in enumerate(M.get('hess', [])):
    X_, Y_ = sp.symbols('x y'); f = sp.sympify(d['f'], locals={'x': X_, 'y': Y_}); at = {X_: Q(d['at'][0]), Y_: Q(d['at'][1])}; dd = d.get('desc', '')
    chk(all(sp.diff(f, v).subs(at) == 0 for v in (X_, Y_)), f'hess[{k}] {dd}: 不是驻点')
    H = sp.hessian(f, (X_, Y_)).subs(at); chk(H == MxE(d['H']), f'hess[{k}] {dd}: H = {H.tolist()}')
    ev = list(H.eigenvals()); kind = 'min' if all(e > 0 for e in ev) else ('max' if all(e < 0 for e in ev) else 'saddle')
    chk(kind == d['kind'], f'hess[{k}] {dd}: 类型 = {kind}')

# —— 第九章：Jordan 标准形与极小多项式 ——
#   jordan[] {A, P?, J?, ranks?: {lam: [r1, r2, ...]}, minpoly?: 'expr in l'}
#   - 给了 P 与 J：验 P 可逆（det P ≠ 0）且 P⁻¹AP == J
#   - 给了 ranks：对每个特征值 lam，依次验 rank((A − lam·I)^m) == r_m（m = 1, 2, ...）
#   - 给了 minpoly：验 m(A) == O，且除去任一一次因子后（即对每个不同根去掉一个重数，或验证最小次数）不再为零矩阵
def _eval_mat_poly(A, expr):
    poly = sp.Poly(sp.expand(expr), lam)
    n = A.rows
    res = sp.zeros(n, n)
    for (deg,), coef in poly.terms():
        res += coef * (sp.eye(n) if deg == 0 else A ** deg)
    return sp.simplify(res)

for k, d in enumerate(M.get('jordan', [])):
    A = MxE(d['A']); dd = d.get('desc', ''); n = A.rows
    if 'P' in d and 'J' in d:
        Pm, Jm = MxE(d['P']), MxE(d['J'])
        detP = sp.simplify(Pm.det())
        chk(detP != 0, f'jordan[{k}] {dd}: P 奇异（det P = 0）')
        if detP != 0:
            got = sp.simplify(Pm.inv() * A * Pm)
            chk(sp.simplify(got - Jm) == sp.zeros(n, n), f'jordan[{k}] {dd}: P⁻¹AP = {got.tolist()}，写的是 {Jm.tolist()}')
    for lkey, rlist in d.get('ranks', {}).items():
        lv = sp.sympify(str(lkey), locals={'I': sp.I})
        B_ = A - lv * sp.eye(n)
        got_r = [sp.simplify(B_ ** (m + 1)).rank() for m in range(len(rlist))]
        chk(got_r == list(rlist), f'jordan[{k}] {dd}: rank((A − {lv}I)^m) = {got_r}，写的是 {rlist}')
    if 'minpoly' in d:
        mp_expr = sp.sympify(d['minpoly'], locals={'l': lam, 'I': sp.I})
        mp_val = _eval_mat_poly(A, mp_expr)
        chk(mp_val == sp.zeros(n, n), f'jordan[{k}] {dd}: minpoly(A) = {mp_val.tolist()} ≠ O')
        # 验证极小性：对极小多项式的每个不同根 r，将 (l - r) 降一次后代入 A 必须非零
        mp_poly = sp.Poly(sp.expand(mp_expr), lam)
        roots = sp.roots(mp_poly)
        if roots and sum(roots.values()) == mp_poly.degree():
            for r_val in roots:
                red_expr, rem = sp.div(mp_expr, lam - r_val, lam)
                chk(sp.simplify(rem) == 0 and _eval_mat_poly(A, red_expr) != sp.zeros(n, n),
                    f'jordan[{k}] {dd}: minpoly 不是极小的（去掉一次因子 (l − {r_val}) 后仍为零化多项式）')
        else:
            # 若无法在有理/根式上全部分解，回退对所有严格不可约因子降次检验
            _, flist = sp.factor_list(mp_expr, lam)
            for fac, _mult in flist:
                red_expr, rem = sp.div(mp_expr, fac, lam)
                chk(sp.simplify(rem) == 0 and _eval_mat_poly(A, red_expr) != sp.zeros(n, n),
                    f'jordan[{k}] {dd}: minpoly 不是极小的（去掉因子 {fac} 后仍为零化多项式）')

for m in bad: print('✗', m)
print(f'{ok} 项通过')
print('MATHCHECK PASS' if not bad else f'MATHCHECK FAIL {len(bad)}')
sys.exit(1 if bad else 0)
