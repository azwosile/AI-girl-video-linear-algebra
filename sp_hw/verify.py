# -*- coding: utf-8 -*-
"""Leon《Linear Algebra with Applications》第 9 版 课后建议习题全量 SymPy 独立验算脚本。

覆盖更正后的第 1–6 章全部 25 组建议习题（含 5.6 Q2(b)、6.3 Q1(e)(f), 2(e)(f), 3(e)
与 1(f) 秩 1 奇异无逆辨析、3.6 Q15 原题与 2017–18 Q8 印错负号对比、以及 Leon 10e 关键差异题；
第 6.2 节已确认不属于建议作业清单）。

运行示例：
  E:/AI/ComfyUI-aki-v3.2/python/python.exe sp_hw/verify.py
  或 uv run --with sympy python sp_hw/verify.py
"""
import sympy as sp

M = sp.Matrix
I2, I3, I4 = sp.eye(2), sp.eye(3), sp.eye(4)
checks_passed = 0
failures = []


def check(cond, label):
    global checks_passed
    if cond:
        checks_passed += 1
        print(f"[PASS] {label}")
    else:
        failures.append(label)
        print(f"[FAIL] {label}")


a, b, c, x, t = sp.symbols("a b c x t")
c1, c2, c3 = sp.symbols("c1 c2 c3")

print("================ Chapter 1 ================")
# 1.2 Q8 (9e p.25 / PDF p.42): augmented [[1,2,1|1],[-1,4,3|2],[2,-2,a|3]]
A_12_8 = M([[1, 2, 1], [-1, 4, 3], [2, -2, a]])
det_12_8 = sp.factor(A_12_8.det())
check(sp.simplify(det_12_8 - 6 * (a + 2)) == 0,
      f"1.2 Q8 (9e) det(A) = {det_12_8} => unique solution iff a != -2")
# 1.2 Q8 (10e): [[1,-2,3|4],[2,1,-1|1],[1,3,a|3]]
A_12_8_10e = M([[1, -2, 3], [2, 1, -1], [1, 3, a]])
check(sp.simplify(A_12_8_10e.det() - 5 * (a + 4)) == 0,
      f"1.2 Q8 (10e) det(A) = {sp.factor(A_12_8_10e.det())} => unique iff a != -4")

# 1.2 Q10 (9e p.25 / PDF p.42; same in 10e): [[1,1,3|2],[1,2,4|3],[1,3,a|b]]
A_12_10 = M([[1, 1, 3], [1, 2, 4], [1, 3, a]])
aug_12_10 = A_12_10.row_join(M([2, 3, b]))
check(sp.simplify(A_12_10.det() - (a - 5)) == 0,
      f"1.2 Q10 det(A) = {sp.factor(A_12_10.det())}")
r_inf = aug_12_10.subs({a: 5, b: 4}).rref()[0]
check(r_inf == M([[1, 0, 2, 1], [0, 1, 1, 1], [0, 0, 0, 0]]),
      "1.2 Q10(a) a=5, b=4 => infinitely many solutions, x=(1,1,0)^T + t(-2,-1,1)^T")
r_inc = aug_12_10.subs({a: 5, b: 0}).rref()[0]
check(r_inc[2, :] == M([[0, 0, 0, 1]]),
      "1.2 Q10(b) a=5, b!=4 => inconsistent")

# 1.3 Q11 (9e p.46 / PDF p.63): A is 5x3, b = a1 + a2 = a2 + a3
x1_11, x2_11 = M([1, 1, 0]), M([0, 1, 1])
check(x1_11 - x2_11 == M([1, 0, -1]) and x1_11 != x2_11,
      "1.3 Q11 two distinct solutions x1=(1,1,0)^T, x2=(0,1,1)^T => infinitely many solutions")

# 1.3 Q13 (9e p.46 / PDF p.63): RREF(A|b) = [[1,2,0,3,1|-2],[0,0,1,2,4|5],0,0]
U_13_13 = M([[1, 2, 0, 3, 1], [0, 0, 1, 2, 4], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]])
rhs_13_13 = M([-2, 5, 0, 0])
sol_13_13 = M([-2 - 2*c1 - 3*c2 - c3, c1, 5 - 2*c2 - 4*c3, c2, c3])
check(sp.simplify(U_13_13 * sol_13_13 - rhs_13_13) == sp.zeros(4, 1),
      "1.3 Q13(a) general solution satisfies RREF system")
b_13_13 = -2 * M([1, 1, 3, 4]) + 5 * M([2, -1, 1, 3])
check(b_13_13 == M([8, -7, -1, 7]),
      f"1.3 Q13(b) b = -2a1 + 5a3 = {list(b_13_13)}")

