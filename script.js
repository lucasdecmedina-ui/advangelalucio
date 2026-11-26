(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.reading-progress');
  let scrollPending = false;
  function updateScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 15);
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${total > 0 ? Math.min(100, window.scrollY / total * 100) : 0}%`;
    scrollPending = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateScroll); }
  }, {passive:true});
  updateScroll();
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
      });
    }, {threshold:.08, rootMargin:'0px 0px -28px 0px'});
    revealElements.forEach(el => revealObserver.observe(el));
  } else revealElements.forEach(el => el.classList.add('visible'));
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  function setMenu(open, restoreFocus = false) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (menu.hidden) return;
    if (event.key === 'Escape') setMenu(false, true);
    if (event.key === 'Tab') {
      const focusables = [toggle, ...menu.querySelectorAll('a')];
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia('(min-width:901px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
  document.querySelectorAll('.practice-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.practice-item');
      const shouldOpen = !item.classList.contains('is-open');
      document.querySelectorAll('.practice-item').forEach(other => {
        const isOpen = shouldOpen && other === item;
        other.classList.toggle('is-open', isOpen);
        other.querySelector('.practice-trigger').setAttribute('aria-expanded', String(isOpen));
        other.querySelector('.practice-panel').inert = !isOpen;
      });
    });
  });
  document.querySelectorAll('[data-wa]').forEach(link => {
    link.href = `https://wa.me/5513991020610?text=${encodeURIComponent(link.dataset.wa)}`;
  });
  const contactForm = document.getElementById('contact-form');
  function startConversation(event) {
    event.preventDefault();
    const name = document.getElementById('client-name').value.trim();
    const area = document.getElementById('client-area').value;
    let message = 'Olá, Dra. Ângela!';
    if (name) message += ` Meu nome é ${name}.`;
    if (area && area !== 'Não sei informar') message += ` Gostaria de agendar uma consulta sobre ${area}.`;
    else message += ' Gostaria de agendar uma consulta e entender como o escritório pode me orientar.';
    const destination = `https://wa.me/5513991020610?text=${encodeURIComponent(message)}`;
    const status = document.getElementById('contact-status');
    status.replaceChildren(document.createTextNode('Sua mensagem está pronta. '));
    const fallback = document.createElement('a');
    fallback.href = destination;
    fallback.target = '_blank';
    fallback.rel = 'noopener';
    fallback.textContent = 'Abrir conversa no WhatsApp';
    fallback.className = 'text-link';
    status.appendChild(fallback);
    try { window.open(destination, '_blank', 'noopener,noreferrer'); }
    catch (_) { /* O link continua disponível quando o navegador bloqueia a abertura. */ }
  }
  contactForm.addEventListener('submit', startConversation);
  contactForm.querySelector('button').addEventListener('click', startConversation);
  document.getElementById('year').textContent = new Date().getFullYear();
  if ('IntersectionObserver' in window) {
    const sections = ['atuacao', 'sobre', 'contato'].map(id => document.getElementById(id));
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll('.desktop-nav a').forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
      });
    }, {rootMargin:'-15% 0px -50% 0px',threshold:0});
    sections.forEach(section => sectionObserver.observe(section));
  }
})();
