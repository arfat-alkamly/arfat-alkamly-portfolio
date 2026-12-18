export type LabTranslation = {
  title: string;
  category: string;
  summary: string;
};

// English titles, categories and summaries keyed by the canonical lab ID in data/labs-directory.ts.
// Detailed English lab procedures remain a separate future localization task.
export const labTranslations: Record<string, LabTranslation> = {
  "network-defense": {
    "title": "Network Security & Defense",
    "category": "Defense & Networking",
    "summary": "Design, segment, monitor, and harden networks through firewall policy and packet analysis."
  },
  "pentest": {
    "title": "Penetration Testing & Red Team",
    "category": "Offensive Assessment",
    "summary": "Assess systems and applications within a clearly defined, authorized testing scope."
  },
  "forensics": {
    "title": "Digital Forensics & Evidence",
    "category": "Investigation & Response",
    "summary": "Acquire, preserve, and analyze digital evidence across file systems, memory, and logs."
  },
  "malware": {
    "title": "Malware Analysis & Reverse Engineering",
    "category": "Investigation & Response",
    "summary": "Examine suspicious files safely to understand behavior and identify indicators of compromise."
  },
  "web-appsec": {
    "title": "Web & API Application Security",
    "category": "Application Security",
    "summary": "Assess web and API controls using established OWASP guidance and controlled test applications."
  },
  "soc": {
    "title": "SOC & Incident Response",
    "category": "Defense & Networking",
    "summary": "Monitor alerts, correlate events, and manage incidents through SIEM and response workflows."
  },
  "crypto": {
    "title": "Cryptography & Data Security",
    "category": "Data & Identity Security",
    "summary": "Apply established encryption, key management, digital signatures, and integrity verification."
  },
  "iot": {
    "title": "IoT & Embedded Device Security",
    "category": "Specialized Systems & Devices",
    "summary": "Assess smart-device security, communication protocols, firmware, and debugging interfaces."
  },
  "ics": {
    "title": "ICS / SCADA & OT Security",
    "category": "Specialized Systems & Devices",
    "summary": "Study industrial control security with priority given to safety and service continuity."
  },
  "range": {
    "title": "Cyber Range & Purple Team",
    "category": "Simulation & Training",
    "summary": "Build repeatable training scenarios for Red, Blue, and Purple Team exercises."
  },
  "cloud": {
    "title": "Cloud Security & Container Defense",
    "category": "Defense & Networking",
    "summary": "Review cloud identity, storage, network, and container configurations using least privilege."
  },
  "devsecops": {
    "title": "Secure SDLC & DevSecOps",
    "category": "Application Security",
    "summary": "Integrate security checks into development, dependencies, and CI/CD workflows."
  },
  "database": {
    "title": "Database Security & Privacy",
    "category": "Data & Identity Security",
    "summary": "Harden database permissions, auditing, encryption, backups, and privacy controls."
  },
  "identity": {
    "title": "Identity, IAM & Zero Trust",
    "category": "Data & Identity Security",
    "summary": "Manage identity lifecycles, multifactor authentication, privileged access, and conditional access."
  },
  "ai-security": {
    "title": "AI Security & LLM Red Teaming",
    "category": "Simulation & Training",
    "summary": "Study threats to AI applications, models, data, and tool-use pipelines."
  },
  "wireless": {
    "title": "Wireless & Radio Security",
    "category": "Specialized Systems & Devices",
    "summary": "Review wireless configuration and radio exposure in isolated, authorized environments."
  },
  "memory": {
    "title": "Memory & Endpoint Forensics",
    "category": "Investigation & Response",
    "summary": "Analyze volatile memory and endpoint artifacts to reconstruct activity during investigations."
  }
};