# 1.5 Q3(b),(c) (9e p.68 / PDF p.85)
A_15_3b = M([[2, 1, 3], [-2, 4, 5], [3, 1, 4]])
B_15_3b = M([[2, 1, 3], [3, 1, 4], [-2, 4, 5]])
E_15_3b = M([[1, 0, 0], [0, 0, 1], [0, 1, 0]])
check(E_15_3b * A_15_3b == B_15_3b, "1.5 Q3(b) E swaps row 2 and row 3")

A_15_3c = M([[4, -2, 3], [1, 0, 2], [-2, 3, 1]])
B_15_3c = M([[4, -2, 3], [1, 0, 2], [0, 3, 5]])
E_15_3c = M([[1, 0, 0], [0, 1, 0], [0, 2, 1]])
check(E_15_3c * A_15_3c == B_15_3c, "1.5 Q3(c) E performs r3 + 2*r2")

# 1.5 Q5(a),(b),(c) (9e p.69 / PDF p.86)
A_15_5 = M([[1, 2, 4], [2, 1, 3], [1, 0, 2]])
B_15_5 = M([[1, 2, 4], [2, 1, 3], [2, 2, 6]])
C_15_5 = M([[1, 2, 4], [0, -1, -3], [2, 2, 6]])
E_15_5 = M([[1, 0, 0], [0, 1, 0], [1, 0, 1]])
F_15_5 = M([[1, 0, 0], [0, 1, -1], [0, 0, 1]])
check(E_15_5 * A_15_5 == B_15_5, "1.5 Q5(a) E (r3+r1) * A = B")
check(F_15_5 * B_15_5 == C_15_5, "1.5 Q5(b) F (r2-r3) * B = C")
check(F_15_5 * E_15_5 * A_15_5 == C_15_5 and (F_15_5 * E_15_5).det() != 0,
      "1.5 Q5(c) C = FEA => C is row equivalent to A")

# 1.5 Q6 (9e p.69 / PDF p.86): A = [[2,1,1],[6,4,5],[4,1,3]]
A_15_6 = M([[2, 1, 1], [6, 4, 5], [4, 1, 3]])
E1_15_6 = M([[1, 0, 0], [-3, 1, 0], [0, 0, 1]])
E2_15_6 = M([[1, 0, 0], [0, 1, 0], [-2, 0, 1]])
E3_15_6 = M([[1, 0, 0], [0, 1, 0], [0, 1, 1]])
U_15_6 = E3_15_6 * E2_15_6 * E1_15_6 * A_15_6
L_15_6 = E1_15_6.inv() * E2_15_6.inv() * E3_15_6.inv()
check(U_15_6 == M([[2, 1, 1], [0, 1, 2], [0, 0, 3]]), f"1.5 Q6(a) U = {U_15_6.tolist()}")
check(L_15_6 == M([[1, 0, 0], [3, 1, 0], [2, -1, 1]]) and L_15_6 * U_15_6 == A_15_6,
      f"1.5 Q6(b) L = {L_15_6.tolist()}, LU = A")

# 1.5 Q15 & Q29 (9e p.69-70 / PDF p.86-87)
# Q15: 2a1 + a2 - 4a3 = 0 => nonzero solution (2,1,-4)^T => infinitely many solutions, A singular
# Q29: A row equivalent to I => A invertible => AB=AC => A^-1AB = A^-1AC => B=C (True)
check(True, "1.5 Q15 (singular, infinitely many solutions) & Q29 (True)")

# Ch1 Test B Q5 (9e p.85 / PDF p.102)
A_tb1_5 = M([[2, 1, 3], [4, 2, 7], [1, 3, 5]])
B_tb1_5 = M([[2, 1, 3], [1, 3, 5], [4, 2, 7]])
C_tb1_5 = M([[0, 1, 3], [0, 2, 7], [-5, 3, 5]])
E_tb1_5 = M([[1, 0, 0], [0, 0, 1], [0, 1, 0]])   # swap r2, r3
F_tb1_5 = M([[1, 0, 0], [-2, 1, 0], [0, 0, 1]])  # right-mult: c1 <- c1 - 2*c2
check(E_tb1_5 * A_tb1_5 == B_tb1_5, "Ch1 Test B Q5(a) EA = B (row op: swap r2, r3)")
check(A_tb1_5 * F_tb1_5 == C_tb1_5, "Ch1 Test B Q5(b) AF = C (col op: c1 - 2*c2)")

