// Dá sombra ao cabeçalho depois do topo e, no celular, esconde o WhatsApp flutuante até o botão principal passar. A entrada do topo da página é só CSS (classe .js no <html>).
// Os blocos que surgiam ao rolar foram retirados no redesenho de 05/11/2026.
(function () {
  window.FX = 1;
  var hdr = document.querySelector('.hdr');
  // O CSS só aplica .is-off até 760px. Página sem botão no topo (blog) mantém o flutuante sempre visível.
  var wa = document.querySelector('.wa'), cta = document.querySelector('.hero__ctas [data-wa]');
  function onScroll() {
    if (hdr) hdr.classList.toggle('is-scrolled', window.scrollY > 10);
    if (wa && cta) wa.classList.toggle('is-off', cta.getBoundingClientRect().bottom > 0);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
