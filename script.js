// Lightweight interactions: IntersectionObserver reveal, custom cursor, mobile nav, year
(function(){
  // Year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Custom cursor
  const cursor = document.querySelector('.cursor');
  if(cursor){
    document.addEventListener('mousemove', e=>{
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    }, {passive:true});

    // shrink cursor when hovering interactive elements
    const interact = 'a,button,.cta,.nav-link';
    document.querySelectorAll(interact).forEach(el=>{
      el.addEventListener('mouseenter', ()=> cursor.classList.add('hover'));
      el.addEventListener('mouseleave', ()=> cursor.classList.remove('hover'));
    });
  }

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if(toggle && nav){
    toggle.addEventListener('click', ()=>{
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=> nav.classList.remove('open')));
  }

  // Scroll reveal using IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && reveals.length){
    const io = new IntersectionObserver((entries, obs)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    },{threshold:0.12});
    reveals.forEach((r,i)=>{
      if(!r.hasAttribute('data-delay')) r.setAttribute('data-delay', String((i%6)*60));
      io.observe(r);
    });
  } else {
    reveals.forEach(r=>r.classList.add('active'));
  }
})();