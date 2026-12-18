export type ResearchProgram = {
  id: string;
  categoryAr: string;
  categoryEn: string;
  labelEn: string;
  titleAr: string;
  titleEn: string;
  statusAr: string;
  statusEn: string;
  tone: "approved" | "preparing" | "active";
  summaryAr: string;
  summaryEn: string;
  questionAr: string;
  questionEn: string;
  methodAr: string;
  methodEn: string;
  outcomeAr: string;
  outcomeEn: string;
  tags: string[];
};

// Canonical bilingual source. Status labels are preserved as written in the public pages.
export const researchCatalog: ResearchProgram[] = [
  {
    "id": "01",
    "categoryAr": "هندسة الأمن الدفاعي",
    "categoryEn": "Defensive Security Engineering",
    "labelEn": "DEFENSIVE SECURITY ENGINEERING",
    "titleAr": "هندسة منظومة دفاع سيبراني مترابطة متعددة الطبقات",
    "titleEn": "Engineering an Integrated, Multi-Layer Cyber Defense System",
    "statusAr": "خطة بحثية معتمدة",
    "statusEn": "Personal research plan",
    "tone": "approved",
    "summaryAr": "تصميم إطار معماري يربط جمع القياسات الأمنية وتحليل الأحداث وكشف السلوك غير الطبيعي وتقييم المخاطر والاستجابة للحوادث ضمن منظومة دفاعية واحدة.",
    "summaryEn": "An architectural framework connecting security telemetry, event analysis, behavioral detection, risk assessment, and incident response in one defensive system.",
    "questionAr": "كيف يمكن بناء بنية دفاعية موحدة تقلل تجزؤ أدوات الأمن، وتحسن ترابط الإشارات، وتدعم اتخاذ القرار دون تحويل الأتمتة إلى مصدر خطر إضافي؟",
    "questionEn": "How can a unified defensive architecture reduce tool fragmentation, correlate signals, and support decisions without making automation an additional source of risk?",
    "methodAr": "تحليل معماريات SIEM وEDR وNDR وSOAR، وبناء نموذج مرجعي للمكونات وتدفقات البيانات وحدود الثقة، ثم تقييمه بسيناريوهات اختبار مضبوطة ومقاييس زمن الكشف والاستجابة ومعدل الإنذارات الكاذبة.",
    "methodEn": "Review SIEM, EDR, NDR, and SOAR architectures; define components, data flows, and trust boundaries; then evaluate the model through controlled scenarios and documented detection, response, and false-alert metrics.",
    "outcomeAr": "نموذج معماري موثق، ومصفوفة قدرات، وسيناريوهات تقييم قابلة لإعادة الاختبار.",
    "outcomeEn": "A documented reference architecture, capability matrix, and repeatable evaluation scenarios.",
    "tags": [
      "Security Architecture",
      "SIEM / EDR / NDR",
      "SOAR",
      "Defense in Depth"
    ]
  },
  {
    "id": "02",
    "categoryAr": "الذكاء الاصطناعي الأمني",
    "categoryEn": "AI for Cybersecurity",
    "labelEn": "AI-DRIVEN THREAT DETECTION",
    "titleAr": "الكشف التكيفي عن التهديدات باستخدام التعلم الآلي وتحليل السلوك",
    "titleEn": "Adaptive Threat Detection with Machine Learning and Behavioral Analysis",
    "statusAr": "قيد التجهيز",
    "statusEn": "In preparation",
    "tone": "preparing",
    "summaryAr": "دراسة نماذج تعلم آلي قادرة على تمييز الانحرافات السلوكية في سجلات الأنظمة والشبكات، مع التركيز على قابلية التفسير ومقاومة تغير أنماط الاستخدام.",
    "summaryEn": "A study of machine-learning models for identifying behavioral anomalies in system and network records, emphasizing explainability and resilience to changing usage patterns.",
    "questionAr": "ما مدى قدرة النماذج السلوكية على اكتشاف تهديدات جديدة مع الحفاظ على توازن عملي بين الحساسية والدقة وتقليل الإنذارات الكاذبة؟",
    "questionEn": "How effectively can behavioral models identify emerging threats while balancing sensitivity, precision, and false-positive reduction?",
    "methodAr": "مراجعة مجموعات بيانات عامة موثوقة، واختيار خطوط أساس إحصائية ونماذج تعلم آلي، ثم مقارنة Precision وRecall وF1 ووقت الاستدلال تحت شروط اختبار موثقة.",
    "methodEn": "Review reliable public datasets, establish statistical baselines and machine-learning models, and compare Precision, Recall, F1, and inference time under documented test conditions.",
    "outcomeAr": "إطار مقارنة تجريبي، ومصفوفة قياس، وتوصيات لاختيار النموذج وفق طبيعة بيئة التشغيل.",
    "outcomeEn": "An experimental comparison framework, measurement matrix, and model-selection recommendations.",
    "tags": [
      "Machine Learning",
      "Anomaly Detection",
      "Explainable AI",
      "SOC"
    ]
  },
  {
    "id": "03",
    "categoryAr": "تحليل البرمجيات والثغرات",
    "categoryEn": "Software & Vulnerability Analysis",
    "labelEn": "SOFTWARE & VULNERABILITY RESEARCH",
    "titleAr": "منهجية تحليل الثغرات في الشيفرات مفتوحة المصدر وترتيب مخاطرها",
    "titleEn": "A Method for Analyzing and Prioritizing Vulnerabilities in Open-Source Code",
    "statusAr": "قيد العمل البحثي الأولي",
    "statusEn": "Initial research in progress",
    "tone": "active",
    "summaryAr": "تطوير منهجية تجمع نتائج التحليل الساكن ومراجعة الاعتماديات وسياق الشيفرة لتحديد الثغرات المحتملة، ثم ترتيبها حسب قابلية الاستغلال والأثر والسياق التشغيلي.",
    "summaryEn": "A workflow combining static-analysis results, dependency review, and code context to identify potential weaknesses and prioritize them by exploitability, impact, and operational context.",
    "questionAr": "كيف يمكن تقليل الضجيج الناتج عن أدوات الفحص الآلي وتحويل النتائج المتفرقة إلى ملاحظات أمنية قابلة للتحقق والأولوية؟",
    "questionEn": "How can automated scanning noise be reduced and fragmented findings converted into verifiable, prioritized security observations?",
    "methodAr": "تحليل أدبيات SAST وSCA وCWE وCVSS، وبناء سير عمل يربط موضع الشيفرة ونوع الضعف وسياق الاستخدام، ثم مراجعة النتائج يدويًا على مشاريع اختبار مصرح بها.",
    "methodEn": "Review SAST, SCA, CWE, and CVSS literature; connect code locations and weakness types to usage context; and manually review findings in authorized test projects.",
    "outcomeAr": "إطار فرز وتحقق، وقالب تقرير فني، ومقاييس لقياس دقة النتائج وقابليتها للتكرار.",
    "outcomeEn": "A triage and validation framework, technical report template, and repeatability measures.",
    "tags": [
      "SAST",
      "SCA",
      "CWE",
      "CVSS",
      "Open Source"
    ]
  },
  {
    "id": "04",
    "categoryAr": "التحقيق الجنائي الرقمي",
    "categoryEn": "Digital Forensics & Incident Response",
    "labelEn": "DIGITAL FORENSICS & INCIDENT RESPONSE",
    "titleAr": "سلامة الأدلة الرقمية وسلسلة الحيازة في التحقيقات السيبرانية",
    "titleEn": "Digital Evidence Integrity and Chain of Custody in Cyber Investigations",
    "statusAr": "خطة بحثية معتمدة",
    "statusEn": "Personal research plan",
    "tone": "approved",
    "summaryAr": "بحث في الضوابط التقنية والإجرائية التي تحفظ موثوقية الأدلة الرقمية منذ جمعها وحتى تحليلها وتوثيقها وعرضها، مع مراعاة قابلية التحقق وإعادة الفحص.",
    "summaryEn": "A study of technical and procedural controls that preserve digital evidence from acquisition through analysis, documentation, and presentation.",
    "questionAr": "ما الضوابط التي تضمن سلامة الدليل الرقمي وإمكانية تتبع كل إجراء اتُّخذ عليه أثناء الاستجابة للحوادث؟",
    "questionEn": "Which controls preserve digital evidence integrity and make every action taken during incident response traceable?",
    "methodAr": "مراجعة أطر NIST وإرشادات التحقيق الجنائي الرقمي، وتحليل مراحل الاكتساب والتجزئة والتخزين والتوثيق، ثم تصميم نموذج سلسلة حيازة وسجل إجراءات.",
    "methodEn": "Review NIST frameworks and digital-forensics guidance; analyze acquisition, hashing, storage, and documentation stages; and design a chain-of-custody model.",
    "outcomeAr": "إجراء تشغيلي موحد، ونموذج توثيق، وقائمة تحقق لحماية سلامة الأدلة.",
    "outcomeEn": "A standard operating procedure, documentation template, and evidence-integrity checklist.",
    "tags": [
      "DFIR",
      "Chain of Custody",
      "NIST",
      "Digital Evidence"
    ]
  },
  {
    "id": "05",
    "categoryAr": "أمن الشبكات",
    "categoryEn": "Network Security",
    "labelEn": "NETWORK THREAT INTELLIGENCE",
    "titleAr": "الربط السياقي بين تدفقات الشبكة ومصادر معلومات التهديدات",
    "titleEn": "Contextual Correlation of Network Flows and Threat Intelligence Sources",
    "statusAr": "قيد التجهيز",
    "statusEn": "In preparation",
    "tone": "preparing",
    "summaryAr": "استكشاف طريقة دمج بيانات حركة الشبكة مع مؤشرات الاختراق ومعلومات الأصول والسياق الزمني لتكوين صورة أوضح عن التهديد بدل الاعتماد على مؤشر منفرد.",
    "summaryEn": "Explore the integration of network traffic, indicators of compromise, asset information, and time context to build a more complete threat picture.",
    "questionAr": "هل يؤدي إثراء تدفقات الشبكة بالسياق ومعلومات التهديد إلى تحسين جودة التنبيه وتقليل الإنذارات غير ذات الصلة؟",
    "questionEn": "Can enriching network flows with context and threat intelligence improve alert quality and reduce irrelevant notifications?",
    "methodAr": "دراسة NetFlow وDNS وTLS metadata ومصادر CTI، وتصميم نموذج ربط وتحليل زمني على بيانات مختبرية أو عامة مع إخفاء البيانات الحساسة.",
    "methodEn": "Study NetFlow, DNS, TLS metadata, and CTI sources; design a correlation and timeline model using lab or public datasets with sensitive data removed.",
    "outcomeAr": "مخطط بيانات مترابط، وقواعد إثراء، ومجموعة سيناريوهات لقياس جودة التنبيهات.",
    "outcomeEn": "A correlated data model, enrichment rules, and scenarios for evaluating alert quality.",
    "tags": [
      "NDR",
      "Threat Intelligence",
      "Network Telemetry",
      "IOC"
    ]
  },
  {
    "id": "06",
    "categoryAr": "أمن الهوية والوصول",
    "categoryEn": "Identity & Access Security",
    "labelEn": "IDENTITY & ACCESS SECURITY",
    "titleAr": "تحليل مخاطر المصادقة الموحدة وإدارة الجلسات والرموز الأمنية",
    "titleEn": "Risk Analysis of Federated Authentication, Sessions, and Security Tokens",
    "statusAr": "قيد العمل البحثي الأولي",
    "statusEn": "Initial research in progress",
    "tone": "active",
    "summaryAr": "دراسة نقاط الضعف التصميمية والتشغيلية في تدفقات SSO وOAuth 2.0 وOpenID Connect، مع التركيز على دورة حياة الرموز والجلسات والتحقق من إعادة التوجيه.",
    "summaryEn": "Study design and operational weaknesses in SSO, OAuth 2.0, and OpenID Connect flows, focusing on token and session lifecycles and redirect validation.",
    "questionAr": "ما الأخطاء الأكثر تأثيرًا في تنفيذ المصادقة الموحدة، وكيف يمكن بناء قائمة تحقق عملية لاكتشافها قبل النشر؟",
    "questionEn": "Which implementation errors have the greatest impact in federated authentication, and how can a practical pre-release review checklist identify them?",
    "methodAr": "تحليل المواصفات الرسمية وأنماط التهديد، ومراجعة تطبيقات تجريبية ضمن نطاق مصرح به، ثم بناء مصفوفة تربط الخلل بالسبب والأثر وضابط المعالجة.",
    "methodEn": "Review official specifications and threat patterns; examine test applications within authorized scope; and map weaknesses to causes, impacts, and controls.",
    "outcomeAr": "نموذج تهديد، وقائمة تحقق للمراجعة الأمنية، وأمثلة اختبار آمنة قابلة للتكرار.",
    "outcomeEn": "A threat model, security review checklist, and repeatable safe test cases.",
    "tags": [
      "OAuth 2.0",
      "OpenID Connect",
      "SSO",
      "Session Security"
    ]
  },
  {
    "id": "07",
    "categoryAr": "الأمن السحابي",
    "categoryEn": "Cloud Security",
    "labelEn": "CLOUD-NATIVE SECURITY",
    "titleAr": "نموذج تقييم أمني للبيئات السحابية والحاويات",
    "titleEn": "A Security Assessment Model for Cloud and Container Environments",
    "statusAr": "خطة بحثية معتمدة",
    "statusEn": "Personal research plan",
    "tone": "approved",
    "summaryAr": "بناء إطار تقييم يراجع إعدادات الهوية والصلاحيات والشبكات والصور البرمجية والأسرار وسجلات التدقيق في البيئات السحابية والحاويات.",
    "summaryEn": "A framework for reviewing identity, permissions, networking, software images, secrets, and audit logs in cloud and container environments.",
    "questionAr": "كيف يمكن ترتيب المخاطر السحابية وفق أثرها الفعلي ومسارات الوصول الممكنة بدل الاكتفاء بقوائم إعدادات غير آمنة؟",
    "questionEn": "How can cloud risks be prioritized by actual impact and possible access paths rather than relying only on lists of insecure settings?",
    "methodAr": "مقارنة ضوابط CIS Benchmarks وNIST وOWASP، وبناء سيناريوهات تهديد تشمل IAM وKubernetes وأمن سلسلة التوريد، ثم تقييم التغطية والفجوات.",
    "methodEn": "Compare CIS Benchmarks, NIST, and OWASP controls; model threats involving IAM, Kubernetes, and software supply chains; and assess coverage and gaps.",
    "outcomeAr": "مصفوفة ضوابط، ونموذج تهديد، وقائمة فحص قابلة للاستخدام في مراجعات البيئة السحابية.",
    "outcomeEn": "A control matrix, threat model, and checklist for cloud-environment reviews.",
    "tags": [
      "Cloud Security",
      "Kubernetes",
      "IAM",
      "CIS Benchmarks"
    ]
  },
  {
    "id": "08",
    "categoryAr": "أمن التطبيقات والواجهات",
    "categoryEn": "Application & API Security",
    "labelEn": "APPLICATION & API SECURITY",
    "titleAr": "تحليل الثقة والتحكم في الوصول في واجهات API الحديثة",
    "titleEn": "Trust and Access-Control Analysis in Modern API Interfaces",
    "statusAr": "قيد التجهيز",
    "statusEn": "In preparation",
    "tone": "preparing",
    "summaryAr": "دراسة مخاطر التفويض على مستوى الكائن والوظيفة، والتحقق من المدخلات، وإدارة الرموز، وحدود المعدل، وتسرب البيانات في واجهات API.",
    "summaryEn": "Study object- and function-level authorization, input validation, token management, rate limits, and data exposure in APIs.",
    "questionAr": "ما أكثر أنماط الخلل شيوعًا في واجهات API، وكيف يمكن ربط اختبارات التصميم والاختبارات الآلية بمخاطر العمل الفعلية؟",
    "questionEn": "Which API weakness patterns are most consequential, and how can design reviews and automated tests be tied to real business risks?",
    "methodAr": "الاستناد إلى OWASP API Security Top 10، وتحليل نماذج تهديد وتطبيقات تدريبية، وبناء حالات اختبار تغطي المصادقة والتفويض والتحقق من البيانات.",
    "methodEn": "Use the OWASP API Security Top 10, analyze threat models and training applications, and build test cases for authentication, authorization, and data validation.",
    "outcomeAr": "مصفوفة اختبارات API، ونموذج تهديد، وتوصيات دفاعية للمطورين وفرق الاختبار.",
    "outcomeEn": "An API test matrix, threat model, and defensive recommendations for developers and testers.",
    "tags": [
      "OWASP API Top 10",
      "REST",
      "Authorization",
      "Secure SDLC"
    ]
  },
  {
    "id": "09",
    "categoryAr": "أمن البرمجيات وسلسلة التوريد",
    "categoryEn": "Software & Supply Chain Security",
    "labelEn": "SOFTWARE SUPPLY CHAIN SECURITY",
    "titleAr": "تقييم مخاطر سلسلة توريد البرمجيات والاعتماديات المفتوحة المصدر",
    "titleEn": "Risk Assessment of Software Supply Chains and Open-Source Dependencies",
    "statusAr": "خطة بحثية معتمدة",
    "statusEn": "Personal research plan",
    "tone": "approved",
    "summaryAr": "تحليل المخاطر التي تنتقل عبر المكتبات الخارجية وحزم البناء والتحديثات ومصادر الشيفرة، ودراسة وسائل تحسين الشفافية والتحقق من سلامة المكونات.",
    "summaryEn": "Analyze risks inherited through external libraries, build packages, updates, and source repositories, and examine ways to improve component transparency and integrity.",
    "questionAr": "كيف يمكن للفرق البرمجية اكتشاف المخاطر المتوارثة من الاعتماديات وتحديد أولويات معالجتها دون تعطيل دورة التطوير؟",
    "questionEn": "How can software teams identify inherited dependency risks and prioritize remediation without disrupting development?",
    "methodAr": "مراجعة SBOM وSCA وSigstore وSLSA، وتحليل حالات تهديد منشورة، وتصميم دورة تحقق تشمل مصدر المكون وإصداره وتوقيعه وتبعياته.",
    "methodEn": "Review SBOM, SCA, Sigstore, and SLSA; analyze published threat cases; and design verification across component origin, version, signature, and dependencies.",
    "outcomeAr": "سير عمل للتحقق من الاعتماديات، وقائمة ضوابط، ونموذج توثيق لمكونات البرمجيات.",
    "outcomeEn": "A dependency-verification workflow, control checklist, and software component record template.",
    "tags": [
      "SBOM",
      "SLSA",
      "SCA",
      "Open Source",
      "DevSecOps"
    ]
  },
  {
    "id": "10",
    "categoryAr": "الخصوصية وحماية البيانات",
    "categoryEn": "Privacy & Data Protection",
    "labelEn": "PRIVACY-ENHANCING TECHNOLOGIES",
    "titleAr": "الموازنة بين الرصد الأمني وحماية الخصوصية في بيانات المستخدمين",
    "titleEn": "Balancing Security Monitoring with User Privacy",
    "statusAr": "قيد التجهيز",
    "statusEn": "In preparation",
    "tone": "preparing",
    "summaryAr": "بحث في كيفية جمع القياسات الأمنية الضرورية وتحليلها مع تقليل البيانات الشخصية والاحتفاظ بها، وتحديد حدود الوصول والاستخدام.",
    "summaryEn": "Examine how necessary security telemetry can be collected and analyzed while minimizing personal data and retention, and defining access boundaries.",
    "questionAr": "كيف يمكن تصميم رصد أمني فعال يحقق مبدأ تقليل البيانات ويحافظ على متطلبات التحقيق والامتثال؟",
    "questionEn": "How can effective security monitoring implement data minimization while preserving investigation and compliance needs?",
    "methodAr": "تحليل مبادئ Privacy by Design وData Minimization، ومراجعة تقنيات إخفاء الهوية والتحكم في الوصول وسياسات الاحتفاظ، ثم بناء نموذج حوكمة بيانات.",
    "methodEn": "Analyze Privacy by Design and data-minimization principles; review anonymization, access controls, and retention policies; and build a data-governance model.",
    "outcomeAr": "مصفوفة تصنيف بيانات، وسياسة احتفاظ ووصول، وتوصيات تصميم للأنظمة الأمنية.",
    "outcomeEn": "A data-classification matrix, access and retention policy, and security-system design recommendations.",
    "tags": [
      "Privacy by Design",
      "Data Minimization",
      "Governance",
      "Security Analytics"
    ]
  },
  {
    "id": "11",
    "categoryAr": "أمن إنترنت الأشياء والأنظمة المضمنة",
    "categoryEn": "IoT & Embedded Systems Security",
    "labelEn": "IOT & EMBEDDED SYSTEM SECURITY",
    "titleAr": "نموذج تهديد للأجهزة الذكية والأنظمة المضمنة محدودة الموارد",
    "titleEn": "A Threat Model for Smart Devices and Resource-Constrained Embedded Systems",
    "statusAr": "قيد التطوير البحثي",
    "statusEn": "Research development",
    "tone": "active",
    "summaryAr": "دراسة تحديات حماية الأجهزة المتصلة ذات الموارد المحدودة، بما يشمل الهوية الرقمية والتحديثات الآمنة والاتصالات وإدارة دورة حياة الجهاز.",
    "summaryEn": "Study protection challenges for connected devices with limited resources, including digital identity, secure updates, communications, and device lifecycle management.",
    "questionAr": "ما الضوابط ذات الأولوية التي تحقق حماية عملية لأجهزة IoT دون تجاوز حدود الطاقة والذاكرة والقدرة الحسابية؟",
    "questionEn": "Which priority controls provide practical protection for IoT devices without exceeding power, memory, and processing constraints?",
    "methodAr": "مراجعة أطر NIST وETSI ذات الصلة، وتصنيف الأصول ومسارات الهجوم، وبناء نموذج تهديد ومصفوفة ضوابط حسب قدرات الجهاز.",
    "methodEn": "Review relevant NIST and ETSI frameworks, classify assets and attack paths, and build a threat model and control matrix based on device capabilities.",
    "outcomeAr": "نموذج تهديد للأجهزة، ومصفوفة ضوابط، وتوصيات لتحديثات موثوقة وإدارة دورة الحياة.",
    "outcomeEn": "A device threat model, control matrix, and trusted-update and lifecycle recommendations.",
    "tags": [
      "IoT",
      "Embedded Systems",
      "Firmware",
      "Device Identity"
    ]
  },
  {
    "id": "12",
    "categoryAr": "الاستجابة للحوادث والأتمتة",
    "categoryEn": "Incident Response & Automation",
    "labelEn": "AUTOMATED INCIDENT RESPONSE",
    "titleAr": "قياس موثوقية أتمتة الاستجابة للحوادث وحدود التدخل البشري",
    "titleEn": "Measuring Incident-Response Automation Reliability and Human Oversight",
    "statusAr": "قيد التجهيز",
    "statusEn": "In preparation",
    "tone": "preparing",
    "summaryAr": "تقييم متى تكون الاستجابة الآلية مناسبة، ومتى ينبغي طلب موافقة المحلل، وكيفية منع إجراءات الاحتواء الخاطئة أو واسعة الأثر.",
    "summaryEn": "Evaluate when automated response is appropriate, when analyst approval is required, and how to prevent incorrect or overly broad containment actions.",
    "questionAr": "كيف يمكن قياس سلامة قرارات الاستجابة المؤتمتة مع الحفاظ على سرعة التعامل مع الحوادث وحق الإنسان في مراجعة القرارات الحساسة؟",
    "questionEn": "How can automated response decisions be evaluated while maintaining response speed and human review of sensitive actions?",
    "methodAr": "تصميم مستويات أتمتة ومصفوفة مخاطر، وتحليل سيناريوهات عزل الأجهزة وتعطيل الحسابات، وقياس الدقة وقابلية التراجع والأثر الجانبي.",
    "methodEn": "Design automation levels and a risk matrix; analyze device-isolation and account-disablement scenarios; and measure accuracy, reversibility, and side effects.",
    "outcomeAr": "إطار حوكمة للاستجابة، ومصفوفة صلاحيات، ومعايير إيقاف وتصعيد ومراجعة.",
    "outcomeEn": "A response-governance framework, authorization matrix, and escalation and review criteria.",
    "tags": [
      "SOAR",
      "Human-in-the-Loop",
      "Incident Response",
      "Safety Controls"
    ]
  },
  {
    "id": "13",
    "categoryAr": "هندسة البرمجيات الآمنة",
    "categoryEn": "Secure Software Engineering",
    "labelEn": "SECURE SOFTWARE ENGINEERING",
    "titleAr": "إطار دمج الأمن في دورة حياة تطوير البرمجيات للمشاريع الصغيرة",
    "titleEn": "A Practical Secure Development Lifecycle Framework for Small Projects",
    "statusAr": "قيد التطوير البحثي",
    "statusEn": "Research development",
    "tone": "active",
    "summaryAr": "تصميم إطار عملي خفيف يدمج نمذجة التهديد ومراجعة الشيفرة والاختبارات الأمنية وإدارة الاعتماديات ضمن مراحل التطوير دون تحميل الفرق الصغيرة إجراءات غير قابلة للتطبيق.",
    "summaryEn": "Design a lightweight framework integrating threat modeling, code review, security testing, and dependency management into development without imposing impractical processes on small teams.",
    "questionAr": "ما الحد الأدنى من الممارسات الأمنية التي تحقق خفضًا ملموسًا للمخاطر في فرق التطوير محدودة الموارد؟",
    "questionEn": "Which minimum security practices can meaningfully reduce risk for resource-constrained development teams?",
    "methodAr": "مقارنة أطر SSDF وSDL وOWASP SAMM، واستخلاص ضوابط متدرجة بحسب حجم الفريق ونضج المشروع، ثم تقييمها على سيناريوهات تطوير نموذجية.",
    "methodEn": "Compare SSDF, SDL, and OWASP SAMM; derive progressive controls based on team size and project maturity; and evaluate them against typical development scenarios.",
    "outcomeAr": "خارطة تطبيق تدريجية، وقائمة تحقق لكل مرحلة، ومؤشرات نضج قابلة للقياس.",
    "outcomeEn": "A staged implementation roadmap, phase-specific checklist, and measurable maturity indicators.",
    "tags": [
      "NIST SSDF",
      "OWASP SAMM",
      "Threat Modeling",
      "DevSecOps"
    ]
  }
];
