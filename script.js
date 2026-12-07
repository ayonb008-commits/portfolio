(function(){
  var root=document.documentElement;
  var themeBtn=document.getElementById('themeBtn');
  var menuBtn=document.getElementById('menuBtn');
  var nav=document.getElementById('nav');

  document.getElementById('year').textContent=new Date().getFullYear();

  // theme: restore saved choice, toggle on click
  try{var saved=localStorage.getItem('theme');if(saved)root.setAttribute('data-theme',saved);}catch(e){}
  themeBtn.addEventListener('click',function(){
    var current=root.getAttribute('data-theme');
    if(!current){current=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
    var next=current==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('theme',next);}catch(e){}
  });

  // mobile menu
  menuBtn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded',open);
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}
  });

  // highlight the nav link of the section in view
  var links=nav.querySelectorAll('a');
  var sections=document.querySelectorAll('section');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          links.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+en.target.id);});
        }
      });
    },{rootMargin:'-40% 0px -55% 0px'});
    sections.forEach(function(s){io.observe(s);});
  }
})();
