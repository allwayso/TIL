---
title: P8 · Encapsulation Principle
date: 2026-12-09
series: CS144 · Lectures
episode: 8
tags: [CS144, Networking, Encapsulation]
---

Conclusion： 封装在 [[Chapter1：Computer Network and Internet#1.5.2 Encapsulation]] 中也有提及，本节主要的价值在于提出了 Encapsulation Flexibility。

>[神秘花絮](https://youtu.be/qNSIIRxEhZI?list=PL6RdenZrxrw9inR-IJv-erlOKRHjymxMN&t=470)

4 Layer Model (OSI) :
- Application, Transport, Network, Link

Encapsulation:
- The lower layer treat the message from upper layer as payload, then add some specific header according to the service that the layer provides. The procession looks like encapsulating the message as it get passed down the layers.
- HTTP GET Example: 
	- HTTP application payload A
	- TCP transport segment B: `[header][A]`
	- IP network packet C: `[header][B]
	- WiFi link frame D: `[header][C]=[link header][network header][transport header][A]`

Encapsulation Flexibility:
- a packet encapsulatited by a protocol stack can be re-encapsulated by anothor
- VPN example:
	- Outside protocol stack: HTTP->TCP->IP
	- Inside protocol stack: VPN message->TLS->TCP-IP
	- progressHTTP->TCP->IP->TLS->TCP->IP->Link