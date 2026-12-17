(function(){
  var root=document.documentElement;
  var leads={
    java:"I build complete apps, from MySQL tables and Spring Boot APIs to React.js screens. My Instagram clone covers login, posts, messaging, and reels, and you can try it live.",
    react:"I build responsive, component-based React.js interfaces with React Router and REST API integration. My e-commerce app and movie portal are both live, and you can try them now."
  };
  var lead=document.getElementById('lead');
  var heads={java:'<span class="j">Java</span> Full Stack Developer',react:'<span class="r">React.js</span> Frontend Developer'};
  function setRole(r){
    document.body.setAttribute('data-role',r);
    lead.textContent=leads[r];
    document.getElementById('headline').innerHTML=heads[r];
    document.querySelectorAll('.switch button').forEach(function(b){
      b.setAttribute('aria-pressed',String(b.getAttribute('data-role')===r));
    });
  }
  document.querySelectorAll('.switch button').forEach(function(b){
    b.addEventListener('click',function(){setRole(b.getAttribute('data-role'));});
  });
  var navLinks=document.querySelectorAll('nav.links a[href^="#"]');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){
          navLinks.forEach(function(a){
            a.removeAttribute('aria-current');
            if(a.getAttribute('href')==='#'+e.target.id){a.setAttribute('aria-current','true');}
          });
        }
      });
    },{rootMargin:'-35% 0px -55% 0px'});
    ['about','projects','skills','experience'].forEach(function(id){var el=document.getElementById(id);if(el){io.observe(el);}});
  }
  document.addEventListener('click',function(e){var im=e.target.closest&&e.target.closest('img.zoom');if(im){openLb(im);}});
  document.addEventListener('keydown',function(e){var im=e.target;if((e.key==='Enter'||e.key===' ')&&im.classList&&im.classList.contains('zoom')){e.preventDefault();openLb(im);}if(e.key==='Escape'){closeLb();}});
  function closeLb(){var o=document.querySelector('.lb');if(o){o.remove();}}
  function openLb(im){closeLb();var o=document.createElement('div');o.className='lb';var c=document.createElement('img');c.src=im.src;c.alt=im.alt;o.appendChild(c);o.addEventListener('click',closeLb);document.body.appendChild(o);}
  setRole('java');

  try{var saved=localStorage.getItem('theme');if(saved){root.setAttribute('data-theme',saved);}}catch(e){}
  document.getElementById('theme').addEventListener('click',function(){
    var cur=root.getAttribute('data-theme');
    if(!cur){cur=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
    var next=cur==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('theme',next);}catch(e){}
  });
})();