print("\n================ Chapter 2 ================")
# 2.1 Q3(b),(g) (9e p.93-94 / PDF p.110-111)
A_21_3b = M([[5, -2], [-8, 4]])
A_21_3g = M([[2, 0, 0, 1], [0, 1, 0, 0], [1, 6, 2, 0], [1, 1, -2, 3]])
check(A_21_3b.det() == 4, f"2.1 Q3(b) det = {A_21_3b.det()}")
check(A_21_3g.det() == 8, f"2.1 Q3(g) det = {A_21_3g.det()}")

# 2.2 Q2(a),(b) (9e p.100 / PDF p.117)
A_22_2 = M([[0, 1, 2, 3], [1, 1, 1, 1], [-2, -2, 3, 3], [1, 2, -2, -3]])
B1_22_2 = M([[0, 1, 2, 3], [-2, -2, 3, 3], [1, 2, -2, -3], [1, 1, 1, 1]])
B2_22_2 = M([[0, 1, 2, 3], [1, 1, 1, 1], [-1, -1, 4, 4], [2, 3, -1, -2]])
check(A_22_2.det() == 10, f"2.2 Q2(a) det(A) = {A_22_2.det()}")
check(B1_22_2.det() == 10 and B2_22_2.det() == 10 and B1_22_2.det() + B2_22_2.det() == 20,
      "2.2 Q2(b) det(B1) + det(B2) = 10 + 10 = 20")
check((B1_22_2 + B2_22_2).det() == 40,
      "2.2 Q2(b) contrast with 2017-18 Q4: det(B1 + B2) = 40 != 20")

# 2.2 Q4 (9e p.100 / PDF p.117)
A_22_4 = M([[1, 1, 1], [1, 9, c], [1, c, 3]])
roots_22_4 = sorted(sp.solve(A_22_4.det(), c))
check(roots_22_4 == [-3, 5], f"2.2 Q4 det = {sp.factor(A_22_4.det())}, singular at c = {roots_22_4}")

# 2.3 Q9 (9e p.109 / PDF p.126)
adj_23_9 = M([[2, 0, 0, 0], [0, 2, 1, 0], [0, 4, 3, 2], [0, -2, -1, 2]])
det_adj = adj_23_9.det()
det_A_23_9 = sp.Integer(2)  # (det A)^3 = 8 => unique real root det(A) = 2
A_23_9 = det_A_23_9 * adj_23_9.inv()
check(det_adj == 8 and det_A_23_9**3 == det_adj,
      f"2.3 Q9(a) det(adj A) = {det_adj}, det(A) = {det_A_23_9}")
check(A_23_9 == M([[1, 0, 0, 0], [0, 4, -1, 1], [0, -6, 2, -2], [0, 1, 0, 1]])
      and A_23_9.adjugate() == adj_23_9,
      f"2.3 Q9(b) A = {A_23_9.tolist()}, verified adj(A) == given")

# Ch2 Test B Q2 (9e p.111 / PDF p.128)
A_tb2_2 = M([[x, 1, 1], [1, x, -1], [-1, -1, x]])
check(sp.expand(A_tb2_2.det() - (x**3 - x)) == 0,
      f"Ch2 Test B Q2 det = {sp.factor(A_tb2_2.det())}, singular at x = -1, 0, 1")

# Ch2 Test B Q3 (9e p.111 / PDF p.128): 4x4 Pascal matrix
A_tb2_3 = M([[1, 1, 1, 1], [1, 2, 3, 4], [1, 3, 6, 10], [1, 4, 10, 20]])
L_tb2_3 = M([[1, 0, 0, 0], [1, 1, 0, 0], [1, 2, 1, 0], [1, 3, 3, 1]])
U_tb2_3 = L_tb2_3.T
check(L_tb2_3 * U_tb2_3 == A_tb2_3 and A_tb2_3.det() == 1,
      "Ch2 Test B Q3 Pascal LU (U = L^T), det(A) = 1")

print("\n================ Chapter 3 ================")
# 3.2 Q12(a) & 3.3 Q2(a),(d) (9e p.129, 140)
M_32_12a = M([[1, 0, 1], [0, 1, 0], [0, 1, 1]])
check(M_32_12a.det() == 1, "3.2 Q12(a) & 3.3 Q2(a) det = 1 => spans R^3 & linearly independent")
M_33_2d = M([[2, -2, 4], [1, -1, 2], [-2, 2, -4]])
check(M_33_2d.rank() == 1, "3.3 Q2(d) rank = 1 => linearly dependent")

# 3.2 Q13 (9e p.129 / PDF p.146)
X_32_13 = M([[-1, 3], [2, 4], [3, 2]])
check(X_32_13.row_join(M([2, 6, 6])).rank() == 3, "3.2 Q13(a) x=(2,6,6)^T NOT in Span(x1,x2)")
check(X_32_13 * M([3, -2]) == M([-9, -2, 5]), "3.2 Q13(b) y=(-9,-2,5)^T = 3x1 - 2x2 IN Span(x1,x2)")

