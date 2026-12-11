/* Drª. Lidiane França Dias · site v3. Sem rastreamento, sem cookies, sem dependências.
   1) cabeçalho encolhe ao rolar (IntersectionObserver, sem listener de scroll);
   2) menu do celular; 3) botão de WhatsApp flutuante só depois do hero (celular). */
(function () {
  var d = document, raiz = d.documentElement;
  raiz.classList.add('js');
  var cab = d.querySelector('.cab'), sent = d.getElementById('sentinela');
  var io = 'IntersectionObserver' in window;
  if (io && cab && sent) {
    new IntersectionObserver(function (e) {
      cab.classList.toggle('compacto', !e[0].isIntersecting);
    }).observe(sent);
  }
  var bt = d.querySelector('.menu-botao'), menu = d.getElementById('menu');
  function fecha(foco) {
    bt.setAttribute('aria-expanded', 'false'); cab.classList.remove('aberto');
    if (foco) bt.focus();
  }
  if (bt && menu && cab) {
    bt.addEventListener('click', function () {
      var aberto = bt.getAttribute('aria-expanded') === 'true';
      bt.setAttribute('aria-expanded', String(!aberto));
      cab.classList.toggle('aberto', !aberto);
    });
    menu.addEventListener('click', function (ev) { if (ev.target.closest('a')) fecha(false); });
    d.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && cab.classList.contains('aberto')) fecha(true);
    });
  }
  var hero = d.querySelector('.hero'), wa = d.querySelector('.wa');
  if (wa) {
    if (io && hero) {
      new IntersectionObserver(function (e) {
        wa.classList.toggle('visivel', !e[0].isIntersecting);
      }).observe(hero);
    } else { wa.classList.add('visivel'); }
  }
})();
