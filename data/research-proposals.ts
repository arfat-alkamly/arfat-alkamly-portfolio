export type ResearchProposal = {
  id: string;
  category: string;
  en?: string;
  title: string;
  status: string;
  tone: string;
  summary: string;
  question: string;
  method: string;
  outcome: string;
  tags: string[];
};

export const researchPrograms=[
  {
    id:'01',category:'هندسة الأمن الدفاعي',en:'DEFENSIVE SECURITY ENGINEERING',
    title:'هندسة منظومة دفاع سيبراني مترابطة متعددة الطبقات',
    status:'خطة بحثية معتمدة',tone:'approved',
    summary:'تصميم إطار معماري يربط جمع القياسات الأمنية وتحليل الأحداث وكشف السلوك غير الطبيعي وتقييم المخاطر والاستجابة للحوادث ضمن منظومة دفاعية واحدة.',
    question:'كيف يمكن بناء بنية دفاعية موحدة تقلل تجزؤ أدوات الأمن، وتحسن ترابط الإشارات، وتدعم اتخاذ القرار دون تحويل الأتمتة إلى مصدر خطر إضافي؟',
    method:'تحليل معماريات SIEM وEDR وNDR وSOAR، وبناء نموذج مرجعي للمكونات وتدفقات البيانات وحدود الثقة، ثم تقييمه بسيناريوهات اختبار مضبوطة ومقاييس زمن الكشف والاستجابة ومعدل الإنذارات الكاذبة.',
    outcome:'نموذج معماري موثق، ومصفوفة قدرات، وسيناريوهات تقييم قابلة لإعادة الاختبار.',
    tags:['Security Architecture','SIEM / EDR / NDR','SOAR','Defense in Depth']
  },
  {
    id:'02',category:'الذكاء الاصطناعي الأمني',en:'AI-DRIVEN THREAT DETECTION',
    title:'الكشف التكيفي عن التهديدات باستخدام التعلم الآلي وتحليل السلوك',
    status:'قيد التجهيز',tone:'preparing',
    summary:'دراسة نماذج تعلم آلي قادرة على تمييز الانحرافات السلوكية في سجلات الأنظمة والشبكات، مع التركيز على قابلية التفسير ومقاومة تغير أنماط الاستخدام.',
    question:'ما مدى قدرة النماذج السلوكية على اكتشاف تهديدات جديدة مع الحفاظ على توازن عملي بين الحساسية والدقة وتقليل الإنذارات الكاذبة؟',
    method:'مراجعة مجموعات بيانات عامة موثوقة، واختيار خطوط أساس إحصائية ونماذج تعلم آلي، ثم مقارنة Precision وRecall وF1 ووقت الاستدلال تحت شروط اختبار موثقة.',
    outcome:'إطار مقارنة تجريبي، ومصفوفة قياس، وتوصيات لاختيار النموذج وفق طبيعة بيئة التشغيل.',
    tags:['Machine Learning','Anomaly Detection','Explainable AI','SOC']
  },
  {
    id:'03',category:'تحليل البرمجيات والثغرات',en:'SOFTWARE & VULNERABILITY RESEARCH',
    title:'منهجية تحليل الثغرات في الشيفرات مفتوحة المصدر وترتيب مخاطرها',
    status:'قيد العمل البحثي الأولي',tone:'active',
    summary:'تطوير منهجية تجمع نتائج التحليل الساكن ومراجعة الاعتماديات وسياق الشيفرة لتحديد الثغرات المحتملة، ثم ترتيبها حسب قابلية الاستغلال والأثر والسياق التشغيلي.',
    question:'كيف يمكن تقليل الضجيج الناتج عن أدوات الفحص الآلي وتحويل النتائج المتفرقة إلى ملاحظات أمنية قابلة للتحقق والأولوية؟',
    method:'تحليل أدبيات SAST وSCA وCWE وCVSS، وبناء سير عمل يربط موضع الشيفرة ونوع الضعف وسياق الاستخدام، ثم مراجعة النتائج يدويًا على مشاريع اختبار مصرح بها.',
    outcome:'إطار فرز وتحقق، وقالب تقرير فني، ومقاييس لقياس دقة النتائج وقابليتها للتكرار.',
    tags:['SAST','SCA','CWE','CVSS','Open Source']
  },
  {
    id:'04',category:'التحقيق الجنائي الرقمي',en:'DIGITAL FORENSICS & INCIDENT RESPONSE',
    title:'سلامة الأدلة الرقمية وسلسلة الحيازة في التحقيقات السيبرانية',
    status:'خطة بحثية معتمدة',tone:'approved',
    summary:'بحث في الضوابط التقنية والإجرائية التي تحفظ موثوقية الأدلة الرقمية منذ جمعها وحتى تحليلها وتوثيقها وعرضها، مع مراعاة قابلية التحقق وإعادة الفحص.',
    question:'ما الضوابط التي تضمن سلامة الدليل الرقمي وإمكانية تتبع كل إجراء اتُّخذ عليه أثناء الاستجابة للحوادث؟',
    method:'مراجعة أطر NIST وإرشادات التحقيق الجنائي الرقمي، وتحليل مراحل الاكتساب والتجزئة والتخزين والتوثيق، ثم تصميم نموذج سلسلة حيازة وسجل إجراءات.',
    outcome:'إجراء تشغيلي موحد، ونموذج توثيق، وقائمة تحقق لحماية سلامة الأدلة.',
    tags:['DFIR','Chain of Custody','NIST','Digital Evidence']
  },
  {
    id:'05',category:'أمن الشبكات',en:'NETWORK THREAT INTELLIGENCE',
    title:'الربط السياقي بين تدفقات الشبكة ومصادر معلومات التهديدات',
    status:'قيد التجهيز',tone:'preparing',
    summary:'استكشاف طريقة دمج بيانات حركة الشبكة مع مؤشرات الاختراق ومعلومات الأصول والسياق الزمني لتكوين صورة أوضح عن التهديد بدل الاعتماد على مؤشر منفرد.',
    question:'هل يؤدي إثراء تدفقات الشبكة بالسياق ومعلومات التهديد إلى تحسين جودة التنبيه وتقليل الإنذارات غير ذات الصلة؟',
    method:'دراسة NetFlow وDNS وTLS metadata ومصادر CTI، وتصميم نموذج ربط وتحليل زمني على بيانات مختبرية أو عامة مع إخفاء البيانات الحساسة.',
    outcome:'مخطط بيانات مترابط، وقواعد إثراء، ومجموعة سيناريوهات لقياس جودة التنبيهات.',
    tags:['NDR','Threat Intelligence','Network Telemetry','IOC']
  },
  {
    id:'06',category:'أمن الهوية والوصول',en:'IDENTITY & ACCESS SECURITY',
    title:'تحليل مخاطر المصادقة الموحدة وإدارة الجلسات والرموز الأمنية',
    status:'قيد العمل البحثي الأولي',tone:'active',
    summary:'دراسة نقاط الضعف التصميمية والتشغيلية في تدفقات SSO وOAuth 2.0 وOpenID Connect، مع التركيز على دورة حياة الرموز والجلسات والتحقق من إعادة التوجيه.',
    question:'ما الأخطاء الأكثر تأثيرًا في تنفيذ المصادقة الموحدة، وكيف يمكن بناء قائمة تحقق عملية لاكتشافها قبل النشر؟',
    method:'تحليل المواصفات الرسمية وأنماط التهديد، ومراجعة تطبيقات تجريبية ضمن نطاق مصرح به، ثم بناء مصفوفة تربط الخلل بالسبب والأثر وضابط المعالجة.',
    outcome:'نموذج تهديد، وقائمة تحقق للمراجعة الأمنية، وأمثلة اختبار آمنة قابلة للتكرار.',
    tags:['OAuth 2.0','OpenID Connect','SSO','Session Security']
  },
  {
    id:'07',category:'الأمن السحابي',en:'CLOUD-NATIVE SECURITY',
    title:'نموذج تقييم أمني للبيئات السحابية والحاويات',
    status:'خطة بحثية معتمدة',tone:'approved',
    summary:'بناء إطار تقييم يراجع إعدادات الهوية والصلاحيات والشبكات والصور البرمجية والأسرار وسجلات التدقيق في البيئات السحابية والحاويات.',
    question:'كيف يمكن ترتيب المخاطر السحابية وفق أثرها الفعلي ومسارات الوصول الممكنة بدل الاكتفاء بقوائم إعدادات غير آمنة؟',
    method:'مقارنة ضوابط CIS Benchmarks وNIST وOWASP، وبناء سيناريوهات تهديد تشمل IAM وKubernetes وأمن سلسلة التوريد، ثم تقييم التغطية والفجوات.',
    outcome:'مصفوفة ضوابط، ونموذج تهديد، وقائمة فحص قابلة للاستخدام في مراجعات البيئة السحابية.',
    tags:['Cloud Security','Kubernetes','IAM','CIS Benchmarks']
  },
  {
    id:'08',category:'أمن التطبيقات والواجهات',en:'APPLICATION & API SECURITY',
    title:'تحليل الثقة والتحكم في الوصول في واجهات API الحديثة',
    status:'قيد التجهيز',tone:'preparing',
    summary:'دراسة مخاطر التفويض على مستوى الكائن والوظيفة، والتحقق من المدخلات، وإدارة الرموز، وحدود المعدل، وتسرب البيانات في واجهات API.',
    question:'ما أكثر أنماط الخلل شيوعًا في واجهات API، وكيف يمكن ربط اختبارات التصميم والاختبارات الآلية بمخاطر العمل الفعلية؟',
    method:'الاستناد إلى OWASP API Security Top 10، وتحليل نماذج تهديد وتطبيقات تدريبية، وبناء حالات اختبار تغطي المصادقة والتفويض والتحقق من البيانات.',
    outcome:'مصفوفة اختبارات API، ونموذج تهديد، وتوصيات دفاعية للمطورين وفرق الاختبار.',
    tags:['OWASP API Top 10','REST','Authorization','Secure SDLC']
  },
  {
    id:'09',category:'أمن البرمجيات وسلسلة التوريد',en:'SOFTWARE SUPPLY CHAIN SECURITY',
    title:'تقييم مخاطر سلسلة توريد البرمجيات والاعتماديات المفتوحة المصدر',
    status:'خطة بحثية معتمدة',tone:'approved',
    summary:'تحليل المخاطر التي تنتقل عبر المكتبات الخارجية وحزم البناء والتحديثات ومصادر الشيفرة، ودراسة وسائل تحسين الشفافية والتحقق من سلامة المكونات.',
    question:'كيف يمكن للفرق البرمجية اكتشاف المخاطر المتوارثة من الاعتماديات وتحديد أولويات معالجتها دون تعطيل دورة التطوير؟',
    method:'مراجعة SBOM وSCA وSigstore وSLSA، وتحليل حالات تهديد منشورة، وتصميم دورة تحقق تشمل مصدر المكون وإصداره وتوقيعه وتبعياته.',
    outcome:'سير عمل للتحقق من الاعتماديات، وقائمة ضوابط، ونموذج توثيق لمكونات البرمجيات.',
    tags:['SBOM','SLSA','SCA','Open Source','DevSecOps']
  },
  {
    id:'10',category:'الخصوصية وحماية البيانات',en:'PRIVACY-ENHANCING TECHNOLOGIES',
    title:'الموازنة بين الرصد الأمني وحماية الخصوصية في بيانات المستخدمين',
    status:'قيد التجهيز',tone:'preparing',
    summary:'بحث في كيفية جمع القياسات الأمنية الضرورية وتحليلها مع تقليل البيانات الشخصية والاحتفاظ بها، وتحديد حدود الوصول والاستخدام.',
    question:'كيف يمكن تصميم رصد أمني فعال يحقق مبدأ تقليل البيانات ويحافظ على متطلبات التحقيق والامتثال؟',
    method:'تحليل مبادئ Privacy by Design وData Minimization، ومراجعة تقنيات إخفاء الهوية والتحكم في الوصول وسياسات الاحتفاظ، ثم بناء نموذج حوكمة بيانات.',
    outcome:'مصفوفة تصنيف بيانات، وسياسة احتفاظ ووصول، وتوصيات تصميم للأنظمة الأمنية.',
    tags:['Privacy by Design','Data Minimization','Governance','Security Analytics']
  },
  {
    id:'11',category:'أمن إنترنت الأشياء والأنظمة المضمنة',en:'IOT & EMBEDDED SYSTEM SECURITY',
    title:'نموذج تهديد للأجهزة الذكية والأنظمة المضمنة محدودة الموارد',
    status:'قيد التطوير البحثي',tone:'active',
    summary:'دراسة تحديات حماية الأجهزة المتصلة ذات الموارد المحدودة، بما يشمل الهوية الرقمية والتحديثات الآمنة والاتصالات وإدارة دورة حياة الجهاز.',
    question:'ما الضوابط ذات الأولوية التي تحقق حماية عملية لأجهزة IoT دون تجاوز حدود الطاقة والذاكرة والقدرة الحسابية؟',
    method:'مراجعة أطر NIST وETSI ذات الصلة، وتصنيف الأصول ومسارات الهجوم، وبناء نموذج تهديد ومصفوفة ضوابط حسب قدرات الجهاز.',
    outcome:'نموذج تهديد للأجهزة، ومصفوفة ضوابط، وتوصيات لتحديثات موثوقة وإدارة دورة الحياة.',
    tags:['IoT','Embedded Systems','Firmware','Device Identity']
  },
  {
    id:'12',category:'الاستجابة للحوادث والأتمتة',en:'AUTOMATED INCIDENT RESPONSE',
    title:'قياس موثوقية أتمتة الاستجابة للحوادث وحدود التدخل البشري',
    status:'قيد التجهيز',tone:'preparing',
    summary:'تقييم متى تكون الاستجابة الآلية مناسبة، ومتى ينبغي طلب موافقة المحلل، وكيفية منع إجراءات الاحتواء الخاطئة أو واسعة الأثر.',
    question:'كيف يمكن قياس سلامة قرارات الاستجابة المؤتمتة مع الحفاظ على سرعة التعامل مع الحوادث وحق الإنسان في مراجعة القرارات الحساسة؟',
    method:'تصميم مستويات أتمتة ومصفوفة مخاطر، وتحليل سيناريوهات عزل الأجهزة وتعطيل الحسابات، وقياس الدقة وقابلية التراجع والأثر الجانبي.',
    outcome:'إطار حوكمة للاستجابة، ومصفوفة صلاحيات، ومعايير إيقاف وتصعيد ومراجعة.',
    tags:['SOAR','Human-in-the-Loop','Incident Response','Safety Controls']
  },
  {
    id:'13',category:'هندسة البرمجيات الآمنة',en:'SECURE SOFTWARE ENGINEERING',
    title:'إطار دمج الأمن في دورة حياة تطوير البرمجيات للمشاريع الصغيرة',
    status:'قيد التطوير البحثي',tone:'active',
    summary:'تصميم إطار عملي خفيف يدمج نمذجة التهديد ومراجعة الشيفرة والاختبارات الأمنية وإدارة الاعتماديات ضمن مراحل التطوير دون تحميل الفرق الصغيرة إجراءات غير قابلة للتطبيق.',
    question:'ما الحد الأدنى من الممارسات الأمنية التي تحقق خفضًا ملموسًا للمخاطر في فرق التطوير محدودة الموارد؟',
    method:'مقارنة أطر SSDF وSDL وOWASP SAMM، واستخلاص ضوابط متدرجة بحسب حجم الفريق ونضج المشروع، ثم تقييمها على سيناريوهات تطوير نموذجية.',
    outcome:'خارطة تطبيق تدريجية، وقائمة تحقق لكل مرحلة، ومؤشرات نضج قابلة للقياس.',
    tags:['NIST SSDF','OWASP SAMM','Threat Modeling','DevSecOps']
  }
];

