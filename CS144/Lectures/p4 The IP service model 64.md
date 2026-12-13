---
title: P4 · The IP Service Model
date: 2026-11-29
series: CS144 · Lectures
episode: 4
tags: [CS144, Networking, IP]
---

4 properties:
- datagram
- Unreliable
- Best effort：
	- 由于转发表错误，数据报可能被发送到错误的节点
	- 数据报可能被丢弃，而不告知发送源
- Connectionless：
	- 不建立计算机之间的连接状态
	- 数据报之间相互独立

Why IP service simple：
- end-to-end principle：复杂协议在端系统实现，在中间节点保持简单
- Effectiveness：更高的传输效率和更低的维护成本
- Avoid Overdesign：将可靠性留给上层实现，保留 UDP 等非可靠连接方式的可能
- Generality：IP 协议几乎不对链路层做预设，使其能够适应以太网、光纤等多种链路协议

IP service details:
- TTL：为了防止数据报陷入无止尽的循环链路
- Fragment：对长数据进行切片
- Checksum：校验目的地是否符合预期
- options：可选字段供路由器提供额外服务