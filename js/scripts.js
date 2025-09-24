document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.header__burger');
    const nav = document.querySelector('.header__nav');
    const body = document.body;
    
    if (burger && nav) {
        burger.addEventListener('click', function() {
            burger.classList.toggle('header__burger--active');
            nav.classList.toggle('header__nav--active');
            if (nav.classList.contains('header__nav--active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });
        
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !burger.contains(e.target) && nav.classList.contains('header__nav--active')) {
                burger.classList.remove('header__burger--active');
                nav.classList.remove('header__nav--active');
                body.style.overflow = '';
            }
        });
        window.addEventListener('resize', function() {
            if (window.innerWidth > 1024 && nav.classList.contains('header__nav--active')) {
                burger.classList.remove('header__burger--active');
                nav.classList.remove('header__nav--active');
                body.style.overflow = '';
            }
        });
    }
    const menuLinks = document.querySelectorAll('.header__menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 1024) {
                burger.classList.remove('header__burger--active');
                nav.classList.remove('header__nav--active');
                body.style.overflow = '';
            }
        });
    });
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});