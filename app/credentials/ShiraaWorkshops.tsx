import React from 'react';

const fileStamp='\\u0662\\u0660\\u0662\\u0666\\u0661\\u0661\\u0662\\u0668-';
const certificateImage=(time:string)=>'/shiraa-upload/Screenshot_'+fileStamp+time+'_(1).png';

type Workshop = { title:string; arabic:string; date:string; dateAr:string; code:string; image:string; };
const workshops:Workshop[]=[
 {title:'AI for Solving Real-World Problems',arabic:'الذكاء الاصطناعي في حل المشكلات الواقعية',date:'7 November 2026',dateAr:'7 نوفمبر 2026',code:'SHR-2026-WS01-0329',image:certificateImage('\\u0662\\u0662\\u0660\\u0666\\u0664\\u0664')},
 {title:'The Age of AI Agents',arabic:'عصر وكلاء الذكاء الاصطناعي',date:'8 November 2026',dateAr:'8 نوفمبر 2026',code:'SHR-2026-WS02-0299',image:certificateImage('\\u0662\\u0662\\u0660\\u0667\\u0660\\u0660')},
 {title:'Smart Automation and AI Agents',arabic:'الأتمتة الذكية ووكلاء الذكاء الاصطناعي',date:'9 November 2026',dateAr:'9 نوفمبر 2026',code:'SHR-2026-WS03-0345',image:certificateImage('\\u0662\\u0662\\u0660\\u0666\\u0662\\u0669')},
 {title:'Risk Management in Entrepreneurial Projects',arabic:'إدارة المخاطر في المشاريع الريادية',date:'10 November 2026',dateAr:'10 نوفمبر 2026',code:'SHR-2026-WS04-0414',image:certificateImage('\\u0662\\u0662\\u0660\\u0665\\u0665\\u0665')},
 {title:'Programming and Programming Languages',arabic:'البرمجة ولغات البرمجة',date:'11 November 2026',dateAr:'11 نوفمبر 2026',code:'SHR-2026-WS05-0527',image:certificateImage('\\u0662\\u0662\\u0660\\u0665\\u0661\\u0666')},
 {title:'From Idea to Prototype with Vibe Coding',arabic:'من الفكرة إلى النموذج الأولي بـ Vibe Coding',date:'12 November 2026',dateAr:'12 نوفمبر 2026',code:'SHR-2026-WS06-0228',image:certificateImage('\\u0662\\u0662\\u0660\\u0667\\u0661\\u0665')},
 {title:'AI in Cybersecurity',arabic:'الذكاء الاصطناعي في الأمن السيبراني',date:'13 November 2026',dateAr:'13 نوفمبر 2026',code:'SHR-2026-WS07-0199',image:certificateImage('\\u0662\\u0662\\u0660\\u0667\\u0662\\u0662')},
 {title:'Introduction to Sales 360',arabic:'مدخل إلى مبيعات 360',date:'14 November 2026',dateAr:'14 نوفمبر 2026',code:'SHR-2026-WS08-0407',image:certificateImage('\\u0662\\u0662\\u0660\\u0667\\u0663\\u0666')}
];

export default function ShiraaWorkshops({locale='ar'}:{locale?:'ar'|'en'}){
 const en=locale==='en';
 return <section className="shiraa-workshops" aria-labelledby="shiraa-workshops-title" dir={en?'ltr':'rtl'}>
  <header className="shiraa-workshops-head">
   <div><span className="shiraa-kicker">SHIRAA 2026 · ARAB AI HACKATHON</span><h2 id="shiraa-workshops-title">{en?'Workshops & Training Programs':'ورش العمل والبرامج التأهيلية'}</h2><p>{en?'Qualifying workshops completed with assessment as part of SHIRAA 2026.':'ورش تأهيلية أُنجزت مع اجتياز التقييم ضمن برنامج شراع 2026.'}</p></div>
   <div className="shiraa-total"><strong>08</strong><span>{en?'COMPLETED WORKSHOPS':'ورش مكتملة'}</span></div>
  </header>
  <div className="shiraa-program-line"><strong>Educational Master Central (EMC)</strong><span>7–14 November 2026</span><span>{en?'Live online · Assessment passed':'مباشرة عبر الإنترنت · اجتياز التقييم'}</span></div>
  <div className="shiraa-workshop-grid">
   {workshops.map((w,i)=><article className="shiraa-workshop-card" key={w.code}>
    <a className="shiraa-certificate-image" href={w.image} target="_blank" rel="noreferrer" aria-label={(en?'Open certificate: ':'فتح الشهادة: ')+(en?w.title:w.arabic)}>
     <img src={w.image} alt={(en?'Original certificate for ':'الشهادة الأصلية لورشة ')+(en?w.title:w.arabic)} loading="lazy" decoding="async"/>
     <span>{en?'VIEW ORIGINAL CERTIFICATE ↗':'عرض الشهادة الأصلية ↗'}</span>
    </a>
    <div className="shiraa-workshop-info"><span className="shiraa-workshop-number">{String(i+1).padStart(2,'0')} / WORKSHOP</span><h3>{en?w.title:w.arabic}</h3><p className="shiraa-workshop-translation">{en?w.arabic:w.title}</p><div className="shiraa-workshop-meta"><span>{en?w.date:w.dateAr}</span><code>{w.code}</code></div></div>
   </article>)}
  </div>
  <footer className="shiraa-workshops-foot">{en?'Certificates issued by Educational Master Central (EMC). Each card opens the original certificate image.':'الشهادات صادرة عن مركز ماستر التعليمي (EMC). يفتح كل عنصر صورة الشهادة الأصلية.'}</footer>
 </section>;
}
