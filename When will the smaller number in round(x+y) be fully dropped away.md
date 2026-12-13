---
title: When will the smaller number in round(x+y) be fully dropped away
date: 2026-10-06
series:
episode:
tags: [Floating Point, Rounding, IEEE 754]
---

### Definition

首先我们规定两计算数都为单精度浮点数(float)，讨论结果为两数之间的最大商。

### ULP(Unit of the Least Procision)

这个问题可以换一个表述，给定较大值x时，此时的最小精度单位为多少。这一点其实有点反直觉：浮点计算中最小精度并不是一个固定的值，在浮点加法中它取决于较大值。

### Proving

设较大值为x，x的阶数为E，与其最接近的浮点数x'为尾数表示+1，此时两数差值为 $1/(2^23)* 2^E=2^(E-23)$ ，即此时 ULP=$2^(E-23)$。但是浮点数的向偶舍去决定了并不是所有小于ULP的较小值y都会被完全丢弃。当较小值小于 ULP/2 时显然被忽略，较小值大于 ULP/2 时显然被舍入到 ULP，当等于 ULP/2 时看其是否为偶数，即尾数最低位是否为0。

所以这其实是舍入机制的一个生动案例，从计算的角度对浮点数的舍入又有了新的认知。
