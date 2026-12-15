import {useEffect,useState} from 'react';
import Aurora from './components/reactbits/Aurora.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';
import Magnet from './components/reactbits/Magnet.jsx';

const BASE=import.meta.env.BASE_URL;
const asset=(p)=>BASE+'assets/'+p;
const projects=[
 {n:'01',kind:'WINDOWS · DESKTOP',title:'Icysell Windows',desc:'Системные инструменты для Windows: диагностика, обслуживание и настройки в одном интерфейсе.',image:asset('brand/logo.webp'),visual:'logo',tags:['Python','PySide6','Windows'],href:'https://github.com/BONG-prod/Icysell-Windows',action:'Репозиторий'},
 {n:'02',kind:'GAME · WEB',title:'BONG Runner',desc:'Браузерная аркада с десятью мирами, автопилотом и ручным управлением. Играй прямо в браузере.',image:BASE+'game/cover.svg',visual:'runner',tags:['JavaScript','Canvas','Game'],href:BASE+'game/',action:'Играть'},
 {n:'03',kind:'WEB · INTERFACES',title:'CRM & Control Panels',desc:'Веб-интерфейсы и панели управления с понятной структурой и аккуратно продуманными сценариями.',image:asset('portfolio/crmp.webp'),tags:['JavaScript','UI','Web']},
 {n:'04',kind:'AUTOMATION · INTEGRATIONS',title:'Discord Integrations',desc:'Интеграции и инструменты автоматизации для цифровых сообществ и игровых проектов.',image:asset('portfolio/discord.webp'),tags:['Discord','Automation','Bots']}
];
const skills=['Python','PySide6','JavaScript','React','HTML / CSS','PowerShell','Git','GitHub Actions','Windows'];

