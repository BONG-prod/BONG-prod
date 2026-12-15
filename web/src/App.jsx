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
const asset = (path) => BASE + 'assets/' + path;

const projects = [
  {
    id: 'icysell',
    number: '01',
    category: 'WINDOWS / DESKTOP',
    title: 'Icysell Windows',
    description: 'Системные инструменты для Windows в одном приложении: обслуживание, диагностика и управление настройками.',
    longDescription: 'Icysell — desktop-проект, который объединяет полезные системные инструменты в одном понятном интерфейсе. В центре внимания — удобство, контролируемые действия и аккуратная работа с настройками Windows.',
    image: asset('brand/logo.webp'),
    visual: 'visual-logo',
    tags: ['Python', 'PySide6', 'Windows'],
    href: 'https://github.com/BONG-prod/Icysell-Windows',
    action: 'Открыть репозиторий'
  },
  {
    id: 'runner',
    number: '02',
    category: 'GAME / WEB',
    title: 'BONG Runner',
    description: 'Браузерная аркада с десятью мирами, автопилотом и ручным управлением. Игровой проект, который живёт прямо на сайте.',
    longDescription: 'BONG Runner — самостоятельная браузерная игра. В ней есть десять игровых миров, ручное управление, автопилот, сбор предметов и сохранение лучшего результата на устройстве.',
    image: BASE + 'game/cover.svg',
    visual: 'visual-runner',
    tags: ['JavaScript', 'Canvas', 'Game'],
    href: BASE + 'game/',
    action: 'Запустить игру'
  },
  {
    id: 'interfaces',
    number: '03',
    category: 'WEB / INTERFACES',
    title: 'CRM & Web Interfaces',
    description: 'Веб-интерфейсы и панели управления с понятной структурой, логикой и вниманием к пользовательскому сценарию.',
    longDescription: 'Направление веб-разработки: интерфейсы, панели управления и адаптивные страницы. Главный приоритет — ясная иерархия, аккуратная визуальная система и удобные повседневные сценарии.',
    image: asset('portfolio/crmp.webp'),
    visual: 'visual-interface',
    tags: ['JavaScript', 'UI', 'Web']
  },
  {
    id: 'automation',
    number: '04',
    category: 'AUTOMATION / INTEGRATIONS',
    title: 'Discord Integrations',
    description: 'Интеграции и инструменты автоматизации для цифровых сообществ и игровых проектов.',
    longDescription: 'Набор интеграционных и автоматизационных задач: связать разные сервисы, убрать повторяющиеся действия и сделать работу цифровых сообществ удобнее.',
    image: asset('portfolio/discord.webp'),
    visual: 'visual-discord',
    tags: ['Discord', 'Automation', 'APIs']
  }
];