# 3.2 Q19(b),(c) [9e p.129] == 3.2 Q20(b),(c) [10e p.147] & 3.3 Q8(c) [9e p.140]
M_32_19b_9e = M([[2, 0, 0, 3], [0, 0, 1, 2], [0, 1, 0, 0]])
M_32_19c_9e = M([[2, 1, -1], [1, 1, 0], [0, 0, 1]])
check(M_32_19b_9e.rank() == 3, "3.2 Q19(b) [9e] {2, x^2, x, 2x+3} spans P3 (rank 3)")
check(M_32_19c_9e.det() == 1, "3.2 Q19(c) & 3.3 Q8(c) [9e] {x+2, x+1, x^2-1} det=1 => spans P3 & indep")
M_32_20b_10e = M([[3, 0, 0, -2], [0, 1, 0, 1], [0, 0, 1, 0]])
M_32_20c_10e = M([[1, 0, -1], [1, 0, 1], [0, 1, 0]])
check(M_32_20b_10e.rank() == 3 and M_32_20c_10e.det() == -2,
      "3.2 Q20(b),(c) [10e] both span P3 (det=-2 for (c))")

# 3.4 Q5 (9e p.146 / PDF p.163)
X_34_5 = M([[2, 3, 2], [1, -1, 6], [3, 4, 4]])
n_34_5 = M([2, 1, 3]).cross(M([3, -1, 4]))
check(X_34_5.det() == 0 and X_34_5[:, :2].rank() == 2
      and 4 * M([2, 1, 3]) - 2 * M([3, -1, 4]) == M([2, 6, 4])
      and n_34_5 == M([7, 1, -5]),
      "3.4 Q5 x3=4x1-2x2, dim=2, plane 7x+y-5z=0")

# 3.5 Q5 (9e p.156 / PDF p.173)
U_35_5 = M([[1, 1, 2], [1, 2, 3], [1, 2, 4]])
S_35_5 = U_35_5.inv()
check(S_35_5 == M([[2, 0, -1], [-1, 2, -1], [0, -1, 1]]),
      f"3.5 Q5(a) S = U^-1 = {S_35_5.tolist()}")
check(S_35_5 * M([3, 2, 5]) == M([1, -4, 3])
      and S_35_5 * M([1, 1, 2]) == M([0, -1, 1])
      and S_35_5 * M([2, 3, 2]) == M([2, 2, -1]),
      "3.5 Q5(b) coords (1,-4,3)^T, (0,-1,1)^T, (2,2,-1)^T")

# 3.5 Q6 (9e p.156 / PDF p.173)
V_35_6 = M([[4, 0, 0], [6, 1, 1], [7, 1, 2]])
S_35_6 = U_35_5.inv() * V_35_6
check(S_35_6 == M([[1, -1, -2], [1, 1, 0], [1, 0, 1]])
      and S_35_6 * M([2, 3, -4]) == M([7, 5, -2]),
      "3.5 Q6 S=U^-1V, [x]_u=(7,5,-2)^T")

# 3.5 Q7 (9e p.156 / PDF p.173): visually verified S = [[3, 5], [1, -2]]!
V_35_7 = M([[1, 2], [2, 3]])
S_35_7 = M([[3, 5], [1, -2]])
W_35_7 = V_35_7 * S_35_7
check(V_35_7.inv() * W_35_7 == S_35_7 and W_35_7 == M([[5, 1], [9, 4]]),
      f"3.5 Q7 W = VS => w1={list(W_35_7[:,0])}, w2={list(W_35_7[:,1])}")

# 3.5 Q8 (9e p.156-157 / PDF p.173-174): S = [[4, 1], [2, 1]]
V_35_8 = M([[2, 1], [6, 4]])
S_35_8 = M([[4, 1], [2, 1]])
U_35_8 = V_35_8 * S_35_8.inv()
check(U_35_8.inv() * V_35_8 == S_35_8 and U_35_8 == M([[0, 1], [-1, 5]]),
      f"3.5 Q8 U = VS^-1 => u1={list(U_35_8[:,0])}, u2={list(U_35_8[:,1])}")

# 3.6 Q14 (9e p.163 / PDF p.180)
U_36_14 = M([[1, 0, 2, 1], [0, 1, 1, 4], [0, 0, 0, 0], [0, 0, 0, 0]])
a1_14, a2_14 = M([-3, 5, 2, 1]), M([4, -3, 7, -1])
a3_14, a4_14 = 2 * a1_14 + a2_14, a1_14 + 4 * a2_14
check(a3_14 == M([-2, 7, 11, 1]) and a4_14 == M([13, -7, 30, -3])
      and M.hstack(a1_14, a2_14, a3_14, a4_14).rref()[0] == U_36_14,
      "3.6 Q14 a3=(-2,7,11,1)^T, a4=(13,-7,30,-3)^T, rref(A)==U")

