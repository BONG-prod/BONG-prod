import { useEffect, useState } from 'react';
import Aurora from './components/reactbits/Aurora.jsx';
import BlurText from './components/reactbits/BlurText.jsx';
import CountUp from './components/reactbits/CountUp.jsx';
import GradientText from './components/reactbits/GradientText.jsx';
import GlareHover from './components/reactbits/GlareHover.jsx';
import LogoLoop from './components/reactbits/LogoLoop.jsx';
import Magnet from './components/reactbits/Magnet.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';
import TiltedCard from './components/reactbits/TiltedCard.jsx';

const BASE = import.meta.env.BASE_URL;
const THEME_KEY = 'bong-prod-theme';
const route = (path = '') => BASE + String(path).replace(/^\/+/, '');
const asset = (path) => route('assets/' + path);

const projects = [
  {
    id: 'icysell',
    number: '01',
    category: 'WINDOWS / DESKTOP',
    title: 'Icysell Windows',
    description: 'Windows-приложение с набором инструментов для обслуживания, диагностики и настройки системы.',
    image: asset('brand/logo.webp'),
    visual: 'visual-logo',
    tags: ['Python', 'PySide6', 'Windows'],
    path: 'projects/icysell/',
    status: 'DESKTOP PROJECT',
    linkLabel: 'Открыть кейс'
  },
  {
    id: 'runner',
    number: '02',
    category: 'GAME / INTERACTIVE',
    title: 'BONG Runner',
    description: 'Браузерная аркада с десятью мирами, автопилотом и ручным управлением — запускается прямо на сайте.',
    image: route('game/cover.svg'),
    visual: 'visual-runner',
    tags: ['JavaScript', 'Canvas', 'Game'],
    path: 'projects/bong-runner/',
    status: 'PLAYABLE PROJECT',
    linkLabel: 'Открыть кейс'
  },
  {
    id: 'website',
    number: '03',
    category: 'WEB / DIGITAL IDENTITY',
    title: 'BONG-prod Website',
    description: 'Многостраничный сайт-портфолио: визуальная система, отдельные страницы, адаптивность и интерактивные детали.',
    image: asset('brand/logo.webp'),
    visual: 'visual-website',
    tags: ['React', 'Vite', 'React Bits'],
    path: 'projects/bong-prod/',
    status: 'LIVE WEBSITE',
    linkLabel: 'Открыть кейс'
  }
];

const capabilities = [
  {
    number: '01',
    title: 'Desktop development',
    subtitle: 'Приложения для Windows',
    description: 'Небольшие и крупные desktop-инструменты: системные утилиты, интерфейсы для повседневных задач и автоматизация внутри Windows.',
    stack: 'PYTHON / PYSIDE6 / POWERSHELL',
    items: ['Архитектура настольного приложения', 'Интерфейсы и системные настройки', 'Диагностика и вспомогательные утилиты']
  },
  {
    number: '02',
    title: 'Web experiences',
    subtitle: 'Сайты и интерфейсы',
    description: 'Многостраничные сайты, промо-страницы и панели управления — с понятной навигацией, адаптивной компоновкой и аккуратной типографикой.',
    stack: 'REACT / JAVASCRIPT / CSS',
    items: ['Структура страниц и навигация', 'Адаптивные интерфейсы', 'Анимация и интерактивные компоненты']
  },
  {
    number: '03',
    title: 'Automation',
    subtitle: 'Скрипты и интеграции',
    description: 'Утилиты и связки между сервисами, которые помогают убрать повторяющиеся действия и сделать рабочие процессы удобнее.',
    stack: 'PYTHON / APIS / GITHUB ACTIONS',
    items: ['Скрипты и вспомогательные инструменты', 'Интеграции через API', 'Автоматизация сборки и публикации']
  }
];

const technologies = [
  { title: 'React', code: 'R', color: '#61DAFB' },
  { title: 'JavaScript', code: 'JS', color: '#F7DF1E' },
  { title: 'Python', code: 'PY', color: '#FFD43B' },
  { title: 'PySide6', code: 'P6', color: '#41CD52' },
  { title: 'PowerShell', code: 'PS', color: '#5391FE' },
  { title: 'HTML / CSS', code: '</>', color: '#E98B5B' },
  { title: 'GitHub', code: 'GH', color: '#F3F3F3' },
  { title: 'Windows', code: 'W', color: '#57A7F7' },
  { title: 'Vite', code: 'V', color: '#A78BFA' },
  { title: 'Canvas', code: '2D', color: '#FF9B71' }
].map((item) => ({
  title: item.title,
  node: <span className="tech-glyph" style={{ '--tech-color': item.color }}>{item.code}</span>
}));