const capabilities = [
  {
    number: '01',
    title: 'Desktop development',
    description: 'Windows-приложения и системные инструменты, в которых сложные действия остаются понятными.',
    stack: 'PYTHON / PYSIDE6 / POWERSHELL'
  },
  {
    number: '02',
    title: 'Web experiences',
    description: 'Сайты и интерфейсы с сильной типографикой, продуманной структурой и отзывчивым поведением.',
    stack: 'REACT / JAVASCRIPT / CSS'
  },
  {
    number: '03',
    title: 'Automation',
    description: 'Скрипты, интеграции и рабочие процессы, которые экономят время и уменьшают рутину.',
    stack: 'PYTHON / APIS / GITHUB ACTIONS'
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
  { title: 'Windows', code: 'W', color: '#57A7F7' }
].map((item) => ({
  title: item.title,
  node: <span className="tech-glyph" style={{ '--tech-color': item.color }}>{item.code}</span>
}));

const processSteps = [
  ['01', 'Понять задачу', 'Разобраться в цели, ограничениях и том, что действительно нужно пользователю.'],
  ['02', 'Продумать решение', 'Собрать структуру, сценарии, визуальную систему и технический подход.'],
  ['03', 'Разработать', 'Реализовать продукт, связать интерфейс с логикой и проверить основные сценарии.'],
  ['04', 'Довести до результата', 'Исправить шероховатости, оптимизировать и подготовить проект к использованию.']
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

function Header({ theme, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="BONG-prod — главная">
          <span className="brand-mark"><img src={asset('brand/logo.webp')} alt="" /></span>
          <span className="brand-copy">
            <strong>BONG<span>-prod</span></strong>
            <small>INDEPENDENT DIGITAL STUDIO</small>
          </span>
        </a>

        <nav className={'main-nav' + (menuOpen ? ' is-open' : '')} aria-label="Главная навигация">
          <a href="#projects" onClick={closeMenu}>Проекты</a>
          <a href="#studio" onClick={closeMenu}>Студия</a>
          <a href="#stack" onClick={closeMenu}>Технологии</a>
          <a href="#process" onClick={closeMenu}>Процесс</a>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={onThemeToggle}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            {theme === 'dark' ? '☼' : '☾'}
          </button>
          <a className="nav-cta" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">
            <span>GitHub</span><Arrow diagonal />
          </a>
          <button
            className={'menu-toggle' + (menuOpen ? ' is-open' : '')}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
          >
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-atmosphere" aria-hidden="true">
        <Aurora
          colorStops={['#26006E', '#5405F2', '#A983FF', '#5405F2']}
          amplitude={0.8}
          blend={0.68}
          speed={0.38}
          height={0.46}
          scale={1.15}
          glow={0.5}
          brightness={0.78}
          layers={2}
          direction="bottom"
          mouseInteraction
          intro
        />
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="status-dot" />
            <BlurText
              text="INDEPENDENT DIGITAL STUDIO"
              animateBy="words"
              effect="blur"
              delay={70}
              stepDuration={0.35}
              direction="top"
              trigger="load"
              color="#B59AFF"
              className="hero-kicker-text"
            />
          </div>

          <h1 className="hero-title">
            Создаю цифровые
            <span className="hero-title-accent">
              <GradientText
                colors={['#B79BFF', '#7D42FF', '#5405F2', '#B79BFF']}
                animationSpeed={7}
                variant="flow"
                scale={2.5}
                glow={0.18}
              >
                продукты.
              </GradientText>
            </span>
          </h1>

          <p className="hero-description">
            Превращаю идеи в работающие Windows-приложения, веб-проекты и инструменты автоматизации.
            Внимание к деталям — на каждом этапе.
          </p>

          <div className="hero-actions">
            <Magnet padding={65} magnetStrength={3} maxOffset={9}>
              <a className="button button-primary" href="#projects">
                Смотреть проекты <Arrow />
              </a>
            </Magnet>
            <Magnet padding={65} magnetStrength={3} maxOffset={8}>
              <a className="button button-secondary" href="#studio">
                О студии <Arrow diagonal />
              </a>
            </Magnet>
          </div>

          <div className="hero-meta">
            <span>DESIGN</span><i />
            <span>DEVELOPMENT</span><i />
            <span>AUTOMATION</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-orbit orbit-a" aria-hidden="true" />
          <div className="hero-visual-orbit orbit-b" aria-hidden="true" />
          <div className="hero-visual-glow" aria-hidden="true" />
          <TiltedCard
            className="hero-tilted-card"
            imageSrc={asset('portfolio/crmp.webp')}
            altText="Визуальное превью цифрового интерфейса"
            captionText="BONG-prod / Digital studio"
            containerWidth="100%"
            containerHeight="420px"
            imageWidth="100%"
            imageHeight="100%"
            rotateAmplitude={7}
            scaleOnHover={1.025}
            showTooltip={false}
            glare={0.35}
            glareColor="#BCA5FF"
            shadow={0.55}
            parallax={0.45}
            gyroscope={false}
            trackWindow={false}
            intro
          >
            <div className="tilted-card-overlay">
              <span className="tilted-card-label">CREATIVE / ENGINEERING</span>
              <div className="tilted-card-wordmark">BONG<span>-prod</span></div>
              <div className="tilted-card-bottom">
                <span>IDEAS INTO PRODUCTS</span>
                <span className="tilted-card-index">001 — 026</span>
              </div>
            </div>
          </TiltedCard>
          <div className="floating-note note-top">
            <span className="note-symbol">✳</span>
            <span><strong>Thoughtful design</strong><small>DETAIL MATTERS</small></span>
          </div>
          <div className="floating-note note-bottom">
            <span className="note-symbol note-symbol-violet">⌘</span>
            <span><strong>Built to work</strong><small>NOT JUST TO LOOK GOOD</small></span>
          </div>
          <span className="hero-visual-caption">01 / DIGITAL STUDIO</span>
        </div>
      </div>

      <div className="hero-bottom">
        <a href="#projects" className="scroll-cue"><span className="scroll-cue-line" /> SCROLL TO EXPLORE</a>
        <span className="hero-coordinate">55° / 37° — BONG-PROD</span>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text, action }) {
  return (
    <Reveal className="section-heading">
      <div className="section-heading-main">
        <div className="section-kicker">{eyebrow}</div>
        <h2>{title}</h2>
        {text && <p className="section-lead">{text}</p>}
      </div>
      {action && <div className="section-heading-action">{action}</div>}
    </Reveal>
  );
}

function ProjectCard({ project, theme, onOpen }) {
  return (
    <SpotlightCard
      className={'project-card ' + project.visual}
      theme={theme}
      spotlightColor="#8E64FF"
      intensity={0.17}
      spotlightSize={290}
      borderGlow={0.55}
      softness={0.82}
      flare
    >
      <button className="project-card-trigger" type="button" onClick={() => onOpen(project)} aria-label={'Подробнее о проекте ' + project.title}>
        <div className="project-visual">
          <img src={project.image} alt="" loading="lazy" />
          <span className="project-number">{project.number} / 04</span>
          <span className="project-open"><Arrow diagonal /></span>
          <div className="project-visual-shade" />
          {project.id === 'icysell' && <span className="project-visual-monogram">I.</span>}
          {project.id === 'runner' && <span className="project-visual-monogram runner-monogram">BR</span>}
        </div>
        <div className="project-info">
          <span className="project-category">{project.category}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="project-bottom">
            <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <span className="project-link-label">Подробнее <Arrow diagonal /></span>
          </div>
        </div>
      </button>
    </SpotlightCard>
  );
}

function Projects({ theme, onOpen }) {
  return (
    <section className="projects-section section-shell section-pad" id="projects">
      <SectionHeading
        eyebrow="SELECTED WORK / 01—04"
        title={<>Избранные <GradientText colors={['#B79BFF', '#5405F2']} animationSpeed={8}>проекты.</GradientText></>}
        text="Разные задачи. Один подход — делать полезные продукты и доводить каждую деталь до ума."
        action={<a className="text-link" href="https://github.com/BONG-prod?tab=repositories" target="_blank" rel="noreferrer">Все репозитории <Arrow diagonal /></a>}
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={'reveal-delay-' + index}>
            <ProjectCard project={project} theme={theme} onOpen={onOpen} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Studio({ theme }) {
  return (
    <section className="studio-section section-pad" id="studio">
      <div className="section-shell studio-layout">
        <Reveal className="studio-statement">
          <div className="section-kicker">A LITTLE ABOUT THE STUDIO</div>
          <h2>Сначала смысл.<br /><GradientText colors={['#B79BFF', '#5405F2']} animationSpeed={9}>Потом код.</GradientText></h2>
          <p>
            BONG-prod — независимая цифровая студия. Здесь соединяются разработка, интерфейсы и автоматизация.
            В центре каждого проекта — понятная задача, удобный пользовательский опыт и работающий результат.
          </p>
          <a className="text-link" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">Посмотреть GitHub <Arrow diagonal /></a>
        </Reveal>

        <div className="studio-facts">
          <Reveal>
            <SpotlightCard className="studio-fact-card" theme={theme} spotlightColor="#7E4AFF" intensity={0.12} spotlightSize={260} borderGlow={0.35}>
              <div className="studio-fact-number">01</div>
              <div className="studio-fact-body">
                <h3>Не усложнять без причины</h3>
                <p>Понятный интерфейс и простая логика важнее эффектов ради эффектов.</p>
              </div>
              <span className="studio-fact-mark">✳</span>
            </SpotlightCard>
          </Reveal>
          <Reveal delay="reveal-delay-1">
            <SpotlightCard className="studio-fact-card" theme={theme} spotlightColor="#7E4AFF" intensity={0.12} spotlightSize={260} borderGlow={0.35}>
              <div className="studio-fact-number">02</div>
              <div className="studio-fact-body">
                <h3>Внимание к деталям</h3>
                <p>Мелочи формируют ощущение качества: ритм, отступы, состояния и обратная связь.</p>
              </div>
              <span className="studio-fact-mark">↗</span>
            </SpotlightCard>
          </Reveal>
          <Reveal delay="reveal-delay-2">
            <SpotlightCard className="studio-fact-card" theme={theme} spotlightColor="#7E4AFF" intensity={0.12} spotlightSize={260} borderGlow={0.35}>
              <div className="studio-fact-number">03</div>
              <div className="studio-fact-body">
                <h3>Результат важнее шума</h3>
                <p>Технологии выбираются под задачу, а не ради модного списка в портфолио.</p>
              </div>
              <span className="studio-fact-mark">⌘</span>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Capabilities({ theme }) {
  return (
    <section className="capabilities-section section-shell section-pad" id="capabilities">
      <SectionHeading
        eyebrow="WHAT I BUILD"
        title="Направления работы."
        text="От системных инструментов до веб-интерфейсов и автоматизации."
      />
      <div className="capabilities-grid">
        {capabilities.map((item, index) => (
          <Reveal key={item.number} delay={'reveal-delay-' + index}>
            <SpotlightCard
              className="capability-card"
              theme={theme}
              spotlightColor="#8B5CFF"
              intensity={0.14}
              spotlightSize={250}
              borderGlow={0.42}
            >
              <div className="capability-top"><span>{item.number} / 03</span><span className="capability-symbol">{['▧', '↗', '⌘'][index]}</span></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="capability-stack">{item.stack}</div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats-section">
      <div className="section-shell stats-grid">
        <Reveal className="stat-item">
          <div className="stat-value"><CountUp from={0} to={10} duration={1.8} mode="roll" easing="easeOut" trigger="view" /> <span>миров</span></div>
          <p>BONG Runner</p>
        </Reveal>
        <Reveal delay="reveal-delay-1" className="stat-item">
          <div className="stat-value"><CountUp from={0} to={4} duration={1.5} mode="roll" easing="easeOut" trigger="view" /> <span>кейса</span></div>
          <p>В избранных проектах</p>
        </Reveal>
        <Reveal delay="reveal-delay-2" className="stat-item">
          <div className="stat-value"><CountUp from={0} to={3} duration={1.3} mode="roll" easing="easeOut" trigger="view" /> <span>направления</span></div>
          <p>Desktop / Web / Automation</p>
        </Reveal>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section className="stack-section section-pad" id="stack">
      <div className="section-shell">
        <Reveal>
          <div className="section-kicker">TOOLS OF THE TRADE</div>
          <div className="stack-heading">
            <h2>Инструменты для <GradientText colors={['#B79BFF', '#5405F2']} animationSpeed={9}>реальных задач.</GradientText></h2>
            <p>Технологический стек подбирается под продукт, его пользователей и сценарии использования.</p>
          </div>
        </Reveal>
      </div>
      <div className="stack-loop-wrap">
        <LogoLoop
          logos={technologies}
          speed={72}
          direction="left"
          logoHeight={32}
          gap={54}
          labels="inline"
          fadeOut
          fadeOutWidth={0.09}
          muted={0.25}
          scaleOnHover
          draggable={false}
          intro
          ariaLabel="Технологии BONG-prod"
          className="stack-logo-loop"
        />
      </div>
    </section>
  );
}

function Process({ theme }) {
  return (
    <section className="process-section section-shell section-pad" id="process">
      <SectionHeading
        eyebrow="HOW IT COMES TO LIFE"
        title="От идеи к результату."
        text="Каждый проект проходит понятный путь — без лишней магии и непредсказуемых шагов."
      />
      <div className="process-grid">
        {processSteps.map(([number, title, description], index) => (
          <Reveal key={number} delay={'reveal-delay-' + index}>
            <GlareHover
              className="process-card-glare"
              width="100%"
              height="100%"
              background="var(--surface)"
              borderColor="var(--line)"
              borderRadius="18px"
              glareColor="#A78BFA"
              glareOpacity={0.28}
              glareSize={42}
              softness={0.75}
              transitionDuration={700}
            >
              <div className="process-card">
                <span className="process-number">{number}</span>
                <span className="process-marker">{['◉', '⌗', '⌘', '↗'][index]}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </GlareHover>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section section-shell" id="contact">
      <div className="contact-orb" aria-hidden="true" />
      <Reveal className="contact-content">
        <div className="section-kicker">HAVE AN IDEA?</div>
        <h2>Есть идея?<br /><GradientText colors={['#D0BEFF', '#8B5CFF', '#5405F2']} animationSpeed={8}>Давай воплотим.</GradientText></h2>
        <p>Открыт к интересным идеям, экспериментам и новым цифровым проектам.</p>
        <div className="contact-actions">
          <Magnet padding={75} magnetStrength={3} maxOffset={10}>
            <GlareHover
              width="auto"
              height="auto"
              borderRadius="999px"
              borderColor="rgba(255,255,255,.18)"
              glareColor="#FFFFFF"
              glareOpacity={0.5}
              glareSize={28}
              softness={0.65}
              className="contact-glare"
            >
              <a className="button button-primary button-large" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">
                Связаться через GitHub <Arrow diagonal />
              </a>
            </GlareHover>
          </Magnet>
        </div>
        <span className="contact-footnote">GOOD IDEAS DESERVE GOOD EXECUTION.</span>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <a className="brand" href="#home">
          <span className="brand-mark"><img src={asset('brand/logo.webp')} alt="" /></span>
          <span className="brand-copy"><strong>BONG<span>-prod</span></strong><small>INDEPENDENT DIGITAL STUDIO</small></span>
        </a>
        <p>Цифровые продукты с вниманием к смыслу и деталям.</p>
        <div className="footer-links">
          <a href="#projects">Проекты</a>
          <a href="#studio">Студия</a>
          <a href="#stack">Технологии</a>
          <a href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <span>© {new Date().getFullYear()} BONG-prod</span>
        <span>BUILT WITH CURIOSITY <b>✦</b></span>
        <a href="#home">НАВЕРХ ↑</a>
      </div>
    </footer>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [project, onClose]);

  if (!project) return null;
  const external = project.href?.startsWith('http');

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть окно">×</button>
        <div className={'modal-visual ' + project.visual}>
          <img src={project.image} alt="" />
          <span className="modal-project-number">{project.number} / 04</span>
        </div>
        <div className="modal-content">
          <span className="project-category">{project.category}</span>
          <h2 id="project-modal-title">{project.title}</h2>
          <p>{project.longDescription}</p>
          <div className="tag-list modal-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="modal-actions">
            {project.href
              ? <a className="button button-primary" href={project.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{project.action} <Arrow diagonal /></a>
              : <a className="button button-secondary" href="https://github.com/BONG-prod" target="_blank" rel="noreferrer">Другие проекты <Arrow diagonal /></a>}
            <button className="modal-back-link" type="button" onClick={onClose}>Назад к проектам</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('bong-prod-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#F4F2FA' : '#121212');
    try { localStorage.setItem('bong-prod-theme', theme); } catch { /* Storage can be disabled. */ }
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
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержимому</a>
      <Header theme={theme} onThemeToggle={() => setTheme((value) => value === 'dark' ? 'light' : 'dark')} />
      <main id="main">
        <Hero />
        <Projects theme={theme} onOpen={setSelectedProject} />
        <Stats />
        <Studio theme={theme} />
        <Capabilities theme={theme} />
        <Stack />
        <Process theme={theme} />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
