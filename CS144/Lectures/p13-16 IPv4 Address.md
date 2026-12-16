---
title: p13-16 · IPv4 Address
date: 2026-12-15
series: CS144 · Lectures
episode: 13
tags: [CS144,address,netmask]
---
conclusion: 本节主要提及 IPv4 的掩码原理、构成以及分配方法

IPv4 format:
- goal: to uniquely identify a host in an IPv4 network
- format: 32 bits long, devided into 4 parts
- example: 10.138.1.175 (the address of myself currently)

netmask:
- bitmask: bitmask is a binary pattern
	- bitmask AND: 1 means to keep the original bit, while 0 to ignore.
	- example: 11011110 AND 11110000 = 11010000
- format: same length as IPv4, begin with a substring of 1
	- example: 255.255.0.0, implified as 16/, means top-16 bit substring of 2 address required to be the same
- goal: to judge whether 2 IPv4 address are in the same network
	- rule: if address A AND netmask = address B AND netmask, A and B are in the same network
	- example: A=128.34.1.15 B=128.35.1.15 netmask=255.255.0.0 A and B not in the same network

Address assignment:
- original hierarchy: network+host
	- network to get to the correct network
	- host to get to the correct device
- (original) assignment: 3 classes, the more bits that the host field takes up, the more devices that the network covers
	- class A: begin with 0, 7 bits network, 24 bits host
	- class B: begin with 10, 14 bits network, 16 bits host
	- class C: begin with 110, 21 bits network, 8 bits host

> The major development of assignment:
> 1. 1980 (RFC 760):  uses 8 bits network and 24 bits host
> 2. 1980 (RFC 791): finds that most networks doesn't need such long host field, so it introduce class A,B,C suit for big and small networks 
> 3. 1984-85 (RFC 917): finds that different parts of a big organization can share the same network field instead of a new network, so that it introduces the conception of subnet
> 4. 1987 (RFC 1009): finds that different subnets has different sizes, so that it introduces VLSM to support subnets of different size and the subnet of subnet
> 5. 1992-93 (RFC 1338,1519): finds the seperation of 3 classes is not flexible enough, so that it introduces Classless Inter-Domain Routing (CIDR) to allocate the 32 bits space topologically

Address allocation:
- ultimate authority: [Internet Corporation for Assigned Names and Numbers (ICANN)](https://www.icann.org/)
- execution autority: [Internet Assigned Numbers Authority](https://www.iana.org/)
	- IANN aims at allocating the 8/ network to [Regional internet registries (RIRs)](https://en.wikipedia.org/wiki/Regional_internet_registry)
	- each RIR has its own rule of further allocating the network
- IPv4 address has been used up:
	- the 8/ blocks are all distributed to RIRs, but the addresses are far from ran out of