const processSteps = [
  {
    number: '01',
    title: 'Понять задачу',
    description: 'Сначала разбираюсь, для кого создаётся продукт, что он должен упростить и какие ограничения важно учесть.',
    details: ['Цель и ожидаемый результат', 'Пользовательские сценарии', 'Технические ограничения']
  },
  {
    number: '02',
    title: 'Продумать решение',
    description: 'Определяю структуру, навигацию и общий визуальный язык до того, как детали начнут мешать общей логике.',
    details: ['Карта страниц и разделов', 'Прототип ключевых экранов', 'Выбор технологий']
  },
  {
    number: '03',
    title: 'Разработать',
    description: 'Собираю интерфейс и функциональность в единый продукт, проверяя не только внешний вид, но и реальные сценарии.',
    details: ['Компоненты и логика', 'Связь интерфейса с данными', 'Промежуточная проверка']
  },
  {
    number: '04',
    title: 'Довести до результата',
    description: 'Проверяю адаптивность, состояния, ошибки и мелочи, которые влияют на ежедневное использование.',
    details: ['Тестирование сценариев', 'Исправление недочётов', 'Сборка и публикация']
  }
];

const cases = {
  icysell: {
    ...projects[0],
    eyebrow: 'CASE STUDY / WINDOWS APPLICATION',
    lead: 'Инструментарий для Windows, который собирает системные действия и диагностику в одном понятном desktop-интерфейсе.',
    role: 'Концепция продукта, интерфейс и разработка',
    stack: 'Python · PySide6 · Windows · PowerShell',
    overview: 'Icysell Windows задуман как единая рабочая оболочка для полезных системных инструментов. Вместо разрозненных команд и настроек пользователь получает структурированные разделы, понятные действия и обратную связь.',
    challenge: 'Системные задачи часто распределены между разными окнами Windows, консольными командами и сторонними утилитами. Важно не просто объединить их, а сохранить управляемость: пользователь должен понимать, что именно будет запущено и к чему приведёт действие.',
    approach: 'Проект строится вокруг модульной структуры: отдельные разделы для компонентов, программ, системы и журнала. Приоритет — читаемость интерфейса, логичная группировка операций и возможность расширять набор инструментов без превращения приложения в набор несвязанных кнопок.',
    highlights: [
      'Единая оболочка на PySide6 для системных инструментов.',
      'Разделы приложения организованы по задачам, а не по внутренней реализации.',
      'Отдельное внимание уделяется диагностике, системным исправлениям и работе с драйверами.',
      'Журнал и обратная связь помогают понимать, какие действия выполняются.'
    ],
    note: 'Проект развивается. Актуальный код и состояние реализации — в репозитории.',
    external: 'https://github.com/BONG-prod/Icysell-Windows',
    externalLabel: 'Открыть репозиторий Icysell'
  },
  runner: {
    ...projects[1],
    eyebrow: 'CASE STUDY / BROWSER GAME',
    lead: 'Небольшая браузерная аркада: десять визуально разных миров, автоматическое прохождение и возможность управлять персонажем самостоятельно.',
    role: 'Геймплейная логика, Canvas-графика и веб-интеграция',
    stack: 'JavaScript · HTML Canvas · CSS',
    overview: 'BONG Runner — самостоятельная игра, встроенная в сайт BONG-prod как полноценный интерактивный проект. Игрок может наблюдать за автопилотом или взять управление на себя.',
    challenge: 'Нужно было сделать игру, которая запускается без установки, работает в обычном браузере и остаётся понятной как на компьютере, так и на сенсорном экране.',
    approach: 'Игровая сцена рисуется на Canvas. В интерфейсе есть выбор миров, счёт, жизни и прогресс, а управление доступно как с клавиатуры, так и через экранные кнопки. Автопилот анализирует препятствия и выбирает прыжок или уклонение.',
    highlights: [
      'Десять отдельных игровых миров с разным оформлением и наборами препятствий.',
      'Автопилот и ручное управление в одном игровом режиме.',
      'Клавиатурное и сенсорное управление: прыжок, уклонение и пауза.',
      'Счёт, сбор предметов, жизни и локально сохраняемый лучший результат.'
    ],
    note: 'Игра доступна прямо на сайте — можно открыть и попробовать.',
    play: true
  },
  website: {
    ...projects[2],
    eyebrow: 'CASE STUDY / WEB DESIGN & DEVELOPMENT',
    lead: 'Собственный сайт BONG-prod: от визитки и портфолио до отдельных страниц проектов, направлений и интерактивной игры.',
    role: 'Информационная архитектура, дизайн-система и frontend',
    stack: 'React · Vite · CSS · React Bits',
    overview: 'Сайт BONG-prod — не просто промо-экран, а центральная точка входа в проекты и направления работы. Он должен объяснять, чем занимается студия, показывать реальные работы и давать удобный путь к каждому проекту.',
    challenge: 'Одностраничный формат с якорями не давал проектам достаточно места: портфолио терялось среди секций, а игра выглядела отдельным сайтом с другим брендингом. Требовалось собрать всё в цельную систему и дать каждому разделу собственный адрес.',
    approach: 'Сайт организован как набор независимых страниц с общей шапкой, футером, цветовой системой и переключателем темы. Главная выполняет роль визитки, портфолио раскрывает проекты, а каждый кейс ведёт на отдельную страницу с описанием, технологиями и действиями.',
    highlights: [
      'Отдельные маршруты для портфолио, студии, услуг, технологий, процесса и контактов.',
      'Самостоятельные страницы для кейсов, вместо небольших всплывающих окон.',
      'Единая графитово-фиолетовая система с общей светлой и тёмной темой.',
      'BONG Runner встроен в общую навигацию и визуальный язык сайта.'
    ],
    note: 'Этот кейс описывает сам сайт и его текущую архитектуру.',
    play: false
  }
};

