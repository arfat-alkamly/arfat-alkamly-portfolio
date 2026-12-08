import { Activity, BookOpen, Braces, ChartNoAxesCombined, Compass, Database, FileSearch, Fingerprint, Globe2, KeyRound, Layers3, LockKeyhole, Network, ScanSearch, ShieldCheck, Workflow, Code2 } from 'lucide-react';
type Panel={eyebrow:string;title:string;description:string;icon:typeof Layers3;nodes:string[]};
const panels:Record<string,Panel[]> = {
'cryptolab-pro':[
{eyebrow:'01 / CIPHER WORKSPACE',title:'مساحة تجارب التشفير',description:'تجميع مسارات التشفير الكلاسيكي والحديث ضمن تجربة واحدة.',icon:LockKeyhole,nodes:['INPUT','CIPHER','OUTPUT']},
{eyebrow:'02 / FILE INTEGRITY',title:'تشفير الملفات وسلامتها',description:'مسار بصري يوضح حماية المحتوى والتحقق من سلامة الملف.',icon:Fingerprint,nodes:['FILE','AES-GCM','VERIFY']},
{eyebrow:'03 / ANALYSIS',title:'التحليل والبصمات',description:'عرض مفاهيم البصمة الرقمية والتحليل الإحصائي.',icon:ChartNoAxesCombined,nodes:['HASH','ANALYZE','RESULT']}],
'academic-os':[
{eyebrow:'01 / STUDENT WORKSPACE',title:'مساحة الطالب',description:'ربط المهام والمقررات والجدول في مساحة أكاديمية واحدة.',icon:BookOpen,nodes:['TASKS','COURSES','SCHEDULE']},
{eyebrow:'02 / STUDY PLANNING',title:'التخطيط الدراسي',description:'تنظيم وقت الدراسة والجلسات والأولويات الأكاديمية.',icon:Activity,nodes:['PLAN','FOCUS','REVIEW']},
{eyebrow:'03 / ACADEMIC RECORD',title:'متابعة التقدم',description:'تصور موحد للاختبارات والدرجات ومؤشرات التقدم.',icon:ChartNoAxesCombined,nodes:['EXAMS','GRADES','GPA']}],
'crypto-master-enterprise':[
{eyebrow:'01 / DESKTOP LAB',title:'مختبر سطح المكتب',description:'واجهة تجريبية تجمع وحدات الخوارزميات وأدوات التحليل.',icon:Code2,nodes:['INTERFACE','ENGINE','OUTPUT']},
{eyebrow:'02 / CIPHER STUDY',title:'دراسة الشفرات',description:'تنظيم التجارب ومقارنة سلوك الخوارزميات التعليمية.',icon:KeyRound,nodes:['CLASSICAL','MODERN','COMPARE']},
{eyebrow:'03 / METRICS',title:'القياسات والتحليل',description:'تصور الإنتروبيا والتغير والأداء في سياق تعليمي.',icon:ChartNoAxesCombined,nodes:['ENTROPY','AVALANCHE','BENCHMARK']}],
'virtual-pentesting-lab':[
{eyebrow:'01 / VIRTUAL ENVIRONMENT',title:'البيئة الافتراضية',description:'تصور طبقات بيئة تعلم معزولة للتجارب المصرح بها.',icon:Layers3,nodes:['HOST','VIRTUAL','LAB']},
{eyebrow:'02 / NETWORK SEGMENT',title:'شبكة المختبر',description:'فصل مساحة التدريب عن بيئة الاستخدام اليومية.',icon:Network,nodes:['GATEWAY','SEGMENT','TARGET']},
{eyebrow:'03 / PRACTICE CYCLE',title:'دورة التدريب',description:'من إعداد السيناريو إلى الملاحظة وتوثيق النتائج.',icon:Workflow,nodes:['SETUP','PRACTICE','REPORT']}],
'vulnerability-research-lab':[
{eyebrow:'01 / RESEARCH PROCESS',title:'مسار البحث الأمني',description:'من تحديد النطاق إلى التوثيق الفني المنظم.',icon:FileSearch,nodes:['SCOPE','OBSERVE','DOCUMENT']},
{eyebrow:'02 / REVIEW',title:'مراجعة السلوك',description:'تحليل تدفقات التطبيق والمصادقة وإعادة التوجيه.',icon:ScanSearch,nodes:['FLOW','REVIEW','ASSESS']},
{eyebrow:'03 / EVIDENCE',title:'تنظيم الأدلة',description:'ربط الملاحظة بسياقها ومرجعها وخطوات التحقق.',icon:Fingerprint,nodes:['NOTE','EVIDENCE','REPORT']}],
'network-security-projects':[
{eyebrow:'01 / NETWORK MODEL',title:'تصور الشبكة',description:'رسم مبسط للعقد والاتصالات ضمن بيئة تدريبية.',icon:Network,nodes:['NODE A','ROUTER','NODE B']},
{eyebrow:'02 / TRAFFIC REVIEW',title:'تحليل حركة المرور',description:'قراءة حركة البيانات وربطها بالبروتوكولات.',icon:Activity,nodes:['CAPTURE','INSPECT','INTERPRET']},
{eyebrow:'03 / DEFENSIVE VIEW',title:'الرؤية الدفاعية',description:'مفاهيم المراقبة والتنبيه ومراجعة المؤشرات.',icon:ShieldCheck,nodes:['MONITOR','SIGNAL','REVIEW']}],
'cybersecurity-portfolio':[
{eyebrow:'01 / KNOWLEDGE BASE',title:'قاعدة المعرفة',description:'ترتيب الملاحظات والمراجع ضمن بنية قابلة للتوسع.',icon:Database,nodes:['NOTES','TOPICS','REFERENCES']},
{eyebrow:'02 / VERSIONED WORK',title:'توثيق متدرج',description:'ربط العمل بالتغييرات وسجل التطوير.',icon:Braces,nodes:['WRITE','TRACK','REFINE']},
{eyebrow:'03 / TECHNICAL INDEX',title:'فهرسة الأعمال',description:'تسهيل الوصول إلى التجارب والموارد ذات الصلة.',icon:Layers3,nodes:['LABS','STUDIES','WORK']}],
'tourism-platform':[
{eyebrow:'01 / CONTENT EXPERIENCE',title:'تجربة المحتوى',description:'تنظيم المحتوى السياحي ضمن واجهة واضحة.',icon:Globe2,nodes:['DISCOVER','EXPLORE','READ']},
{eyebrow:'02 / INFORMATION FLOW',title:'تدفق المعلومات',description:'ترابط الصفحات وتدرج الوصول إلى المعلومات.',icon:Workflow,nodes:['HOME','DESTINATION','DETAIL']},
{eyebrow:'03 / RESPONSIVE DESIGN',title:'تجربة التصفح',description:'تقديم المحتوى بصورة مرنة عبر أحجام الشاشات.',icon:Compass,nodes:['LAYOUT','NAVIGATE','ENGAGE']}]
};
const english:Record<string,string[]> = {
'cryptolab-pro':['Cryptography workspace','File protection and integrity','Analysis and fingerprints'],
'academic-os':['Student workspace','Study planning','Academic progress'],
'crypto-master-enterprise':['Desktop cryptography lab','Cipher experiments','Metrics and analysis'],
'virtual-pentesting-lab':['Virtual learning environment','Lab network model','Practice cycle'],
'vulnerability-research-lab':['Security research process','Application behavior review','Evidence organization'],
'network-security-projects':['Network model','Traffic inspection','Defensive visibility'],
'cybersecurity-portfolio':['Technical knowledge base','Versioned documentation','Work index'],
'tourism-platform':['Content experience','Information flow','Responsive browsing']
};
export default function ProjectVisualShowcase({slug,locale='ar'}:{slug:string;locale?:'ar'|'en'}) {
 const items=panels[slug]; if(!items)return null;
 return <section className="project-visual-showcase" aria-label={locale==='en'?'Project visual concepts':'اللوحات البصرية للمشروع'}>
  <div className="project-visual-heading"><div><span>VISUAL SYSTEM / {slug.toUpperCase()}</span><h2>{locale==='en'?'Project visual language':'التصور البصري للمشروع'}</h2><p>{locale==='en'?'Editorial diagrams illustrating the project domain and documented workflow.':'رسومات تحريرية توضح مجال المشروع ومسارات العمل المرتبطة به.'}</p></div><b>03 / PANELS</b></div>
  <div className="project-visual-grid">{items.map((item,index)=>{const Icon=item.icon;return <article className="project-visual-card" key={item.eyebrow}>
   <div className="project-visual-art" aria-hidden="true"><div className="project-visual-gridline"/><div className="project-visual-orbit orbit-one"/><div className="project-visual-orbit orbit-two"/><div className="project-visual-icon"><Icon size={27} strokeWidth={1.5}/></div><div className="project-visual-flow">{item.nodes.map((node,i)=><div className="project-visual-node" key={node}><span>{String(i+1).padStart(2,'0')}</span><b>{node}</b></div>)}</div><div className="project-visual-scan"/></div>
   <div className="project-visual-copy"><span>{item.eyebrow}</span><h3>{locale==='en'?english[slug][index]:item.title}</h3><p>{locale==='en'?'A concise visual representation of this project area and its documented scope.':item.description}</p></div>
  </article>})}</div>
 </section>;
}
