// Everything on the home page that is not a write-up lives here.
// Edit this file to update your profile, projects, learning, experience
// and certifications.

export const profile = {
  name: 'Mervan Aksu',
  tagline: 'Computer engineering student · Blue team & software',
  intro:
    'I share what I learn about security operations, detection and software: the labs I build, the incidents I investigate and the notes I wish I had when I started.',
  email: 'contact@mervanaksu.com',
  github: 'https://github.com/mervanAksu',
  linkedin: 'https://www.linkedin.com/in/mervan-aksu-9220831a3',
  cv: '/cv.pdf',
};

export type Status = 'now' | 'next' | 'planned' | 'in-progress' | 'done';

export const projects: { name: string; stack: string; url?: string; status?: Status }[] = [
  { name: 'SIEM Homelab', stack: 'Wazuh · Sysmon · Atomic Red Team', status: 'planned' },
  {
    name: 'QT-Defect-Inspector',
    stack: 'C++17 · Qt 6 · OpenCV — real-time camera monitoring and fabric defect detection',
    url: 'https://github.com/mervanAksu',
  },
];

export const learning: { title: string; detail: string; status: 'now' | 'next' }[] = [
  { title: 'Networking fundamentals', detail: 'TCP/IP, DNS, HTTP and reading traffic in Wireshark', status: 'now' },
  { title: 'Linux command line', detail: 'Working through OverTheWire Bandit', status: 'now' },
  { title: 'Windows event logs & SIEM', detail: 'Sysmon, Splunk and Wazuh', status: 'next' },
];

export const experience = [
  {
    role: 'Professional Services Intern',
    company: 'Aktek Bilişim (Akkök Group)',
    period: 'Aug – Sep 2026',
    summary:
      'Took part in daily backup operations with Veeam, helped prepare and review disaster recovery steps for business continuity, and allocated data center storage to business units in a VMware environment.',
  },
];

export const certifications: { name: string; status: 'planned' | 'in-progress' | 'earned'; url?: string }[] = [
  { name: 'Fortinet Certified Fundamentals (FCF)', status: 'planned' },
  { name: 'Cisco Junior Cybersecurity Analyst', status: 'planned' },
  { name: 'Fortinet Certified Associate (FCA)', status: 'planned' },
];

// Cells of the ATT&CK coverage map. A cell lights up automatically when
// a write-up lists its technique ID (or a sub-technique of it) in `attack`.
export const coverage = [
  { tactic: 'Initial Access', technique: 'Phishing', id: 'T1566' },
  { tactic: 'Initial Access', technique: 'Exploit Public-Facing App', id: 'T1190' },
  { tactic: 'Execution', technique: 'PowerShell', id: 'T1059.001' },
  { tactic: 'Persistence', technique: 'Scheduled Task', id: 'T1053.005' },
  { tactic: 'Privilege Escalation', technique: 'Valid Accounts', id: 'T1078' },
  { tactic: 'Defense Evasion', technique: 'Clear Event Logs', id: 'T1070.001' },
  { tactic: 'Credential Access', technique: 'Brute Force', id: 'T1110' },
  { tactic: 'Discovery', technique: 'Network Service Discovery', id: 'T1046' },
  { tactic: 'Lateral Movement', technique: 'Remote Desktop Protocol', id: 'T1021.001' },
  { tactic: 'Exfiltration', technique: 'Exfiltration Over C2', id: 'T1041' },
];
