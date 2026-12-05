(function(){
/* ---------- 中英文切换 ---------- */
var root=document.documentElement;
function setLang(l){root.lang=l==='en'?'en':'zh-CN';document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l)});try{localStorage.setItem('lang',l)}catch(e){}}
var sv=null;try{sv=localStorage.getItem('lang')}catch(e){}
setLang(sv||((navigator.language||'').toLowerCase().indexOf('zh')===0?'zh':'en'));
document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l)})});
/* ---------- 当前页面导航高亮 ---------- */
var links=document.querySelectorAll('.dock a');
var current=document.body.dataset.page||'home';
links.forEach(function(a){a.classList.toggle('on',a.dataset.s===current)});
/* ---------- 复制邮箱 ---------- */
function copyText(t,d){function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(a);d()}try{navigator.clipboard.writeText(t).then(d,fb)}catch(e){fb()}}
var cb=document.getElementById('copyBtn');
if(cb){cb.addEventListener('click',function(){function d(){cb.classList.add('done');setTimeout(function(){cb.classList.remove('done')},1600)}copyText(document.getElementById('mail').textContent,d)});}
/* ---------- 导航横滑提示 ---------- */
var dock=document.querySelector('.dock');
if(dock){
  var hint=document.createElement('div');
  hint.className='dock-hint';
  hint.setAttribute('aria-hidden','true');
  hint.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
  document.body.appendChild(hint);
  function updateHint(){
    var canScroll=dock.scrollWidth-dock.clientWidth>2;
    var atEnd=dock.scrollLeft+dock.clientWidth>=dock.scrollWidth-2;
    hint.classList.toggle('show',canScroll&&!atEnd);
    if(canScroll){
      var r=dock.getBoundingClientRect();
      hint.style.top=(r.top+r.height/2-21)+'px';
      hint.style.right=Math.max(4,window.innerWidth-r.right-1)+'px';
    }
  }
  dock.addEventListener('scroll',updateHint,{passive:true});
  window.addEventListener('resize',updateHint,{passive:true});
  updateHint();
}
})();
/* ---------- 丰富版交互 ---------- */
(function(){
/* 滚动淡入 */
var revealEls=document.querySelectorAll('.reveal');
if(revealEls.length){
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    revealEls.forEach(function(el){io.observe(el)});
  }else{revealEls.forEach(function(el){el.classList.add('in')})}
}
/* 数字计数动画 */
function animateCount(el){
  var target=parseFloat(el.getAttribute('data-count')||'0');
  var dur=1300,start=null;
  function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/dur,1);var e=1-Math.pow(1-p,3);
    var v=target*e;el.textContent=(target%1===0)?Math.round(v):v.toFixed(1);if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step);
}
var counters=document.querySelectorAll('[data-count]');
if(counters.length){
  if('IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){animateCount(e.target);io2.unobserve(e.target)}})
    },{threshold:.5});
    counters.forEach(function(el){io2.observe(el)});
  }else{counters.forEach(animateCount)}
}
/* 技能条动画 */
var bars=document.querySelectorAll('.track .fill');
if(bars.length){
  function fillBars(){bars.forEach(function(b){b.style.width=(b.getAttribute('data-w')||'0')+'%'})}
  if('IntersectionObserver' in window){
    var io3=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){fillBars();io3.disconnect()}})
    },{threshold:.2});
    io3.observe(bars[0]);
  }else{fillBars()}
}
/* 图片灯箱 */
var lb=document.querySelector('.lightbox');
if(lb){
  var lbImg=lb.querySelector('img');
  document.querySelectorAll('.project-gallery figure>a, .hometown-gallery figure>a').forEach(function(a){
    a.addEventListener('click',function(ev){ev.preventDefault();var img=a.querySelector('img');if(img){lbImg.src=img.src;lbImg.alt=img.alt;lb.classList.add('show')}});
  });
  function closeLb(){lb.classList.remove('show');lbImg.src=''}
  lb.addEventListener('click',closeLb);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('show'))closeLb()});
}
/* 返回顶部 */
var tt=document.querySelector('.to-top');
if(tt){
  function onScroll(){tt.classList.toggle('show',window.scrollY>600)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
}
})();
