---
title: Chapter 1 · Computer Networks and the Internet
date: 2026-11-29
series: CS144 · Textbook
episode: 1
tags: [CS144, Networking, Internet]
---

## 1.1 What is the Internet
### 名词解释

End Systems：指互联网设备
Packet：分组，或者数据包。发送端系统将数据分段，并为每个段添加首部字节，由此产生的数据包被称为分组
Packet Switch：分组交换机将从入通信链路接受到达的一个分组(包)，将其通过出通信链路转发
Internet Service Provider(ISP)：互联网服务提供商，由分组交换机和通信链路组成
Transmission Control Protocol(TCP)：传输控制协议
Internet Protocol(IP)：互联网协议
Internet Engineering Task Force (IETF)：互联网工程任务组，制订互联网标准
Socket Interface：规定发送端发送数据给互联网基础设施的规则
### Summary

在讨论互联网之前，我们需要知道什么是互联网。本节给出两种表述，一是介绍互联网的基本组成部分，二是将互联网看作给分布式应用提供服务的基础设施。
### 1.1.1 A Nuts-and-Bolts Description

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261115160855.png" width="400" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 1：互联网总览图</div>
</div>

所有互联网设备可以被统称为端系统，ISP 本身是一个由分组交换机和通信链路组成的网络，它将端系统通过多种方式接入互联网，低层 ISP 与较高层 ISP 互联，上层 ISP 之间直接互联，从而使得所有端系统彼此互联。协议约束并保障了互联网各组成部分之间的信息传递，其中主要协议统称为 TCP/IP。

### 1.1.2 A Service Description

互联网应用运行在端系统上，可以将互联网比作邮政公司，提供各种服务使得互联网应用和用户之间建立高效、安全的联系。

###  1.1.3 What is a Protocol？

用人类社会的“规矩”类比协议，规矩的核心是语言发送和接收的顺序、以及在发送和接收时的一些行为，互联网中实体之间的沟通也是如此。

> *A protocol defines the format and the order of messages exchanged between two or more communicating entities, as well as the actions taken on the transmission and/or receipt of a message or other event.*

## 1.2 Network Edges

### 名词解释

access network：接入网，指将端系统接入互联网的边缘路由器的网络
digital subscriber line (DSL)：数字用户线
telephone company (telco)： 电话公司
digital subscriber line access multiplexer (DSLAM)：数字电话线接入复用器，将来自用户端的数据信号和电话信号分开，并将数据发送到互联网中。一个 DSLAM 对应很多用户端系统。
central office (CO)：本地中心局，用于存放 DSLAM
splitter：分离器，分离来自 DSLAM 的数据信号和电话信号
modom：调制解调器
hybrid fiber coax (HFC)：coax for coaxial，同轴，混合光纤同轴，指系统同时采用光纤和同轴电缆
cable modem termination system (CMTS)：电缆调制解调器终端系统，与 DSLAM 功能类似，用于将下游 cable model 发出的模拟信号转换回数字格式。一个 CMTS 对应很多用户端 cable model。
fiber to the home (FTTH)：光纤到户，提供一条直接从 CO 到家的光纤路径
active optical networks (AON)：有源光网络
passive optical networks (PON)：无源光网络
optical network terminator (ONT)：光网络终端
optical splitter：分光器，用于将来自多个 ONT 的光信号汇总到一条光缆上
optical line terminator (OLT)：光线路终端，提供光信号和电信号的转换，作用类似 DSLAM 和 CMTS，向下游经 optical splitter 连接多个 ONT，向上游连接 CO
5G fixed wireless：5G 固定无线，通过波束成形技术，将数据从提供商基站无线发送到家庭中的 modom
Ethernet：以太网，并不是一个网络，而是一套网络通信规则，在物理层规定传播介值和接口，在数据链路层规定数据组织形式。
local area network (LAN)：局域网，指覆盖局部区域的计算机网络，可以由以太网构成，也可以用 WiFi 等无线技术构成
wireless LAN (WLAN)：无线局域网
### 1.2.1 Access Network

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261115161147.png" width="400" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 2：接入网（图中加粗部分）</div>
</div>

