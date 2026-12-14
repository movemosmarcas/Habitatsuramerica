/* Recorrido de las 10 experiencias: aparición de tarjetas y píldora activa */
(function () {
  const cards = Array.from(document.querySelectorAll('.hx-card[data-exp]'));
  const pills = Array.from(document.querySelectorAll('.hx-pill'));
  if (!cards.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduce) {
    const vh = window.innerHeight;
    cards.forEach(c => { if (c.getBoundingClientRect().top > vh) c.classList.add('pre'); });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    cards.forEach(c => io.observe(c));
    setTimeout(() => cards.forEach(c => c.classList.remove('pre')), 4000);
  }

  function onScroll() {
    const vh = window.innerHeight;
    let current = 0;
    cards.forEach(c => { if (c.getBoundingClientRect().top < vh * 0.5) current = +c.dataset.exp; });
    if (current) pills.forEach(p => p.classList.toggle('active', +p.dataset.nav === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
