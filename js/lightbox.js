(function(){
  var imgs=[].slice.call(document.querySelectorAll('.wd-hero img,.wd-fig img'));
  if(!imgs.length) return;
  var box=document.createElement('div');box.className='lb';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
  box.innerHTML='<button class="lb-x" aria-label="Close">×</button><button class="lb-nav lb-prev" aria-label="Previous">‹</button><figure class="lb-fig"><img alt=""/><figcaption></figcaption></figure><button class="lb-nav lb-next" aria-label="Next">›</button>';
  document.body.appendChild(box);
  var im=box.querySelector('img'),cap=box.querySelector('figcaption'),i=0;
  function show(n){i=(n+imgs.length)%imgs.length;im.src=imgs[i].currentSrc||imgs[i].src;im.alt=imgs[i].alt;cap.textContent=(imgs[i].alt.split(': ')[1]||'')+'  ·  '+(i+1)+' / '+imgs.length;}
  function open(n){show(n);box.classList.add('on');document.body.style.overflow='hidden';box.scrollTop=0;}
  function close(){box.classList.remove('on');document.body.style.overflow='';}
  imgs.forEach(function(el,n){el.style.cursor='zoom-in';el.tabIndex=0;el.addEventListener('click',function(){open(n)});el.addEventListener('keydown',function(e){if(e.key==='Enter')open(n)});});
  box.addEventListener('click',function(e){if(e.target===box||e.target.classList.contains('lb-fig'))close();});
  box.querySelector('.lb-x').onclick=close;
  box.querySelector('.lb-prev').onclick=function(e){e.stopPropagation();show(i-1)};
  box.querySelector('.lb-next').onclick=function(e){e.stopPropagation();show(i+1)};
  document.addEventListener('keydown',function(e){if(!box.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
})();
