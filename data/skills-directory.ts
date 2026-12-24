export type SkillIconKey='code'|'shield'|'scan'|'network'|'server'|'database'|'workflow';
export type ArabicSkillLevel='تطبيق عملي'|'ممارسة جيدة'|'معرفة وتطبيق';
export type EnglishSkillLevel='Practical use'|'Developing practice'|'Learning & application';
export type LocalizedSkill<TLevel extends string>={name:string;level:TLevel;note:string};
export type ArabicSkillDomain={id:string;title:string;en:string;description:string;icon:SkillIconKey;skills:LocalizedSkill<ArabicSkillLevel>[]};
export type EnglishSkillDomain={id:string;title:string;description:string;icon:SkillIconKey;skills:LocalizedSkill<EnglishSkillLevel>[]};

// Canonical bilingual directory content. Arabic and English wording is preserved from the
// existing locale explorers; presentation, icons, filters, and evidence links stay in the UI.
export const skillDomainsAr:ArabicSkillDomain[]=[
{id:'programming-languages',title:'لغات البرمجة',en:'PROGRAMMING LANGUAGES',description:'لغات بناء المنطق البرمجي وتطوير الأدوات والتطبيقات والأنظمة.',icon:'code',skills:[
{name:'Python',level:'تطبيق عملي',note:'بناء أدوات وأتمتة ومنطق الأنظمة الأمنية'},
{name:'C#',level:'تطبيق عملي',note:'تطوير تطبيقات سطح المكتب والمنطق البرمجي'},
{name:'JavaScript',level:'تطبيق عملي',note:'البرمجة التفاعلية ومنطق تطبيقات الويب'},
{name:'Java',level:'ممارسة جيدة',note:'البرمجة كائنية التوجه وتطبيقات Java'}
]},
{id:'software-development',title:'تطوير التطبيقات وأطر العمل',en:'APPLICATION DEVELOPMENT & FRAMEWORKS',description:'أطر وتقنيات بناء واجهات الويب وتطبيقات سطح المكتب والهواتف وإدارة الشيفرات.',icon:'workflow',skills:[
{name:'Dart & Flutter',level:'تطبيق عملي',note:'تطوير تطبيقات متعددة المنصات'},
{name:'HTML5 & CSS3',level:'تطبيق عملي',note:'بناء الواجهات وتنظيم تجربة الاستخدام'},
{name:'Tauri',level:'تطبيق عملي',note:'تغليف تطبيقات سطح المكتب بواجهات ويب'},
{name:'Git & GitHub',level:'تطبيق عملي',note:'إدارة الإصدارات والمستودعات والتعاون البرمجي'}
]},
{id:'cyber-defense',title:'الدفاع السيبراني ومراكز العمليات',en:'CYBER DEFENSE & SOC',description:'مراقبة الأنظمة والشبكات، تحليل التنبيهات والمؤشرات، وفهم دورة الاستجابة للحوادث.',icon:'shield',skills:[
{name:'SOC Operations',level:'تطبيق عملي',note:'مفاهيم ومهام المراقبة والتحليل الأمني'},
{name:'Threat Detection',level:'تطبيق عملي',note:'اكتشاف السلوكيات والمؤشرات غير الطبيعية'},
{name:'Network Security',level:'تطبيق عملي',note:'تحليل حركة الشبكة ومبادئ الحماية'},
{name:'DFIR',level:'تطبيق عملي',note:'التحقيق الرقمي والاستجابة للحوادث'},
{name:'Incident Response',level:'ممارسة جيدة',note:'تحليل الحادث وتوثيق خطوات المعالجة'},
{name:'Malware Analysis',level:'ممارسة جيدة',note:'فحص السلوك والمؤشرات ضمن بيئات آمنة'},
{name:'Cryptography',level:'تطبيق عملي',note:'المفاهيم والخوارزميات والتطبيقات التشفيرية'}
]},
{id:'security-testing',title:'اختبار الأمن وتحليل الشيفرات',en:'SECURITY TESTING & CODE REVIEW',description:'فحص التطبيقات والمستودعات البرمجية وتقييم نقاط الضعف ضمن نطاق مصرح به.',icon:'scan',skills:[
{name:'تحليل الثغرات البرمجية',level:'تطبيق عملي',note:'قراءة الشيفرات وتحديد الأنماط والمخاطر'},
{name:'تحليل المستودعات مفتوحة المصدر',level:'تطبيق عملي',note:'مراجعة بنية المشروع والاعتماديات ومسارات التنفيذ'},
{name:'اختبار الاختراق',level:'تطبيق عملي',note:'اختبارات تعليمية وعملية ضمن نطاق مصرح به'},
{name:'تحليل أمن التطبيقات',level:'تطبيق عملي',note:'مراجعة الإدخال والصلاحيات والتعامل مع البيانات'},
{name:'Burp Suite',level:'معرفة وتطبيق',note:'التعرف على اعتراض وتحليل طلبات الويب'},
{name:'Nmap',level:'معرفة وتطبيق',note:'استكشاف الشبكات والخدمات'}
]},
{id:'networking',title:'الشبكات والاتصالات',en:'NETWORKING & COMMUNICATIONS',description:'فهم بنية الشبكات والبروتوكولات وتحليل الاتصال بين الأنظمة والأجهزة.',icon:'network',skills:[
{name:'Cisco Networking',level:'تطبيق عملي',note:'مفاهيم الشبكات والتهيئة والتحليل'},
{name:'TCP/IP & OSI',level:'تطبيق عملي',note:'فهم الطبقات والبروتوكولات ومسارات الاتصال'},
{name:'Wireshark',level:'تطبيق عملي',note:'التقاط الحزم وتحليل حركة الشبكة'},
{name:'Network Troubleshooting',level:'تطبيق عملي',note:'تتبع المشكلات وتحليل الاتصال'},
{name:'Network Monitoring',level:'تطبيق عملي',note:'مراقبة الاتصالات ومؤشرات السلوك'},
{name:'DNS · DHCP · IP Addressing',level:'معرفة وتطبيق',note:'خدمات الشبكات والعنونة وإدارة الاتصال'}
]},
{id:'systems',title:'الأنظمة والبيئات والبنية التحتية',en:'SYSTEMS & INFRASTRUCTURE',description:'إدارة بيئات التشغيل والعمل على الأنظمة الافتراضية وأدوات التطوير.',icon:'server',skills:[
{name:'Kali Linux',level:'تطبيق عملي',note:'بيئة العمل والتحليل الأمني'},
{name:'Linux',level:'تطبيق عملي',note:'سطر الأوامر وإدارة الملفات والعمليات'},
{name:'Windows',level:'تطبيق عملي',note:'بيئة التشغيل وإدارة التطبيقات'},
{name:'VMware',level:'تطبيق عملي',note:'إنشاء وإدارة البيئات الافتراضية'},
{name:'VS Code',level:'تطبيق عملي',note:'بيئة تطوير وتهيئة المشاريع'},
{name:'Virtualization',level:'تطبيق عملي',note:'عزل الأنظمة وتجهيز مختبرات الاختبار'},
{name:'Cloud Computing',level:'معرفة وتطبيق',note:'المفاهيم الأساسية للبنية والخدمات السحابية'}
]},
{id:'data',title:'قواعد البيانات وهندسة البيانات',en:'DATABASES & DATA',description:'تصميم قواعد البيانات وكتابة الاستعلامات وربط البيانات بالتطبيقات.',icon:'database',skills:[
{name:'SQL',level:'تطبيق عملي',note:'الاستعلامات وإدارة البيانات العلائقية'},
{name:'PL/SQL',level:'تطبيق عملي',note:'الإجراءات والكتل البرمجية داخل Oracle'},
{name:'Oracle Database',level:'تطبيق عملي',note:'إدارة قواعد البيانات وتنفيذ العمليات'},
{name:'SQLite',level:'تطبيق عملي',note:'التخزين المحلي وربط البيانات بالتطبيقات'},
{name:'Relational Database Design',level:'تطبيق عملي',note:'الجداول والعلاقات والمفاتيح والتطبيع'}
]},
{id:'research',title:'التحليل التقني والبحث والتطوير',en:'TECHNICAL ANALYSIS & R&D',description:'تحويل المشكلات والبيانات إلى نتائج قابلة للفحص والتوثيق والتحسين.',icon:'workflow',skills:[
{name:'تحليل السجلات والمؤشرات',level:'تطبيق عملي',note:'ربط الأحداث واستخراج مؤشرات ذات دلالة'},
{name:'توثيق الأدلة التقنية',level:'تطبيق عملي',note:'تنظيم النتائج وسياق الفحص ومخرجاته'},
{name:'تحليل الأنظمة',level:'تطبيق عملي',note:'فهم المكونات والاعتماديات وتدفق البيانات'},
{name:'البحث التقني التطبيقي',level:'معرفة وتطبيق',note:'استكشاف الحلول ومقارنة الأساليب التقنية'},
{name:'AI for Cybersecurity',level:'معرفة وتطبيق',note:'تطبيقات الذكاء الاصطناعي في التحليل الأمني'}
]}
];;

