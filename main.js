/* ===========================================================
   PEEM Lab — shared script
   - 한/영 전환 (페이지를 이동해도 선택이 유지됨)
   - 모바일 햄버거 메뉴
   - 푸터 연도 자동 표시
   =========================================================== */
(function () {
  var html = document.documentElement;
  var lbs = Array.prototype.slice.call(document.querySelectorAll('.langbtn'));   // 상단 메뉴와 하단, 두 곳

  function setLang(lang, save) {
    html.setAttribute('data-current', lang);
    html.setAttribute('lang', lang);
    lbs.forEach(function (b) { b.textContent = (lang === 'ko') ? 'English' : '한국어'; b.lang = (lang === 'ko') ? 'en' : 'ko'; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ph-ko]'), function (q) {
      if (!q.dataset.phEn) q.dataset.phEn = q.placeholder;
      q.placeholder = (lang === 'ko') ? q.dataset.phKo : q.dataset.phEn;
    });
    if (save) { try { localStorage.setItem('peem-lang', lang); } catch (e) {} }
  }

  setLang(html.getAttribute('data-current') || 'en', false);

  lbs.forEach(function (b) {
    b.addEventListener('click', function () {
      var y = b.getBoundingClientRect().top;
      setLang(html.getAttribute('data-current') === 'ko' ? 'en' : 'ko', true);
      // 하단 버튼: 언어에 따라 페이지 길이가 달라져도 버튼이 제자리에 있게 함
      if (b.closest('footer')) window.scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' });
    });
  });

  var burger = document.getElementById('burger');
  var navlinks = document.getElementById('navlinks');
  if (burger && navlinks) {
    // 메뉴가 열려 있는 동안 본문을 덮는 투명한 막: 탭하면 메뉴만 닫히고 밑의 링크는 눌리지 않음
    var shade = document.createElement('div');
    shade.className = 'menu-shade';
    document.body.appendChild(shade);
    var menu = function (open) {
      navlinks.classList.toggle('open', open);
      shade.classList.toggle('on', open);
      burger.setAttribute('aria-expanded', String(open));
    };
    menu(false);
    burger.addEventListener('click', function () { menu(!navlinks.classList.contains('open')); });
    shade.addEventListener('click', function () { menu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
    Array.prototype.forEach.call(navlinks.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () { menu(false); });
    });
  }

  // 소식 페이지: 주요 소식 / 연도별 전환
  var sw = document.querySelector('main .switch[role="group"]');
  if (sw) {
    var tabs = Array.prototype.slice.call(sw.querySelectorAll('button'));
    var pick = function (id) {
      tabs.forEach(function (t) {
        var on = t.getAttribute('aria-controls') === id;
        t.setAttribute('aria-pressed', String(on));
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach(function (t) { t.addEventListener('click', function () { pick(t.getAttribute('aria-controls')); }); });
    sw.hidden = false;
    pick(location.hash === '#timeline' ? 'timeline' : 'highlights');
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
