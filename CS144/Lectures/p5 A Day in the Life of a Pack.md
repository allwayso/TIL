---
title: P5 · A Day in the Life of a Packet
date: 2026-11-29
series: CS144 · Lectures
episode: 5
tags: [CS144, Networking, TCP]
---

TCP 3-way handshake:
1. A->B: synchronize(SYN)
2. B->A: synchronize,acknowledge(SYN,ACK)
3. A->B: acknowledge(ACK)

TCP Byte Stream:
- network layer address: IP address
- transport layer address: TCP port

Inside the Stream:
- model: host - router - ... - router - host
- hop: connection between routers
- routers:
	- forwarding table:  choose the best match output hop 

Wireshark:
- showcase the TCP byte stream establishment and data exchange

Traceroute:
- see route packets take through Internet
