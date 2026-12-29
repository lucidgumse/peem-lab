(function(){
  /* 새 커버는 아래 배열에 한 줄만 추가하면 됩니다. */
  var COVERS=[
    {src:"img/cover-aem-2025-30.jpg",cap:"Adv. Energy Mater. 15, 30 (2025). © Wiley-VCH"},
    {src:"img/cover-aem-2025-20.jpg",cap:"Adv. Energy Mater. 15, 20 (2025). © Wiley-VCH"},
    {src:"img/cover-aem-2024-42.jpg",cap:"Adv. Energy Mater. 14, 42 (2024). © Wiley-VCH"},
    {src:"img/cover-acsaelm-2023-11.jpg",cap:"ACS Appl. Electron. Mater. 5, 11 (2023). © American Chemical Society"},
    {src:"img/cover-smallsci-2023-2.jpg",cap:"Small Science 3, 2 (2023). © Wiley-VCH"},
    {src:"img/cover-jmca-2023.jpg",cap:"J. Mater. Chem. A 11, 14690 (2023). © Royal Society of Chemistry"}];
  var track = document.getElementById('ccTrack');
  if(!track || !COVERS.length) return;

  function card(c){
    var d=document.createElement('div'); d.className='cc-item';
    var fig=document.createElement('figure');
    var img=document.createElement('img'); img.src=c.src; img.alt=c.cap; 
    var cap=document.createElement('figcaption'); cap.textContent=c.cap;
    fig.appendChild(img); fig.appendChild(cap); d.appendChild(fig); return d;
  }
  // 원본 + 복제본(끊김 없는 무한 루프용)
  COVERS.forEach(function(c){track.appendChild(card(c));});
  COVERS.forEach(function(c){track.appendChild(card(c));});

  var GAP=18, idx=0, N=COVERS.length, timer=null;
  function step(){
    idx++;
    var w=track.children[0].getBoundingClientRect().width;
    track.style.transition='transform .7s cubic-bezier(.4,0,.2,1)';
    track.style.transform='translateX(-'+(idx*(w+GAP))+'px)';
    if(idx>=N){
      setTimeout(function(){
        track.style.transition='none';
        idx=0; track.style.transform='translateX(0)';
        void track.offsetWidth; // reflow
      },720);
    }
  }
  function start(){ stop(); timer=setInterval(step,2000); }
  function stop(){ if(timer) clearInterval(timer); }
  // 마우스 올리면 잠깐 멈춤
  track.addEventListener('mouseenter',stop);
  track.addEventListener('mouseleave',function(){ if(!matchMedia('(prefers-reduced-motion: reduce)').matches) start(); });
  window.addEventListener('resize',function(){
    track.style.transition='none'; idx=0; track.style.transform='translateX(0)';
  });
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) start();
})();
(function(){
  var q=document.getElementById('q'),f='',rows=[].slice.call(document.querySelectorAll('#publist .pub')),bs=[].slice.call(document.querySelectorAll('[data-f]'));
  function show(){
    var w=q.value.toLowerCase().split(/\s+/).filter(Boolean),n=0;
    rows.forEach(function(r){var s=([].map.call(r.querySelectorAll('.pt,.pa,.pj'),function(x){return x.textContent}).join(' ')+' '+r.dataset.y).toLowerCase(),ok=(!f||r.hasAttribute(f))&&w.every(function(x){return s.indexOf(x)>=0});r.hidden=!ok;r.style.display=ok?'':'none';if(ok)n++});
    document.querySelectorAll('.ygroup').forEach(function(g){g.hidden=![].some.call(g.querySelectorAll('.pub'),function(r){return !r.hidden})});
    document.getElementById('count').textContent=n+' / '+rows.length;
  }
  q.addEventListener('input',show);
  bs.forEach(function(b){b.addEventListener('click',function(){f=b.dataset.f;bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});show()})});
  show();
})();
