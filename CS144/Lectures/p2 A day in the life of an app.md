---
title: P2 · A Day in the Life of an App
date: 2026-11-29
series: CS144 · Lectures
episode: 2
tags: [CS144, Networking, Network Applications]
---

# A day in the life of an app

## Network Applications

本节将互联网应用抽象为最简单的通信模型：两个程序之间的可靠双向字节流(reliable bidirection)，忽略接入网、网络核心等内容

## Three Example Applications

三个应用从简单到复杂，由一对一的 C-B 模型，到多对多的 p2p 模型，最后拓展到有 NAT 的 p2p 模型。
### World Wide Web

HTTP：以 GET 为例，客户端向服务器发送一个请求，返回状态码和包含页面的超文本(hypertext)

视频将通信模型简化为一个客户端和一个服务器的模型。
### BitTorrent

BitTorrent 是一种 peer-to-peer 的应用层协议，它的原理稍微复杂一点：
1. 文件发布者提供一个 .torrent 文件(即种子)，种子文件包含 Tracker 信息和文件信息
	- Tracker 信息：Tracker 服务器地址和针对服务器的设置
	- 文件信息：将文件做虚拟分块，并将每个块的索引信息和哈希验证码写入种子文件
	- 所以可以将种子文件看作被下载文件的索引
2. 下载者得到对应问及那的种子文件
3. 下载者向 BT 客户端软件发起下载请求
4. BT 客户端解析种子文件，得到 Tracker 信息，连接 Tracker 服务器
5. Tracker 服务器返回其他下载者的 IP
6. 下载者连接至其他下载者，互相交换已有的块，通过哈希值验证

传统的 HTTP/FTP 架构，下载者越多，对服务器带宽占用越严重；而BitTorrent 的特点是下载者越多，下载越快，常用于大文件分发。

### Skype

[NAT](https://zh.wikipedia.org/wiki/%E7%BD%91%E7%BB%9C%E5%9C%B0%E5%9D%80%E8%BD%AC%E6%8D%A2)：Network Address Translate，家用无线路由器是一种 NAT
- 机制简述：提供单向开放的网络控制，即内部设备可以通过 NAT 向外部设备发出请求，而外部设备很难向内部设备发出请求
- 起因：由于 IPv4 地址短缺，所以家庭或小型办公室需要公用 IPv4 地址
- 具体实现：一个本地网络使用一个专有网络的指定子网和连在这个网络上的一个路由器，路由器占有该网络地址空间的一个专有地址，同时通过公有 IP 地址连接到因特网上

[Skype](https://zh.wikipedia.org/wiki/Skype) 是一个即时通讯软件，目前已经停止服务，它同样是采用 p2p 架构，但是与 BitTorrent 有所不同：
1. 当 Client A 在 NAT 后，而 Client B 不在 NAT 后时：
	1. Client A 在 [Rendezvous Server]((https://www.rfc-editor.org/rfc/rfc5128.html#section-3.2) 处注册
	2. Client B 向 Rendezvous Server 发起 call A 请求
	3. Rendezvous Server 向 A 转发请求
	4. A 向 B 发起请求
	- 这个过程被称为反向连接，因为 A 作为请求的发起者，而实际建立联系时是 B 向 A 发起请求
2. 当 Client A，B 都在各自的 NAT 后时：
	1. Client A,B 在 Relay Server 处注册
	2. Client A 向 Relay Server 发起消息，消息被转发给 Client B
	3. 反方向的通信同理，Relay Server 作为中介