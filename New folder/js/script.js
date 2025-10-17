
const text = "Personalized coaching for 10th & 12th Board, NEET, JEE & Computer Courses";
let i = 0;
const speed = 70;
function typeWriter() {
  if (i < text.length) {
    document.querySelector(".typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}
document.addEventListener("DOMContentLoaded", typeWriter);
const cards = document.querySelectorAll('.course-card');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){ entry.target.classList.add('show'); }
  });
}, { threshold: 0.1 });
cards.forEach(card => observer.observe(card));
