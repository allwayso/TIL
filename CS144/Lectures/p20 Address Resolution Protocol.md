---
title: p20 · Address Resolution Protocol
date: 2026-12-16
series: CS144 · Lectures
episode: 20
tags: [CS144,forwarding]
---

```
      主机 A                 路由器 Gateway                 主机 B
  ┌──────────┐          ┌───────────────────┐          ┌──────────┐
  │          │          │                   │          │          │
  │    A     ├──────────┤ G1             G2 ├──────────┤    B     │
  │          │          │                   │          │          │
  └──────────┘          └───────────────────┘          └──────────┘

  192.168.0.5       192.168.0.1     171.43.22.8       171.43.22.5
     MAC_A             MAC_G1          MAC_G2            MAC_B

  └──────── 左侧局域网 ────────┘    └──────── 右侧局域网 ────────┘
```

conclusion: 当只知道目标的 IP 地址而不知道链路层地址时，使用 ARP 来获取链路层地址。本节还稍微讨论了一下链路层的工作。

main example:
	- Case: now host A wants to send a package to host B, but it doesn't have the link layer address of Gateway and B in its ARP cache
	- link layer destination: mark the address of next hop (next router)
	- steps:
		1. A finds that B is not in the same LAN through netmask
		2. A needs to send the package to gateway G1 first
		3. A doesn't know the link layer address of G1
		4. A broad cast an ARP request to get the link layer address of G1
		5. Gateway replies to the request and A gets it
		6. A encapsulates the ethernet header and sends to G1
		7. Gateway receives the message and finds that B can be accessed through G2
		8. Gateway repeats the ARP step to get the MAC address of B
		9. Gateway re-encapsulates the message and sends it to B through G2

> Link layer vs Network layer: 
> Network layer doesn't care about the addresses of routers or switches between source and destination, so the message of it just requires the IP address of destination
> Link layer aims at managing the path from source to destination, so the header marks the MAC address of next hop. For forwarding the message to next switch, it uses MAC table to decide the output port.
> So we can say that link layer is hop-by-hop, while network layer is end-to-end

Address Resolution Protocol (ARP):
	- Goal: the connection between network layer and link layer, to get the MAC address attached to an IP address
	- How: 
		1. the source broadcasts an ARP request in its LAN,
		2. only the device whose IP address matches the ARP request will respond