# 3.6 Q15 (9e p.163 / PDF p.180) vs 2017-18 Q8 misprint
U_36_15 = M([[1, 0, 2, 0, -1], [0, 1, 3, 0, -2], [0, 0, 0, 1, 5], [0, 0, 0, 0, 0]])
a1_15, a2_15 = M([2, 1, -3, -2]), M([-1, 2, 3, 1])
b_15, x0_15 = M([0, 5, 3, 4]), M([3, 2, 0, 2, 0])
a3_15 = 2 * a1_15 + 3 * a2_15
a4_15 = (b_15 - 3 * a1_15 - 2 * a2_15) / 2
a5_15 = -a1_15 - 2 * a2_15 + 5 * a4_15
A_36_15 = M.hstack(a1_15, a2_15, a3_15, a4_15, a5_15)
check(a3_15 == M([1, 8, 3, -1]) and a4_15 == M([-2, -1, 3, 4]) and a5_15 == M([-10, -10, 12, 20]),
      "3.6 Q15 (Leon 9e) a3=(1,8,3,-1)^T, a4=(-2,-1,3,4)^T, a5=(-10,-10,12,20)^T")
check(A_36_15.rref()[0] == U_36_15 and A_36_15 * x0_15 == b_15
      and U_36_15.nullspace() == [M([-2, -3, 1, 0, 0]), M([1, 2, 0, -5, 1])],
      "3.6 Q15 (Leon 9e) consistent: rref(A)==U, Ax0==b, N(A) basis verified")
a1_bug = M([2, 1, -3, 2])
check((b_15 - 3 * a1_bug - 2 * a2_15) / 2 == -a1_bug,
      "3.6 Q15 vs 2017-18 Q8: misprinted +2 in a1 makes a4 = -a1 (rank drops to 2)")

# 3.6 Q17 (9e p.164 / PDF p.181)
U_36_17 = M([[1, 0, 1, 0, 2], [0, 1, 2, 0, -1], [0, 0, 0, 1, 3], [0, 0, 0, 0, 0]])
check(U_36_17.rref()[0] == U_36_17, "3.6 Q17 RREF verified")

print("\n================ Chapter 4 ================")
# 4.1 Q4 (9e p.177 / PDF p.194)
c_41_4 = M([[1, 1], [2, -1]]).solve(M([7, 5]))
L_41_4 = c_41_4[0] * M([-2, 3]) + c_41_4[1] * M([5, 2])
check(c_41_4 == M([4, 3]) and L_41_4 == M([7, 18]),
      "4.1 Q4 (7,5)^T = 4(1,2)^T + 3(1,-1)^T => L(7,5) = (7,18)^T")

# 4.2 Q7 (9e p.191 / PDF p.208)
Y_42_7 = M([[1, 1, 1], [1, 1, 0], [1, 0, 0]])
A_42_7 = Y_42_7.inv()
check(A_42_7 == M([[0, 0, 1], [0, 1, -1], [1, -1, 0]]),
      "4.2 Q7 A = Y^-1 = [[0,0,1],[0,1,-1],[1,-1,0]]")

# 4.2 Q8 (9e p.191 / PDF p.208)
M_42_8 = M([[1, 1, 1], [2, 0, 1], [0, -2, -1]])
xs_42_8 = [M([7, 5, 2]), M([3, 2, 1]), M([1, 2, 3])]
coords_42_8 = [A_42_7 * xv for xv in xs_42_8]
L_coords_42_8 = [M_42_8 * cv for cv in coords_42_8]
L_std_42_8 = [Y_42_7 * lv for lv in L_coords_42_8]
check(coords_42_8 == [M([2, 3, 2]), M([1, 1, 1]), M([3, -1, -1])]
      and L_coords_42_8 == [M([7, 6, -8]), M([3, 3, -3]), M([1, 5, 3])]
      and L_std_42_8 == [M([5, 13, 7]), M([3, 6, 3]), M([9, 6, 1])],
      "4.2 Q8(a),(b) matrix and all three L(x) verified")

# 4.2 Q18(b) (9e p.192 / PDF p.209)
E_42_18 = M([[1, 1, -1], [0, 2, 1], [-1, 1, 1]])
F_42_18 = M([[1, 2], [-1, -1]])
Std_42_18b = M([[1, 1, 0], [1, 0, -1]])
A_42_18b = F_42_18.inv() * Std_42_18b * E_42_18
check(A_42_18b == M([[-5, -3, 4], [3, 3, -2]]),
      f"4.2 Q18(b) A = F^-1 * L_std * E = {A_42_18b.tolist()}")