function Arrow({diagonal=false}){return <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true">{diagonal?<path d="M5 15 15 5M6 5h9v9"/>:<path d="M3 10h13m-5-5 5 5-5 5"/>}</svg>;}
function Reveal({children,className=''}){return <div className={'reveal '+className}>{children}</div>;}

function Header({theme,toggleTheme}){
 const [open,setOpen]=useState(false);
 const close=()=>setOpen(false);
 return <header className="site-header"><div className="nav-shell">
  <a className="brand" href="#home" onClick={close} aria-label="BONG-prod — главная">
   <span className="brand-mark"><img src={asset('brand/logo.webp')} alt=""/></span>
   <span className="brand-copy"><strong>BONG<span>-prod</span></strong><small>DIGITAL STUDIO</small></span>
  </a>
  <nav className={'main-nav'+(open?' is-open':'')} aria-label="Основная навигация">
   <a href="#home" onClick={close}>Главная</a><a href="#projects" onClick={close}>Проекты</a><a href="#studio" onClick={close}>Студия</a><a href="#stack" onClick={close}>Технологии</a>
  </nav>
  <div className="nav-actions">
   <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={theme==='dark'?'Включить светлую тему':'Включить тёмную тему'}>{theme==='dark'?'☼':'☾'}</button>
   <a className="nav-github" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">GitHub <Arrow diagonal/></a>
   <button className={'menu-toggle'+(open?' is-open':'')} type="button" onClick={()=>setOpen(!open)} aria-label={open?'Закрыть меню':'Открыть меню'} aria-expanded={open}><span/><span/></button>
  </div>
 </div></header>;
}

function Hero(){
 return <section className="hero section-shell" id="home">
  <div className="hero-atmosphere" aria-hidden="true"><Aurora colorStops={['#6479ff','#4ac8e8','#a47bff']} amplitude={1.05} blend={0.58} speed={0.55} height={0.48} scale={1.15} glow={0.55} brightness={1.05} layers={2} mouseInteraction intro/></div>
  <div className="hero-grid">
   <div className="hero-copy">
    <div className="eyebrow"><i className="status-dot"/> INDEPENDENT DIGITAL STUDIO</div>
    <h1>Создаю цифровые идеи.<br/><span>Запускаю реальные</span><br/>проекты.</h1>
    <p className="hero-description">Windows-приложения, веб-проекты и инструменты автоматизации. Продумываю детали, собираю интерфейсы и превращаю идеи в работающие продукты.</p>
    <div className="hero-actions">
     <Magnet padding={70} magnetStrength={3} maxOffset={9}><a className="button button-primary" href="#projects">Смотреть проекты <Arrow/></a></Magnet>
     <Magnet padding={70} magnetStrength={3} maxOffset={8}><a className="button button-ghost" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">Открыть GitHub <Arrow diagonal/></a></Magnet>
    </div>
    <div className="hero-footnote"><span>DESIGN</span><i/> <span>DEVELOPMENT</span><i/> <span>AUTOMATION</span></div>
   </div>
   <div className="hero-art" aria-label="Иллюстрация цифровой студии">
    <div className="orbit orbit-outer"/><div className="orbit orbit-inner"/><i className="orbit-node node-one"/><i className="orbit-node node-two"/>
    <div className="hero-window">
     <div className="window-top"><span className="window-dots"><i/><i/><i/></span><span>BONG / STUDIO</span><span className="window-live"><i/> ACTIVE</span></div>
     <div className="window-body"><div className="window-kicker">CURRENT FOCUS</div><div className="window-title">Build<br/><em>something</em><br/>useful.</div><div className="window-rule"/><div className="window-meta"><span>CREATIVE CODE</span><span>EST. 2024</span></div><div className="window-bars">{Array.from({length:12},(_,i)=><i key={i}/>)}</div></div>
    </div>
    <div className="floating-chip chip-top"><b>✳</b><span><strong>Thoughtful UI</strong><small>DETAIL MATTERS</small></span></div>
    <div className="floating-chip chip-bottom"><b className="chip-blue">⌘</b><span><strong>Built to work</strong><small>NOT JUST TO LOOK GOOD</small></span></div>
    <div className="hero-art-caption">IDEAS → CODE → PRODUCT</div>
   </div>
  </div>
  <div className="hero-bottom-line"><span>SCROLL TO EXPLORE</span><i className="scroll-line"><b/></i><span>01 / 04</span></div>
 </section>;
}

function ProjectCard({project}){
 const external=project.href?.startsWith('http');
 return <SpotlightCard className="project-card" theme="dark" spotlightColor="#93a9ff" intensity={0.17} spotlightSize={300} borderGlow={0.55} softness={0.82} flare>
  <div className="project-card-inner">
   <div className={'project-visual '+(project.visual||'')}><img src={project.image} alt="" loading="lazy"/><span className="project-number">{project.n} / 04</span><span className="project-open"><Arrow diagonal/></span></div>
   <div className="project-info"><span className="project-category">{project.kind}</span><h3>{project.title}</h3><p>{project.desc}</p>
    <div className="project-bottom"><div className="tag-list">{project.tags.map(t=><span key={t}>{t}</span>)}</div>
     {project.href?<a className="project-link" href={project.href} target={external?'_blank':undefined} rel={external?'noreferrer':undefined}>{project.action} <Arrow diagonal/></a>:<span className="project-soon">CASE STUDY <b>↗</b></span>}
    </div>
   </div>
  </div>
 </SpotlightCard>;
}

function Projects(){
 return <section className="projects-section section-shell section-pad" id="projects">
  <Reveal className="section-heading-row"><div><div className="section-kicker">SELECTED WORK / 2024—2026</div><h2>Проекты<span className="heading-dot">.</span></h2><p className="section-lead">Разные задачи, один подход — делать полезные вещи и доводить детали до ума.</p></div>
   <a className="text-link" href="https://github.com/BONG-prod?tab=repositories" target="_blank" rel="noreferrer">Все репозитории <Arrow diagonal/></a>
  </Reveal>
  <div className="projects-grid">{projects.map(p=><Reveal key={p.n}><ProjectCard project={p}/></Reveal>)}</div>
 </section>;
}

const areas=[
 {n:'01',title:'Windows & Desktop',desc:'Нативные утилиты, системные инструменты и удобные интерфейсы для повседневных задач.',stack:'PYTHON / PYSIDE6 / POWERSHELL'},
 {n:'02',title:'Web & Interfaces',desc:'Адаптивные сайты, интерфейсы и веб-приложения с продуманной логикой и визуальной системой.',stack:'REACT / JAVASCRIPT / CSS'},
 {n:'03',title:'Automation',desc:'Скрипты, интеграции и автоматизация повторяющихся процессов — от идеи до рабочего сценария.',stack:'PYTHON / APIS / GITHUB ACTIONS'}
];

function Studio(){
 return <section className="studio-section section-shell section-pad" id="studio">
  <Reveal className="studio-intro"><div className="section-kicker">A LITTLE ABOUT THE STUDIO</div><h2>Технологии —<br/><span>это инструмент.</span></h2>
   <p>BONG-prod — независимая цифровая студия, где соединяются разработка, интерфейсы и автоматизация. В центре каждого проекта — понятная задача, удобный пользовательский опыт и рабочий результат.</p>
   <a className="text-link" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">Больше на GitHub <Arrow diagonal/></a>
  </Reveal>
  <div className="capabilities-grid">{areas.map(a=><Reveal key={a.n}><SpotlightCard className="capability-card" theme="dark" spotlightColor="#7f9bff" intensity={0.12} spotlightSize={250} borderGlow={0.4}>
   <div className="capability-top"><span>{a.n}</span><i>✳</i></div><h3>{a.title}</h3><p>{a.desc}</p><div className="capability-tags">{a.stack}</div>
  </SpotlightCard></Reveal>)}</div>
 </section>;
}

function Stack(){
 return <section className="stack-section section-shell section-pad" id="stack"><Reveal><div className="section-kicker">TOOLS OF THE TRADE</div>
  <div className="stack-layout"><div><h2>Мой <span>инструментарий.</span></h2><p className="section-lead">Подбираю технологии под задачу — без привязки к одному стеку.</p></div>
   <div className="stack-cloud">{skills.map((s,i)=><span className={'stack-pill pill-'+(i%4)} key={s}>{s}</span>)}</div>
  </div></Reveal>
 </section>;
}

function Contact(){
 return <section className="contact-section section-shell" id="contact"><div className="contact-glow"/>
  <Reveal className="contact-inner"><div className="section-kicker">HAVE AN IDEA?</div><h2>Давай создадим<br/><span>что-то полезное.</span></h2>
   <p>Открыт к интересным идеям, экспериментам и новым цифровым проектам.</p>
   <Magnet padding={80} magnetStrength={3} maxOffset={10}><a className="button button-primary button-large" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">Связаться через GitHub <Arrow diagonal/></a></Magnet>
  </Reveal>
 </section>;
}

function Footer(){
 return <footer className="site-footer"><div className="footer-main section-shell">
  <a className="brand" href="#home"><span className="brand-mark"><img src={asset('brand/logo.webp')} alt=""/></span><span className="brand-copy"><strong>BONG<span>-prod</span></strong><small>DIGITAL STUDIO</small></span></a>
  <p>Создаю Windows-приложения, веб-проекты и инструменты автоматизации.</p>
  <div className="footer-socials"><a href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">GitHub <Arrow diagonal/></a><a href="#home">Наверх ↑</a></div>
 </div><div className="footer-bottom section-shell"><span>© {new Date().getFullYear()} BONG-prod</span><span>BUILT WITH CURIOSITY <b>✦</b></span></div></footer>;
}

export default function App(){
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('bong-prod-theme')==='light'?'light':'dark';}catch{return 'dark';}});
 useEffect(()=>{
  document.documentElement.dataset.theme=theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='light'?'#f3f6fc':'#080b14');
  try{localStorage.setItem('bong-prod-theme',theme);}catch{}
 },[theme]);
 useEffect(()=>{
  const nodes=document.querySelectorAll('.reveal');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced||!('IntersectionObserver' in window)){nodes.forEach(n=>n.classList.add('is-visible'));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -36px 0px'});
  nodes.forEach(n=>observer.observe(n));return()=>observer.disconnect();
 },[]);
 return <><a className="skip-link" href="#main">Перейти к содержимому</a><Header theme={theme} toggleTheme={()=>setTheme(t=>t==='dark'?'light':'dark')}/><main id="main"><Hero/><Projects/><Studio/><Stack/><Contact/></main><Footer/></>;
}