export const researchProgramsEnglish = [
{ id:'01',category:'Defensive Security Engineering',title:'Engineering an Integrated, Multi-Layer Cyber Defense System',status:'Personal research plan',tone:'approved',summary:'An architectural framework connecting security telemetry, event analysis, behavioral detection, risk assessment, and incident response in one defensive system.',question:'How can a unified defensive architecture reduce tool fragmentation, correlate signals, and support decisions without making automation an additional source of risk?',method:'Review SIEM, EDR, NDR, and SOAR architectures; define components, data flows, and trust boundaries; then evaluate the model through controlled scenarios and documented detection, response, and false-alert metrics.',outcome:'A documented reference architecture, capability matrix, and repeatable evaluation scenarios.',tags:['Security Architecture','SIEM / EDR / NDR','SOAR','Defense in Depth']},
{ id:'02',category:'AI for Cybersecurity',title:'Adaptive Threat Detection with Machine Learning and Behavioral Analysis',status:'In preparation',tone:'preparing',summary:'A study of machine-learning models for identifying behavioral anomalies in system and network records, emphasizing explainability and resilience to changing usage patterns.',question:'How effectively can behavioral models identify emerging threats while balancing sensitivity, precision, and false-positive reduction?',method:'Review reliable public datasets, establish statistical baselines and machine-learning models, and compare Precision, Recall, F1, and inference time under documented test conditions.',outcome:'An experimental comparison framework, measurement matrix, and model-selection recommendations.',tags:['Machine Learning','Anomaly Detection','Explainable AI','SOC']},
{ id:'03',category:'Software & Vulnerability Analysis',title:'A Method for Analyzing and Prioritizing Vulnerabilities in Open-Source Code',status:'Initial research in progress',tone:'active',summary:'A workflow combining static-analysis results, dependency review, and code context to identify potential weaknesses and prioritize them by exploitability, impact, and operational context.',question:'How can automated scanning noise be reduced and fragmented findings converted into verifiable, prioritized security observations?',method:'Review SAST, SCA, CWE, and CVSS literature; connect code locations and weakness types to usage context; and manually review findings in authorized test projects.',outcome:'A triage and validation framework, technical report template, and repeatability measures.',tags:['SAST','SCA','CWE','CVSS','Open Source']},
{ id:'04',category:'Digital Forensics & Incident Response',title:'Digital Evidence Integrity and Chain of Custody in Cyber Investigations',status:'Personal research plan',tone:'approved',summary:'A study of technical and procedural controls that preserve digital evidence from acquisition through analysis, documentation, and presentation.',question:'Which controls preserve digital evidence integrity and make every action taken during incident response traceable?',method:'Review NIST frameworks and digital-forensics guidance; analyze acquisition, hashing, storage, and documentation stages; and design a chain-of-custody model.',outcome:'A standard operating procedure, documentation template, and evidence-integrity checklist.',tags:['DFIR','Chain of Custody','NIST','Digital Evidence']},
{ id:'05',category:'Network Security',title:'Contextual Correlation of Network Flows and Threat Intelligence Sources',status:'In preparation',tone:'preparing',summary:'Explore the integration of network traffic, indicators of compromise, asset information, and time context to build a more complete threat picture.',question:'Can enriching network flows with context and threat intelligence improve alert quality and reduce irrelevant notifications?',method:'Study NetFlow, DNS, TLS metadata, and CTI sources; design a correlation and timeline model using lab or public datasets with sensitive data removed.',outcome:'A correlated data model, enrichment rules, and scenarios for evaluating alert quality.',tags:['NDR','Threat Intelligence','Network Telemetry','IOC']},
{ id:'06',category:'Identity & Access Security',title:'Risk Analysis of Federated Authentication, Sessions, and Security Tokens',status:'Initial research in progress',tone:'active',summary:'Study design and operational weaknesses in SSO, OAuth 2.0, and OpenID Connect flows, focusing on token and session lifecycles and redirect validation.',question:'Which implementation errors have the greatest impact in federated authentication, and how can a practical pre-release review checklist identify them?',method:'Review official specifications and threat patterns; examine test applications within authorized scope; and map weaknesses to causes, impacts, and controls.',outcome:'A threat model, security review checklist, and repeatable safe test cases.',tags:['OAuth 2.0','OpenID Connect','SSO','Session Security']},
{ id:'07',category:'Cloud Security',title:'A Security Assessment Model for Cloud and Container Environments',status:'Personal research plan',tone:'approved',summary:'A framework for reviewing identity, permissions, networking, software images, secrets, and audit logs in cloud and container environments.',question:'How can cloud risks be prioritized by actual impact and possible access paths rather than relying only on lists of insecure settings?',method:'Compare CIS Benchmarks, NIST, and OWASP controls; model threats involving IAM, Kubernetes, and software supply chains; and assess coverage and gaps.',outcome:'A control matrix, threat model, and checklist for cloud-environment reviews.',tags:['Cloud Security','Kubernetes','IAM','CIS Benchmarks']},
{ id:'08',category:'Application & API Security',title:'Trust and Access-Control Analysis in Modern API Interfaces',status:'In preparation',tone:'preparing',summary:'Study object- and function-level authorization, input validation, token management, rate limits, and data exposure in APIs.',question:'Which API weakness patterns are most consequential, and how can design reviews and automated tests be tied to real business risks?',method:'Use the OWASP API Security Top 10, analyze threat models and training applications, and build test cases for authentication, authorization, and data validation.',outcome:'An API test matrix, threat model, and defensive recommendations for developers and testers.',tags:['OWASP API Top 10','REST','Authorization','Secure SDLC']},
{ id:'09',category:'Software & Supply Chain Security',title:'Risk Assessment of Software Supply Chains and Open-Source Dependencies',status:'Personal research plan',tone:'approved',summary:'Analyze risks inherited through external libraries, build packages, updates, and source repositories, and examine ways to improve component transparency and integrity.',question:'How can software teams identify inherited dependency risks and prioritize remediation without disrupting development?',method:'Review SBOM, SCA, Sigstore, and SLSA; analyze published threat cases; and design verification across component origin, version, signature, and dependencies.',outcome:'A dependency-verification workflow, control checklist, and software component record template.',tags:['SBOM','SLSA','SCA','Open Source','DevSecOps']},
{ id:'10',category:'Privacy & Data Protection',title:'Balancing Security Monitoring with User Privacy',status:'In preparation',tone:'preparing',summary:'Examine how necessary security telemetry can be collected and analyzed while minimizing personal data and retention, and defining access boundaries.',question:'How can effective security monitoring implement data minimization while preserving investigation and compliance needs?',method:'Analyze Privacy by Design and data-minimization principles; review anonymization, access controls, and retention policies; and build a data-governance model.',outcome:'A data-classification matrix, access and retention policy, and security-system design recommendations.',tags:['Privacy by Design','Data Minimization','Governance','Security Analytics']},
{ id:'11',category:'IoT & Embedded Systems Security',title:'A Threat Model for Smart Devices and Resource-Constrained Embedded Systems',status:'Research development',tone:'active',summary:'Study protection challenges for connected devices with limited resources, including digital identity, secure updates, communications, and device lifecycle management.',question:'Which priority controls provide practical protection for IoT devices without exceeding power, memory, and processing constraints?',method:'Review relevant NIST and ETSI frameworks, classify assets and attack paths, and build a threat model and control matrix based on device capabilities.',outcome:'A device threat model, control matrix, and trusted-update and lifecycle recommendations.',tags:['IoT','Embedded Systems','Firmware','Device Identity']},
{ id:'12',category:'Incident Response & Automation',title:'Measuring Incident-Response Automation Reliability and Human Oversight',status:'In preparation',tone:'preparing',summary:'Evaluate when automated response is appropriate, when analyst approval is required, and how to prevent incorrect or overly broad containment actions.',question:'How can automated response decisions be evaluated while maintaining response speed and human review of sensitive actions?',method:'Design automation levels and a risk matrix; analyze device-isolation and account-disablement scenarios; and measure accuracy, reversibility, and side effects.',outcome:'A response-governance framework, authorization matrix, and escalation and review criteria.',tags:['SOAR','Human-in-the-Loop','Incident Response','Safety Controls']},
{ id:'13',category:'Secure Software Engineering',title:'A Practical Secure Development Lifecycle Framework for Small Projects',status:'Research development',tone:'active',summary:'Design a lightweight framework integrating threat modeling, code review, security testing, and dependency management into development without imposing impractical processes on small teams.',question:'Which minimum security practices can meaningfully reduce risk for resource-constrained development teams?',method:'Compare SSDF, SDL, and OWASP SAMM; derive progressive controls based on team size and project maturity; and evaluate them against typical development scenarios.',outcome:'A staged implementation roadmap, phase-specific checklist, and measurable maturity indicators.',tags:['NIST SSDF','OWASP SAMM','Threat Modeling','DevSecOps']}
];
