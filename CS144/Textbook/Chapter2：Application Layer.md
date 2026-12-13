---
title: Chapter 2 · Application Layer
date: 2026-11-25
series: CS144 · Textbook
episode: 2
tags: [CS144, Networking, Application Layer]
---

## 2.1 Principles of Network Application 

### 名词解释

Client：发起通信的进程
Server：等待接受通信的进程
Transport Layer Security (TLS)：TLS 在 TCP 的基础上提供加密、数据完整性和端点验证等安全机制，但是 TLS 并不是传输层协议，而是应用层协议
[Request for Comments(RFC)](https://www.rfc-editor.org/rfc/rfc9112.html)：一系列公开发布、按编号查询的互联网技术文档，包含很多网络协议规范

### Summary

2.1.1 介绍了网络应用架构，2.1.2 将应用间通信细化为进程间通信，2.1.3 和 2.1.4 概述了传输层为应用层提供的服务，2.1.5 对网络应用和应用层协议进行了区分，2.1.6 对本书中讨论的网络应用进行了展望。
### 2.1.1 Network Application Architecture

应用程序架构与网络架构不同，决定应用程序在各种段系统上的结构方式，其中主流的两种架构为 B-C 架构和 P2P 架构。

### 2.1.2 Processes Communicating

端系统之间的通信本质上是进程之间的通信，本节按进程通信模型、进程通信接口和寻址过程展开。

进程通信模型：应用程序网络可以看作很多对端系统之间的通信，而一对相互通信的端系统中，规定发起通信的进程为客户端、接受通信请求的是服务器。

进程通信接口：如第一章所属的五层网络协议，应用层的通信依赖传输层的接口，这个接口被称为 Socket。

寻址过程：通过主机地址和端口号标识接受进程

### 2.1.3 Transport Services Available to Applications

本节讨论评价传输协议的四个维度：可靠数据传输、吞吐量、延迟和安全性。

可靠数据传输：对于可靠性要求高的应用需要采用保证可靠数据传输的协议

吞吐量：传输层协议可以提供的一个重要服务就是保证一定速率的可用吞吐量，带宽敏感应用尤其需要高吞吐量。

> 带宽敏感应用：需要以较快速度传播数据的应用，主要包括实时通信应用（语音通话、视频会议等）、流媒体、数据传输与同步（云存储、备份和恢复）、远程控制应用等等

延迟：顾名思义，延迟保证的一种可能形式：发送方套接字会在发送后的100ms内到达接收方套接字。

安全：安全服务包括加密解密、数据完整性和端点验证等。

### 2.1.4 Transport Services Provided by the Internet

互联网的传输层只提供两种协议，TCP 和 UDP,需要注意的是两种协议都不保证延迟和吞吐量。

### 2.1.5 Application Layer Protocols

应用层协议是网络应用中的一部分，它规定了进程如何将消息发送到套接字中进行通信，具体而言，它规定了：
- 交换的消息类型
- 每个消息类型的语法，比如字段和划分方法
- 字段的语义
- 确定进程发送消息、响应消息的规则

### 2.1.6 Network Applications Covered in This Book

本书只聚焦于几个重点的网络应用：Web，Email，DNS，视频流和 P2P 应用。




