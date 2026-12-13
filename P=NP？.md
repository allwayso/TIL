---
title: P=NP？
date: 2026-12-09
series:
episode:
tags: [Algorithms, Complexity Theory, P vs NP]
---

- 漫士沉思录：https://www.bilibili.com/video/BV1Ntxr6xE7Y
- zh-Wiki：[P/NP问题 - 维基百科，自由的百科全书](https://zh.wikipedia.org/wiki/P/NP%E9%97%AE%E9%A2%98)
- Wiki：[P versus NP problem - Wikipedia](https://en.wikipedia.org/wiki/P_versus_NP_problem)

### P 和 NP

polynomial(P)：
- 概述：如果一个问题确定可以在多项式时间内解决，则为 P 问题
- P 的形式化定义：$L\in\mathrm{P}$ 当且仅当存在一台确定性图灵机 $M$ 和一个多项式 $p$，使得对任意 $x\in\{0,1\}^*$，同时满足
$$
\begin{aligned}
T_M(x) &\le p(|x|),\\
M(x)=1 &\iff x\in L.
\end{aligned}
$$
- 其中 $T_M(x)$ 是 $M$ 在输入 $x$ 上运行到停机所需的步数。$M$ 接受时输出 $1$，拒绝时输出 $0$。

noderterministic time(NP)：
- 概述：如果一个问题能够在多项式时间内验证，则称为 NP 问题
- NP 的形式化定义：$L\in\mathrm{NP}$ 当且仅当存在一个确定性验证器 $V$ 和一个多项式 $q$，使得 $V(x,w)$ 的运行时间关于 $|x|+|w|$ 是多项式，并且对任意 $x\in\{0,1\}^*$，都有
$$
x\in L
\iff
\exists w\in\{0,1\}^*
\quad
\bigl(|w|\le q(|x|)\ \land\ V(x,w)=1\bigr).
$$
- 这里 $w$ 是证据。若 $x\in L$，至少有一份长度合格的证据会被接受。若 $x\notin L$，所有长度合格的证据都会被拒绝。

### NP complete

当满足以下条件时，一个问题属于 NP-Conplete：
- 它属于 NP 类
- 任何 NP 类中的问题可以在多项式时间内被规约到该问题

> 规约(Reduction)：如果用于高效解决问题 B 的算法可以用作子程序来高效求解问题A，则问题 A 可以被规约为问题 B，可以推出求解 A 不会比求解 B 更难。
> 计算复杂性理论中主要使用两种规约，多一规约和图灵规约。前者将问题 A 的实例映射到问题 B 的实例，通过 B 的求解器求解问题A 实例的答案；后者将问题 B 的求解器看作 A 中可以使用的“预言机”，可以通过多次查询“预言机”来解决问题 A。显然多一规约是更强的规约。

也就是说，如果一个 NP 完全的问题具有多项式时间的解法，则 NP 类的所有问题都有多项式时间内的解法。更一般的，一个复杂度类中的一个完全问题被解决，则该类中的所有问题都被解决。

### P vs NP

显然 P 是 NP 的子集。一般而言，由于指数复杂度随 n 的增长速度远大于多项式复杂度，从算法的角度而言，NP 算法的运行时间比 P 算法的长。

但是实际上，由于以下原因，一些 P 问题可能解决起来比 NP 更“难”：
- 实际问题中 N 大小有限
- NP 问题的启发性算法可能在绝大多数输入下复杂度不高
- P 的一些极端例子中常数项极大

### P/NP 

- 通俗定义：如果一个问题能够被快速验证，那么也能够被快速求解
- 严格定义：根据 P 和 NP 类的形式化定义，已知 P 是 NP 子集，那么 P 和 NP 是否为同一个集合

