/* ===== CERTIFICATES — edit this list =====
 Put the image in images/certificates/ and add one entry here. The gallery and
 the click-to-enlarge preview build themselves from this list. */
const CERTIFICATES = [
  {title:'AI For Everyone (AI4E)', issuer:'Mahara-Tech · Information Technology Institute (ITI)', date:'Completed September 18, 2026', detail:'Course duration: 1 Hour 30 Minutes',
   image:'images/certificates/ai-for-everyone-ai4e.png', alt:'Certificate of Completion: AI For Everyone (AI4E), Mahara-Tech, Information Technology Institute'},
  {title:'Skill-Up AI & Business', issuer:'Microsoft Egypt · Tawara · Ministry of Youth and Sports', date:'August 18–24, 2025', detail:'Event',
   image:'images/certificates/skill-up-ai-and-business.png', alt:'Certificate of Completion: Skill-Up AI & Business event, Microsoft Egypt and Ministry of Youth and Sports'}
];

/* ===== Certificates ===== */
const certBox = document.getElementById('certs');
const lightbox = document.getElementById('lightbox'), lbimg = document.getElementById('lbimg'), lbcap = document.getElementById('lbcap');
let lbTrigger;
if (CERTIFICATES.length) {
  CERTIFICATES.forEach(c => {
    const d = document.createElement('article');
    d.className = 'paper cert reveal';
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'cert-open'; btn.setAttribute('aria-label', `View larger: ${c.title}`);
    const img = Object.assign(document.createElement('img'), {src: c.image, alt: c.alt || `Certificate: ${c.title}`, loading: 'lazy'});
    btn.append(img);
    btn.addEventListener('click', () => {
      lbimg.src = c.image; lbimg.alt = c.alt || `Certificate: ${c.title}`;
      lbcap.textContent = `${c.title} — ${[c.issuer, c.date].filter(Boolean).join(' · ')}`;
      lbTrigger = btn; lightbox.hidden = false; lightbox.querySelector('.close').focus();
    });
    const h = document.createElement('h3'); h.textContent = c.title;
    const p = document.createElement('p'); p.textContent = c.issuer;
    const m = document.createElement('p'); m.className = 'small'; m.textContent = [c.date, c.detail].filter(Boolean).join(' · ');
    d.append(btn, h, p, m); certBox.append(d);
  });
} else {
  certBox.innerHTML = '<article class="paper cert empty"><h3>Certificates coming soon</h3><p>Add certificate images to images/certificates/ and list them in script.js.</p></article>';
}
const closeLightbox = () => { lightbox.hidden = true; lbimg.removeAttribute('src'); lbTrigger && lbTrigger.focus(); };
lightbox.addEventListener('click', e => { if (e.target === lightbox || e.target.closest('.close')) closeLightbox(); });

/* ===== Mobile nav ===== */
const burger = document.querySelector('.burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if (e.target.closest('a')) { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* ===== Scroll reveal + active nav ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const links = [...menu.querySelectorAll('a:not(.cta)')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), {rootMargin: '-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

/* ===== Subtle card tilt (skipped with reduced motion) ===== */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.tilt').forEach(el => {
    const base = getComputedStyle(el).transform;
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });
}

/* ===== Project modal ===== */
const modal = document.getElementById('modal'), mbody = document.getElementById('mbody'), mtitle = document.getElementById('mtitle');
let lastBtn;
document.querySelectorAll('.read').forEach(b => b.addEventListener('click', () => {
  const card = b.closest('.project');
  mtitle.textContent = card.querySelector('h3').textContent;
  mbody.textContent = card.querySelector('.post').textContent; // exact Arabic copy, untouched
  lastBtn = b; modal.hidden = false; modal.querySelector('.close').focus();
}));
const closeModal = () => { modal.hidden = true; lastBtn && lastBtn.focus(); };
modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.close')) closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!modal.hidden) closeModal(); else if (!lightbox.hidden) closeLightbox(); }
  if (e.key === 'Tab') { // keep focus inside an open dialog
    const open = [modal, lightbox].find(m => !m.hidden); if (!open) return;
    const f = open.querySelectorAll('button,[href],[tabindex]:not([tabindex="-1"])');
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ===== Feedback form =====
 Submissions are POSTed as JSON to a form service and delivered to your inbox/dashboard.
 They are NOT shown on the website. Set ONE of the options below (see README):
   Formspree:  endpoint: 'https://formspree.io/f/YOUR_FORM_ID'
   Web3Forms:  endpoint: 'https://api.web3forms.com/submit', accessKey: 'YOUR_ACCESS_KEY'
 Until configured, the form tells the visitor it is not connected (it never fakes success). */
const FEEDBACK_CONFIG = { endpoint: '', accessKey: '' };

const form = document.getElementById('fbform'), msg = document.getElementById('fbmsg');
const fbText = document.getElementById('fbtext'), fbErr = document.getElementById('fberr'), fbBtn = document.getElementById('fbbtn');
const setMsg = (text, kind) => { msg.textContent = text; msg.className = kind || ''; };

form.addEventListener('submit', async e => {
  e.preventDefault();
  setMsg('');
  const data = Object.fromEntries(new FormData(form));
  const text = (data.feedback || '').trim();
  if (text.length < 5) {
    fbErr.textContent = text ? 'Please write a little more (at least 5 characters).' : 'Please write your feedback before submitting.';
    fbText.setAttribute('aria-invalid', 'true'); fbText.focus(); return;
  }
  fbErr.textContent = ''; fbText.setAttribute('aria-invalid', 'false');
  if (data.website) { setMsg('Thank you! Your feedback was sent.', 'ok'); form.reset(); return; } // honeypot: bots only
  if (!FEEDBACK_CONFIG.endpoint) { setMsg('Feedback sending is not connected yet. Please reach out through the contact links below.', 'err'); return; }
  const payload = { name: (data.name || '').trim() || 'Anonymous', message: text, subject: 'New portfolio feedback' };
  if (FEEDBACK_CONFIG.accessKey) payload.access_key = FEEDBACK_CONFIG.accessKey;
  fbBtn.disabled = true; fbBtn.textContent = 'Sending…';
  try {
    const res = await fetch(FEEDBACK_CONFIG.endpoint, { method: 'POST', headers: {'Content-Type': 'application/json', 'Accept': 'application/json'}, body: JSON.stringify(payload) });
    if (!res.ok) throw new Error(res.status);
    setMsg('Thank you! Your feedback was sent.', 'ok'); form.reset();
  } catch (err) {
    setMsg('Sorry, something went wrong and your feedback was not sent. Please try again in a moment.', 'err');
  } finally { fbBtn.disabled = false; fbBtn.textContent = 'Submit Feedback'; }
});

document.getElementById('yr').textContent = new Date().getFullYear();
