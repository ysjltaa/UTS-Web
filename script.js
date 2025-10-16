// efek saat di scroll
const kotakItems = document.querySelectorAll('.kotak');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('muncul');
    }
  });
}, { threshold: 0.2 });

kotakItems.forEach(item => observer.observe(item));

// buat Tombol scroll ke atas
const toTopBtn = document.getElementById('toTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    toTopBtn.style.display = 'block';
  } else {
    toTopBtn.style.display = 'none';
  }
});

toTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


//buat highlight menu
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul li a');

window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 150;
  sections.forEach(sec => {
    if (scrollPos > sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      document.querySelector(`nav ul li a[href*=${sec.id}]`).classList.add('active');
    }
  });
});

// Efek saat klik panah
document.querySelector('.scroll-down').addEventListener('click', function(e) {
  e.preventDefault();
  document.querySelector('#about-me').scrollIntoView({
    behavior: 'smooth'
  });
});