接入网指的是将端系统接入互联网的边缘路由器的网络，本节主要讨论家庭接入网和企业接入网。

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261115161251.png" width="600" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 3：DSL 互联网接入示意图</div>
</div>

家庭接入中最传统的方式是 DSL 接入，用户使用现有 telco 的电话线，上行阶段数字数据通过 DSL modem 调制到高频信号，利用频分复用技术，splitter 将数字信号和电话信号通过电话线发送到 CO 中的 DSLAM，DSLAM 分离数字数据和电话信号并解调，此后两者分别进入传统电话网络和互联网；下行阶段类似。

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261115173756.png" width="600" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 4：HFC 接入</div>
</div>

HFC 接入网与 DSL 类似，也是利用 telco 现有的基础设施，不过它利用的是有线电视的混合光纤同轴而不是电话线。CMTS 的作用与 DSLAM 类似，将模拟信号转换为数字信号。其中信号由社区节点中转，从 CMTS 到节点是光纤，而从节点到各个家庭是同轴电缆。

> coaxial cable 同轴电缆和 telephone wire 电话线都以铜线作为介质，前者在中心导体外包裹绝缘层、金属屏蔽层和外护套，而后者本质是两个彼此绝缘的铜导线绞在一起。

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261115163512.png" width="600" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 5：PON 分布架构的 FTTH</div>
</div>

FTTH 指光纤到户，即建立一条直接从 CO 到端系统的光纤链路，分为 PON 和 AON 两种架构。图中给出的是 PON 架构：上行阶段，用户将家庭路由器连接到ONT，信号由 ONT 经过分光器汇总，通过光纤传播到 CO 中的 OLT，OLT 将光信号转换为电信号，再通过运营商路由器接入互联网。

之前的 DSL，HFC 和 FTTH 主要介绍的是从住宅到 CO 的路径，而从终端到家用路由器则需要使用局域网技术：WiFi 或 Ethernet。但是随着无线通讯技术的发展，从住宅到运营商的线路也不一定需要 DSL、cable 等有线技术，广域无线网络直接从基站连接家庭路由器。

总而言之，接入网可以抽象为以下模型：端系统->用户端接入设备->运营商汇聚设备->互联网，其中前半部分主要讲用户端接入设备到运营商汇聚设备的部分，后半部分主要讲端系统到用户端接入设备的部分。

### 1.2.2 Physical Media

物理介质可以分为两种，引导介质和非引导介质，前者为固体介质，包括光纤、电缆、双铜绞线和同轴电缆等；而后者以波的形式传播，包括地面无线电通道和数字卫星信道等。

## 1.3 Network Core

### 名词解释

Store-and-Forward Transmission：存储转发传输，完整接收整个分组后，开始将该分组的第一个 bit 传输到出站链路 
queue delay：当一个到达 packet 需要传输到某个正在传输其他 packet 的链路上时，必须先等待，排队时延取决于网络拥堵程度 
packet loss：当 packet 被传输到一个缓冲区已满的 packet switch 上时，会发生丢包，要么到达 packet 被丢弃，要么已排队 packet 中的一个被丢弃
forwarding table：转发表，router 将目的地址映射到自己的出站链路上 
routing protocol：路由协议，用于自动设置转发表
circuit：电路
frequency-division multiplexing (FDM)：频分复用，划分出多个不重复的频带，每个链接占用不同的频带
time-division multiplexing (TDM)：时分复用，把时间划分为重复的帧，每个连接占用帧中固定时隙
access ISP：接入 ISP，指的是接入网中与客户最近的 ISP,不一定为电信公司，也可能为学校、社区网络
global transit ISP：全球过境 ISP,覆盖全球，在其数十万个接入 ISP 附近都有至少一个路由器
customer ISP/provider ISP：客户 ISP 和供应商 ISP 是相对概念，二级 ISP 是三级 ISP 的供应商，同时也是一级 ISP 的客户。A 向 B 付费，则 A 为客户，B 为供应商，一般而言供应商是更上层的 ISP。
points of presence (PoPs)：存在点，是提供商网络中同一位置的路由器集合，客户 ISP 可以从此接入供应商 ISP
multi-home：多宿主，指一个客户 ISP 连接若干个供应商 ISP
peering：对等互联，位于同一层级且地理位置相近的两个 ISP 可以通过对等互联免费传输，而不是通过上层 ISP 转发，对于彼此而言通讯成本都降低了
Internet Exchange Point (IXP)：多个 ISP 进行 peering 的基础设施，尤其对于一些远离上层 ISP 的接入 ISP 或低层 ISP 友好，通常由非营利或中立的组织构建