function Arrow({ diagonal = false }) {
  return (
    <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true">
      {diagonal
        ? <path d="M5 15 15 5M6 5h9v9" />
        : <path d="M3 10h13m-5-5 5 5-5 5" />}
    </svg>
  );
}

function Reveal({ children, className = '', delay = '' }) {
  return <div className={['reveal', delay, className].filter(Boolean).join(' ')}>{children}</div>;
}

function Header({ theme, onThemeToggle, pathname }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = [
    ['Проекты', 'projects/', '/projects'],
    ['Студия', 'studio/', '/studio'],
    ['Направления', 'services/', '/services'],
    ['Технологии', 'stack/', '/stack'],
    ['Процесс', 'process/', '/process'],
    ['Игра', 'game/', '/game']
  ];

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href={route('')} onClick={closeMenu} aria-label="BONG-prod — главная">
          <span className="brand-mark"><img src={asset('brand/logo.webp')} alt="" /></span>
          <span className="brand-copy">
            <strong>BONG<span>-prod</span></strong>
            <small>INDEPENDENT DIGITAL STUDIO</small>
          </span>
        </a>
        <nav className={'main-nav' + (menuOpen ? ' is-open' : '')} aria-label="Основная навигация">
          {navItems.map(([label, path, match]) => (
            <a key={path} href={route(path)} onClick={closeMenu} aria-current={pathname.startsWith(match) ? 'page' : undefined} className={pathname.startsWith(match) ? 'is-active' : ''}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={onThemeToggle}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >{theme === 'dark' ? '☼' : '☾'}</button>
          <a className="nav-cta" href={route('contact/')}>
            <span>Связаться</span><Arrow diagonal />
          </a>
          <button
            className={'menu-toggle' + (menuOpen ? ' is-open' : '')}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
          ><span /><span /></button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <a className="brand" href={route('')}>
          <span className="brand-mark"><img src={asset('brand/logo.webp')} alt="" /></span>
          <span className="brand-copy"><strong>BONG<span>-prod</span></strong><small>INDEPENDENT DIGITAL STUDIO</small></span>
        </a>
        <p>Цифровые продукты с вниманием к смыслу и деталям.</p>
        <div className="footer-links">
          <a href={route('projects/')}>Портфолио</a>
          <a href={route('studio/')}>Студия</a>
          <a href={route('services/')}>Направления</a>
          <a href={route('game/')}>BONG Runner <Arrow diagonal /></a>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <span>© {new Date().getFullYear()} BONG-prod</span>
        <span>BUILT WITH CURIOSITY <b>✦</b></span>
        <a href={route('')}>НА ГЛАВНУЮ ↑</a>
      </div>
    </footer>
  );
}

function PageIntro({ eyebrow, title, text, index }) {
  return (
    <section className="page-intro section-shell">
      <div className="page-breadcrumb"><a href={route('')}>BONG-prod</a><span>/</span><span>{eyebrow}</span></div>
      <Reveal>
        <div className="section-kicker">{index ? index + ' / ' : ''}{eyebrow}</div>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </Reveal>
    </section>
  );
}

function Hero() {
  return (
    <section className="hero section-shell">
      <div className="hero-atmosphere" aria-hidden="true">
        <Aurora colorStops={['#26006E', '#5405F2', '#A983FF', '#5405F2']} amplitude={0.8} blend={0.68} speed={0.38} height={0.46} scale={1.15} glow={0.5} brightness={0.78} layers={2} direction="bottom" mouseInteraction intro />
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="status-dot" /><BlurText text="INDEPENDENT DIGITAL STUDIO" animateBy="words" effect="blur" delay={70} stepDuration={0.35} direction="top" trigger="load" color="#B59AFF" className="hero-kicker-text" /></div>
          <h1 className="hero-title">Создаю цифровые<span className="hero-title-accent"><GradientText colors={['#B79BFF', '#7D42FF', '#5405F2', '#B79BFF']} animationSpeed={7} variant="flow" scale={2.5} glow={0.18}>продукты.</GradientText></span></h1>
          <p className="hero-description">BONG-prod — независимая цифровая студия. Разрабатываю Windows-приложения, веб-проекты и инструменты автоматизации. Здесь можно познакомиться с подходом, посмотреть реальные проекты и запустить игру.</p>
          <div className="hero-actions">
            <Magnet padding={65} magnetStrength={3} maxOffset={9}><a className="button button-primary" href={route('projects/')}>Смотреть портфолио <Arrow /></a></Magnet>
            <Magnet padding={65} magnetStrength={3} maxOffset={8}><a className="button button-secondary" href={route('studio/')}>О студии <Arrow diagonal /></a></Magnet>
          </div>
          <div className="hero-meta"><span>DESIGN</span><i /><span>DEVELOPMENT</span><i /><span>AUTOMATION</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual-orbit orbit-a" aria-hidden="true" /><div className="hero-visual-orbit orbit-b" aria-hidden="true" /><div className="hero-visual-glow" aria-hidden="true" />
          <TiltedCard className="hero-tilted-card" imageSrc={asset('portfolio/crmp.webp')} altText="Визуальное превью интерфейса BONG-prod" captionText="BONG-prod / Digital studio" containerWidth="100%" containerHeight="420px" imageWidth="100%" imageHeight="100%" rotateAmplitude={7} scaleOnHover={1.025} showTooltip={false} glare={0.35} glareColor="#BCA5FF" shadow={0.55} parallax={0.45} gyroscope={false} trackWindow={false} intro>
            <div className="tilted-card-overlay"><span className="tilted-card-label">CREATIVE / ENGINEERING</span><div className="tilted-card-wordmark">BONG<span>-prod</span></div><div className="tilted-card-bottom"><span>IDEAS INTO PRODUCTS</span><span className="tilted-card-index">001 — 026</span></div></div>
          </TiltedCard>
          <div className="floating-note note-top"><span className="note-symbol">✳</span><span><strong>Thoughtful design</strong><small>DETAIL MATTERS</small></span></div>
          <div className="floating-note note-bottom"><span className="note-symbol note-symbol-violet">⌘</span><span><strong>Built to work</strong><small>NOT JUST TO LOOK GOOD</small></span></div>
          <span className="hero-visual-caption">01 / DIGITAL STUDIO</span>
        </div>
      </div>
      <div className="hero-bottom"><a href={route('projects/')} className="scroll-cue"><span className="scroll-cue-line" /> EXPLORE THE WORK <Arrow /></a><span className="hero-coordinate">BONG-PROD / DIGITAL STUDIO</span></div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text, action }) {
  return (
    <Reveal className="section-heading">
      <div className="section-heading-main"><div className="section-kicker">{eyebrow}</div><h2>{title}</h2>{text && <p className="section-lead">{text}</p>}</div>
      {action && <div className="section-heading-action">{action}</div>}
    </Reveal>
  );
}

function ProjectCard({ project, theme, index }) {
  return (
    <Reveal delay={'reveal-delay-' + (index % 3)}>
      <SpotlightCard className={'project-card ' + project.visual} theme={theme} spotlightColor="#8E64FF" intensity={0.17} spotlightSize={290} borderGlow={0.55} softness={0.82} flare>
        <a className="project-card-trigger" href={route(project.path)}>
          <div className="project-visual">
            <img src={project.image} alt="" loading="lazy" />
            <span className="project-number">{project.number} / 03</span>
            <span className="project-open"><Arrow diagonal /></span>
            <div className="project-visual-shade" />
            {project.id === 'icysell' && <span className="project-visual-monogram">I.</span>}
            {project.id === 'runner' && <span className="project-visual-monogram runner-monogram">BR</span>}
            {project.id === 'website' && <span className="project-visual-monogram website-monogram">WEB</span>}
          </div>
          <div className="project-info">
            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-bottom">
              <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <span className="project-link-label">{project.linkLabel} <Arrow diagonal /></span>
            </div>
          </div>
        </a>
      </SpotlightCard>
    </Reveal>
  );
}

function ProjectsGrid({ theme, items = projects, three = false }) {
  return <div className={'projects-grid' + (three ? ' projects-grid--three' : '')}>{items.map((project, index) => <ProjectCard key={project.id} project={project} theme={theme} index={index} />)}</div>;
}

function Stats() {
  return (
    <section className="stats-section">
      <div className="section-shell stats-grid">
        <Reveal className="stat-item"><div className="stat-value"><CountUp from={0} to={10} duration={1.8} mode="roll" easing="easeOut" trigger="view" /> <span>миров</span></div><p>в BONG Runner</p></Reveal>
        <Reveal delay="reveal-delay-1" className="stat-item"><div className="stat-value"><CountUp from={0} to={3} duration={1.5} mode="roll" easing="easeOut" trigger="view" /> <span>кейса</span></div><p>в портфолио</p></Reveal>
        <Reveal delay="reveal-delay-2" className="stat-item"><div className="stat-value"><CountUp from={0} to={3} duration={1.3} mode="roll" easing="easeOut" trigger="view" /> <span>направления</span></div><p>Desktop / Web / Automation</p></Reveal>
      </div>
    </section>
  );
}

function HomeProjects({ theme }) {
  return (
    <section className="projects-section section-shell section-pad">
      <SectionHeading eyebrow="SELECTED WORK / 01—03" title={<>Не слова — <GradientText colors={['#B79BFF', '#5405F2']} animationSpeed={8}>проекты.</GradientText></>} text="Три конкретных работы: Windows-приложение, браузерная игра и сам цифровой сайт BONG-prod." action={<a className="text-link" href={route('projects/')}>Всё портфолио <Arrow diagonal /></a>} />
      <ProjectsGrid theme={theme} />
    </section>
  );
}

function GameFeature() {
  return (
    <section className="game-feature section-shell">
      <div className="game-feature-visual"><img src={route('game/cover.svg')} alt="Обложка BONG Runner" loading="lazy" /><span className="game-feature-label">BONG-PROD / ARCADE PROJECT</span><span className="game-feature-mark">BR</span></div>
      <div className="game-feature-copy">
        <div className="section-kicker">A PLAYABLE PROJECT / 02</div>
        <h2>Игра — тоже часть <GradientText colors={['#B79BFF', '#5405F2']} animationSpeed={8}>портфолио.</GradientText></h2>
        <p>BONG Runner больше не отдельная страница «где-то рядом». Это один из проектов BONG-prod: с собственной страницей кейса, общей навигацией и прямым запуском в браузере.</p>
        <div className="game-feature-meta"><span>10 WORLDS</span><span>AUTOPILOT</span><span>CANVAS GAME</span></div>
        <div className="hero-actions"><a className="button button-primary" href={route('game/')}>Играть в BONG Runner <Arrow diagonal /></a><a className="text-link" href={route('projects/bong-runner/')}>История проекта <Arrow /></a></div>
      </div>
    </section>
  );
}

function HomePage({ theme }) {
  return (
    <>
      <Hero />
      <HomeProjects theme={theme} />
      <Stats />
      <GameFeature />
      <section className="home-studio section-pad">
        <div className="section-shell home-studio-grid">
          <Reveal><div className="section-kicker">A LITTLE ABOUT BONG-PROD</div><h2>Сначала смысл.<br /><GradientText colors={['#B79BFF', '#5405F2']} animationSpeed={9}>Потом код.</GradientText></h2><p>BONG-prod — независимая цифровая студия. Я соединяю разработку, интерфейсы и автоматизацию, чтобы превращать идеи в работающие продукты.</p><a className="text-link" href={route('studio/')}>Познакомиться со студией <Arrow diagonal /></a></Reveal>
          <div className="home-studio-aside"><div><span>01</span><strong>Понятная структура</strong><p>Навигация и сценарии должны быть ясны до первого клика.</p></div><div><span>02</span><strong>Внимание к деталям</strong><p>Ритм, состояния, обратная связь и аккуратная реализация.</p></div><div><span>03</span><strong>Результат важнее шума</strong><p>Технологии подбираются под задачу, а не наоборот.</p></div></div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}

function ProjectsPage({ theme }) {
  return (
    <>
      <PageIntro eyebrow="PORTFOLIO" index="01" title={<>Работы, которые можно <GradientText colors={['#B79BFF', '#5405F2']}>открыть.</GradientText></>} text="Здесь собраны конкретные проекты, а не абстрактный список навыков. У каждого кейса — отдельная страница с задачей, подходом, технологиями и ссылками." />
      <section className="section-shell page-section projects-page-section">
        <div className="portfolio-summary"><span>03 PROJECTS</span><span>DESKTOP · WEB · GAME</span><span>LAST UPDATED 2026</span></div>
        <ProjectsGrid theme={theme} three />
      </section>
      <section className="section-shell portfolio-note">
        <span className="section-kicker">ABOUT THE SELECTION</span>
        <p>В портфолио показаны опубликованные проекты и сам сайт. Направления вроде веб-интерфейсов и автоматизации вынесены в отдельный раздел услуг — они не оформлены как вымышленные завершённые кейсы.</p>
        <a className="text-link" href={route('services/')}>Посмотреть направления работы <Arrow diagonal /></a>
      </section>
    </>
  );
}

function CasePage({ id, theme }) {
  const item = cases[id];
  return (
    <>
      <section className="case-hero section-shell">
        <div className="page-breadcrumb"><a href={route('')}>BONG-prod</a><span>/</span><a href={route('projects/')}>Портфолио</a><span>/</span><span>{item.title}</span></div>
        <div className="case-hero-grid">
          <Reveal className="case-heading">
            <div className="section-kicker">{item.eyebrow}</div>
            <h1>{item.title}</h1>
            <p>{item.lead}</p>
            <div className="tag-list case-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <div className="case-actions">
              {item.play && <a className="button button-primary" href={route('game/')}>Запустить игру <Arrow diagonal /></a>}
              {item.external && <a className="button button-primary" href={item.external} target="_blank" rel="noreferrer">{item.externalLabel} <Arrow diagonal /></a>}
              <a className="button button-secondary" href={route('projects/')}>Все проекты</a>
            </div>
          </Reveal>
          <Reveal className={'case-cover ' + item.visual}><img src={item.image} alt="" /><span className="case-cover-index">{item.number} / PORTFOLIO</span><span className="case-cover-brand">BONG<span>-prod</span></span></Reveal>
        </div>
      </section>
      <section className="section-shell case-body">
        <div className="case-overview">
          <Reveal><div className="section-kicker">OVERVIEW</div><h2>О проекте.</h2><p>{item.overview}</p></Reveal>
          <Reveal className="case-facts">
            <div><span>МОЯ РОЛЬ</span><strong>{item.role}</strong></div>
            <div><span>ТЕХНОЛОГИИ</span><strong>{item.stack}</strong></div>
            <div><span>ТИП ПРОЕКТА</span><strong>{item.category}</strong></div>
          </Reveal>
        </div>
        <div className="case-story-grid">
          <Reveal className="case-story"><span className="section-kicker">01 / THE CHALLENGE</span><h3>Задача.</h3><p>{item.challenge}</p></Reveal>
          <Reveal className="case-story"><span className="section-kicker">02 / THE APPROACH</span><h3>Подход.</h3><p>{item.approach}</p></Reveal>
        </div>
        <Reveal className="case-highlights">
          <div><span className="section-kicker">03 / KEY POINTS</span><h2>Ключевые особенности.</h2></div>
          <ul>{item.highlights.map((point, index) => <li key={point}><span>0{index + 1}</span><p>{point}</p></li>)}</ul>
        </Reveal>
        <div className="case-note"><span>NOTE</span><p>{item.note}</p></div>
      </section>
      <ContactBanner compact />
    </>
  );
}

function StudioPage({ theme }) {
  return (
    <>
      <PageIntro eyebrow="THE STUDIO" index="02" title={<>Не просто код.<br /><GradientText colors={['#B79BFF', '#5405F2']}>Осмысленные продукты.</GradientText></>} text="BONG-prod — независимая цифровая студия, в которой разработка начинается с понимания задачи, а заканчивается работающим и понятным решением." />
      <section className="section-shell studio-page-grid">
        <Reveal className="studio-page-lead"><div className="section-kicker">WHY BONG-PROD</div><h2>Сложное —<br />понятно.</h2><p>Хороший цифровой продукт не должен заставлять человека разбираться в том, как он устроен внутри. Он должен помогать решить задачу. Поэтому интерфейс, техническая реализация и поведение продукта проектируются вместе.</p></Reveal>
        <div className="studio-page-values">
          {[
            ['01', 'Ясность', 'У каждого экрана и элемента есть задача. Ничего не добавляется просто ради заполнения пространства.'],
            ['02', 'Аккуратность', 'Состояния, детали, ошибки и адаптивность так же важны, как первый экран.'],
            ['03', 'Практичность', 'Результат оценивается по тому, насколько хорошо он работает в реальном сценарии.']
          ].map(([n, title, body], index) => <Reveal key={n} delay={'reveal-delay-' + index}><SpotlightCard className="studio-page-value" theme={theme} spotlightColor="#7E4AFF" intensity={0.12} spotlightSize={260} borderGlow={0.35}><span>{n}</span><div><h3>{title}</h3><p>{body}</p></div><b>{['✳', '↗', '⌘'][index]}</b></SpotlightCard></Reveal>)}
        </div>
      </section>
      <section className="section-shell studio-quote"><span className="section-kicker">THE PRINCIPLE</span><p>«Сначала понять, что нужно человеку. Потом решить, как это сделать. И только после этого выбирать эффекты и технологии».</p><a className="text-link" href={route('projects/')}>Посмотреть проекты <Arrow diagonal /></a></section>
    </>
  );
}

function ServicesPage({ theme }) {
  return (
    <>
      <PageIntro eyebrow="CAPABILITIES" index="03" title={<>Чем могу быть <GradientText colors={['#B79BFF', '#5405F2']}>полезен.</GradientText></>} text="Три основных направления работы. Состав конкретной задачи и технологии подбираются после обсуждения требований и ожидаемого результата." />
      <section className="section-shell page-section services-page-grid">
        {capabilities.map((item, index) => <Reveal key={item.number} delay={'reveal-delay-' + index}><SpotlightCard className="service-detail-card" theme={theme} spotlightColor="#8B5CFF" intensity={0.14} spotlightSize={250} borderGlow={0.42}><div className="capability-top"><span>{item.number} / 03</span><span className="capability-symbol">{['▧', '↗', '⌘'][index]}</span></div><span className="service-subtitle">{item.subtitle}</span><h2>{item.title}</h2><p>{item.description}</p><div className="service-items">{item.items.map(point => <span key={point}><b>↗</b>{point}</span>)}</div><div className="capability-stack">{item.stack}</div></SpotlightCard></Reveal>)}
      </section>
      <section className="section-shell service-process"><div><div className="section-kicker">START WITH A CONVERSATION</div><h2>Сначала — задача.<br /><GradientText colors={['#B79BFF', '#5405F2']}>Потом решение.</GradientText></h2><p>Опиши идею, текущую проблему и то, что должно измениться. Так будет проще определить объём, приоритеты и подходящий формат реализации.</p></div><a className="button button-primary" href={route('contact/')}>Обсудить проект <Arrow diagonal /></a></section>
    </>
  );
}

function StackPage() {
  const groups = [
    ['FRONTEND / WEB', 'React', 'JavaScript', 'HTML', 'CSS', 'Vite'],
    ['DESKTOP / SYSTEM', 'Python', 'PySide6', 'PowerShell', 'Windows'],
    ['TOOLS / DELIVERY', 'Git', 'GitHub', 'GitHub Actions', 'Canvas API']
  ];
  return (
    <>
      <PageIntro eyebrow="TECHNOLOGY STACK" index="04" title={<>Инструменты —<br /><GradientText colors={['#B79BFF', '#5405F2']}>под задачу.</GradientText></>} text="Стек не является самоцелью. Выбор зависит от продукта, среды, требований к поддержке и сценариев использования." />
      <section className="stack-page-loop"><div className="section-shell"><div className="section-kicker">TOOLS OF THE TRADE</div><div className="stack-heading"><h2>Технологии, с которыми я работаю.</h2><p>Часть инструментов применяется в опубликованных проектах, часть — в рабочих процессах и экспериментах.</p></div></div><div className="stack-loop-wrap"><LogoLoop logos={technologies} speed={72} direction="left" logoHeight={32} gap={54} labels="inline" fadeOut fadeOutWidth={0.09} muted={0.25} scaleOnHover draggable={false} intro ariaLabel="Технологии BONG-prod" className="stack-logo-loop" /></div></section>
      <section className="section-shell stack-groups">{groups.map(([title, ...items], index) => <Reveal key={title} delay={'reveal-delay-' + index}><div className="stack-group"><span className="section-kicker">0{index + 1} / {title}</span><div>{items.map(item => <span key={item}>{item}</span>)}</div></div></Reveal>)}</section>
    </>
  );
}

function ProcessPage({ theme }) {
  return (
    <>
      <PageIntro eyebrow="WORKFLOW" index="05" title={<>Прозрачный путь<br /><GradientText colors={['#B79BFF', '#5405F2']}>от идеи к запуску.</GradientText></>} text="Без загадочных этапов и лишней сложности. На каждом шаге понятно, что делаем, зачем и какой результат должен получиться." />
      <section className="section-shell page-section process-page-grid">
        {processSteps.map((item, index) => <Reveal key={item.number} delay={'reveal-delay-' + index}><GlareHover className="process-card-glare" width="100%" height="100%" background="var(--surface)" borderColor="var(--line)" borderRadius="18px" glareColor="#A78BFA" glareOpacity={0.28} glareSize={42} softness={0.75} transitionDuration={700}><article className="process-detail-card"><span className="process-number">{item.number}</span><span className="process-marker">{['◉', '⌗', '⌘', '↗'][index]}</span><h2>{item.title}</h2><p>{item.description}</p><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul></article></GlareHover></Reveal>)}
      </section>
      <section className="section-shell process-footnote"><span className="section-kicker">NO BLACK BOX</span><p>Объём работы и сроки зависят от конкретной задачи. До начала реализации фиксируем ожидаемый результат и основные этапы, чтобы не превращать разработку в бесконечное движение без цели.</p></section>
    </>
  );
}

function ContactBanner({ compact = false }) {
  return (
    <section className={'contact-section section-shell' + (compact ? ' contact-section--compact' : '')}>
      <div className="contact-orb" aria-hidden="true" />
      <Reveal className="contact-content">
        <div className="section-kicker">HAVE AN IDEA?</div>
        <h2>{compact ? <>Обсудим <GradientText colors={['#D0BEFF', '#5405F2']}>проект?</GradientText></> : <>Есть идея?<br /><GradientText colors={['#D0BEFF', '#8B5CFF', '#5405F2']}>Давай воплотим.</GradientText></>}</h2>
        <p>Расскажи, что хочешь создать или какую задачу решить. Начнём с сути и подберём подходящий формат.</p>
        <div className="contact-actions"><Magnet padding={75} magnetStrength={3} maxOffset={10}><GlareHover width="auto" height="auto" borderRadius="999px" borderColor="rgba(255,255,255,.18)" glareColor="#FFFFFF" glareOpacity={0.5} glareSize={28} softness={0.65} className="contact-glare"><a className="button button-primary button-large" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">Связаться через GitHub <Arrow diagonal /></a></GlareHover></Magnet></div>
        <span className="contact-footnote">GOOD IDEAS DESERVE GOOD EXECUTION.</span>
      </Reveal>
    </section>
  );
}

function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="CONTACT" index="06" title={<>Давай сделаем<br /><GradientText colors={['#B79BFF', '#5405F2']}>что-то полезное.</GradientText></>} text="Есть идея для приложения, сайта или автоматизации? Напиши — обсудим задачу, ограничения и возможный путь к результату." />
      <section className="section-shell contact-page-grid">
        <Reveal className="contact-page-main"><span className="section-kicker">LET'S TALK</span><h2>Открыт к интересным задачам и экспериментам.</h2><p>Самый простой способ начать — написать через GitHub. Можно приложить описание, ссылку на текущий проект или скриншоты проблемы.</p><a className="button button-primary" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">Открыть GitHub <Arrow diagonal /></a></Reveal>
        <div className="contact-page-links"><a href="https://github.com/BONG-prod" target="_blank" rel="noreferrer"><span>GITHUB PROFILE</span><strong>BONG-prod <Arrow diagonal /></strong><small>Проекты, репозитории и обсуждение задач.</small></a><a href={route('projects/')}><span>PORTFOLIO</span><strong>Работы и кейсы <Arrow diagonal /></strong><small>Посмотри, что уже сделано.</small></a><a href={route('game/')}><span>INTERACTIVE PROJECT</span><strong>BONG Runner <Arrow diagonal /></strong><small>Запусти игру прямо в браузере.</small></a></div>
      </section>
    </>
  );
}

function NotFound() {
  return <section className="section-shell not-found"><span className="section-kicker">404 / PAGE NOT FOUND</span><h1>Такой страницы<br /><GradientText colors={['#B79BFF', '#5405F2']}>пока нет.</GradientText></h1><p>Возможно, ссылка устарела или адрес введён с ошибкой.</p><a className="button button-primary" href={route('')}>На главную <Arrow /></a></section>;
}

function getPathname() {
  const basePath = new URL(BASE, window.location.origin).pathname;
  const raw = window.location.pathname.startsWith(basePath) ? window.location.pathname.slice(basePath.length) : window.location.pathname.replace(/^\/+/, '');
  return '/' + raw.replace(/^\/+|\/+$/g, '');
}

export default function App() {
  const pathname = getPathname();
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#F4F2FA' : '#121212');
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* Storage can be disabled. */ }
  }, [theme]);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  let page;
  if (pathname === '/') page = <HomePage theme={theme} />;
  else if (pathname === '/projects') page = <ProjectsPage theme={theme} />;
  else if (pathname === '/projects/icysell') page = <CasePage id="icysell" theme={theme} />;
  else if (pathname === '/projects/bong-runner') page = <CasePage id="runner" theme={theme} />;
  else if (pathname === '/projects/bong-prod') page = <CasePage id="website" theme={theme} />;
  else if (pathname === '/studio') page = <StudioPage theme={theme} />;
  else if (pathname === '/services') page = <ServicesPage theme={theme} />;
  else if (pathname === '/stack') page = <StackPage />;
  else if (pathname === '/process') page = <ProcessPage theme={theme} />;
  else if (pathname === '/contact') page = <ContactPage />;
  else page = <NotFound />;

  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержимому</a>
      <Header theme={theme} onThemeToggle={() => setTheme(value => value === 'dark' ? 'light' : 'dark')} pathname={pathname} />
      <main id="main">{page}</main>
      <Footer />
    </>
  );
}
