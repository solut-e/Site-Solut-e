/* Menu hambúrguer (celular/tablet) - Solut_e Energia
   Lê os links do <nav class="nav-links"> de cada página e monta o menu. */
(function () {
  var nav = document.querySelector('nav.nav-links');
  if (!nav) return;
  var pill = nav.parentElement;
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  if (!links.length || !pill) return;

  var css = document.createElement('style');
  css.textContent =
    '.nav-burger{display:none;flex:0 0 auto;width:40px;height:40px;border:0;border-radius:999px;background:rgba(255,255,255,.1);cursor:pointer;padding:0;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent;}' +
    '.nav-burger span{position:relative;display:block;width:18px;height:2px;background:#fff;border-radius:2px;transition:background .2s;}' +
    '.nav-burger span::before,.nav-burger span::after{content:"";position:absolute;left:0;width:18px;height:2px;background:#fff;border-radius:2px;transition:transform .25s,top .25s;}' +
    '.nav-burger span::before{top:-6px;}.nav-burger span::after{top:6px;}' +
    '.nav-burger[aria-expanded="true"] span{background:transparent;}' +
    '.nav-burger[aria-expanded="true"] span::before{top:0;transform:rotate(45deg);}' +
    '.nav-burger[aria-expanded="true"] span::after{top:0;transform:rotate(-45deg);}' +
    '.nav-menu{display:none;position:fixed;left:16px;right:16px;z-index:2147483000;background:rgba(9,12,20,.97);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:10px;box-shadow:0 20px 50px rgba(0,0,0,.45);max-height:calc(100vh - 100px);overflow:auto;}' +
    '.nav-menu.open{display:block;}' +
    '.nav-menu a{display:block;padding:15px 16px;border-radius:12px;color:rgba(255,255,255,.8);font-size:17px;font-weight:500;text-decoration:none;}' +
    '.nav-menu a.current{background:rgba(255,255,255,.1);color:#fff;font-weight:700;}' +
    '.nav-menu a:active{background:rgba(255,255,255,.14);}' +
    '.nav-menu .nm-portal{margin-top:6px;text-align:center;background:var(--blue-tech,#2f5bea);color:#fff;font-weight:700;}' +
    '@media (max-width:900px){.nav-burger{display:flex;}.nav-pill-fix{padding-left:6px !important;gap:8px !important;}}' +
    '@media (max-width:480px){.nav-pill-fix a[href*="solut-esmart"]{display:none !important;}}' +
    '@media (min-width:901px){.nav-menu{display:none !important;}}';
  document.head.appendChild(css);

  pill.classList.add('nav-pill-fix');

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-burger';
  btn.setAttribute('aria-label', 'Abrir menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'nav-menu');
  btn.innerHTML = '<span></span>';
  pill.insertBefore(btn, nav.nextSibling);

  var menu = document.createElement('div');
  menu.className = 'nav-menu';
  menu.id = 'nav-menu';
  var here = location.pathname.split('/').pop() || 'index.html';
  links.forEach(function (a) {
    var href = a.getAttribute('href');
    var l = document.createElement('a');
    l.href = href;
    l.textContent = a.textContent.trim();
    if (href === here || (here === '' && href === 'index.html')) l.className = 'current';
    menu.appendChild(l);
  });
  var portal = pill.querySelector('a[href*="solut-esmart"]');
  if (portal) {
    var p = document.createElement('a');
    p.className = 'nm-portal';
    p.href = portal.getAttribute('href');
    p.target = '_blank';
    p.rel = 'noopener';
    p.textContent = 'Portal do Cliente';
    menu.appendChild(p);
  }
  document.body.appendChild(menu);

  function setOpen(open) {
    if (open) {
      var r = btn.closest('div[style*="justify-content:space-between"]') || pill;
      var b = r.getBoundingClientRect().bottom;
      menu.style.top = Math.max(b + 8, 12) + 'px';
    }
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!menu.classList.contains('open'));
  });
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setOpen(false); });
  window.addEventListener('scroll', function () { if (menu.classList.contains('open')) setOpen(false); }, { passive: true });
})();
