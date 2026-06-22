gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

let currentLang = 'ar';
let cakeBlownState = false;

function applyLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  document.getElementById('langToggle').textContent = (lang === 'ar') ? 'EN' : 'AR';

  document.querySelectorAll('[data-ar]').forEach(el => {
    if (el.id === 'blowHint') return;
    const text = el.getAttribute('data-' + lang);
    if (text == null) return;
    if (el.tagName.toLowerCase() === 'text') {
      el.textContent = text;
    } else {
      el.innerHTML = text;
    }
  });

  const blowHint = document.getElementById('blowHint');
  if (blowHint) {
    if (!cakeBlownState) {
      blowHint.textContent = blowHint.getAttribute('data-' + lang);
    } else {
      blowHint.textContent = blowHint.getAttribute('data-' + lang + '-after');
    }
  }

  const envelopeHint = document.getElementById('envelope-hint');
  if (envelopeHint && envelopeHint.dataset.opened === 'true') {
    envelopeHint.textContent = (lang === 'ar') ? 'هدية صغيرة في انتظارك تحت ⬇️' : 'A little gift is waiting below ⬇️';
  }
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
});


gsap.to('#progress-bar', {
  scaleX: 1,
  ease:'none',
  scrollTrigger:{ scrub:0.3, start:0, end: () => document.body.scrollHeight - window.innerHeight }
});

const cursorDot = document.getElementById('cursorDot');
window.addEventListener('pointermove', (e) => {
  gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0.15, ease:'power2.out' });
});

gsap.timeline()
  .from('.intro-title', { y:40, opacity:0, duration:0.9, ease:'power3.out' })
  .from('.intro-sub', { y:20, opacity:0, duration:0.7, ease:'power2.out' }, '-=0.5')
  .from('.envelope', { y:30, opacity:0, scale:0.92, duration:0.8, ease:'back.out(1.4)' }, '-=0.4')
  .from('.envelope-hint', { opacity:0, duration:0.5 }, '-=0.2')
  .from('.scroll-cue', { opacity:0, y:-10, duration:0.6 }, '-=0.2');

gsap.to('.scroll-cue .arrow', { y:6, repeat:-1, yoyo:true, duration:0.9, ease:'sine.inOut' });

document.querySelectorAll('.petal').forEach((p) => {
  const x = p.dataset.x, y = p.dataset.y;
  p.style.left = x + '%';
  p.style.top = y + '%';
  gsap.to(p, { opacity: 0.7, duration: 1, delay: Math.random()*1.5 });
  gsap.to(p, {
    y: '+=' + (20 + Math.random()*25),
    x: '+=' + (Math.random()*20 - 10),
    rotation: Math.random()*40 - 20,
    duration: 3 + Math.random()*2,
    repeat:-1, yoyo:true, ease:'sine.inOut',
    delay: Math.random()*2
  });
});

gsap.to('.blob', {
  yPercent: 20,
  ease:'none',
  scrollTrigger:{ trigger:'#intro', start:'top top', end:'bottom top', scrub:true }
});

const envelope = document.getElementById('envelope');
const envelopeHint = document.getElementById('envelope-hint');
const letterPeek = document.getElementById('letterPeek');
let envelopeOpened = false;

envelope.addEventListener('click', () => {
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelope.style.pointerEvents = 'none';

  const tl = gsap.timeline();
  tl.to('.flap', {
      rotationX: 180, duration: 0.7, ease:'power2.inOut'
    })
    .to(letterPeek, { opacity:1, duration:0.3 }, '-=0.2')
    .to(envelope, { y:-22, duration:0.4, ease:'back.out(2)' }, '-=0.4')
    .call(() => fireConfetti(70))
    .call(() => {
      envelopeHint.dataset.opened = 'true';
      envelopeHint.textContent = (currentLang === 'ar') ? 'هدية صغيرة في انتظارك تحت ⬇️' : 'A little gift is waiting below ⬇️';
    })
    .to(window, {
      duration: 1.1, ease:'power2.inOut',
      scrollTo:{ y:'#cake-section' }
    }, '+=0.5');
});

gsap.from('#cake-section .eyebrow, #cake-section .section-title, #cake-section .section-sub', {
  y:30, opacity:0, duration:0.7, stagger:0.12, ease:'power2.out',
  scrollTrigger:{ trigger:'#cake-section', start:'top 70%' }
});
gsap.from('.cake-stage', {
  scale:0.7, opacity:0, duration:0.9, ease:'back.out(1.3)',
  scrollTrigger:{ trigger:'#cake-section', start:'top 65%' }
});
gsap.from('#blowHint', {
  opacity:0, y:10, duration:0.6, delay:0.3,
  scrollTrigger:{ trigger:'#cake-section', start:'top 60%' }
});

gsap.to(['#flame','#flameInner'], {
  scaleY: 1.15, scaleX:0.92, rotation:3,
  duration:0.4, repeat:-1, yoyo:true, ease:'sine.inOut',
  transformOrigin:'50% 100%'
});
gsap.to('#cakeGlow', { opacity:0.5, duration:1.2, repeat:-1, yoyo:true, ease:'sine.inOut' });

const cakeWrap = document.getElementById('cakeWrap');
const blowHint = document.getElementById('blowHint');
const agePill = document.getElementById('agePill');
const wishReveal = document.getElementById('wishReveal');
let blown = false;

