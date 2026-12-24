import Link from 'next/link';
import Image from 'next/image';
import {ArrowUpRight,ShieldCheck,GraduationCap,Layers3, Github,Linkedin,Fingerprint,Network,Terminal} from 'lucide-react';
import {projects} from '../data/projects';
import {professionalCredentials} from '../data/credentials';

const projectCopy:Record<string,{label:string;summary:string}>={
 'aegis-titan':{label:'Independent Engineering Project',summary:'A long-term independent engineering project shaped by disciplined thinking and iterative development. Presented through its professional direction and value, without internal project details.'},
 'cryptolab-pro':{label:'Educational Cryptography & Analysis Platform',summary:'A responsive cryptography learning lab featuring classical ciphers, AES-256-GCM text and binary-file encryption, SHA-256 hashing, and HMAC-SHA-256 integrity verification.'},
 'academic-os':{label:'Cross-platform Academic Assistant',summary:'A personal student-focused application designed around an offline-first approach, clean architecture, and local data storage.'}
};
const disciplines=[
 {icon:Fingerprint,number:'01',title:'Security Research',text:'Reviewing application security, studying vulnerabilities, analyzing behavior, and documenting technical findings that can be independently verified.'},
 {icon:Network,number:'02',title:'Defensive Security & Networks',text:'Monitoring and analysis concepts, incident response, network security, and digital forensics.'},
 {icon:Terminal,number:'03',title:'Software Engineering',text:'Building practical applications and technical tools, designing solutions, and turning ideas into maintainable software.'}
];

