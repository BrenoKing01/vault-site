/* Vault Sistemas — landing page */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- WhatsApp ---------- */
  var WA_NUMBER = '5538993954446';
  var WA_DEFAULT = 'Olá! Vim pelo site e quero um diagnóstico do meu negócio.';
  document.querySelectorAll('.js-wa').forEach(function (a) {
    var msg = a.getAttribute('data-msg') || WA_DEFAULT;
    a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---------- Header + menu mobile ---------- */
  var header = document.getElementById('header');
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');
  var waFloat = document.querySelector('.wa-float');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    waFloat.classList.toggle('show', y > 520);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Link ativo no menu */
  var sections = ['cria', 'portfolio', 'como', 'planos', 'depoimentos'].map(function (id) { return document.getElementById(id); });
  if ('IntersectionObserver' in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          nav.querySelectorAll('a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) navObs.observe(s); });
  }

  /* ---------- Animações de entrada ---------- */
  var reveals = document.querySelectorAll('.reveal, .cta');
  // pequeno atraso em cascata para itens irmãos
  document.querySelectorAll('.create-list, .steps, .quotes, .promises, .trust').forEach(function (group) {
    Array.prototype.forEach.call(group.querySelectorAll('.reveal'), function (el, i) { el.style.setProperty('--rd', (i % 4) * 0.08 + 's'); });
  });
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Preço contando no topo */
  var priceEl = document.getElementById('priceCount');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (priceEl && !reduce) {
    var target = 579.90, start = null, dur = 1400;
    priceEl.textContent = '0,00';
    setTimeout(function () {
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var v = target * (1 - Math.pow(1 - p, 3));
        priceEl.textContent = v.toFixed(2).replace('.', ',');
        if (p < 1) requestAnimationFrame(step); else priceEl.textContent = '579,90';
      }
      requestAnimationFrame(step);
    }, 700);
  }

  /* ---------- Portfólio ---------- */
  var cases = [
    { n:'01', name:'Marvis', short:'Assistente financeiro com IA e voz', title:'Marvis — Assistente financeiro com IA', tags:['IA','VOZ','FINANÇAS'], desc:'Assistente financeiro pessoal com inteligência artificial e comandos de voz que organiza gastos, acompanha metas e orienta decisões. O usuário fala naturalmente e o Marvis registra lançamentos, resume o dia e responde por voz — com painel de saldo, receitas, despesas, agenda e tarefas.', img1:'marvis-2', cap1:'Chat de voz com a IA', img2:'marvis-1', cap2:'Painel — resumo do dia' },
    { n:'02', name:'Agiliza Score', short:'Plataforma corporativa financeira · BI', title:'Agiliza Score — Plataforma corporativa financeira', tags:['SAAS','BI','IA'], desc:'Plataforma corporativa de gestão financeira inteligente com business intelligence e scores em tempo real. Reúne vendas, comissões, faturamento, cobranças, contas a pagar, DRE e uma camada de IA financeira — tudo em um dashboard executivo com carteira de clientes e fontes de receita.', img1:'agiliza-1', cap1:'Acesso à plataforma', img2:'agiliza-2', cap2:'Dashboard executivo — KPIs' },
    { n:'03', name:'S&P7', short:'Ordens de serviço com assinatura eletrônica', title:'S&P7 — Ordens de serviço com assinatura eletrônica', tags:['SAAS','OS','ASSINATURA'], desc:'Plataforma de ordens de serviço com cadastro de empresas e prestadores e assinatura eletrônica integrada. Digitaliza todo o fluxo de campo — da abertura da OS à assinatura do cliente — eliminando papel e dando rastreabilidade completa ao atendimento.', img1:'sp7-1', cap1:'Acesso à plataforma', img2:'sp7-2', cap2:'Dashboard de ordens de serviço' },
    { n:'04', name:'Stop Golpe', short:'IA antifraude para WhatsApp', title:'Stop Golpe — IA antifraude para WhatsApp', tags:['IA','ANTIFRAUDE','WHATSAPP'], desc:'Robô de IA que analisa mensagens, links e áudios recebidos no WhatsApp e responde em segundos se é seguro ou golpe. Uma camada de proteção que roda direto na conversa do usuário, com justificativa clara do veredito — combatendo phishing e fraudes antes que causem prejuízo.', img1:'stopgolpe-2', cap1:'Simulador do robô — veredito da IA', img2:'stopgolpe-1', cap2:'Landing do produto' },
    { n:'05', name:'SIGPREV', short:'Gestão previdenciária municipal (RPPS)', title:'SIGPREV — Gestão previdenciária municipal', tags:['SAAS','RPPS','GESTÃO PÚBLICA'], desc:'Plataforma integrada para regimes próprios de previdência social (RPPS) municipais: servidores, aposentados, pensionistas, benefícios e processos com auditoria completa. Módulos de Tributário, Saúde, Educação, Assistência Social, Obras e Financeiro em um único ambiente para a gestão pública.', img1:'sigprev-1', cap1:'Acesso ao sistema', img2:'sigprev-2', cap2:'Painel executivo — módulos' },
    { n:'06', name:'Movencash', short:'Painel financeiro via WhatsApp', title:'Movencash — Painel financeiro via WhatsApp', tags:['FINTECH','WHATSAPP','DASHBOARD'], desc:'Recebe lançamentos financeiros direto do WhatsApp dos clientes e organiza tudo em um dashboard único, com relatórios por período. O cliente só manda a mensagem — o Movencash classifica receitas e despesas e mostra entradas, saídas, saldo, evolução diária e gastos por categoria.', img1:'movencash-1', cap1:'Acesso ao painel', img2:'movencash-2', cap2:'Dashboard financeiro' },
    { n:'07', name:'Nova História', short:'Gestão de casos para serviço social', title:'Nova História — Gestão de casos para serviço social', tags:['SOCIAL','GESTÃO DE CASOS','IMPACTO'], desc:'Sistema de acompanhamento humano para o serviço social: acolhimento, escutas, justiça restaurativa e reinserção em um só caderno. Centraliza pessoas acompanhadas, registros de escutas e indicadores de cuidado — dando às equipes uma visão completa de cada história.', img1:'novahistoria-1', cap1:'Acesso ao sistema', img2:'novahistoria-2', cap2:'Painel de cuidado — indicadores' }
  ];
  var tabsEl = document.getElementById('pfTabs');
  var view = document.getElementById('pfView');
  var $ = function (id) { return document.getElementById(id); };
  var tabs = cases.map(function (c, i) {
    var b = document.createElement('button');
    b.className = 'pf-tab';
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.id = 'pf-tab-' + i;
    b.innerHTML = '<span class="pf-num">' + c.n + '</span><span class="pf-name"><b></b><small></small></span>';
    b.querySelector('b').textContent = c.name;
    b.querySelector('small').textContent = c.short;
    b.addEventListener('click', function () { select(i, true); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % cases.length, true, true); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select((i - 1 + cases.length) % cases.length, true, true); }
    });
    tabsEl.appendChild(b);
    return b;
  });
  // pré-carrega as telas
  cases.forEach(function (c) { [c.img1, c.img2].forEach(function (n) { var im = new Image(); im.src = 'images/' + n + '.webp'; }); });
  function select(i, animate, focus) {
    var c = cases[i];
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
    if (focus) tabs[i].focus();
    // no celular, rola o chip selecionado para o centro
    if (animate && tabsEl.scrollWidth > tabsEl.clientWidth) {
      var t = tabs[i];
      tabsEl.scrollTo({ left: t.offsetLeft - (tabsEl.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
    }
    $('pfTags').innerHTML = '';
    c.tags.forEach(function (tg) { var s = document.createElement('span'); s.textContent = tg; $('pfTags').appendChild(s); });
    $('pfTitle').textContent = c.title;
    $('pfDesc').textContent = c.desc;
    $('pfImg2').src = 'images/' + c.img2 + '.webp'; $('pfImg2').alt = c.name + ' — ' + c.cap2;
    $('pfImg1').src = 'images/' + c.img1 + '.webp'; $('pfImg1').alt = c.name + ' — ' + c.cap1;
    $('pfCap2').textContent = c.cap2; $('pfCap1').textContent = c.cap1;
    view.setAttribute('aria-labelledby', 'pf-tab-' + i);
    if (animate) { view.classList.remove('swap'); void view.offsetWidth; view.classList.add('swap'); }
  }
  select(0, false);

  /* ---------- Prints dos depoimentos + lightbox ---------- */
  var prints = [
    'Júlio Almeida', 'Tarcísio Costa', 'Frederico Farias', 'cliente sobre o sistema', 'Andrei Mogilew', 'Tarcísio Costa',
    'Danilo', 'cliente', 'Luiz Aleriano', 'Tarcísio Costa', 'cliente empresário'
  ].map(function (who, i) {
    var n = String(i + 1).padStart(2, '0');
    return { src: 'images/depoimento-' + n + '.webp', alt: 'Print do depoimento de ' + who + ' no WhatsApp' };
  });
  var printsEl = document.getElementById('prints');
  prints.forEach(function (p, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'print';
    b.setAttribute('aria-label', 'Ampliar ' + p.alt.charAt(0).toLowerCase() + p.alt.slice(1));
    var img = document.createElement('img');
    img.src = p.src; img.alt = p.alt; img.loading = 'lazy'; img.width = 344; img.height = 764;
    b.appendChild(img);
    b.addEventListener('click', function () { openLb(i, b); });
    printsEl.appendChild(b);
  });
  function scrollPrints(dir) { printsEl.scrollBy({ left: dir * Math.max(printsEl.clientWidth * 0.8, 220), behavior: 'smooth' }); }
  $('printsPrev').addEventListener('click', function () { scrollPrints(-1); });
  $('printsNext').addEventListener('click', function () { scrollPrints(1); });

  var lb = $('lightbox'), lbImg = $('lbImg'), lbCount = $('lbCount'), cur = 0, lastFocus = null;
  function showLb(i) {
    cur = (i + prints.length) % prints.length;
    lbImg.src = prints[cur].src; lbImg.alt = prints[cur].alt;
    lbCount.textContent = (cur + 1) + ' / ' + prints.length;
  }
  function openLb(i, from) {
    lastFocus = from || document.activeElement;
    showLb(i); lb.hidden = false; document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  }
  function closeLb() {
    lb.hidden = true; document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('.js-lb').forEach(function (b) { b.addEventListener('click', function () { openLb(+b.getAttribute('data-i'), b); }); });
  lb.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeLb); });
  $('lbPrev').addEventListener('click', function () { showLb(cur - 1); });
  $('lbNext').addEventListener('click', function () { showLb(cur + 1); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') showLb(cur - 1);
    if (e.key === 'ArrowRight') showLb(cur + 1);
  });
  // arrastar para o lado no celular
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) showLb(cur + (dx < 0 ? 1 : -1));
    tx = null;
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