cakeWrap.addEventListener('click', () => {
  if (blown) return;
  blown = true;
  cakeBlownState = true;

  gsap.killTweensOf(['#flame','#flameInner']);
  const tl = gsap.timeline();
  tl.to(cakeWrap, { scale:0.96, duration:0.08, yoyo:true, repeat:1, ease:'power1.inOut' })
    .to(['#flame','#flameInner'], { opacity:0, scaleY:0.2, duration:0.25, ease:'power2.in' }, 0)
    .to('#smokeGroup', { opacity:0.6, duration:0.2 }, 0.1)
    .to('#smokeGroup', { y:-44, opacity:0, duration:1.3, ease:'power1.out' }, 0.2)
    .call(() => { blowHint.textContent = blowHint.getAttribute('data-' + currentLang + '-after'); }, null, 0.1)
    .to(agePill, { opacity:1, scale:1, y:0, duration:0.6, ease:'back.out(1.6)' }, 0.3)
    .to(wishReveal, { opacity:1, y:0, scale:1, duration:0.7, ease:'power2.out' }, 0.55)
    .call(() => fireConfetti(160), null, 0.3);

  gsap.to('#cakeGlow', { opacity:0.9, scale:1.4, duration:0.6, ease:'power2.out' });
});

gsap.to('#spine', {
  scaleY:1, duration:1.2, ease:'none',
  scrollTrigger:{ trigger:'#timeline', start:'top 75%', end:'bottom 80%', scrub:true }
});

document.querySelectorAll('.t-item').forEach((item) => {
  gsap.to(item, {
    opacity:1, x:0, duration:0.8, ease:'power3.out',
    scrollTrigger:{ trigger:item, start:'top 82%' }
  });
  gsap.to(item.querySelector('.t-dot'), {
    scale:1, duration:0.5, ease:'back.out(2.5)',
    scrollTrigger:{ trigger:item, start:'top 78%' }
  });
});

document.querySelectorAll('.g-item').forEach((item, i) => {
  gsap.to(item, {
    opacity:1, scale:1, duration:0.6, ease:'back.out(1.5)',
    scrollTrigger:{ trigger:item, start:'top 88%' },
    delay: (i % 3) * 0.08
  });
});

gsap.to('#letterCard', {
  opacity:1, y:0, rotation:0, duration:1, ease:'power3.out',
  scrollTrigger:{ trigger:'#letter-section', start:'top 65%' }
});
gsap.to('#letterCard p', {
  opacity:1, y:0, duration:0.7, stagger:0.25, ease:'power2.out',
  scrollTrigger:{ trigger:'#letter-section', start:'top 55%' },
  delay:0.3
});
gsap.to('.letter-sign', {
  opacity:1, duration:0.6,
  scrollTrigger:{ trigger:'#letter-section', start:'top 40%' },
  delay:1.1
});

(function createStars(){
  const container = document.getElementById('letterStars');
  for(let i=0;i<35;i++){
    const s = document.createElement('div');
    const size = 2 + Math.random()*2;
    s.style.position='absolute';
    s.style.width = size+'px';
    s.style.height = size+'px';
    s.style.borderRadius='50%';
    s.style.background='#fff';
    s.style.left = Math.random()*100+'%';
    s.style.top = Math.random()*100+'%';
    s.style.opacity = 0.15 + Math.random()*0.4;
    container.appendChild(s);
    gsap.to(s, { opacity: 0.05, duration: 1+Math.random()*2, repeat:-1, yoyo:true, delay:Math.random()*2 });
  }
})();

gsap.to('#counterBox', {
  opacity:1, scale:1, duration:0.8, ease:'back.out(1.4)',
  scrollTrigger:{ trigger:'#counter-section', start:'top 65%' }
});

const friendshipStart = new Date('2025-09-20');
const dayCounterEl = document.getElementById('dayCounter');
const targetDays = Math.max(0, Math.floor((new Date() - friendshipStart) / 86400000));

ScrollTrigger.create({
  trigger:'#counter-section',
  start:'top 70%',
  once:true,
  onEnter(){
    gsap.to({val:0}, {
      val: targetDays,
      duration: 2,
      ease:'power2.out',
      onUpdate(){
        const locale = (currentLang === 'ar') ? 'ar-EG' : 'en-US';
        dayCounterEl.textContent = Math.floor(this.targets()[0].val).toLocaleString(locale);
      }
    });
  }
});

const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
function resizeCanvas(){ canvas.width = innerWidth; canvas.height = innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let particles = [];
const colors = ['#E8B4B8','#D4A574','#8A9A7E','#D98E94','#FFD93D','#F0CFA0'];
const gravity = 0.18;

function fireConfetti(count){
  const originX = canvas.width/2;
  for(let i=0;i<count;i++){
    const angle = Math.random()*Math.PI*2;
    const speed = 3 + Math.random()*7;
    particles.push({
      x: originX + (Math.random()-0.5)*canvas.width*0.5,
      y: canvas.height*0.35 + (Math.random()-0.5)*100,
      vx: Math.cos(angle)*speed*0.4 + (Math.random()-0.5)*4,
      vy: -Math.abs(Math.sin(angle)*speed) - 2,
      size: 5 + Math.random()*7,
      color: colors[Math.floor(Math.random()*colors.length)],
      rotation: Math.random()*360,
      rotSpeed: (Math.random()-0.5)*14,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      drag: 0.99,
      wobble: Math.random()*Math.PI*2
    });
  }
  if (!animating) { animating = true; animateConfetti(); }
}

let animating = false;
function animateConfetti(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p => {
    p.vy += gravity;
    p.vx *= p.drag;
    p.wobble += 0.15;
    p.x += p.vx + Math.sin(p.wobble)*0.6;
    p.y += p.vy;
    p.rotation += p.rotSpeed;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI/180);
    ctx.fillStyle = p.color;
    if (p.shape === 'rect') {
      ctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
    } else {
      ctx.beginPath();
      ctx.arc(0,0,p.size/2,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  });
  particles = particles.filter(p => p.y < canvas.height + 60);
  if (particles.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    animating = false;
  }
}

applyLanguage('ar');