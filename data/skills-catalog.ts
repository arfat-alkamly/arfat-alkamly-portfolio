export type BilingualSkill = {
  nameAr: string;
  nameEn: string;
  levelAr: string;
  levelEn: string;
  noteAr: string;
  noteEn: string;
};

export type BilingualSkillDomain = {
  id: string;
  titleAr: string;
  titleEn: string;
  labelEn: string;
  descriptionAr: string;
  descriptionEn: string;
  skills: BilingualSkill[];
};

// Canonical bilingual source for the active 44-skill public catalogue and future CMS import.
export const skillDomains: BilingualSkillDomain[] = [
  {
    "id": "engineering",
    "titleAr": "البرمجة وهندسة البرمجيات",
    "titleEn": "Software Engineering",
    "labelEn": "SOFTWARE ENGINEERING",
    "descriptionAr": "تطوير تطبيقات وأدوات عملية، من منطق البرنامج إلى الواجهات وربط البيانات.",
    "descriptionEn": "Building practical applications and tools, from program logic to interfaces and data integration.",
    "skills": [
      {
        "nameAr": "Python",
        "nameEn": "Python",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "بناء أدوات وأتمتة ومنطق الأنظمة الأمنية",
        "noteEn": "Building tools, automation, and security-oriented system logic"
      },
      {
        "nameAr": "C#",
        "nameEn": "C#",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "تطوير تطبيقات سطح المكتب والمنطق البرمجي",
        "noteEn": "Desktop application development and programming logic"
      },
      {
        "nameAr": "Dart & Flutter",
        "nameEn": "Dart & Flutter",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "تطوير تطبيقات متعددة المنصات",
        "noteEn": "Cross-platform application development"
      },
      {
        "nameAr": "JavaScript",
        "nameEn": "JavaScript",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "التفاعل البرمجي وتطوير الواجهات",
        "noteEn": "Interactive programming and web interfaces"
      },
      {
        "nameAr": "HTML5 & CSS3",
        "nameEn": "HTML5 & CSS3",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "بناء الواجهات وتنظيم تجربة الاستخدام",
        "noteEn": "Interface construction and user experience structure"
      },
      {
        "nameAr": "Java",
        "nameEn": "Java",
        "levelAr": "ممارسة جيدة",
        "levelEn": "Developing practice",
        "noteAr": "البرمجة كائنية التوجه وتطبيقات Java",
        "noteEn": "Object-oriented programming and Java applications"
      },
      {
        "nameAr": "Tauri",
        "nameEn": "Tauri",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "تغليف تطبيقات سطح المكتب بواجهات ويب",
        "noteEn": "Packaging desktop applications with web interfaces"
      },
      {
        "nameAr": "Git & GitHub",
        "nameEn": "Git & GitHub",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "إدارة الإصدارات والمستودعات والتعاون البرمجي",
        "noteEn": "Version control, repositories, and collaborative workflows"
      }
    ]
  },
  {
    "id": "cyber-defense",
    "titleAr": "الدفاع السيبراني ومراكز العمليات",
    "titleEn": "Cyber Defense & SOC",
    "labelEn": "CYBER DEFENSE & SOC",
    "descriptionAr": "مراقبة الأنظمة والشبكات، تحليل التنبيهات والمؤشرات، وفهم دورة الاستجابة للحوادث.",
    "descriptionEn": "Monitoring systems and networks, analyzing alerts and indicators, and understanding incident response workflows.",
    "skills": [
      {
        "nameAr": "SOC Operations",
        "nameEn": "SOC Operations",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "مفاهيم ومهام المراقبة والتحليل الأمني",
        "noteEn": "Security monitoring and analysis concepts"
      },
      {
        "nameAr": "Threat Detection",
        "nameEn": "Threat Detection",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "اكتشاف السلوكيات والمؤشرات غير الطبيعية",
        "noteEn": "Identifying unusual behavior and indicators"
      },
      {
        "nameAr": "Network Security",
        "nameEn": "Network Security",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "تحليل حركة الشبكة ومبادئ الحماية",
        "noteEn": "Network traffic analysis and protection fundamentals"
      },
      {
        "nameAr": "DFIR",
        "nameEn": "DFIR",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "التحقيق الرقمي والاستجابة للحوادث",
        "noteEn": "Digital forensics and incident response"
      },
      {
        "nameAr": "Incident Response",
        "nameEn": "Incident Response",
        "levelAr": "ممارسة جيدة",
        "levelEn": "Developing practice",
        "noteAr": "تحليل الحادث وتوثيق خطوات المعالجة",
        "noteEn": "Incident analysis and response documentation"
      },
      {
        "nameAr": "Malware Analysis",
        "nameEn": "Malware Analysis",
        "levelAr": "ممارسة جيدة",
        "levelEn": "Developing practice",
        "noteAr": "فحص السلوك والمؤشرات ضمن بيئات آمنة",
        "noteEn": "Behavior and indicator examination in safe environments"
      },
      {
        "nameAr": "Cryptography",
        "nameEn": "Cryptography",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "المفاهيم والخوارزميات والتطبيقات التشفيرية",
        "noteEn": "Cryptographic concepts, algorithms, and applications"
      }
    ]
  },
  {
    "id": "security-testing",
    "titleAr": "اختبار الأمن وتحليل الشيفرات",
    "titleEn": "Security Testing & Code Review",
    "labelEn": "SECURITY TESTING & CODE REVIEW",
    "descriptionAr": "فحص التطبيقات والمستودعات البرمجية وتقييم نقاط الضعف ضمن نطاق مصرح به.",
    "descriptionEn": "Reviewing applications and software repositories and assessing weaknesses within authorized scope.",
    "skills": [
      {
        "nameAr": "تحليل الثغرات البرمجية",
        "nameEn": "Vulnerability Analysis",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "قراءة الشيفرات وتحديد الأنماط والمخاطر",
        "noteEn": "Reading source code and identifying risky patterns"
      },
      {
        "nameAr": "تحليل المستودعات مفتوحة المصدر",
        "nameEn": "Open-source Repository Review",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "مراجعة بنية المشروع والاعتماديات ومسارات التنفيذ",
        "noteEn": "Reviewing project structure, dependencies, and execution paths"
      },
      {
        "nameAr": "اختبار الاختراق",
        "nameEn": "Penetration Testing",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "اختبارات تعليمية وعملية ضمن نطاق مصرح به",
        "noteEn": "Educational and practical testing within authorized scope"
      },
      {
        "nameAr": "تحليل أمن التطبيقات",
        "nameEn": "Application Security Review",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "مراجعة الإدخال والصلاحيات والتعامل مع البيانات",
        "noteEn": "Reviewing input handling, permissions, and data processing"
      },
      {
        "nameAr": "Burp Suite",
        "nameEn": "Burp Suite",
        "levelAr": "معرفة وتطبيق",
        "levelEn": "Learning & application",
        "noteAr": "التعرف على اعتراض وتحليل طلبات الويب",
        "noteEn": "Learning to intercept and analyze web requests"
      },
      {
        "nameAr": "Nmap",
        "nameEn": "Nmap",
        "levelAr": "معرفة وتطبيق",
        "levelEn": "Learning & application",
        "noteAr": "استكشاف الشبكات والخدمات",
        "noteEn": "Network and service discovery"
      }
    ]
  },
  {
    "id": "networking",
    "titleAr": "الشبكات والاتصالات",
    "titleEn": "Networking & Communications",
    "labelEn": "NETWORKING & COMMUNICATIONS",
    "descriptionAr": "فهم بنية الشبكات والبروتوكولات وتحليل الاتصال بين الأنظمة والأجهزة.",
    "descriptionEn": "Understanding network architecture, protocols, and communication between systems and devices.",
    "skills": [
      {
        "nameAr": "Cisco Networking",
        "nameEn": "Cisco Networking",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "مفاهيم الشبكات والتهيئة والتحليل",
        "noteEn": "Networking concepts, configuration, and analysis"
      },
      {
        "nameAr": "TCP/IP & OSI",
        "nameEn": "TCP/IP & OSI",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "فهم الطبقات والبروتوكولات ومسارات الاتصال",
        "noteEn": "Layers, protocols, and communication paths"
      },
      {
        "nameAr": "Wireshark",
        "nameEn": "Wireshark",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "التقاط الحزم وتحليل حركة الشبكة",
        "noteEn": "Packet capture and network traffic analysis"
      },
      {
        "nameAr": "Network Troubleshooting",
        "nameEn": "Network Troubleshooting",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "تتبع المشكلات وتحليل الاتصال",
        "noteEn": "Tracing connectivity issues and analyzing communication"
      },
      {
        "nameAr": "Network Monitoring",
        "nameEn": "Network Monitoring",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "مراقبة الاتصالات ومؤشرات السلوك",
        "noteEn": "Monitoring connections and behavioral indicators"
      },
      {
        "nameAr": "DNS · DHCP · IP Addressing",
        "nameEn": "DNS · DHCP · IP Addressing",
        "levelAr": "معرفة وتطبيق",
        "levelEn": "Developing practice",
        "noteAr": "خدمات الشبكات والعنونة وإدارة الاتصال",
        "noteEn": "Network services, addressing, and connectivity"
      }
    ]
  },
  {
    "id": "systems",
    "titleAr": "الأنظمة والبيئات والبنية التحتية",
    "titleEn": "Systems & Infrastructure",
    "labelEn": "SYSTEMS & INFRASTRUCTURE",
    "descriptionAr": "إدارة بيئات التشغيل والعمل على الأنظمة الافتراضية وأدوات التطوير.",
    "descriptionEn": "Working with operating environments, virtualization, and development tools.",
    "skills": [
      {
        "nameAr": "Kali Linux",
        "nameEn": "Kali Linux",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "بيئة العمل والتحليل الأمني",
        "noteEn": "Security analysis and testing environment"
      },
      {
        "nameAr": "Linux",
        "nameEn": "Linux",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "سطر الأوامر وإدارة الملفات والعمليات",
        "noteEn": "Command line, files, and process management"
      },
      {
        "nameAr": "Windows",
        "nameEn": "Windows",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "بيئة التشغيل وإدارة التطبيقات",
        "noteEn": "Operating environment and application management"
      },
      {
        "nameAr": "VMware",
        "nameEn": "VMware",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "إنشاء وإدارة البيئات الافتراضية",
        "noteEn": "Creating and managing virtual environments"
      },
      {
        "nameAr": "VS Code",
        "nameEn": "VS Code",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "بيئة تطوير وتهيئة المشاريع",
        "noteEn": "Development environment and project configuration"
      },
      {
        "nameAr": "Virtualization",
        "nameEn": "Virtualization",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "عزل الأنظمة وتجهيز مختبرات الاختبار",
        "noteEn": "System isolation and lab environments"
      },
      {
        "nameAr": "Cloud Computing",
        "nameEn": "Cloud Computing",
        "levelAr": "معرفة وتطبيق",
        "levelEn": "Learning & application",
        "noteAr": "المفاهيم الأساسية للبنية والخدمات السحابية",
        "noteEn": "Cloud infrastructure and service fundamentals"
      }
    ]
  },
  {
    "id": "data",
    "titleAr": "قواعد البيانات وهندسة البيانات",
    "titleEn": "Databases & Data Engineering",
    "labelEn": "DATABASES & DATA",
    "descriptionAr": "تصميم قواعد البيانات وكتابة الاستعلامات وربط البيانات بالتطبيقات.",
    "descriptionEn": "Designing databases, writing queries, and connecting application data.",
    "skills": [
      {
        "nameAr": "SQL",
        "nameEn": "SQL",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "الاستعلامات وإدارة البيانات العلائقية",
        "noteEn": "Queries and relational data management"
      },
      {
        "nameAr": "PL/SQL",
        "nameEn": "PL/SQL",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "الإجراءات والكتل البرمجية داخل Oracle",
        "noteEn": "Procedures and program blocks in Oracle"
      },
      {
        "nameAr": "Oracle Database",
        "nameEn": "Oracle Database",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "إدارة قواعد البيانات وتنفيذ العمليات",
        "noteEn": "Database operations and administration fundamentals"
      },
      {
        "nameAr": "SQLite",
        "nameEn": "SQLite",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "التخزين المحلي وربط البيانات بالتطبيقات",
        "noteEn": "Local storage and application data integration"
      },
      {
        "nameAr": "Relational Database Design",
        "nameEn": "Relational Database Design",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "الجداول والعلاقات والمفاتيح والتطبيع",
        "noteEn": "Tables, relationships, keys, and normalization"
      }
    ]
  },
  {
    "id": "research",
    "titleAr": "التحليل التقني والبحث والتطوير",
    "titleEn": "Technical Analysis & R&D",
    "labelEn": "TECHNICAL ANALYSIS & R&D",
    "descriptionAr": "تحويل المشكلات والبيانات إلى نتائج قابلة للفحص والتوثيق والتحسين.",
    "descriptionEn": "Turning technical problems and data into findings that can be reviewed, documented, and improved.",
    "skills": [
      {
        "nameAr": "تحليل السجلات والمؤشرات",
        "nameEn": "Log & Indicator Analysis",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "ربط الأحداث واستخراج مؤشرات ذات دلالة",
        "noteEn": "Correlating events and extracting meaningful indicators"
      },
      {
        "nameAr": "توثيق الأدلة التقنية",
        "nameEn": "Technical Evidence Documentation",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "تنظيم النتائج وسياق الفحص ومخرجاته",
        "noteEn": "Organizing findings, scope, and analysis outputs"
      },
      {
        "nameAr": "تحليل الأنظمة",
        "nameEn": "Systems Analysis",
        "levelAr": "تطبيق عملي",
        "levelEn": "Practical use",
        "noteAr": "فهم المكونات والاعتماديات وتدفق البيانات",
        "noteEn": "Understanding components, dependencies, and data flows"
      },
      {
        "nameAr": "البحث التقني التطبيقي",
        "nameEn": "Applied Technical Research",
        "levelAr": "معرفة وتطبيق",
        "levelEn": "Learning & application",
        "noteAr": "استكشاف الحلول ومقارنة الأساليب التقنية",
        "noteEn": "Exploring solutions and comparing technical approaches"
      },
      {
        "nameAr": "AI for Cybersecurity",
        "nameEn": "AI for Cybersecurity",
        "levelAr": "معرفة وتطبيق",
        "levelEn": "Learning & application",
        "noteAr": "تطبيقات الذكاء الاصطناعي في التحليل الأمني",
        "noteEn": "Applications of AI in security analysis"
      }
    ]
  }
];
