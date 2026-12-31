/* ===========================================================
   PEEM Lab — shared script
   - 한/영 전환 (페이지를 이동해도 선택이 유지됨)
   - 모바일 햄버거 메뉴
   - 푸터 연도 자동 표시
   =========================================================== */
(function () {
  var html = document.documentElement;
  var lb = document.getElementById('langbtn');

  function setLang(lang, save) {
    html.setAttribute('data-current', lang);
    html.setAttribute('lang', lang);
    if (lb) lb.textContent = (lang === 'ko') ? 'English' : '한국어';
    Array.prototype.forEach.call(document.querySelectorAll('[data-ph-ko]'), function (q) {
      if (!q.dataset.phEn) q.dataset.phEn = q.placeholder;
      q.placeholder = (lang === 'ko') ? q.dataset.phKo : q.dataset.phEn;
    });
    if (save) { try { localStorage.setItem('peem-lang', lang); } catch (e) {} }
  }

  setLang(html.getAttribute('data-current') || 'en', false);

  if (lb) {
    lb.addEventListener('click', function () {
      setLang(html.getAttribute('data-current') === 'ko' ? 'en' : 'ko', true);
    });
  }

  var burger = document.getElementById('burger');
  var navlinks = document.getElementById('navlinks');
  if (burger && navlinks) {
    burger.addEventListener('click', function () { navlinks.classList.toggle('open'); });
    Array.prototype.forEach.call(navlinks.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () { navlinks.classList.remove('open'); });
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
