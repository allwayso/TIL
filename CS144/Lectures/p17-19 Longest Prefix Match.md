---
title: p17-19 · Longest Prefix match
date: 2026-12-16
series: CS144 · Lectures
episode: 17
tags: [CS144,forwarding]
---
conclusion: LPM finds the "best" next hop that the package goes to

Forwarding:
	- farwarding table:
		- the structure of farwarding table: a set of CIDR entries and links
			- CIDR entry: an entry that identify both the address and netmask, representing the address block
		- the algorithm of farwarding: use longest prefix match to choose the best next hop
			- default entry: 0.0.0.0/0 , if the destination doesn't match any other prefixs, then the package goes through the default entry
			- algorithm: if the destination matches more than one CIDR entries, choose the longest prefix match
			- example: 
				- default link: 1
				- dest: 171.0.0.0/8 link: 2
				- dest: 171.0.0.0/10 link: 4
				- dest:171.0.15.0/24 link: 1
				- package destination A: 171.15.15.0
				- package destination B: 171.128.16.0
				- A matches both link 1,2,4, but the 10/ is the longest, so that it should be sent through link 4
				- B matches both link 1,2, but the 8/ is the longest, so that it should be sent through link 2