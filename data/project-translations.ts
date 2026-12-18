export type ProjectTranslation = {
  name?: string;
  label: string;
  summary: string;
  status: string;
  contribution: string;
};

// English presentation copy keyed by the canonical project slug in data/projects.ts.
export const projectTranslations: Record<string, ProjectTranslation> = {
  "aegis-titan": {
    "label": "Independent Engineering Project",
    "summary": "A long-term independent engineering project shaped by disciplined thinking and iterative development. Presented through its professional direction and value, without internal project details.",
    "status": "Independent project · In development",
    "contribution": "Individually led and continuously developed."
  },
  "cryptolab-pro": {
    "label": "Educational cryptography and analysis platform",
    "summary": "A responsive cryptography learning lab featuring classical ciphers, AES-256-GCM text and binary-file encryption, SHA-256 hashing, and HMAC-SHA-256 integrity verification.",
    "status": "PERSONAL PROJECT · PROFESSIONAL WORKSPACE",
    "contribution": "Individually developed interface, cryptographic workflows, and analysis features. The current iteration includes classical cipher methods, AES-GCM, file encryption, hashing, and integrity verification."
  },
  "academic-os": {
    "label": "Cross-platform academic assistant",
    "summary": "A personal student-focused application designed around an offline-first approach, clean architecture, and local data storage.",
    "status": "PERSONAL PROJECT · IN DEVELOPMENT",
    "contribution": "Personal design and development of the application and its architecture, with functionality continuing to evolve."
  },
  "crypto-master-enterprise": {
    "label": "Cipher analysis and cryptography tool",
    "summary": "A personal desktop application for experimenting with classical and modern cryptographic algorithms and cipher analysis.",
    "status": "PERSONAL PROJECT · IN DEVELOPMENT",
    "contribution": "Individual development of a desktop application for cryptography experiments, cipher analysis, entropy measurement, and performance comparison."
  },
  "tourism-platform": {
    "label": "Tourism content platform",
    "summary": "A web platform for presenting tourism content, organizing pages, and improving browsing through frontend technologies.",
    "status": "INDIVIDUAL WEB PROJECT",
    "contribution": "Individual design and development of a tourism content interface using HTML, CSS, and JavaScript."
  },
  "cybersecurity-portfolio": {
    "label": "Cybersecurity learning documentation",
    "summary": "A personal space for organizing work, notes, experiments, and resources related to cybersecurity learning and development.",
    "status": "PERSONAL PROJECT",
    "contribution": "Personal organization and documentation of learning resources and experiments."
  },
  "virtual-pentesting-lab": {
    "label": "Virtual penetration testing lab",
    "summary": "An isolated virtual learning environment for practicing security assessment methods and tools against authorized training systems.",
    "status": "PRACTICAL LEARNING LAB",
    "contribution": "Set up and used a personal virtual environment for learning and security exercises within authorized scopes."
  },
  "network-security-projects": {
    "label": "Network security projects",
    "summary": "A collection of academic and practical exercises covering protocols, network traffic inspection, and defensive monitoring concepts.",
    "status": "ACADEMIC & PRACTICAL WORK",
    "contribution": "Practical network-security work covering protocols, traffic analysis, and defensive monitoring tools."
  },
  "vulnerability-research-lab": {
    "label": "Security research lab",
    "summary": "A workspace for documenting security research methods, vulnerability analysis, and application behavior reviews, including a previously reported SSO observation in KodBox.",
    "status": "SECURITY RESEARCH & DOCUMENTATION",
    "contribution": "Individual research and analysis of a single sign-on (SSO) flow, documenting technical observations and reviewing redirection and token-handling behavior."
  }
};