### Summary

此前 1.2 中讲述了网络边缘，即从端系统到边缘 ISP 的过程，本节从交换机的工作方式和交换机之间的互联模型展开，讨论网络的核心部分。
### 1.3.1 Packet Switching

分组交换机大多数使用 Store-and-Forward Transmission，即分组必须被完整接收后才可以转发，若当前链路在转发另一分组时，新到达的分组需要在 output buffer 中等待。端到端存储转发延迟与链路中交换机数量成正比，而输出缓冲区排队时延取决于阻塞程度。路由器根据路由协议自动构建转发表，在转发表中查找目标地址对应的出站链接。

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261116195101.png" width="600" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 6：分组交换示意图</div>
</div>

### 1.3.2 Circuit Switching

电路交换网络，仅在端到端的每个链路中同时保留资源时建立 circuit，即使通讯暂时不传递消息仍然占据链路。由于已经预留了恒定的传输速率，此时发送方可以以恒定速率将数据传输给接收方。FDM 和 TDM 缓解了占用问题，使得一条链路可以分配给多个连接。

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261116201206.png" width="600" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 7：FDM 和 TDM</div>
</div>

文中一个很形象的例子是去饭店吃饭，分组交换等于不预约，但是到地方（交换机）可能要等待（等待现有分组传输任务完成）；电路交换等于要预约（通讯期间链路资源占用），不过到餐厅不用等待。

比较电路交换和分组交换，后者主要的缺点为可变且不可预测的端到端时延，主要的优点为更好的共享传输容量且实现起来更简单。

> 例1：假设每个用户只有 0.1 的概率处于活动状态，且每个用户活动时以 100kbs 的速度输出数据，链路的传输速率为 1Mbs，此时有 35 个用户，则两种交换网络的表现有何区别？
> 答：当用户数量小于等于 10 时，两种交换网络的表现基本一致；当用户数量大于 10 时，电路交换网络只能阻塞，而分组交换网络可以在交换机处排队。

> 例2：假设有10个用户，其中一个用户突然产生了一千个1,000比特的分组，而其他用户保持静默并且不产生分组。在每帧10个时隙且每个时隙由1,000比特组成的TDM电路交换下，活跃用户只能使用其每帧一个时隙来传输数据，而每帧中剩余的九个时隙保持空闲。需要10秒钟才能将活跃用户全部一百万比特的数据传输完毕。在分组交换的情况下，活跃用户可以以1Mbps的完整链路速率持续发送其分组。

### 1.3.3 The Networks of Network

此前 1.3.1 和 1.3.2 着眼于交换机之间的交换方式，而 1.2 中主要讲互联网中端系统接入边缘 ISP 的过程，为了使得所有端系统之间互联，其上层 ISP 必须互联——本节从简单网络 Network Structure 1 开始，逐步补充各个概念，最终补充为更接近当今互联网真实面貌的 Network Structure 5。

Network Structure 1：为了使得 The access ISP 彼此访问，最简单的设想是它们之间直接互联，但是这使得每个交换机需要建立巨量出站链接和入栈连接，这个代价是不可接受的。所以初始形态是用一个全球 ISP 与所有接入 ISP 直接互联，全球 ISP 向所有客户收费。

