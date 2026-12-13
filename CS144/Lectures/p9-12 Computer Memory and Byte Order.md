---
title: P9–12 · Computer Memory and Byte Order
date: 2026-12-10
series: CS144 · Lectures
episode: 9
tags: [CS144, Networking, Endianness]
---

Conclusion: p9 非常粗略的介绍了一下内存和大小端，p10 和 p11 分别为一个小 quiz 和其解答，p12 讨论了大小端对互联网的影响

Computer memory:
- bytes: 8 bits, memory organized with byte instead of bit
- 64 bits: each byte is represented with 64-bits binary, so that the address space is $2^{64}$ bytes. Physical memory won't be that big.

Endianness:
- Multibyte words: sometimes a value takes more than one byte to represent, as a result, we need to make rules for the standard representation order
- Little Endian: least significant byte is at lowest address, might be better for machine
- Big Endian: most significant byte is at lowest address, more human

Network Byte Order:
- ALL Internet protocols use big endian format 
- However the micro-processor might be little endian
- Portable code: convert the network byte order values to the host order
- Packet Formats: give an example of IPv4 datagram header format
