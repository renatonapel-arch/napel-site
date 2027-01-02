/* Peças da loja nos artigos do blog: põe o preço de agora, avisa "Retire em Maringá" e esconde peça sem estoque.
   Se o arquivo da loja não carregar, os cartões ficam sem preço e os links continuam funcionando. */
(function () {
  var C = window.NAPEL_LOJA || {}, itens = document.querySelectorAll('[data-bp]');
  if (!itens.length || !C.json) return;
  function brl(n) { return n.toLocaleString('pt-BR', Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function lim(u) { return String(u).replace(/\/+$/, ''); }
  fetch(C.json).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
    var P = (d.produtos || []).filter(function (p) { return p.em_estoque; }), por = {};
    if (!P.length) return;
    P.forEach(function (p) { por[lim(p.url)] = p; });
    itens.forEach(function (a) {
      var p = por[lim(a.dataset.bp)], v = a.querySelector('.bp-p');
      if (!p) { a.hidden = true; return; }
      if (v) { v.innerHTML = '<small>R$</small>' + brl(p.preco); a.querySelector('.bp-r').hidden = !p.so_retirada; }
    });
    document.querySelectorAll('[data-bp-cat]').forEach(function (s) {
      var l = P.filter(function (p) { return p.categoria_slug === s.dataset.bpCat; });
      if (l.length < 5) return;
      s.textContent = l.length + ' opções na loja, ' + (s.dataset.bpMin ? 'a partir de R$ ' + brl(Math.min.apply(null, l.map(function (p) { return p.preco; }))) : 'com preço na hora');
    });
  }).catch(function () {});
})();
