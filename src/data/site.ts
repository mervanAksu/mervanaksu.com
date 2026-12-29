// Everything on the home page that is not a write-up lives here.
// Edit this file to update your profile, projects, learning, experience
// and certifications.

export const profile = {
  name: 'Mervan Aksu',
  role: 'Software developer · Computer Engineering @ Sakarya University',
  headline: 'Software that works, is tested, and explains itself.',
  intro:
    'I take ideas all the way to something people can use — mobile apps, desktop tools, computer vision and AI projects.',
  currently: 'cybersecurity fundamentals with Cisco NetAcad',
  email: 'contact@mervanaksu.com',
  github: 'https://github.com/mervanAksu',
  linkedin: 'https://www.linkedin.com/in/mervan-aksu-9220831a3',
  cv: '/cv.pdf',
};

// Featured projects on the home page. `image` is a file in
// src/assets/projects (imported in index.astro) or a path under /public.
export type Project = {
  name: string;
  description: string;
  stack: string[];
  status: string;
  url: string;
  image: string;
  imageAlt: string;
};

const gh = (repo: string) => `https://github.com/mervanAksu/${repo}`;

export const projects: Project[] = [
  {
    name: 'Rövanş',
    description: 'Football pitch booking app for players and venue owners: pick a free slot, pay the deposit, the hour is yours.',
    stack: ['Flutter', 'Next.js', 'Supabase'],
    status: 'In development',
    url: gh('Halisaha'),
    image: 'rovans',
    imageAlt: 'Rövanş store graphic: the R. logo and the slogan in Turkish',
  },
  {
    name: 'Prism Surge',
    description: 'Neon laser roguelite and daily optics puzzle for Android and iOS.',
    stack: ['Mobile game'],
    status: 'Closed beta',
    url: 'https://mervanaksu.github.io/prismsurge/',
    image: '/projects/prism-surge.svg',
    imageAlt: 'Illustration of laser beams bouncing off mirrors on a grid',
  },
  {
    name: 'LanDrop',
    description: 'Share files, video and text between a PC, Android and iPhone over local Wi-Fi. Nothing leaves your network.',
    stack: ['Rust', 'Tauri', 'React'],
    status: 'Desktop app',
    url: gh('landrop'),
    image: '/projects/landrop.svg',
    imageAlt: 'Illustration of a laptop sending files to two phones',
  },
  {
    name: 'Defect Inspector',
    description: 'Real-time fabric defect detection from camera, video or image folders, with results streamed over TCP/UDP.',
    stack: ['C++17', 'Qt 6', 'OpenCV'],
    status: 'Open source',
    url: gh('QT-Defect-Inspector'),
    image: 'defect-inspector',
    imageAlt: 'Defect Inspector window marking defects on fabric with red boxes',
  },
  {
    name: 'FinSight AI',
    description: 'Explainable financial analysis from SEC 10-K, 10-Q and 8-K filings, with every figure traced to its source.',
    stack: ['FastAPI', 'React', 'TypeScript'],
    status: 'University project',
    url: gh('Finsight-AI'),
    image: 'finsight',
    imageAlt: 'FinSight AI panel showing how stable the financial health score is',
  },
  {
    name: 'Fuel Injection ANN',
    description: 'Neural network that predicts fuel injection from gear and throttle input, with ten network topologies compared.',
    stack: ['Java', 'Neuroph', 'MLP'],
    status: 'Coursework',
    url: gh('Neuroph-Fuel-Injection-ANN'),
    image: 'fuel-ann',
    imageAlt: 'Training error over epochs for ten network topologies',
  },
];

export const moreProjects: { name: string; description: string; stack: string; url: string }[] = [
  { name: 'Fuzzy fuel control', description: 'Mamdani fuzzy model that the ANN above learns from', stack: 'Java · jFuzzyLogic', url: gh('JFuzzyLogic-Fuel-Control-System') },
  { name: 'OpenGL collision demo', description: 'Interactive 3D scene with collision shapes and frustum culling', stack: 'C++ · OpenGL', url: gh('OpenGL-Collision-Demo') },
  { name: 'BST & AVL text decoder', description: 'Custom trees without the STL, turning a number matrix into sentences', stack: 'C++', url: gh('bst-avl-text-decoder') },
  { name: 'tarsau', description: 'Command-line archiver for text files with its own .sau format', stack: 'C', url: gh('TarSau') },
];

export const learning: { title: string; detail: string; status: 'done' | 'now' | 'next' }[] = [
  { title: 'Introduction to Cybersecurity', detail: 'Cisco NetAcad, first course of the Junior Cybersecurity Analyst path', status: 'now' },
  { title: 'Linux command line', detail: 'Working through OverTheWire Bandit', status: 'now' },
  { title: 'Windows event logs & SIEM', detail: 'Sysmon, Splunk and Wazuh', status: 'next' },
  { title: 'Networking fundamentals', detail: 'TCP/IP, DNS, HTTP and reading traffic in Wireshark', status: 'done' },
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
  { name: 'Cisco Junior Cybersecurity Analyst Career Path', status: 'in-progress' },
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
