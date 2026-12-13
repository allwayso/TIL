---
title: P3 · The Four-Layer Internet Model
date: 2026-11-29
series: CS144 · Lectures
episode: 3
tags: [CS144, Networking, Protocol Layers]
---

本节的内容自然没有 [[Chapter1：Computer Network and Internet#1.5.1 Layered Architecture]] 中对层次结构讲解的详细，但是也有一些值得补充的部分：
1. 四层模型，其中 link layer 包含了 [[Computer Systems A Programmer's Perspective(3rd).pdf]] 中的 link layer 和 physical layer
2. 从自下而上的视角解释协议栈，上层协议在下层的基础上提供额外服务，而书中自上而下的视角更好理解封装
3. 简要提及了 [OSI模型](https://zh.wikipedia.org/wiki/OSI%E6%A8%A1%E5%9E%8B)，对层次的划分更为细致，将应用层拆分为会话层(设定两个计算机的连接）、表示层（将数据转化为可兼容、适合传播的格式）和应用层