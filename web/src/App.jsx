import { useEffect, useState } from 'react';
import Aurora from './components/reactbits/Aurora.jsx';
import BlurText from './components/reactbits/BlurText.jsx';
import CountUp from './components/reactbits/CountUp.jsx';
import GradientText from './components/reactbits/GradientText.jsx';
import GlareHover from './components/reactbits/GlareHover.jsx';
import LogoLoop from './components/reactbits/LogoLoop.jsx';
import Magnet from './components/reactbits/Magnet.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';

const BASE = import.meta.env.BASE_URL;
const THEME_KEY = 'bong-prod-theme';
const route = (path = '') => BASE + String(path).replace(/^\/+/, '');
const asset = (path) => route('assets/' + path);

const projects = [
  {
    id: 'icysell',
    number: '01',
    category: 'DESKTOP APPLICATION',
    title: 'Icysell Windows',
    description: 'Системные инструменты Windows в одной рабочей среде: обслуживание, диагностика и управление настройками.',
    tags: ['Python', 'PySide6', 'Windows'],
    path: 'projects/icysell/',
    label: 'DESKTOP / SYSTEM',
    action: 'Смотреть проект'
  },
  {
    id: 'runner',
    number: '02',
    category: 'INTERACTIVE / GAME',
    title: 'BONG Runner',
    description: 'Браузерная аркада с десятью мирами, автопилотом и ручным управлением. Можно запустить прямо на сайте.',
    tags: ['JavaScript', 'Canvas', 'Game'],
    path: 'projects/bong-runner/',
    label: 'PLAYABLE / WEB',
    action: 'Смотреть проект'
  },
  {
    id: 'website',
    number: '03',
    category: 'WEB / DIGITAL IDENTITY',
    title: 'BONG-prod Website',
    description: 'Многостраничная цифровая визитка с портфолио, отдельными кейсами и собственной дизайн-системой.',
    tags: ['React', 'Vite', 'React Bits'],
    path: 'projects/bong-prod/',
    label: 'WEB / DESIGN',
    action: 'Смотреть проект'
  }
];

const cases = {
  icysell: {
    ...projects[0],
    eyebrow: '01 / DESKTOP SOFTWARE',
    lead: 'Инструментарий для Windows, который собирает системные действия и диагностику в одном понятном интерфейсе.',
    role: 'Концепция, интерфейс и разработка',
    stack: 'Python · PySide6 · Windows · PowerShell',
    overview: 'Icysell Windows задуман как единая рабочая оболочка для полезных системных инструментов. Вместо разрозненных команд, настроек и небольших утилит пользователь получает структурированные разделы и понятную последовательность действий.',
    challenge: 'Системные задачи часто разбросаны между разными окнами Windows, консолью и сторонними программами. Важно было собрать эти сценарии в одном месте и не потерять контроль над тем, что именно запускается и к чему приводит действие.',
    approach: 'Проект развивается как модульное desktop-приложение. Разделы организуются вокруг пользовательских задач: компоненты, программы, система, журнал и настройки. Отдельный приоритет — ясные состояния, понятная обратная связь и возможность расширять приложение без хаоса в интерфейсе.',
    points: [
      'Единая оболочка на PySide6 для системных инструментов.',
      'Разделы сгруппированы по задачам, а не по внутреннему устройству Windows.',
      'В фокусе — диагностика, исправления, компоненты и работа с драйверами.',
      'Журнал и обратная связь помогают отслеживать выполняемые операции.'
    ],
    note: 'Проект развивается. Актуальное состояние реализации и код доступны в репозитории.',
    external: 'https://github.com/BONG-prod/Icysell-Windows',
    externalLabel: 'Открыть репозиторий',
    preview: 'icysell'
  },
  runner: {
    ...projects[1],
    eyebrow: '02 / INTERACTIVE PROJECT',
    lead: 'Небольшая браузерная аркада с десятью мирами, автоматическим прохождением и ручным управлением.',
    role: 'Игровая логика, Canvas-графика и веб-интеграция',
    stack: 'JavaScript · HTML Canvas · CSS',
    overview: 'BONG Runner — самостоятельная игра внутри сайта BONG-prod. Можно наблюдать за автопилотом или управлять персонажем самостоятельно, выбирать миры и стремиться улучшить личный рекорд.',
    challenge: 'Игра должна запускаться без установки, работать в обычном браузере и оставаться удобной как с клавиатуры, так и на сенсорном экране. При этом ей нужно было дать собственный характер и узнаваемую визуальную подачу.',
    approach: 'Игровая сцена отрисовывается на Canvas. Игроку доступны десять миров, выбор уровня, счёт, жизни и прогресс. Автопилот анализирует препятствия и выбирает прыжок или уклонение, а ручное управление доступно с клавиатуры и экранных кнопок.',
    points: [
      'Десять игровых миров с разной атмосферой и препятствиями.',
      'Автопилот и ручное управление в одном режиме.',
      'Клавиатурное и сенсорное управление: прыжок, уклонение и пауза.',
      'Счёт, сбор предметов, жизни и локально сохраняемый рекорд.'
    ],
    note: 'BONG Runner можно запустить прямо в браузере, без установки.',
    play: true,
    preview: 'runner'
  },
  website: {
    ...projects[2],
    eyebrow: '03 / DIGITAL EXPERIENCE',
    lead: 'Сайт BONG-prod — цифровая визитка, полноценное портфолио и единая точка входа в проекты.',
    role: 'Информационная архитектура, дизайн-система и frontend',
    stack: 'React · Vite · CSS · React Bits',
    overview: 'Сайт должен не просто выглядеть как промо-страница, а помогать разобраться в проектах и направлениях: кто стоит за BONG-prod, что уже создано и как перейти к каждому продукту.',
    challenge: 'Одностраничный формат с якорями не давал проектам достаточно пространства. Портфолио терялось среди секций, а игра выглядела отдельным сайтом с другим брендингом. Нужно было объединить всё в систему и дать разделам собственные адреса.',
    approach: 'Сайт организован как набор отдельных страниц с общей навигацией, цветовой системой и темой. Главная работает как визитка, портфолио раскрывает проекты, а каждый кейс получает отдельную историю с задачей, подходом и технологическим стеком.',
    points: [
      'Главная сфокусирована на позиционировании BONG-prod и первом знакомстве.',
      'Отдельные маршруты для портфолио, студии, направлений, технологий и контактов.',
      'У каждого проекта есть собственная страница с описанием и ссылками.',
      'BONG Runner включён в общую навигацию и визуальную систему.'
    ],
    note: 'Этот кейс описывает текущую архитектуру и дизайн самого сайта.',
    preview: 'website'
  }
};

