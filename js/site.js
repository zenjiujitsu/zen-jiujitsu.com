function toggleMenu(){
  var menu=document.getElementById('mobileMenu');
  if(menu) menu.classList.toggle('open');
}
document.addEventListener('click',function(e){
  var nav=document.getElementById('nav');
  var menu=document.getElementById('mobileMenu');
  if(nav && menu && !nav.contains(e.target)) menu.classList.remove('open');
});
var sections=document.querySelectorAll('section[id]');
if(sections.length){
  sections.forEach(function(s){
    new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          document.querySelectorAll('.nav-link').forEach(function(l){l.classList.remove('active-link')});
          var l=document.querySelector('.nav-link[href="#'+s.id+'"], .nav-link[href="/#'+s.id+'"]');
          if(l) l.classList.add('active-link');
        }
      });
    },{rootMargin:'-40% 0px -55% 0px'}).observe(s);
  });
}
var revealIO=new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add('in');revealIO.unobserve(e.target)}
  });
},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.fade-up,.fade-left,.fade-right').forEach(function(el){revealIO.observe(el)});
document.querySelectorAll('#hero .fade-up,#hero .fade-right').forEach(function(el){setTimeout(function(){el.classList.add('in')},100)});
function toggleMute(){
  var v=document.getElementById('heroVideo');
  if(!v) return;
  var muted=v.muted;
  v.muted=!muted;
  var iconMuted=document.getElementById('icon-muted');
  var iconUnmuted=document.getElementById('icon-unmuted');
  if(iconMuted) iconMuted.style.display=muted?'none':'block';
  if(iconUnmuted) iconUnmuted.style.display=muted?'block':'none';
  if(muted){v.play()}
}
function toggleFaq(btn){
  var a=btn.nextElementSibling;
  var isOpen=a.classList.contains('open');
  var group=btn.closest('.faq-group') || btn.closest('.faq-list') || document;
  group.querySelectorAll('.faq-a').forEach(function(x){x.classList.remove('open')});
  group.querySelectorAll('.faq-q').forEach(function(x){x.classList.remove('open')});
  if(!isOpen){a.classList.add('open');btn.classList.add('open')}
}
