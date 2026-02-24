// Simple fade-in animation on scroll
const categories = document.querySelectorAll('.category');

function fadeInOnScroll() {
  const windowBottom = window.innerHeight;
  categories.forEach(category => {
    const categoryTop = category.getBoundingClientRect().top;
    if(categoryTop < windowBottom - 50) {
      category.style.opacity = 1;
      category.style.transform = 'translateY(0)';
    } else {
      category.style.opacity = 0;
      category.style.transform = 'translateY(30px)';
    }
  });
}

window.addEventListener('scroll', fadeInOnScroll);
window.addEventListener('load', fadeInOnScroll);