const services = [
  {
    number: '01',
    title: 'Desktop software',
    subtitle: 'Приложения для Windows',
    description: 'Настольные программы и системные утилиты, которые превращают сложные операции в понятные пользовательские сценарии.',
    stack: 'PYTHON / PYSIDE6 / POWERSHELL',
    bullets: ['Архитектура Windows-приложений', 'Интерфейсы и системные инструменты', 'Диагностика и автоматизация']
  },
  {
    number: '02',
    title: 'Web experiences',
    subtitle: 'Сайты и интерфейсы',
    description: 'Многостраничные сайты, промо-страницы и интерфейсы, в которых навигация, визуальный язык и поведение работают как единое целое.',
    stack: 'REACT / JAVASCRIPT / CSS',
    bullets: ['Структура и архитектура страниц', 'Адаптивные интерфейсы', 'Анимация и интерактивные блоки']
  },
  {
    number: '03',
    title: 'Automation',
    subtitle: 'Скрипты и интеграции',
    description: 'Инструменты и связки между сервисами, которые сокращают рутину и помогают выполнять повторяющиеся действия надёжнее.',
    stack: 'PYTHON / APIS / GITHUB ACTIONS',
    bullets: ['Скрипты и утилиты', 'Интеграции через API', 'Автоматизация рабочих процессов']
  }
];