Network Structure 2：由于政治、经济和技术上的原因，不可能由单个运营商维系一个全局 ISP，这时产生了竞争，由多个运营商的、彼此互联的全球 ISP 构成一级 ISP 。

Network Structure 3：一般不仅存在相互竞争的一级 ISP,一个区域中还存在若干个相互竞争的区域 ISP,往往存在范围大小不同的若干层 region ISP，高层 region ISP 连接区域内若干个低层 region ISP，构成了 NS 3 的中间层。

> 一般而言，接入 ISP 先连接较低层级的 region ISP,再依次连接到一级 ISP,但是为了传输速率更高，也可以跨过层级连接较高层的供应商 ISP ，成本自然也更高。

Network Structure 4：NS 3 考虑的场景中相互关系相对简单，引入 PoP、multi-home、peering 和 IXP 后组成 NS 4

Network Structure 5：Google 等内容提供商创建了自己的网络，通过建立大型数据中心、散布在各处的小型数据中心及其他基础设施，使得数据得以不依赖一级 ISP 而靠近用户，减少成本的同时提供更好的服务。NS 4 + content-provider network 构成了 NS 5。

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261118191900.png" width="600" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 8：Network Structure 5</div>
</div>
## 1.4 Delay, Loss, and Throughput in Packet-Switched Networks

### 名词解释

processing delay：处理延迟包括检查报头、重定向和校验比特级错误等步骤
queueing delay：字面意思，分组交换网络在交换机处需要排队
transmission delay：传输延迟指的是一个 packet 被完整推入传输链路的时间，等于分组大小/链路传输速率
propagation delay：传播延迟指的是从链路起点到达链路终点所需的时间
traffic intencity：流量强度，定义为 分组到达平均速率a*分组大小L/传输速率R,当 La/R 接近 1 时平均排队时长爆炸增长，在 1+ 处达到无限大
interventing traffic：中间流量，对于端系统 A 和 B 而言，其他用户制造的通过中间链路的流量被称为中间流量。

### Summary

此前关于延迟、丢包、吞吐量等网络性能的论述只是定性的，本节通过一些简单的模型定量讨论了这些性能指标。

### 1.4.1 Overview of Delay in Packet-switch Network

在分组交换网络中，节点间的延迟由 processing，queueing，transmission 和 propagation delay 构成。

### 1.4.2 Queueing Delay and Packet Loss

排队延迟是总延迟中的最复杂的部分，通过平均等待时长、延迟方差等数据刻画，其中流量强度是重要参数，本节从分组抵达情况（周期或者集中）、流量强度数值（0+，1-，1+）简单讨论了排队延迟。

当一段时间内流量强度大于一时，会发生丢包现象，丢包比例也是刻画节点性能的重要指标。丢包后可以重传，以保证数据完整性。

### 1.4.3 End-to—End Delay

理想情况下，端到端延迟是从起点到终点各节点间传输延迟、处理延迟、排队延迟和传播延迟的加和，实际上还存在共享介质上传协议延迟、媒体分组化延迟等延迟。

可以通过 Traceroute（tracepath）追踪从本机到目标主机的延迟，其工作原理为：
1. 假设完整链路共有 n-1 个节点
2. 源发送 N 个分组
3. 当第 i 个节点接受到第 i 个分组时，向源发送一个消息，发送-接受的时间差即为往返延迟
4. 重复三次实验

### 1.4.4 Throughput in Internet

吞吐量是文件大小F/接受时间T,一般而言，端到端的吞吐量取决于链路中速率最慢的一环。本节从 C-switch-S、C-access-core-S、multiple-C-mid-S 三个模型展开讨论吞吐量。设从客户端到接入网的速率为 $r_c$，从服务器端到接入网的速率为 $r_s$，网络核心的速率为 $R$。