export default function HomePageEnglish(){
 const featured=projects.filter(project=>project.featured).slice(0,1);
 return <main className="home-v2" dir="ltr">
  <section className="hv-hero" aria-labelledby="home-title">
   <div className="hv-hero-grid" aria-hidden="true"/>
   <div className="hv-hero-copy">
    <div className="hv-overline"><span className="hv-live-dot"/> INDEPENDENT TECHNOLOGY PORTFOLIO <span className="hv-overline-line"/></div>
    <p className="hv-role">CYBERSECURITY & NETWORKS <i>×</i> SOFTWARE DEVELOPMENT</p>
    <h1 id="home-title">Arfat <span>Alkamli</span></h1>
    <a className="hv-hero-orcid" href="https://orcid.org/0009-0008-1348-5146" target="_blank" rel="noopener noreferrer"><span className="hv-orcid-mark">iD</span><span>ORCID researcher identifier</span><strong>0009-0008-1348-5146</strong><ArrowUpRight size={14}/></a>
    <h2>Building Systems.<br/><em>Securing the Future.</em></h2>
    <p className="hv-intro">Cybersecurity and Networks student, and independent technology project developer. My interests include security research, defensive security engineering, and building software systems that connect sound ideas with practical implementation.</p>
    <div className="hv-actions">
     <Link href="/en/projects" className="hv-button hv-button-primary">Explore Projects <ArrowUpRight size={17}/></Link>
     <Link href="/en/about" className="hv-button hv-button-ghost">About My Journey <ArrowUpRight size={16}/></Link>
    </div>
    <div className="hv-hero-meta"><span>YEMEN</span><b/><span>CYBERSECURITY & NETWORKS</span><b/><span>LEVEL 3</span></div>
   </div>
   <div className="hv-hero-visual hv-portrait-visual" aria-label="Portrait of Arfat Alkamli">
    <div className="hv-portrait-grid" aria-hidden="true"/>
    <Image src="/images/arfat-alkamali.jpg" alt="Arfat Alkamli" fill priority sizes="(max-width: 640px) 90vw, 42vw" className="hv-portrait-image"/>
    <div className="hv-portrait-shade"/>
    <div className="hv-visual-top"><span>AK / 01</span><span>ENGINEERING PROFILE</span></div>
    <div className="hv-portrait-stamp"><ShieldCheck size={18}/><span>RESEARCH<br/>BUILD<br/>DEFEND</span></div>
    <div className="hv-visual-foot"><span>ARFAT ALKAMLI</span><span>YEMEN · 2026</span></div>
   </div>
   <div className="hv-scroll-cue"><span/> SCROLL TO EXPLORE</div>
  </section>
  <section className="hv-proof-strip" aria-label="Professional and academic evidence">
   <div className="hv-proof-heading"><span>PROFESSIONAL SNAPSHOT / 2026</span><p>Academic progress, student leadership, verifiable credentials, and documented technical work.</p></div>
   <div className="hv-proof-grid">
    <Link href="/en/about" className="hv-proof-card"><span>01 / ACADEMIC PATH</span><strong>Bachelor’s in Cybersecurity & Networks</strong><small>Al-Manar College · Level 3</small></Link>
    <Link href="/en/about" className="hv-proof-card"><span>02 / STUDENT LEADERSHIP</span><strong>Scientific Committee Coordinator</strong><small>Cybersecurity & IT · Level 3</small></Link>
    <Link href="/en/credentials" className="hv-proof-card"><span>03 / DIGITAL CREDENTIALS</span><strong>{professionalCredentials.length.toString().padStart(2,'0')} Digital Credentials</strong><small>Learning badges with Credly verification links</small></Link>
    <Link href="/en/projects" className="hv-proof-card"><span>04 / SELECTED WORK</span><strong>{projects.length.toString().padStart(2,'0')} Technical Projects</strong><small>Personal, academic, and collaborative work with defined scope</small></Link>
   </div>
  </section>
  <section className="hv-disciplines" aria-labelledby="disciplines-title">
   <div className="hv-section-top"><span>01 / AREAS OF FOCUS</span></div>
   <div className="hv-section-intro"><div><h2 id="disciplines-title">Three disciplines.<br/><em>One engineering mindset.</em></h2></div><p>I bring together systems thinking, security-focused analysis, and software development to build considered technical solutions.</p></div>
   <div className="hv-discipline-grid">{disciplines.map(item=><Link href={item.number === "01" ? "/en/research" : item.number === "02" ? "/en/labs" : "/en/projects"} className="hv-discipline-card" key={item.number}><div className="hv-card-head"><item.icon size={23} strokeWidth={1.5}/><span>{item.number}</span></div><h3>{item.title}</h3><p>{item.text}</p><div className="hv-card-rule"/></Link>)}</div>
  </section>
  <section className="hv-work" id="featured" aria-labelledby="work-title">
   <div className="hv-section-top"><span>02 / SELECTED WORK</span></div>
   <div className="hv-section-intro"><div><h2 id="work-title">From concept<br/><em>to implementation.</em></h2></div><div className="hv-work-aside"><p>{projects.length.toString().padStart(2,'0')} projects in the archive, spanning personal, academic, and collaborative work. Each has a defined scope, role, and available evidence.</p><Link href="/en/projects">Browse all projects <ArrowUpRight size={16}/></Link></div></div>
   <div className="hv-project-grid">{featured.map((project,index)=><Link href={'/en/projects/'+project.slug} className={'hv-project-card hv-project-'+(index+1)} key={project.slug}>
    <div className="hv-project-top"><span>0{index+1} / FEATURED</span><ArrowUpRight size={18}/></div>
    <div className="hv-project-art">{project.slug==='aegis-titan'?<div className="hv-art-academic hv-art-aegis"><ShieldCheck size={54}/><span>AEGIS-TITAN</span><small>INDEPENDENT ENGINEERING</small></div>:project.slug==='cryptolab-pro'?<div className="hv-art-code"><span>CRYPTO LAB / 01</span><b>AES<span>256</span></b><small>ENCRYPT · HASH · VERIFY</small></div>:<div className="hv-art-academic"><Layers3 size={48}/><span>ACADEMIC OS</span><small>OFFLINE · ORGANIZED · PRIVATE</small></div>}</div>
    <div className="hv-project-copy"><span className="hv-project-label">{projectCopy[project.slug]?.label||'Personal & Academic Project'}</span><h3>{project.name}</h3><p>{projectCopy[project.slug]?.summary||'A technical project documented with its current scope and available evidence.'}</p></div>
    <div className="hv-project-bottom"><span>{project.slug==='aegis-titan'?'INDEPENDENT ENGINEERING PROJECT':project.stack.slice(0,3).join(' / ')}</span><b>EXPLORE PROJECT <ArrowUpRight size={14}/></b></div>
   </Link>)}</div>
  </section>
  <section className="hv-contact">
   <div className="hv-contact-orbit" aria-hidden="true"/>
   <div className="hv-contact-content"><p className="hv-kicker">03 / CONNECT</p><h2>Let’s build something<br/><em>worth securing.</em></h2><p>For professional connections, technical project discussions, security research, and collaboration opportunities.</p><Link href="/en/contact" className="hv-button hv-button-primary">Get in Touch <ArrowUpRight size={17}/></Link></div>
   <div className="hv-social-links"><a href="https://orcid.org/0009-0008-1348-5146" target="_blank" rel="noopener noreferrer"><span className="hv-orcid-mark">iD</span><span>ORCID</span><small>0009-0008-1348-5146</small><ArrowUpRight size={14}/></a><a href="https://github.com/arfat-alkamly" target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/arfat-alkamly-399676409" target="_blank" rel="noopener noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a><a href="https://www.credly.com/users/arfat-alkamly" target="_blank" rel="noopener noreferrer"><GraduationCap size={18}/> Credly <ArrowUpRight size={14}/></a></div>
   <div className="hv-contact-index">AK<span> / 2026</span></div>
  </section>
 </main>;
}
