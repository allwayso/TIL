---
title: P6 · Packet Switching Principle
date: 2026-11-29
series: CS144 · Lectures
episode: 6
tags: [CS144, Networking, Packet Switching]
---

packet：A self-contained unit of data that carries information necessary for it to reach its destination.

packet switching:
- definition: Independently for each arriving packet, pick its outgoing link. Send when free, hold when not free.
- routing: 
	- Don't do([Source routing](https://en.wikipedia.org/wiki/Source_routing)): The sourse specify some or every hops towards destination in the packet
		- which is very dangerous because the right of control is taken from Internet Infrastructure to unreliable sourse, so that datagrams with source routing header options usually banned in public net 
	- Do: let router(or more generally, packet switcher) choose the next hop
	- According to the forwarding table
- consequenses:
	- Independence: packet switcher don't care about the flow(a collection of datagrams) that the packet belongs to, and treating every packet independently simplify the switcher
	- Efficience: As the Internet data traffic is bursty, packet switching works more efficiently than circuit switching, as discussed here [[Chapter1：Computer Network and Internet#1.3.2 Circuit Switching]]

本部分基本被 [[Chapter1：Computer Network and Internet#1.3.1 Packet Switching]] 覆盖，不过 independence 这个视角比较不错，网络层不关心数据之间的关联，对于路由器和路由协议都是一种简化，也与分组交换的理念相适应。