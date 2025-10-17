
document.addEventListener('DOMContentLoaded', function() {
  var contactForm = document.getElementById('contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thanks, your message has been received. We will contact you soon.');
      contactForm.reset();
    });
  }

  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(ent){ if(ent.isIntersecting){ ent.target.classList.add('visible'); obs.unobserve(ent.target); } });
  }, {threshold:0.08});
  document.querySelectorAll('[data-animate]').forEach(function(el){ obs.observe(el); });

  document.querySelectorAll('.typewriter').forEach(function(el){
    var text = el.textContent; el.textContent=''; var i=0; var id = setInterval(function(){ el.textContent += text.charAt(i)||''; i++; if(i>text.length){ clearInterval(id); el.style.borderRight='none'; } }, 30);
  });
});
