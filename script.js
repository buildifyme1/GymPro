  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links li a');

  // فتح وإغلاق القائمة عند الضغط على الهامبرجر
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // اختفاء القائمة عند الضغط على أي لينك
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if(navLinks.classList.contains('active')){
        navLinks.classList.remove('active');
      }
    });
  });

// Navbar Scroll Animation
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if(window.scrollY > 50){
    navbar.classList.add('scroll');
  } else {
    navbar.classList.remove('scroll');
  }
});

// script.js
const cards = document.querySelectorAll('.card');

const showCards = () => {
  const triggerBottom = window.innerHeight / 5 * 4;

  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < triggerBottom){
      card.classList.add('show');
    } else {
      card.classList.remove('show');
    }
  });
};

window.addEventListener('scroll', showCards);
showCards(); // لتفعيلها عند تحميل الصفحة