export const skillDomainsEn:EnglishSkillDomain[]=[
{id:'programming-languages',title:'Programming Languages',description:'Languages used to build application logic, tools, software, and systems.',icon:'code',skills:[{name:'Python',level:'Practical use',note:'Building tools, automation, and security-oriented system logic'},{name:'C#',level:'Practical use',note:'Desktop application development and programming logic'},{name:'JavaScript',level:'Practical use',note:'Interactive programming and web application logic'},{name:'Java',level:'Developing practice',note:'Object-oriented programming and Java applications'}]},
{id:'software-development',title:'Application Development & Frameworks',description:'Frameworks and technologies for web interfaces, desktop and mobile applications, and source-code management.',icon:'workflow',skills:[{name:'Dart & Flutter',level:'Practical use',note:'Cross-platform application development'},{name:'HTML5 & CSS3',level:'Practical use',note:'Interface construction and user experience structure'},{name:'Tauri',level:'Practical use',note:'Packaging desktop applications with web interfaces'},{name:'Git & GitHub',level:'Practical use',note:'Version control, repositories, and collaborative workflows'}]},
{id:'cyber-defense',title:'Cyber Defense & SOC',description:'Monitoring systems and networks, analyzing alerts and indicators, and understanding incident response workflows.',icon:'shield',skills:[{name:'SOC Operations',level:'Practical use',note:'Security monitoring and analysis concepts'},{name:'Threat Detection',level:'Practical use',note:'Identifying unusual behavior and indicators'},{name:'Network Security',level:'Practical use',note:'Network traffic analysis and protection fundamentals'},{name:'DFIR',level:'Practical use',note:'Digital forensics and incident response'},{name:'Incident Response',level:'Developing practice',note:'Incident analysis and response documentation'},{name:'Malware Analysis',level:'Developing practice',note:'Behavior and indicator examination in safe environments'},{name:'Cryptography',level:'Practical use',note:'Cryptographic concepts, algorithms, and applications'}]},
{id:'security-testing',title:'Security Testing & Code Review',description:'Reviewing applications and software repositories and assessing weaknesses within authorized scope.',icon:'scan',skills:[{name:'Vulnerability Analysis',level:'Practical use',note:'Reading source code and identifying risky patterns'},{name:'Open-source Repository Review',level:'Practical use',note:'Reviewing project structure, dependencies, and execution paths'},{name:'Penetration Testing',level:'Practical use',note:'Educational and practical testing within authorized scope'},{name:'Application Security Review',level:'Practical use',note:'Reviewing input handling, permissions, and data processing'},{name:'Burp Suite',level:'Learning & application',note:'Learning to intercept and analyze web requests'},{name:'Nmap',level:'Learning & application',note:'Network and service discovery'}]},
{id:'networking',title:'Networking & Communications',description:'Understanding network architecture, protocols, and communication between systems and devices.',icon:'network',skills:[{name:'Cisco Networking',level:'Practical use',note:'Networking concepts, configuration, and analysis'},{name:'TCP/IP & OSI',level:'Practical use',note:'Layers, protocols, and communication paths'},{name:'Wireshark',level:'Practical use',note:'Packet capture and network traffic analysis'},{name:'Network Troubleshooting',level:'Practical use',note:'Tracing connectivity issues and analyzing communication'},{name:'Network Monitoring',level:'Practical use',note:'Monitoring connections and behavioral indicators'},{name:'DNS · DHCP · IP Addressing',level:'Developing practice',note:'Network services, addressing, and connectivity'}]},
{id:'systems',title:'Systems & Infrastructure',description:'Working with operating environments, virtualization, and development tools.',icon:'server',skills:[{name:'Kali Linux',level:'Practical use',note:'Security analysis and testing environment'},{name:'Linux',level:'Practical use',note:'Command line, files, and process management'},{name:'Windows',level:'Practical use',note:'Operating environment and application management'},{name:'VMware',level:'Practical use',note:'Creating and managing virtual environments'},{name:'VS Code',level:'Practical use',note:'Development environment and project configuration'},{name:'Virtualization',level:'Practical use',note:'System isolation and lab environments'},{name:'Cloud Computing',level:'Learning & application',note:'Cloud infrastructure and service fundamentals'}]},
{id:'data',title:'Databases & Data Engineering',description:'Designing databases, writing queries, and connecting application data.',icon:'database',skills:[{name:'SQL',level:'Practical use',note:'Queries and relational data management'},{name:'PL/SQL',level:'Practical use',note:'Procedures and program blocks in Oracle'},{name:'Oracle Database',level:'Practical use',note:'Database operations and administration fundamentals'},{name:'SQLite',level:'Practical use',note:'Local storage and application data integration'},{name:'Relational Database Design',level:'Practical use',note:'Tables, relationships, keys, and normalization'}]},
{id:'research',title:'Technical Analysis & R&D',description:'Turning technical problems and data into findings that can be reviewed, documented, and improved.',icon:'workflow',skills:[{name:'Log & Indicator Analysis',level:'Practical use',note:'Correlating events and extracting meaningful indicators'},{name:'Technical Evidence Documentation',level:'Practical use',note:'Organizing findings, scope, and analysis outputs'},{name:'Systems Analysis',level:'Practical use',note:'Understanding components, dependencies, and data flows'},{name:'Applied Technical Research',level:'Learning & application',note:'Exploring solutions and comparing technical approaches'},{name:'AI for Cybersecurity',level:'Learning & application',note:'Applications of AI in security analysis'}]}
];;
