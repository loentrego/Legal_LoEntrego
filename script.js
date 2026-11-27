// Legal LoEntrego: índice activo y botones de copiar
(() => {
  'use strict';
  const toast = document.getElementById('toast');
  let t;
  const avisar = (txt) => { toast.textContent = txt; toast.dataset.show = ''; clearTimeout(t); t = setTimeout(() => delete toast.dataset.show, 1600); };
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('.copiar'); if (!b) return;
    const texto = b.closest('[data-copiar]').querySelector('p').innerText.trim();
    try { await navigator.clipboard.writeText(texto); avisar('Texto copiado'); } catch { avisar('No se pudo copiar'); }
  });

  const links = [...document.querySelectorAll('.toc a')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.sec').forEach((s) => io.observe(s));
})();
