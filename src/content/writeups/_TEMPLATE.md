---
# Copy this file, rename it (e.g. rdp-brute-force-homelab.md) and fill it in.
# The file name becomes the URL: /writeups/rdp-brute-force-homelab/
# Files starting with "_" are ignored, so this template never appears on the site.
title: Detecting RDP brute force in my homelab
description: One sentence that shows up in the write-up list and in search results.
date: 2026-12-15
tags: [homelab, wazuh]
attack: [T1110]          # MITRE ATT&CK IDs — they light up the coverage map
scenario: Repeated RDP logins from Kali against a Windows VM
dataSources: Security log 4625 / 4624, Sysmon
verdict: True positive
# medium: https://medium.com/@your-handle/your-post   # add after importing to Medium
draft: true              # set to false when ready to publish
---

## 1. What happened

Short story of what you simulated or investigated: attacker, target, tool, and what you expected to see.

## 2. How I found it

Which alert fired, which query you ran and what the results told you.

```sql
index=wineventlog EventCode=4625
| stats count by src_ip, user
| where count > 10
```

![Alert in Wazuh](/images/writeups/rdp-brute-force/alert.png)

## 3. Detection

The rule you wrote or tuned, why the threshold is what it is, how you would reduce false positives.

## 4. What I learned

> Two or three takeaways in plain words.
