/* Click any content image to see it full size. Works on every page. */
(function(){
  if(window.__lb) return; window.__lb=1;
  var css='.lb{position:fixed;inset:0;z-index:10000;background:rgba(11,20,26,.92);display:none;overflow:auto;padding:56px 72px}'+
  '.lb.on{display:block}.lb-fig{margin:0 auto;min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}'+
  '.lb-fig img{max-width:100%;height:auto;display:block;box-shadow:0 20px 60px rgba(0,0,0,.4)}'+
  '.lb-fig figcaption{color:rgba(255,255,255,.75);font:14px "DM Sans",sans-serif;letter-spacing:.04em;text-align:center}'+
  '.lb-x,.lb-nav{position:fixed;background:rgba(255,255,255,.14);color:#fff;border:0;width:48px;height:48px;border-radius:50%;font-size:28px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}'+
  '.lb-x:hover,.lb-nav:hover{background:rgba(255,255,255,.28)}.lb-x{top:16px;right:16px}'+
  '.lb-prev{left:12px;top:50%;transform:translateY(-50%)}.lb-next{right:12px;top:50%;transform:translateY(-50%)}'+
  '.lb-zoom{cursor:zoom-in}@media(max-width:767px){.lb{padding:64px 12px}.lb-nav{top:auto;bottom:16px;transform:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function ok(img){
    if(!img.closest('main')||img.closest('a,button,.avatar,.sidebar,.topbar,.lb'))return false;
    if(img.classList.contains('avatar'))return false;
    return img.getBoundingClientRect().width>=200;
  }
  function all(){return [].slice.call(document.querySelectorAll('main img')).filter(ok);}
  function mark(){all().forEach(function(i){i.classList.add('lb-zoom')});}
  var box,im,cap,list=[],i=0;
  function build(){
    box=document.createElement('div');box.className='lb';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
    box.innerHTML='<button class="lb-x" aria-label="Close">×</button><button class="lb-nav lb-prev" aria-label="Previous">‹</button><figure class="lb-fig"><img alt=""/><figcaption></figcaption></figure><button class="lb-nav lb-next" aria-label="Next">›</button>';
    document.body.appendChild(box);im=box.querySelector('img');cap=box.querySelector('figcaption');
    box.addEventListener('click',function(e){if(e.target===box||e.target.classList.contains('lb-fig'))close();});
    box.querySelector('.lb-x').onclick=close;
    box.querySelector('.lb-prev').onclick=function(e){e.stopPropagation();show(i-1)};
    box.querySelector('.lb-next').onclick=function(e){e.stopPropagation();show(i+1)};
  }
  function show(n){i=(n+list.length)%list.length;var t=list[i];im.src=t.currentSrc||t.src;im.alt=t.alt;
    var name=(t.alt||'').split(': ').pop();cap.textContent=(name?name+'  ·  ':'')+(i+1)+' / '+list.length;
    var multi=list.length>1;box.querySelector('.lb-prev').style.display=box.querySelector('.lb-next').style.display=multi?'':'none';}
  function open(img){if(!box)build();list=all();show(Math.max(0,list.indexOf(img)));box.classList.add('on');document.documentElement.style.overflow='hidden';box.scrollTop=0;}
  function close(){box.classList.remove('on');document.documentElement.style.overflow='';}
  document.addEventListener('click',function(e){var t=e.target;if(t.tagName==='IMG'&&ok(t)){e.preventDefault();open(t);}});
  document.addEventListener('keydown',function(e){if(!box||!box.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
  if(document.readyState!=='loading')mark();else document.addEventListener('DOMContentLoaded',mark);
  window.addEventListener('load',mark);window.addEventListener('resize',mark);
})();
