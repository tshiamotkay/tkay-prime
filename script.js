// set year in footers
['year','year2','year3','year4','year5'].forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.textContent = new Date().getFullYear();
});

// MENU TOGGLE
const menuToggle = document.querySelector('.menu-toggle');
const navEl = document.querySelector('.nav');
if(menuToggle && navEl){
  menuToggle.addEventListener('click', ()=> navEl.classList.toggle('open'));
}

// TYPED HEADER (centered hero) - cycles through phrases
(function typed(){
  const el = document.getElementById('typed');
  if(!el) return;
  const texts = ["Tshiamo's World","the Future","Innovation","Code that cares"];
  let t = 0, i = 0, forward = true;
  function step(){
    const full = texts[t];
    if(forward){
      i++;
      el.textContent = full.slice(0,i);
      if(i === full.length){ forward = false; setTimeout(step,900); return }
    } else {
      i--;
      el.textContent = full.slice(0,i);
      if(i === 0){ forward = true; t = (t+1)%texts.length; }
    }
    setTimeout(step,60);
  }
  step();
})();

// Animate project bars + skill fills when in viewport
function animateProgress(){
  const bars = document.querySelectorAll('.bar');
  bars.forEach(b=>{
    const w = b.style.getPropertyValue('--w') || b.getAttribute('data-w');
    const rect = b.getBoundingClientRect();
    if(rect.top < window.innerHeight - 60){
      if(w) b.style.width = w;
    }
  });
  const fills = document.querySelectorAll('.skill-fill');
  fills.forEach(f=>{
    const val = f.style.getPropertyValue('--w') || f.getAttribute('data-w');
    const rect = f.getBoundingClientRect();
    if(rect.top < window.innerHeight - 60){
      if(val) f.style.width = val;
    }
  });
}
window.addEventListener('scroll', animateProgress);
window.addEventListener('load', ()=> setTimeout(animateProgress,300));

// CONTACT FORM (demo)
const cf = document.getElementById('contactForm');
if(cf){
  cf.addEventListener('submit', e=>{
    e.preventDefault();
    alert('Thanks! Message sent (demo). I will contact you soon.');
    cf.reset();
  });
}

// Highlight nav link based on file name
(function highlight(){
  const links = document.querySelectorAll('.nav-link');
  links.forEach(a=>{
    try{
      const href = a.getAttribute('href');
      if(location.pathname.endsWith(href)) a.classList.add('active');
    }catch(e){}
  });
})();
