---
title: P7 · Layering Principle
date: 2026-12-09
series: CS144 · Lectures
episode: 7
tags: [CS144, Networking, Protocol Layers]
---

Conclusion：[[Chapter1：Computer Network and Internet#1.5.1 Layered Architecture]] 同样提到了分层设计，可以参考。不过我认为，本质上分层是抽象的体现，这些关键词其实都是抽象的优点，理解了抽象就能理解分层。

Layering in the postal service:
- even the example same to textbook
- layers: user, postal service, transportation
- key words:
	- Abstraction: the user (or higher layer) don't care about the detials in low layers
	- Interface: the upper layer use interface to interact with the lower layer, which making the upgrading or replacing a single layer possible

Layering in a computer system:
- layers: edit->compile->link->execute
- key words:
	- Seperation of concerns: different layers work as different components, focusing on different service. An evident benefit from abstraction.
	- Layering don't always work well: sometimes you have to break throught the layer boundaries
		- example1: x64 processor has some special instructions that other processors doesn't
		- example2: kernels include assembly code

Reasons for layer:
- modularity:  break down a system to multiple components
- well defined service
- Reuse
- Seperation of concerns
- Continous improvement
- P2P communications