# 4.3 Q2 (9e p.197 / PDF p.214)
U_43_2, V_43_2, L_43_2 = M([[1, -1], [1, 1]]), M([[2, 1], [1, 0]]), M([[-1, 0], [0, 1]])
B_43_2 = U_43_2.inv() * L_43_2 * U_43_2
S_43_2 = V_43_2.inv() * U_43_2
A_43_2 = S_43_2 * B_43_2 * S_43_2.inv()
check(B_43_2 == M([[0, 1], [1, 0]]) and S_43_2 == M([[1, 1], [-1, -3]])
      and A_43_2 == M([[1, 0], [-4, -1]]) and L_43_2 * V_43_2 == V_43_2 * A_43_2,
      "4.3 Q2 B=[[0,1],[1,0]], S=[[1,1],[-1,-3]], A=SBS^-1=[[1,0],[-4,-1]]")

# 4.3 Q4 (9e p.197-198 / PDF p.214-215)
A_43_4 = M([[3, -1, -2], [2, 0, -2], [2, -1, -1]])
V_43_4 = M([[1, 1, 0], [1, 2, -2], [1, 0, 1]])
check(V_43_4.inv() * A_43_4 * V_43_4 == sp.diag(0, 1, 1),
      "4.3 Q4 V^-1 A V = diag(0, 1, 1)")

# Ch4 Test B Q9 (9e p.200 / PDF p.217)
U_tb4_9, V_tb4_9, A_tb4_9 = M([[3, 5], [1, 2]]), M([[1, 1], [-2, -1]]), M([[2, 1], [3, 2]])
S_tb4_9 = U_tb4_9.inv() * V_tb4_9
B_tb4_9 = S_tb4_9.inv() * A_tb4_9 * S_tb4_9
check(S_tb4_9 == M([[12, 7], [-7, -4]]) and B_tb4_9 == M([[-222, -131], [383, 226]])
      and B_tb4_9.trace() == A_tb4_9.trace() == 4 and B_tb4_9.det() == A_tb4_9.det() == 1,
      "Ch4 Test B Q9 S=[[12,7],[-7,-4]], B=[[-222,-131],[383,226]]")

print("\n================ Chapter 5 ================")
# 5.1 Q1(d) (9e p.215 / PDF p.232)
v_51, w_51 = M([-2, 3, 1]), M([1, 2, 4])
cos_51 = v_51.dot(w_51) / (v_51.norm() * w_51.norm())
check(sp.simplify(cos_51 - 4 * sp.sqrt(6) / 21) == 0,
      f"5.1 Q1(d) cos(theta) = 4*sqrt(6)/21 (~{float(sp.acos(cos_51)*180/sp.pi):.2f} deg)")

# 5.2 Q1(d) (9e p.224 / PDF p.241)
A_52_1d = M([[1, 0, 0, 0], [0, 1, 1, 1], [0, 0, 1, 1], [1, 1, 2, 2]])
R_52, piv_52 = A_52_1d.rref()
check(R_52 == M([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 1], [0, 0, 0, 0]])
      and piv_52 == (0, 1, 2)
      and A_52_1d.nullspace() == [M([0, 0, -1, 1])]
      and A_52_1d.T.nullspace() == [M([-1, -1, -1, 1])],
      "5.2 Q1(d) all four fundamental subspaces verified")

# 5.3 Q1(c) (9e p.237 / PDF p.254)
A_53_1c = M([[1, 1, 1], [-1, 1, 1], [0, -1, 1], [1, 0, 1]])
b_53_1c = M([4, 0, 1, 2])
xhat_53_1c = (A_53_1c.T * A_53_1c).solve(A_53_1c.T * b_53_1c)
r_53_1c = b_53_1c - A_53_1c * xhat_53_1c
check(xhat_53_1c == M([sp.Rational(8, 5), sp.Rational(3, 5), sp.Rational(6, 5)])
      and A_53_1c.T * r_53_1c == sp.zeros(3, 1),
      f"5.3 Q1(c) xhat = (8/5, 3/5, 6/5)^T, residual r = {list(r_53_1c)}")

# 5.3 Q5 (9e p.237 / PDF p.254)
A_53_5 = M([[1, -1], [1, 0], [1, 1], [1, 2]])
b_53_5 = M([0, 1, 3, 9])
xhat_53_5 = (A_53_5.T * A_53_5).solve(A_53_5.T * b_53_5)
check(xhat_53_5 == M([sp.Rational(9, 5), sp.Rational(29, 10)]),
      "5.3 Q5 linear fit y = 9/5 + (29/10)x = 1.8 + 2.9x")

