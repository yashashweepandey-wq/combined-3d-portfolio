import '@fontsource/anton';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource-variable/inter-tight';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import '@fontsource/mrs-saint-delafield';

import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PORTFOLIO } from './config/portfolio.js';
import { el } from './utils/dom.js';
import { createPreloader } from './components/preloader.js';
import { createHeader } from './components/header.js';
import { createHero } from './components/hero.js';
import { createDoorway } from './components/doorway.js';
import { createWorkStudio } from './components/workStudio.js';
import { createCoreProjects } from './components/coreProjects.js';
import { createSkillsPhysics } from './components/skillsPhysics.js';
import { createJourneyDial } from './components/journeyDial.js';
import { createRecognition } from './components/recognition.js';
import { createContact } from './components/contact.js';
import { createSketchbook3D } from './components/sketchbook3D.js';

gsap.registerPlugin(ScrollTrigger);

document.title = PORTFOLIO.meta.title;

const app = document.querySelector('#app');
const preloader = createPreloader();
document.body.appendChild(preloader.root);

// Optional honest notice inside Contact footer instead of a floating overlay that covers content
if (PORTFOLIO.meta.isTemplatePlaceholder) {
  const note = el(
    'div',
    'template-note',
    `<span class="template-note__dot"></span><span>Template preview — edit src/config/portfolio.js</span>`
  );
  note.title = 'Click to dismiss';
  note.addEventListener('click', () => note.remove());
  document.body.appendChild(note);
}

// Smooth scroll wired into GSAP ScrollTrigger (Guide 3)
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenis = reducedMotion
  ? null
  : new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

const scrollToTarget = (selector) => {
  const node = document.querySelector(selector);
  if (!node) return;
  if (lenis) lenis.scrollTo(node, { offset: 0, duration: 1.2 });
  else node.scrollIntoView({ behavior: 'smooth' });
};

let sketchMode = false;
const walk3D = createSketchbook3D(PORTFOLIO);
document.body.appendChild(walk3D.root);

const hero = createHero(PORTFOLIO, {
  onSeeWork: () => scrollToTarget('#work'),
});
const doorway = createDoorway(PORTFOLIO);
const workStudio = createWorkStudio(PORTFOLIO);
const coreProjects = createCoreProjects(PORTFOLIO);
const skillsPhysics = createSkillsPhysics(PORTFOLIO);
const journeyDial = createJourneyDial(PORTFOLIO);
const recognition = createRecognition(PORTFOLIO);
const contact = createContact(PORTFOLIO, {
  onTop: () => scrollToTarget('#hero'),
});

const header = createHeader(PORTFOLIO, {
  onNavigate: scrollToTarget,
  onToggleSketch: () => {
    sketchMode = !sketchMode;
    document.body.classList.toggle('mode-sketch', sketchMode);
    hero.setSketchMode(sketchMode);
    workStudio.setSketchMode(sketchMode);
    return sketchMode;
  },
  onOpenWalk3D: () => walk3D.open(),
});

app.append(
  header.root,
  hero.root,
  doorway.root,
  workStudio.root,
  coreProjects.root,
  skillsPhysics.root,
  journeyDial.root,
  recognition.root,
  contact.root
);

// Header switches ink color over light and blue sections
ScrollTrigger.create({
  trigger: skillsPhysics.root,
  start: 'top 60px',
  end: 'bottom 60px',
  onEnter: () => header.root.classList.add('is-light'),
  onLeave: () => header.root.classList.remove('is-light'),
  onEnterBack: () => header.root.classList.add('is-light'),
  onLeaveBack: () => header.root.classList.remove('is-light'),
});

ScrollTrigger.create({
  trigger: doorway.root,
  start: 'top 60px',
  end: 'bottom 60px',
  onEnter: () => header.root.classList.add('is-blue'),
  onLeave: () => header.root.classList.remove('is-blue'),
  onEnterBack: () => header.root.classList.add('is-blue'),
  onLeaveBack: () => header.root.classList.remove('is-blue'),
});

ScrollTrigger.create({
  trigger: journeyDial.root,
  start: 'top 60px',
  end: 'bottom 60px',
  onEnter: () => header.root.classList.add('is-blue'),
  onLeave: () => header.root.classList.remove('is-blue'),
  onEnterBack: () => header.root.classList.add('is-blue'),
  onLeaveBack: () => header.root.classList.remove('is-blue'),
});

// Wire page scroll progress into optional Guide 2 hero frame sequence
if (PORTFOLIO.frameSequence?.enabled) {
  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => hero.setScrollProgress(self.progress),
  });
}

// Initialize pinned timelines and physics
const boot = async () => {
  if (PORTFOLIO.frameSequence?.enabled) {
    await hero.initFrameSequence((p) => preloader.setProgress(p));
  } else {
    // Crisp simulated readiness tick so the percentage preloader feels smooth
    await new Promise((resolve) => {
      const obj = { p: 0 };
      gsap.to(obj, {
        p: 1,
        duration: 0.75,
        ease: 'power2.out',
        onUpdate: () => preloader.setProgress(obj.p),
        onComplete: resolve,
      });
    });
  }

  doorway.setupScroll();
  workStudio.setupScroll();
  coreProjects.setupScroll();
  skillsPhysics.init();
  journeyDial.setupScroll();
  recognition.setupScroll();
  ScrollTrigger.refresh();

  preloader.finish();
  hero.playIntro();
};

boot();
