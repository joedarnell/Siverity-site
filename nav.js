(function(){
  var btn=document.querySelector('.menu-btn'),hdr=btn&&btn.closest('header');
  if(!btn||!hdr)return;
  function set(open){hdr.classList.toggle('menu-open',open);btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close menu':'Open menu');document.documentElement.classList.toggle('menu-lock',open)}
  btn.addEventListener('click',function(){set(!hdr.classList.contains('menu-open'))});
  document.querySelectorAll('#nav-menu a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  window.addEventListener('resize',function(){if(window.innerWidth>960)set(false)});
})();