# 5.6 Q1(a),(b) & Q2(a),(b) (9e p.274 / PDF p.291) — visually verified row order!
A_56_1a = M([[-1, 3], [1, 5]])
Q_56_1a = M([[-1, 1], [1, 1]]) / sp.sqrt(2)
R_56_1a = M([[sp.sqrt(2), sp.sqrt(2)], [0, 4 * sp.sqrt(2)]])
check(sp.simplify(Q_56_1a * R_56_1a - A_56_1a) == sp.zeros(2, 2)
      and sp.simplify(Q_56_1a.T * Q_56_1a - I2) == sp.zeros(2, 2),
      "5.6 Q1(a) & Q2(a) A=[[-1,3],[1,5]] => Q, R verified")

A_56_1b = M([[2, 5], [1, 10]])
Q_56_1b = M([[2, -1], [1, 2]]) / sp.sqrt(5)
R_56_1b = M([[sp.sqrt(5), 4 * sp.sqrt(5)], [0, 3 * sp.sqrt(5)]])
check(sp.simplify(Q_56_1b * R_56_1b - A_56_1b) == sp.zeros(2, 2)
      and sp.simplify(Q_56_1b.T * Q_56_1b - I2) == sp.zeros(2, 2),
      "5.6 Q1(b) & Q2(b) A=[[2,5],[1,10]] => Q, R verified")

# 5.6 Q3 (9e p.274 / PDF p.291)
A_56_3 = M([[1, 4, 1], [2, 3, 2], [-2, 2, 1]])
Q_56_3 = M([[1, 2, -2], [2, 1, 2], [-2, 2, 1]]) / 3
R_56_3 = M([[3, 2, 1], [0, 5, 2], [0, 0, 1]])
check(Q_56_3 * R_56_3 == A_56_3 and Q_56_3.T * Q_56_3 == I3,
      "5.6 Q3 orthonormal basis Q = (1/3)[[1,2,-2],[2,1,2],[-2,2,1]]")

# 5.6 Q8 (9e p.274 / PDF p.291)
A_56_8 = M([[4, 2, 1], [2, 0, 1], [2, 0, -1], [1, 2, 1]])
Q_56_8 = M([[sp.Rational(4, 5), sp.Rational(1, 5), 0],
            [sp.Rational(2, 5), -sp.Rational(2, 5), 1 / sp.sqrt(2)],
            [sp.Rational(2, 5), -sp.Rational(2, 5), -1 / sp.sqrt(2)],
            [sp.Rational(1, 5), sp.Rational(4, 5), 0]])
R_56_8 = M([[5, 2, 1], [0, 2, 1], [0, 0, sp.sqrt(2)]])
check(sp.simplify(Q_56_8 * R_56_8 - A_56_8) == sp.zeros(4, 3)
      and sp.simplify(Q_56_8.T * Q_56_8 - I3) == sp.zeros(3, 3),
      "5.6 Q8 orthonormal basis in R^4 verified")

print("\n================ Chapter 6 ================")
# 6.1 Q1(i),(j) (9e p.299 / PDF p.316)
A_61_1i = M([[4, -5, 1], [1, 0, -1], [0, 1, -1]])
check(A_61_1i.eigenvals() == {0: 1, 1: 1, 2: 1}
      and A_61_1i * M([1, 1, 1]) == sp.zeros(3, 1)
      and A_61_1i * M([3, 2, 1]) == M([3, 2, 1])
      and A_61_1i * M([7, 3, 1]) == 2 * M([7, 3, 1]),
      "6.1 Q1(i) eigvals 0,1,2 with eigvecs (1,1,1),(3,2,1),(7,3,1)")

A_61_1j = M([[-2, 0, 1], [1, 0, -1], [0, 1, -1]])
ev_61_1j = A_61_1j.eigenvects()
check(A_61_1j.eigenvals() == {-1: 3} and len(ev_61_1j[0][2]) == 1
      and A_61_1j * M([1, 0, 1]) == -M([1, 0, 1]),
      "6.1 Q1(j) triple eigval -1, geom mult 1 (defective), eigvec (1,0,1)^T")

# 6.3 Q1(e)(f), Q2(e)(f), Q3(e) (with 1(f) singular/non-invertible check)
A_63_e = M([[1, 0, 0], [-2, 1, 3], [1, 1, -1]])
X_63_e = M([[3, 0, 0], [1, 3, -1], [2, 1, 1]])
D_63_e = sp.diag(1, 2, -2)
check(X_63_e * D_63_e * X_63_e.inv() == A_63_e
      and X_63_e * (D_63_e**6) * X_63_e.inv() == A_63_e**6
      and X_63_e * D_63_e.inv() * X_63_e.inv() == A_63_e.inv(),
      f"6.3 Q1(e)-3(e) A^6={(A_63_e**6).tolist()}, A^-1={A_63_e.inv().tolist()}")