const processSteps = [
  {
    number: '01',
    title: 'Разобраться',
    description: 'Сначала выясняем, какую задачу решает продукт, для кого он создаётся и что будет считаться хорошим результатом.',
    deliverable: 'Результат: ясная постановка задачи'
  },
  {
    number: '02',
    title: 'Спроектировать',
    description: 'Собираем структуру, пользовательские сценарии, визуальный язык и технический подход до начала основной реализации.',
    deliverable: 'Результат: понятная схема решения'
  },
  {
    number: '03',
    title: 'Собрать',
    description: 'Реализуем интерфейс и функциональность, связываем части продукта и регулярно проверяем основные сценарии.',
    deliverable: 'Результат: работающая версия'
  },
  {
    number: '04',
    title: 'Отполировать',
    description: 'Проверяем адаптивность, состояния, ошибки и мелочи, влияющие на повседневное использование.',
    deliverable: 'Результат: готовый к использованию продукт'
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

const navItems = [
  { label: 'Портфолио', path: 'projects/', match: '/projects' },
  { label: 'Студия', path: 'studio/', match: '/studio' },
  { label: 'Направления', path: 'services/', match: '/services' },
  { label: 'Технологии', path: 'stack/', match: '/stack' },
  { label: 'Процесс', path: 'process/', match: '/process' },
  { label: 'Игра', path: 'game/', match: '/game' }
];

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
          {navItems.map((item) => (
            <a
              key={item.path}
              href={route(item.path)}
              onClick={closeMenu}
              className={pathname.startsWith(item.match) ? 'is-active' : ''}
              aria-current={pathname.startsWith(item.match) ? 'page' : undefined}
            >{item.label}</a>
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
          <a className="nav-cta" href={route('contact/')}><span>Связаться</span><Arrow diagonal /></a>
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
      <div className="footer-top section-shell">
        <div className="footer-brand">
          <a className="brand" href={route('')}>
            <span className="brand-mark"><img src={asset('brand/logo.webp')} alt="" /></span>
            <span className="brand-copy"><strong>BONG<span>-prod</span></strong><small>INDEPENDENT DIGITAL STUDIO</small></span>
          </a>
          <p>Дизайн, разработка и цифровые продукты с вниманием к деталям.</p>
        </div>
        <div className="footer-column">
          <span>НАВИГАЦИЯ</span>
          <a href={route('projects/')}>Портфолио</a>
          <a href={route('studio/')}>О студии</a>
          <a href={route('services/')}>Направления</a>
        </div>
        <div className="footer-column">
          <span>ИЗУЧИТЬ</span>
          <a href={route('stack/')}>Технологии</a>
          <a href={route('process/')}>Процесс работы</a>
          <a href={route('game/')}>BONG Runner <Arrow diagonal /></a>
        </div>
        <div className="footer-column">
          <span>НА СВЯЗИ</span>
          <a href={route('contact/')}>Обсудить проект</a>
          <a href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
        </div>
      </div>
      <div className="footer-bottom section-shell">
        <span>© {new Date().getFullYear()} BONG-prod</span>
        <span>DESIGNED WITH INTENT <b>✳</b> BUILT TO WORK</span>
        <a href={route('')}>НА ГЛАВНУЮ ↑</a>
      </div>
    </footer>
  );
}

function PageIntro({ eyebrow, index, title, text, className = '' }) {
  return (
    <section className={'page-intro section-shell ' + className}>
      <div className="page-breadcrumb"><a href={route('')}>BONG-prod</a><span>/</span><span>{eyebrow}</span></div>
      <Reveal>
        <div className="section-kicker">{index} / {eyebrow}</div>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </Reveal>
    </section>
  );
}

function ProjectArtwork({ id }) {
  if (id === 'runner') {
    return (
      <div className="artwork artwork-runner">
        <div className="artwork-noise" />
        <img src={route('game/cover.svg')} alt="" loading="lazy" />
        <span className="artwork-corner">BONG RUNNER / ARCADE</span>
        <span className="artwork-index">02—10</span>
      </div>
    );
  }

  if (id === 'website') {
    return (
      <div className="artwork artwork-website">
        <div className="browser-top"><span /><span /><span /><i>BONG-PROD / DIGITAL STUDIO</i></div>
        <div className="website-sim">
          <div className="website-sim-copy"><small>INDEPENDENT DIGITAL STUDIO</small><b>Make ideas<br /><em>work.</em></b><span /></div>
          <div className="website-sim-orb" />
          <div className="website-sim-cards"><i /><i /><i /></div>
        </div>
        <span className="artwork-corner">WEB EXPERIENCE / 2026</span>
      </div>
    );
  }

  return (
    <div className="artwork artwork-icysell">
      <div className="icysell-window">
        <div className="icysell-titlebar"><span className="icysell-mark">I.</span><b>Icysell Windows</b><small>CONTROL CENTER</small><div><i /><i /><i /></div></div>
        <div className="icysell-body">
          <aside><span>OVERVIEW</span><i>▦　Главная</i><i>◈　Компоненты</i><i>▧　Программы</i><i>⌘　Система</i><i>◷　Журнал</i></aside>
          <section><small>СИСТЕМА / ОБЗОР</small><h4>Всё под контролем.</h4><div className="icysell-metrics"><div><span>Состояние</span><b><i /> Система готова</b></div><div><span>Инструменты</span><b>01 — 12</b></div></div><div className="icysell-lines"><i /><i /><i /></div></section>
        </div>
      </div>
      <span className="artwork-corner">DESKTOP / PRODUCT STUDY</span>
    </div>
  );
}

function SectionHeader({ eyebrow, title, text, action }) {
  return (
    <Reveal className="section-heading">
      <div className="section-heading-copy">
        <div className="section-kicker">{eyebrow}</div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {action && <div className="section-heading-action">{action}</div>}
    </Reveal>
  );
}

function ProjectCard({ project, theme, index }) {
  return (
    <Reveal delay={'reveal-delay-' + (index % 3)}>
      <SpotlightCard
        className={'project-card project-card--' + project.id}
        theme={theme}
        spotlightColor="#7D4BFF"
        intensity={0.13}
        spotlightSize={330}
        borderGlow={0.36}
        softness={0.9}
        flare
      >
        <a className="project-card-link" href={route(project.path)}>
          <ProjectArtwork id={project.id} />
          <div className="project-card-info">
            <div className="project-card-top"><span>{project.number} / 03</span><span>{project.label}</span></div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-card-bottom">
              <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <span className="project-card-arrow"><Arrow diagonal /></span>
            </div>
          </div>
        </a>
      </SpotlightCard>
    </Reveal>
  );
}

function ProjectsGrid({ theme }) {
  return (
    <div className="showcase-grid">
      {projects.map((project, index) => <ProjectCard key={project.id} project={project} theme={theme} index={index} />)}
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual">
      <div className="hero-visual-glow" />
      <div className="hero-art-topline"><span>SELECTED WORK / 2026</span><span>001 — 003</span></div>
      <div className="hero-art-main">
        <div className="hero-art-left">
          <span className="hero-art-index">BONG / 01</span>
          <div className="hero-art-logo">B<span>↗</span></div>
          <div className="hero-art-bottom"><b>DESIGN</b><i /><b>DEVELOPMENT</b><i /><b>DETAIL</b></div>
        </div>
        <div className="hero-art-right">
          <div className="hero-art-window">
            <div className="hero-art-window-top"><span /><span /><span /><b>WORKSPACE / 01</b></div>
            <div className="hero-art-window-body">
              <div className="hero-art-sidebar"><i /><i /><i /><i /><i /></div>
              <div className="hero-art-board"><span>BUILD SOMETHING USEFUL</span><strong>Ideas<br />into <em>products.</em></strong><div className="hero-art-chart"><i /><i /><i /><i /><i /><i /><i /></div></div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-art-foot"><span>INDEPENDENT DIGITAL STUDIO</span><span>GRAPHITE × VIOLET</span></div>
      <div className="hero-float hero-float--one"><span>10</span><small>WORLDS IN BONG RUNNER</small></div>
      <div className="hero-float hero-float--two"><span className="float-dot" /> <small>THOUGHTFUL BY DESIGN</small></div>
    </div>
  );
}

function HomePage({ theme }) {
  return (
    <>
      <section className="home-hero section-shell">
        <div className="home-hero-aurora"><Aurora colorStops={['#24006F', '#5405F2', '#9D73FF', '#5405F2']} amplitude={0.62} blend={0.76} speed={0.28} height={0.52} scale={1.1} glow={0.44} brightness={0.7} layers={2} direction="bottom" mouseInteraction intro /></div>
        <div className="home-hero-copy">
          <div className="hero-eyebrow"><span className="status-dot" /><BlurText text="INDEPENDENT DIGITAL STUDIO" animateBy="words" effect="blur" delay={55} stepDuration={0.32} direction="top" trigger="load" color="#BDA7FF" className="hero-eyebrow-text" /></div>
          <h1>Превращаю идеи<br />в <GradientText colors={['#BDA7FF', '#8754FF', '#5405F2']} animationSpeed={8}>цифровые продукты.</GradientText></h1>
          <p>BONG-prod — независимая цифровая студия. Разрабатываю Windows-приложения, веб-проекты и инструменты автоматизации. Здесь — реальные проекты, подход к работе и немного экспериментов.</p>
          <div className="home-hero-actions">
            <Magnet padding={70} magnetStrength={3} maxOffset={8}><a className="button button-primary" href={route('projects/')}>Смотреть портфолио <Arrow /></a></Magnet>
            <a className="button button-quiet" href={route('studio/')}>Знакомство со студией <Arrow diagonal /></a>
          </div>
          <div className="hero-caption"><span>DESIGN / DEVELOPMENT / AUTOMATION</span><span>INDEPENDENT BY NATURE</span></div>
        </div>
        <HeroVisual />
        <div className="home-hero-bottom"><span>01 / DIGITAL STUDIO</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="home-proof section-shell">
        <div className="proof-label"><span className="section-kicker">A FEW THINGS ALREADY BUILT</span><p>Не обещания — конкретные результаты и проекты.</p></div>
        <div className="proof-metrics">
          <div><b><CountUp from={0} to={3} duration={1.5} mode="roll" easing="easeOut" trigger="view" /></b><span>публичных кейса</span></div>
          <div><b><CountUp from={0} to={10} duration={1.8} mode="roll" easing="easeOut" trigger="view" /></b><span>игровых миров</span></div>
          <div><b><CountUp from={0} to={3} duration={1.35} mode="roll" easing="easeOut" trigger="view" /></b><span>направления работы</span></div>
        </div>
      </section>

      <section className="home-work section-shell section-pad">
        <SectionHeader
          eyebrow="SELECTED WORK / 01—03"
          title={<>Немного разного.<br /><GradientText colors={['#BDA7FF', '#5405F2']} animationSpeed={9}>Один подход.</GradientText></>}
          text="Каждая работа решает свою задачу — от системного приложения до интерактивного опыта в браузере."
          action={<a className="text-link" href={route('projects/')}>Всё портфолио <Arrow diagonal /></a>}
        />
        <ProjectsGrid theme={theme} />
      </section>

      <section className="home-interlude section-shell">
        <div className="interlude-art">
          <div className="interlude-art-orbit orbit-one" /><div className="interlude-art-orbit orbit-two" />
          <img src={route('game/cover.svg')} alt="BONG Runner — обложка игры" loading="lazy" />
          <span className="interlude-stamp">PLAY<br />/ 02</span>
        </div>
        <div className="interlude-copy">
          <span className="section-kicker">A SIDE PROJECT WITH A PULSE</span>
          <h2>Не только<br />серьёзные <GradientText colors={['#BDA7FF', '#5405F2']}>инструменты.</GradientText></h2>
          <p>BONG Runner — браузерная аркада, которую можно запустить в пару кликов. Десять миров, автопилот, ручное управление и собственная игровая атмосфера.</p>
          <div className="interlude-meta"><span>10 WORLDS</span><span>AUTOPILOT</span><span>CANVAS GAME</span></div>
          <div className="interlude-actions"><a className="button button-primary" href={route('game/')}>Запустить игру <Arrow diagonal /></a><a className="text-link" href={route('projects/bong-runner/')}>История проекта <Arrow /></a></div>
        </div>
      </section>

      <section className="home-philosophy">
        <div className="section-shell philosophy-grid">
          <div className="philosophy-lead"><span className="section-kicker">HOW I THINK ABOUT DIGITAL PRODUCTS</span><h2>Сначала смысл.<br /><GradientText colors={['#BDA7FF', '#5405F2']}>Потом форма.</GradientText></h2><p>Хороший продукт не должен заставлять человека разбираться в том, как он устроен внутри. Он должен помогать ему сделать то, зачем он пришёл.</p><a className="text-link" href={route('studio/')}>Больше об авторском подходе <Arrow diagonal /></a></div>
          <div className="philosophy-list">
            <div><span>01</span><div><b>Ясность важнее сложности</b><p>У каждого экрана и элемента должна быть понятная задача.</p></div><i>↗</i></div>
            <div><span>02</span><div><b>Детали создают качество</b><p>Ритм, отступы, состояния и обратная связь — не мелочи.</p></div><i>✳</i></div>
            <div><span>03</span><div><b>Технологии служат продукту</b><p>Выбор инструмента начинается с требований, а не трендов.</p></div><i>⌘</i></div>
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
}

function ProjectsPage({ theme }) {
  return (
    <>
      <PageIntro
        eyebrow="PORTFOLIO"
        index="01"
        className="portfolio-intro"
        title={<>Работы, которые<br /><GradientText colors={['#BDA7FF', '#5405F2']}>говорят сами за себя.</GradientText></>}
        text="Здесь собраны конкретные проекты, а не абстрактный список навыков. Открой кейс, чтобы посмотреть на задачу, ход работы, технологии и результат."
      />
      <section className="portfolio-index section-shell">
        <div className="portfolio-index-top"><span>SELECTED PROJECTS</span><span>03 CASES / 2026</span><span>DESKTOP · WEB · GAME</span></div>
        <ProjectsGrid theme={theme} />
      </section>
      <section className="portfolio-note section-shell">
        <span className="section-kicker">A NOTE ABOUT THE WORK</span>
        <p>В портфолио представлены опубликованные проекты и сайт BONG-prod. Направления вроде CRM и Discord-интеграций вынесены в список компетенций и не выдаются за завершённые клиентские кейсы.</p>
      </section>
      <ContactBanner compact />
    </>
  );
}

function CasePage({ id }) {
  const item = cases[id];
  return (
    <>
      <section className="case-hero section-shell">
        <div className="page-breadcrumb"><a href={route('')}>BONG-prod</a><span>/</span><a href={route('projects/')}>Портфолио</a><span>/</span><span>{item.title}</span></div>
        <div className="case-hero-grid">
          <Reveal className="case-intro-copy">
            <span className="section-kicker">{item.eyebrow}</span>
            <h1>{item.title}</h1>
            <p>{item.lead}</p>
            <div className="tag-list case-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <div className="case-actions">
              {item.play && <a className="button button-primary" href={route('game/')}>Запустить игру <Arrow diagonal /></a>}
              {item.external && <a className="button button-primary" href={item.external} target="_blank" rel="noreferrer">Открыть репозиторий <Arrow diagonal /></a>}
              <a className="text-link" href={route('projects/')}>Все проекты <Arrow /></a>
            </div>
          </Reveal>
          <Reveal className="case-hero-art"><ProjectArtwork id={item.id} /><span className="case-art-caption">BONG-PROD / PROJECT ARCHIVE</span></Reveal>
        </div>
      </section>

      <section className="case-story section-shell">
        <div className="case-overview">
          <div><span className="section-kicker">THE OVERVIEW</span><h2>О проекте.</h2><p>{item.overview}</p></div>
          <div className="case-facts">
            <div><span>МОЯ РОЛЬ</span><b>{item.role}</b></div>
            <div><span>ТЕХНОЛОГИИ</span><b>{item.stack}</b></div>
            <div><span>НАПРАВЛЕНИЕ</span><b>{item.category}</b></div>
          </div>
        </div>
        <div className="case-chapters">
          <article><span>01 / THE CHALLENGE</span><h3>Задача.</h3><p>{item.challenge}</p></article>
          <article><span>02 / THE APPROACH</span><h3>Подход.</h3><p>{item.approach}</p></article>
        </div>
        <div className="case-points">
          <div><span className="section-kicker">03 / KEY DETAILS</span><h2>Из чего состоит<br />решение.</h2></div>
          <ul>{item.points.map((point, index) => <li key={point}><span>0{index + 1}</span><p>{point}</p></li>)}</ul>
        </div>
        <div className="case-note"><span>STATUS / NOTE</span><p>{item.note}</p></div>
      </section>
      <ContactBanner compact />
    </>
  );
}

function StudioPage({ theme }) {
  const principles = [
    ['01', 'Сначала понять', 'Ясная задача и понятный пользовательский сценарий важнее раннего выбора технологии.'],
    ['02', 'Уважать детали', 'Отступы, состояния, тексты, ошибки и адаптивность — часть продукта, а не финальный декор.'],
    ['03', 'Не усложнять', 'Интерфейс должен помогать, а техническая архитектура — поддерживать развитие, а не мешать ему.']
  ];
  return (
    <>
      <PageIntro eyebrow="THE STUDIO" index="02" title={<>Думать о продукте.<br /><GradientText colors={['#BDA7FF', '#5405F2']}>Не только о коде.</GradientText></>} text="BONG-prod — независимая цифровая студия на стыке разработки, интерфейсов и автоматизации. Здесь идея проходит путь от задачи до работающего решения." />
      <section className="studio-manifesto section-shell">
        <div className="manifesto-statement"><span className="section-kicker">A SIMPLE PRINCIPLE</span><h2>Хороший продукт<br />чувствуется <em>простым.</em></h2></div>
        <div className="manifesto-copy"><p>За простым опытом обычно стоит много продуманных решений. Что показать первым? Как объяснить сложное? Где убрать лишний шаг? Именно эти вопросы формируют подход к каждому проекту.</p><a className="text-link" href={route('projects/')}>Посмотреть работы <Arrow diagonal /></a></div>
      </section>
      <section className="studio-values section-shell">
        {principles.map(([n, title, text], index) => (
          <Reveal key={n} delay={'reveal-delay-' + index}>
            <SpotlightCard className="studio-value" theme={theme} spotlightColor="#7D4BFF" intensity={0.12} spotlightSize={280} borderGlow={0.3}>
              <span>{n}</span><div><h3>{title}</h3><p>{text}</p></div><i>{['✳', '↗', '⌘'][index]}</i>
            </SpotlightCard>
          </Reveal>
        ))}
      </section>
      <section className="studio-bottom section-shell"><div><span className="section-kicker">INDEPENDENT / INTENTIONAL / ITERATIVE</span><p>От небольшого инструмента до цифрового продукта — важнее всего, чтобы результат был понятен, полезен и хорошо собран.</p></div><a className="button button-primary" href={route('contact/')}>Обсудить идею <Arrow diagonal /></a></section>
    </>
  );
}

function ServicesPage({ theme }) {
  return (
    <>
      <PageIntro eyebrow="CAPABILITIES" index="03" title={<>Три направления.<br /><GradientText colors={['#BDA7FF', '#5405F2']}>Одна цель.</GradientText></>} text="Выбираю подход и технологии под конкретную задачу. Ниже — основные форматы продуктов и задач, над которыми работаю." />
      <section className="services-grid section-shell">
        {services.map((service, index) => (
          <Reveal key={service.number} delay={'reveal-delay-' + index}>
            <SpotlightCard className={'service-card service-card--' + service.number} theme={theme} spotlightColor="#8755FF" intensity={0.14} spotlightSize={280} borderGlow={0.35}>
              <div className="service-top"><span>{service.number} / 03</span><b>{['▧', '◩', '⌘'][index]}</b></div>
              <span className="service-subtitle">{service.subtitle}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <ul>{service.bullets.map(point => <li key={point}>{point}</li>)}</ul>
              <div className="service-stack">{service.stack}</div>
            </SpotlightCard>
          </Reveal>
        ))}
      </section>
      <section className="service-cta section-shell"><div><span className="section-kicker">START WITH THE PROBLEM</span><h2>Есть задача?<br /><GradientText colors={['#BDA7FF', '#5405F2']}>Найдём решение.</GradientText></h2><p>Расскажи, что хочешь улучшить или создать. Начнём с цели и ограничений — это поможет выбрать подходящий формат работы.</p></div><a className="button button-primary" href={route('contact/')}>Обсудить проект <Arrow diagonal /></a></section>
    </>
  );
}

function StackPage() {
  const groups = [
    ['01', 'WEB / FRONTEND', ['React', 'JavaScript', 'HTML', 'CSS', 'Vite']],
    ['02', 'DESKTOP / SYSTEM', ['Python', 'PySide6', 'PowerShell', 'Windows']],
    ['03', 'TOOLS / DELIVERY', ['Git', 'GitHub', 'GitHub Actions', 'Canvas API']]
  ];
  return (
    <>
      <PageIntro eyebrow="TECHNOLOGY STACK" index="04" title={<>Инструменты под<br /><GradientText colors={['#BDA7FF', '#5405F2']}>конкретную задачу.</GradientText></>} text="Технологии — это средство. Выбор зависит от продукта, среды, требований к поддержке и реального сценария использования." />
      <section className="stack-feature">
        <div className="section-shell stack-feature-copy"><span className="section-kicker">TOOLS OF THE TRADE</span><h2>Рабочий стек<br /><em>без культа технологий.</em></h2><p>Стараюсь выбирать понятные и поддерживаемые решения. Важнее не модное название инструмента, а то, насколько хорошо он подходит задаче.</p></div>
        <div className="stack-loop-wrap"><LogoLoop logos={technologies} speed={64} direction="left" logoHeight={30} gap={46} labels="inline" fadeOut fadeOutWidth={0.1} muted={0.18} scaleOnHover draggable={false} intro ariaLabel="Технологии BONG-prod" className="stack-logo-loop" /></div>
      </section>
      <section className="stack-groups section-shell">
        {groups.map(([n, title, items]) => <Reveal key={n}><div className="stack-group"><span>{n} / {title}</span><div>{items.map(item => <b key={item}>{item}</b>)}</div></div></Reveal>)}
      </section>
    </>
  );
}

function ProcessPage({ theme }) {
  return (
    <>
      <PageIntro eyebrow="WORKFLOW" index="05" title={<>От первой мысли<br /><GradientText colors={['#BDA7FF', '#5405F2']}>до работающего продукта.</GradientText></>} text="Процесс прозрачен: сначала определяем цель, затем проектируем, разрабатываем и проверяем результат. Каждый шаг приближает продукт к реальному использованию." />
      <section className="process-timeline section-shell">
        {processSteps.map((step, index) => (
          <Reveal key={step.number} delay={'reveal-delay-' + index}>
            <GlareHover className="process-step-wrap" width="100%" height="100%" background="var(--surface)" borderColor="var(--line)" borderRadius="18px" glareColor="#A78BFF" glareOpacity={0.2} glareSize={32} softness={0.8} transitionDuration={700}>
              <article className="process-step"><span className="process-step-number">{step.number}</span><div><h2>{step.title}</h2><p>{step.description}</p><small>{step.deliverable}</small></div><b>{['◉', '⌗', '⌘', '↗'][index]}</b></article>
            </GlareHover>
          </Reveal>
        ))}
      </section>
      <section className="process-promise section-shell"><span className="section-kicker">NO BLACK BOX</span><p>До начала реализации важно согласовать ожидаемый результат и основные этапы. Объём и сроки зависят от конкретной задачи — никаких выдуманных универсальных сроков.</p></section>
    </>
  );
}

function ContactBanner({ compact = false }) {
  return (
    <section className={'contact-banner section-shell' + (compact ? ' contact-banner--compact' : '')}>
      <div className="contact-banner-glow" />
      <Reveal className="contact-banner-content">
        <span className="section-kicker">{compact ? 'NEXT / START A CONVERSATION' : 'HAVE AN IDEA?'}</span>
        <h2>{compact ? <>Следующий проект<br /><GradientText colors={['#D0BEFF', '#8050FF', '#5405F2']}>может начаться здесь.</GradientText></> : <>Давай создадим<br /><GradientText colors={['#D0BEFF', '#8050FF', '#5405F2']}>что-то полезное.</GradientText></>}</h2>
        <p>Есть идея для приложения, сайта или инструмента автоматизации? Расскажи о задаче — начнём с сути.</p>
        <div className="contact-banner-actions"><Magnet padding={70} magnetStrength={3} maxOffset={8}><GlareHover width="auto" height="auto" borderRadius="999px" borderColor="rgba(255,255,255,.2)" glareColor="#fff" glareOpacity={0.35} glareSize={25} softness={0.7} className="contact-banner-glare"><a className="button button-primary button-large" href={route('contact/')}>Обсудить проект <Arrow diagonal /></a></GlareHover></Magnet><a className="text-link" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a></div>
      </Reveal>
      <div className="contact-banner-mark">B<span>—</span>P</div>
    </section>
  );
}

function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="CONTACT" index="06" title={<>Есть идея?<br /><GradientText colors={['#BDA7FF', '#5405F2']}>Начнём с разговора.</GradientText></>} text="Опиши задачу, продукт или проблему, которую хочешь решить. Можно приложить ссылки, материалы или скриншоты — так будет проще понять контекст." />
      <section className="contact-page section-shell">
        <Reveal className="contact-card-main"><span className="section-kicker">LET'S BUILD SOMETHING</span><h2>Открыт к интересным проектам и экспериментам.</h2><p>Начать можно с сообщения через GitHub. Расскажи, что нужно сделать и какой результат ты ожидаешь.</p><a className="button button-primary" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">Написать на GitHub <Arrow diagonal /></a></Reveal>
        <div className="contact-route-list">
          <a href="https://github.com/BONG-prod" target="_blank" rel="noreferrer"><span>01 / PROFILE</span><b>GitHub BONG-prod <Arrow diagonal /></b><small>Репозитории, проекты и обсуждение задач.</small></a>
          <a href={route('projects/')}><span>02 / WORK</span><b>Портфолио <Arrow diagonal /></b><small>Посмотреть опубликованные проекты и кейсы.</small></a>
          <a href={route('game/')}><span>03 / EXPERIMENT</span><b>BONG Runner <Arrow diagonal /></b><small>Попробовать интерактивный проект.</small></a>
        </div>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <section className="not-found section-shell">
      <span className="section-kicker">404 / NOT FOUND</span>
      <h1>Здесь пока<br /><GradientText colors={['#BDA7FF', '#5405F2']}>ничего нет.</GradientText></h1>
      <p>Возможно, адрес устарел или в нём допущена ошибка.</p>
      <a className="button button-primary" href={route('')}>На главную <Arrow /></a>
    </section>
  );
}

function getPathname() {
  const basePath = new URL(BASE, window.location.origin).pathname;
  const raw = window.location.pathname.startsWith(basePath)
    ? window.location.pathname.slice(basePath.length)
    : window.location.pathname.replace(/^\/+/, '');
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
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#F3F1F8' : '#121212');
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* Storage can be disabled. */ }
  }, [theme]);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  let page;
  if (pathname === '/') page = <HomePage theme={theme} />;
  else if (pathname === '/projects') page = <ProjectsPage theme={theme} />;
  else if (pathname === '/projects/icysell') page = <CasePage id="icysell" />;
  else if (pathname === '/projects/bong-runner') page = <CasePage id="runner" />;
  else if (pathname === '/projects/bong-prod') page = <CasePage id="website" />;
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