C-access-core-S：由于网络核心配置了高速链路，使得 R 大于 $r_c$ 和 $r_s$，所以吞吐量的计算仍然等于 $min{r_c,r_S}$

Cs-mid-Ss：虽然 R 一般大于 $r_c$，但是当多个 C 共享其中某段链路时，可能导致 R/n < $r_c$，所以端到端延迟还需要考虑中间流量，而不能仅仅以链路的传输速率作为判据。

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261118190227.png" width="400" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 9：一个客户端下载 vs 10个客户端下载</div>
</div>
## 1.5 Protocol Layers and Their Service Models

### 名词解释

protocol stack：指从顶向下的五层协议
message：报文，指应用层的数据
Transmission Control Protocol(TCP)：传输控制协议，为应用提供面向连接的服务——保证报文传递到目标，流量控制，将长报文分解为较短报文段，并提供阻塞控制服务
User Datagram Protocol(UDP)：用户数据报协议，为应用提供无连接协议，速度更快但是不保证可靠性、流量控制等
segment：报文段，指的是传输层的数据
Internet Protocol(IP)：定义 datagram 里的字段以及端系统和路由器如何作用于这些字段

### Summary

互联网协议是分层架构，由五层协议层构成。
### 1.5.1 Layered Architecture

原文以乘坐飞机为例说明分层架构，从服务的角度解释就是下层向上层提供服务，上层使用下层的服务并实现一些功能；从内容的角度而言，上层是下层的抽象。

网络协议栈是一个五层架构的分层结构，从上到下分别为应用层、传输层、网络层、链接层、物理层。

应用层：最顶层，如 HTTP，SMTP、FTP 等协议在这一层，本层信息被称为 message
传输层：TCP 和 UDP 协议在这一层，提供面向连接的服务，本层信息被称为 segment
网络层：IP 和路由协议在这一层，IP 协议规定了数据报的格式和被处理方式，路由协议规定了信息传递的链路，本层信息被称为 datagram
链路层：负责将数据报从一个节点（主机或者交换机）沿着网络层规定的链路传播到另一个节点，本层信息被称为 frame
物理层：将帧中的每个独立字节从一个节点移动到下一个节点，依赖于链路和传播介质，本层的信息是 bit

### 1.5.2 Encapsulation

<div style="text-align: center;">
    <img src="../../img/Pasted image 20261119150734.png" width="600" />
    <div style="font-size: 0.85em; color: #888; margin-top: 5px;">图 10：端到端的信息传播示意图</div>
</div>

简化的信息传播流程如图所示，对于主机而言，信息从原始的 message M 开始，每层将上一层的信息作为有效载荷字段，并在其前面加上首部字节 H；链路层交换机从 frame 还原出链路层信息，根据其中的链路信息找到对应端口，并将其传递到下一个节点；路由器由于需要执行跨网转发，所以需要实现网络层，从 datagram 里面找到目标位置，通过路由协议确定出站链接后转发信息；接收端从 bit 组装出 frame，并一步步拆解出 message 。

> 主机需要完整实现五层协议，这与互联网架构将复杂性放在网络边缘的主张一致。 

## 1.6 Networks Under Attack

### 名词解释

denial-of-service (DoS) attack：使得网络、主机或其它基础设施无法被使用
distributed DoS (DDoS) attack：分布式DoS攻击，攻击者控制多个源向目标发起攻击
end-point authentication：在授权设备、用户或进程权限之前，确认它所声称的主体/身份
malware infection：将恶意软件植入设备，以窃取信息或控制设备
masquerading：冒充受信任的一方
packet sniffing：在无线或有线网络环境中，数据包嗅探器可以通过被动方式获取副本，并通过离线分析的方式获取敏感信息
ip fooling：ip 欺骗，将具有虚假源地址的数据包注入互联网，属于 masquerading 的一种
### Summary

本节介绍了几种主要的攻击方式，包括恶意软件感染、DoS 攻击、数据包嗅探、身份冒充
