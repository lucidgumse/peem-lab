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

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