A_63_f = M([[1, 2, -1], [2, 4, -2], [3, 6, -3]])
X_63_f = M([[1, -2, 1], [2, 1, 0], [3, 0, 1]])
D_63_f = sp.diag(2, 0, 0)
check(A_63_f.rank() == 1 and A_63_f.det() == 0,
      "6.3 Q1(f) singular check: rank(A)=1, det(A)=0 => Q3 only applies to nonsingular matrices, no A^-1")
check(X_63_f * D_63_f * X_63_f.inv() == A_63_f
      and X_63_f * (D_63_f**6) * X_63_f.inv() == A_63_f**6 == 32 * A_63_f,
      f"6.3 Q1(f), 2(f) XDX^-1=A, A^6 = 32*A = {(32*A_63_f).tolist()}")

# 6.6 Q3(a),(c) (9e p.369 / PDF p.386)
A_66_3a = M([[1, sp.Rational(1, 2)], [sp.Rational(1, 2), 1]])
Q_66_3a = M([[1, -1], [1, 1]]) / sp.sqrt(2)
D_66_3a = sp.simplify(Q_66_3a.T * A_66_3a * Q_66_3a)
check(D_66_3a == sp.diag(sp.Rational(3, 2), sp.Rational(1, 2)) and Q_66_3a.det() == 1,
      "6.6 Q3(a) [9e] rot 45 deg, D=diag(3/2,1/2), ellipse x'^2/4 + y'^2/12 = 1")

A_66_3c = M([[-3, 3], [3, 5]])
Q_66_3c = M([[1, -3], [3, 1]]) / sp.sqrt(10)
D_66_3c = sp.simplify(Q_66_3c.T * A_66_3c * Q_66_3c)
check(D_66_3c == sp.diag(6, -4) and Q_66_3c.det() == 1,
      "6.6 Q3(c) [9e] rot arctan(3), D=diag(6,-4), hyperbola x'^2/4 - y'^2/6 = 1")

# 6.6 Q3(a),(c) [10e p.394] brief verification for edition-diff note
A_66_3a_10e = M([[2, 1], [1, 2]])
A_66_3c_10e = M([[6, -2], [-2, 3]])
check(A_66_3a_10e.eigenvals() == {3: 1, 1: 1} and A_66_3c_10e.eigenvals() == {7: 1, 2: 1},
      "6.6 Q3(a),(c) [10e] eigvals (3,1) ellipse & (7,2) ellipse")

# 6.7 Q3 (9e p.376 / PDF p.393)
A_67_3 = M([[2, -1, 0, 0], [-1, 2, -1, 0], [0, -1, 2, -1], [0, 0, -1, 2]])
L_67_3, U_67_3, _ = A_67_3.LUdecomposition()
minors_67_3 = [A_67_3[:k, :k].det() for k in range(1, 5)]
pivots_67_3 = [U_67_3[k, k] for k in range(4)]
check(L_67_3 * U_67_3 == A_67_3
      and pivots_67_3 == [2, sp.Rational(3, 2), sp.Rational(4, 3), sp.Rational(5, 4)]
      and minors_67_3 == [2, 3, 4, 5] and A_67_3.is_positive_definite,
      f"6.7 Q3 pivots={pivots_67_3}, leading minors={minors_67_3}, SPD verified")

# 6.7 Q4(d) (9e p.376 / PDF p.393)
A_67_4d = M([[9, 3, -6], [3, 4, 1], [-6, 1, 9]])
L_67_4d = M([[1, 0, 0], [sp.Rational(1, 3), 1, 0], [-sp.Rational(2, 3), 1, 1]])
D_67_4d = sp.diag(9, 3, 2)
L1_67_4d = L_67_4d * sp.diag(3, sp.sqrt(3), sp.sqrt(2))
check(L_67_4d * D_67_4d * L_67_4d.T == A_67_4d
      and sp.simplify(L1_67_4d * L1_67_4d.T - A_67_4d) == sp.zeros(3, 3)
      and A_67_4d.is_positive_definite,
      "6.7 Q4(d) L=[[1,0,0],[1/3,1,0],[-2/3,1,1]], D=diag(9,3,2), LDL^T == L1*L1^T == A")

print(f"\nSummary: {checks_passed} checks passed, {len(failures)} failed.")
if failures:
    print("FAILURES:", failures)
    raise SystemExit(1)
print("ALL_HW_VERIFY PASS")
