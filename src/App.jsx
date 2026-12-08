import { useEffect, useRef, useState } from 'react';
import './App.css';
import avatar from './assets/rohit-avatar.png';
import profilePhoto from './assets/profile-photo.png';
import project1 from './assets/Project1.jpg';
import project2 from './assets/Project2.jpg';
import project3 from './assets/project3.png';
import project4 from './assets/Project4.png';
import project5 from './assets/Project_5.png';

const projects = [
  { name: 'Snakkr', category: 'AI learning platform', description: 'A lesson-to-quiz platform that uses AI to turn learning material into engaging quizzes and keeps track of progress.', tags: ['React', 'Gemini API', 'JavaScript'], image: project1, url: 'https://snakkr.netlify.app/' },
  { name: 'CodeUrja', category: 'Secure file sharing', description: 'A peer-to-peer file sharing platform with real-time transfer and JWT authentication.', tags: ['React', 'Node.js', 'Express', 'JWT'], image: project2, url: 'https://codeurjaproject.netlify.app/' },
  { name: 'Quick Blog', category: 'AI content platform', description: 'A full-stack blogging platform with role-based access and AI-assisted content generation.', tags: ['MERN', 'Gemini API', 'MongoDB'], image: project3, url: 'https://quick-blog-omega-three.vercel.app/' },
  { name: 'ChatApp', category: 'Real-time messaging', description: 'A full-stack messaging experience with real-time conversations, authentication and a responsive interface.', tags: ['React', 'Socket.io', 'MongoDB'], image: project4, url: 'https://chatapp-vert-pi.vercel.app/' },
  { name: 'Spacey Science', category: 'Interactive learning', description: 'A space-science learning app for kids, with interactive experiences and AI-powered explanations.', tags: ['React', 'TypeScript', 'Gemini API'], image: project5, url: 'https://spacey-science.vercel.app/' },
];
const skills = ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'Gemini AI', 'Socket.io'];
const introText = 'A good idea deserves a thoughtful digital experience. I build the details that bring it to life.';
const services = [
  ['Full-stack development', 'Complete web applications, from responsive interfaces to APIs and databases.'],
  ['Frontend development', 'Fast, accessible interfaces built with React and modern CSS.'],
  ['AI integrations', 'Useful AI-powered features using tools such as the Gemini API.'],
  ['Real-time applications', 'Interactive messaging and live experiences using Socket.io.'],
  ['Problem solving', 'A strong foundation in data structures, algorithms and practical debugging.'],
];
const questions = [
  ['What kind of work do you do?', 'I build full-stack web applications, responsive frontends and AI-powered product features.'],
  ['What technologies do you use?', 'My main stack includes React, Node.js, Express and MongoDB, along with TypeScript, Socket.io and the Gemini API.'],
  ['Are you open to opportunities?', 'Yes. I am open to internships, full-time opportunities and collaborations.'],
  ['How can I get in touch?', 'Send me an email with a little about your idea or opportunity. You can also find me on LinkedIn and GitHub.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > window.innerHeight * 0.7);
  const [sectionTransition, setSectionTransition] = useState('idle');
  const avatarRef = useRef(null);
  const cursorRef = useRef(null);
  const footerWordmarkRef = useRef(null);
  useEffect(() => {
    let coverTimer = 0;
    let exitTimer = 0;
    let transitioning = false;
    const onAnchorClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link || link.classList.contains('skip-link') || link.target || link.hasAttribute('download')) return;
      const hash = link.getAttribute('href');
      const target = hash && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
      if (!target) return;
      event.preventDefault();
      if (transitioning) return;
      transitioning = true;
      setSectionTransition('cover');
      coverTimer = window.setTimeout(() => {
        if (window.location.hash !== hash) window.history.pushState(null, '', hash);
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
        setSectionTransition('exit');
        exitTimer = window.setTimeout(() => { setSectionTransition('idle'); transitioning = false; }, 240);
      }, 220);
    };
    document.addEventListener('click', onAnchorClick);
    return () => { document.removeEventListener('click', onAnchorClick); window.clearTimeout(coverTimer); window.clearTimeout(exitTimer); };
  }, []);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const selectors = [
      '.intro h2', '.skill-pills', '.intro-columns > div', '.section-heading h2', '.section-heading p',
      '.project-copy > div', '.project-image', '.service-row', '.process-grid article',
      '.about-image', '.about > div:last-child', '.resume-download', '.resume-details > div',
      '.faq-list details', '.faq-contact-card', '.contact > div', '.contact > img', '.footer-final__hello', '.footer-final__links > div', '.footer-final__bottom',
    ];
    const elements = Array.from(document.querySelectorAll(selectors.join(',')));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('scroll-reveal--pending');
          entry.target.classList.add('scroll-reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -5% 0px' });
    const belowViewport = elements.map(element => element.getBoundingClientRect().top > window.innerHeight);
    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      if (belowViewport[index]) element.classList.add('scroll-reveal--pending');
      const siblings = Array.from(element.parentElement.children);
      element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element), 3) * 70}ms`);
      observer.observe(element);
    });
    return () => { observer.disconnect(); elements.forEach((element) => { element.classList.remove('scroll-reveal', 'scroll-reveal--pending', 'scroll-reveal--visible'); element.style.removeProperty('--reveal-delay'); }); };
  }, []);
  useEffect(() => {
    let scrollFrame = 0;
    let avatarFrame = 0;
    let lastScrolled = window.scrollY > window.innerHeight * 0.7;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        const next = window.scrollY > window.innerHeight * 0.7;
        if (next !== lastScrolled) { lastScrolled = next; setScrolled(next); }
        scrollFrame = 0;
      });
    };
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    const onMove = (event) => {
      if (!avatarRef.current || event.pointerType === 'touch' || reducedMotion.matches || window.scrollY > window.innerHeight || avatarFrame) return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      avatarFrame = window.requestAnimationFrame(() => {
        if (avatarRef.current) {
          avatarRef.current.style.setProperty('--avatar-x', `${x * 25}px`);
          avatarRef.current.style.setProperty('--avatar-y', `${y * 16}px`);
          avatarRef.current.style.setProperty('--avatar-rotate', `${x * 4}deg`);
        }
        avatarFrame = 0;
      });
    };
    const reset = () => { if (avatarRef.current) { avatarRef.current.style.setProperty('--avatar-x', '0px'); avatarRef.current.style.setProperty('--avatar-y', '0px'); avatarRef.current.style.setProperty('--avatar-rotate', '0deg'); } };
    window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('keydown', onKey); window.addEventListener('pointermove', onMove, { passive: true }); window.addEventListener('blur', reset);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); window.removeEventListener('pointermove', onMove); window.removeEventListener('blur', reset); window.cancelAnimationFrame(scrollFrame); window.cancelAnimationFrame(avatarFrame); };
  }, []);
  useEffect(() => {
    const wordmark = footerWordmarkRef.current;
    if (!wordmark || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    wordmark.classList.add('footer-final__wordmark--ready');
    const observer = new IntersectionObserver(([entry]) => {
      wordmark.classList.toggle('footer-final__wordmark--visible', entry.isIntersecting);
    }, { threshold: 0.1 });
    observer.observe(wordmark);
    return () => { observer.disconnect(); wordmark.classList.remove('footer-final__wordmark--ready', 'footer-final__wordmark--visible'); };
  }, []);
  useEffect(() => {
    const cursor = cursorRef.current;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hide = () => {
      document.documentElement.classList.remove('custom-cursor-active');
      if (cursor) cursor.dataset.visible = 'false';
    };
    let cursorFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const move = (event) => {
      if (!cursor || event.pointerType === 'touch' || !finePointer.matches || reducedMotion.matches) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      cursor.dataset.visible = 'true';
      cursor.dataset.interactive = String(Boolean(event.target instanceof Element && event.target.closest('a, button, summary')));
      document.documentElement.classList.add('custom-cursor-active');
      if (!cursorFrame) cursorFrame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        cursorFrame = 0;
      });
    };
    const leave = (event) => { if (!event.relatedTarget) hide(); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', leave);
    window.addEventListener('blur', hide);
    finePointer.addEventListener('change', hide);
    reducedMotion.addEventListener('change', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', leave);
      window.removeEventListener('blur', hide);
      finePointer.removeEventListener('change', hide);
      reducedMotion.removeEventListener('change', hide);
      window.cancelAnimationFrame(cursorFrame);
      hide();
    };
  }, []);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const mobile = window.matchMedia('(max-width: 900px)');
    const previousOverflow = document.body.style.overflow;
    const updateOverflow = () => { document.body.style.overflow = mobile.matches ? 'hidden' : previousOverflow; };
    updateOverflow();
    mobile.addEventListener('change', updateOverflow);
    return () => { mobile.removeEventListener('change', updateOverflow); document.body.style.overflow = previousOverflow; };
  }, [menuOpen]);
  const closeMenu = () => setMenuOpen(false);
  const animateFooterLetters = (event) => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const letters = event.currentTarget.querySelectorAll('span');
    const radius = Math.max(event.currentTarget.clientWidth * 0.32, 120);
    const weights = Array.from(letters, (letter) => {
      const box = letter.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (box.left + box.width / 2));
      const influence = Math.max(0, 1 - distance / radius);
      return (300 + 600 * influence * influence).toFixed(0);
    });
    letters.forEach((letter, index) => letter.style.setProperty('--letter-weight', weights[index]));
  };
  const resetFooterLetters = (event) => {
    event.currentTarget.querySelectorAll('span').forEach(letter => letter.style.removeProperty('--letter-weight'));
  };
  return <>
    <div className={`section-transition section-transition--${sectionTransition}`} aria-hidden="true" />
    <div ref={cursorRef} className="cursor-dot" aria-hidden="true" data-visible="false" />
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${menuOpen ? 'header--menu-open' : ''}`}>
      <a className="brand" href="#top" onClick={closeMenu}><img src={profilePhoto} alt="" /><span>Rohit</span></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}><span className="menu-icon" aria-hidden="true"><span /><span /><span /></span></button>
      <nav id="navigation" className={menuOpen ? 'navigation navigation--open' : 'navigation'} aria-label="Main navigation">
        <div className="navigation-links"><a href="#work" onClick={closeMenu}>Work <sup>{projects.length}</sup></a><a href="#services" onClick={closeMenu}>Services <sup>{services.length}</sup></a><a href="#about" onClick={closeMenu}>About</a><a href="#contact" onClick={closeMenu}>Contact</a></div>
        <div className="navigation-footer"><a className="navigation-cta" href="#contact" onClick={closeMenu}>Start a project <span aria-hidden="true">↗</span></a><div className="navigation-info"><div><span>Where</span><p>Bangalore, India</p></div><div><span>Say hello</span><a href="mailto:rohitkumarsingh1168@gmail.com" onClick={closeMenu}>rohitkumarsingh1168@gmail.com</a></div></div><p className="navigation-availability"><span aria-hidden="true" /> Available for internships &amp; collaborations</p></div>
      </nav>
    </header>
    <main id="main">
      <section id="top" className="hero">
        <div className="hero-art"><h1>ROHIT</h1><div className="avatar" ref={avatarRef}><img src={avatar} alt="Illustrated portrait of Rohit Kumar" /></div><div className="hero-actions"><p>— &nbsp; FULL-STACK DEVELOPER &amp; AI BUILDER</p><div><a className="button button--light" href="#work">View my work <span>↗</span></a><a className="hero-contact" href="#contact">Get in touch</a></div><p className="hero-location">Based in Bangalore, India<br />Building for the web, everywhere.</p></div></div>
        <aside className="hero-panel"><div className="panel-spacer" /><h2>Hi, I'm <em>Rohit.</em> I build <em>fast, modern</em> web experiences for people and ideas.</h2><div className="panel-bottom"><span className="eyebrow">RÉSUMÉ</span><div className="resume-mini"><strong>Rohit Kumar</strong><p>Full-stack developer · Bangalore, India</p><a href="/Rohit_Kumar.pdf" target="_blank" rel="noreferrer">View résumé <span>↗</span></a></div><a className="pdf-link" href="/Rohit_Kumar.pdf" target="_blank" rel="noreferrer">VIEW PDF</a><div className="availability"><span>● AVAILABLE FOR WORK</span><p>Internships · Collaborations</p></div></div></aside>
      </section>

      <section className="intro section-wrap"><h2 className="intro-title" aria-label={introText}>{introText.split(' ').map((word, index) => <span className="intro-word-mask" aria-hidden="true" key={index}><span className="intro-word" style={{'--word-index': index}}>{word}</span>{' '}</span>)}</h2><div className="skill-pills">{skills.map(skill => <span key={skill}>{skill}</span>)}</div><div className="intro-columns"><div><h3>What I do</h3><p>I build responsive websites and full-stack applications with modern tools, from the first interface to the final API.</p></div><div><h3>Who it's for</h3><p>Teams, founders and collaborators looking to turn an idea into a practical, polished product.</p></div><div><h3>What you get</h3><p>Thoughtful interfaces, maintainable code and web experiences that work across screens. <a href="#about">About me</a></p></div></div></section>

      <section id="work" className="work section-wrap"><div className="section-heading"><h2>Selected work <sup>({projects.length})</sup></h2><p>A selection of projects, each built to solve a different problem.<br /><a href="https://github.com/rohitkr0111" target="_blank" rel="noreferrer">More on GitHub</a></p></div><div className="project-stack">{projects.map((project, index) => <article className={`project-card project-card--${index % 2 ? 'dark' : 'light'}`} key={project.name} style={{'--card-index': index}}><div className="project-copy"><div className="project-meta"><span>0{index + 1} / 0{projects.length}</span><span>{project.category}</span></div><div><h3>{project.name}</h3><p className="project-category">{project.category}</p><p className="project-description">{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></div><a className="project-image" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}><img src={project.image} alt={`${project.name} project preview`} loading="lazy" /></a></article>)}</div></section>

      <section id="services" className="services section-wrap"><div className="section-heading"><h2>Five things<br />I do well.</h2><p>From the first idea to the details that make a product work.</p></div><div className="service-list">{services.map(([title, description], i) => <div className="service-row" key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{description}</p></div>)}</div></section>

      <section className="process section-wrap"><div className="section-heading"><h2>From idea<br />to launch.</h2><p>A simple approach to building useful products.</p></div><div className="process-grid">{[['Discover','Understand the problem, the people and the goal.'],['Plan','Map the experience and choose the right tools.'],['Build','Bring the interface and the underlying system together.'],['Refine','Test, improve and prepare the experience for the real world.']].map(([title, desc], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>

      <section id="about" className="about section-wrap"><div className="about-image"><img src={avatar} alt="Illustration of Rohit Kumar" loading="lazy" /></div><div><span className="eyebrow">ABOUT ME</span><h2>I'm Rohit. I care about the details that make things work.</h2><p>I'm a B.Tech Computer Science student at Oriental Institute of Science &amp; Technology, Bhopal, and a full-stack developer who enjoys bringing ideas to life. At SustainableBhava, I worked on reusable React components and production frontend development.</p><a className="underline-link" href="/Rohit_Kumar.pdf" target="_blank" rel="noreferrer">More about my experience</a></div></section>

      <section id="resume" className="resume section-wrap"><div className="section-heading"><h2>My résumé.</h2><p>The short version: experience, education and tools.</p></div><div className="resume-layout"><div className="resume-download"><span className="eyebrow">RÉSUMÉ</span><h3>Rohit Kumar</h3><p>Full-stack developer building web applications and AI-powered products.</p><a className="button button--dark" href="/Rohit_Kumar.pdf" target="_blank" rel="noreferrer">View résumé <span>↗</span></a></div><div className="resume-details"><div><span>Experience</span><p><strong>Software Developer Intern</strong><br />SustainableBhava · New Delhi<br />Reusable React components and frontend development.</p></div><div><span>Education</span><p><strong>B.Tech, Computer Science</strong><br />Oriental Institute of Science &amp; Technology, Bhopal · 2023–2027</p></div><div><span>Tools</span><p>{skills.join(' · ')}</p></div></div></div></section>

      <section className="faq section-wrap"><div className="faq-layout"><div className="faq-aside"><div className="section-heading"><h2>Questions,<br />answered.</h2><p>A little more about what I do and how we can work together.</p></div><div className="faq-contact-card"><span className="faq-contact-card__label">STILL CURIOUS?</span><h3>Let's start a conversation.</h3><p>Have a project in mind or an opportunity to share? I'd love to hear about it.</p><a href="mailto:rohitkumarsingh1168@gmail.com">Write to me <span aria-hidden="true">↗</span></a><div className="faq-contact-card__location">Based in Bangalore, India</div></div></div><div className="faq-list">{questions.map(([question, answer], i) => <details key={question} open={i === 0 ? true : undefined}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></div></section>

      <section id="contact" className="contact"><div><span className="eyebrow">LET'S WORK TOGETHER</span><h2>Your next idea starts with <em>one short email.</em></h2><a className="button button--light" href="mailto:rohitkumarsingh1168@gmail.com">Write to me <span>↗</span></a><p>Available for internships and collaborations<br />rohitkumarsingh1168@gmail.com</p></div><img src={avatar} alt="" loading="lazy" /></section>
    </main>
    <footer className="footer-final">
      <div className="footer-final__top">
        <div className="footer-final__hello"><span className="footer-final__label">Say hello</span><a className="footer-final__email" href="mailto:rohitkumarsingh1168@gmail.com"><span>rohitkumarsingh1168<wbr />@gmail.com</span><span className="footer-final__arrow" aria-hidden="true">↗</span></a><div className="footer-final__status"><span><i aria-hidden="true" />Available for internships &amp; collaborations</span><span>Bangalore, India</span></div></div>
        <nav className="footer-final__links" aria-label="Footer navigation"><div><h2>Site</h2><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div><div><h2>Services</h2><a href="#services">Full-stack development</a><a href="#services">Frontend development</a><a href="#services">AI integrations</a><a href="#services">Real-time applications</a></div><div><h2>Follow</h2><a href="https://github.com/rohitkr0111" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/rohitkumarsingh0111/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://leetcode.com/u/rohitkr0111/" target="_blank" rel="noreferrer">LeetCode</a></div></nav>
      </div>
      <div className="footer-final__wordmark" ref={footerWordmarkRef} aria-hidden="true"><div className="footer-final__letters" onPointerMove={animateFooterLetters} onPointerLeave={resetFooterLetters}>{'Rohit'.split('').map((letter, index) => <span key={index}>{letter}</span>)}</div></div>
      <div className="footer-final__bottom"><span>© {new Date().getFullYear()} Rohit Kumar. Full-stack developer.</span><a href="#top">Back to top ↑</a></div>
    </footer>
  </>;
}
export default App;
