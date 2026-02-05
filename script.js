// JavaScript for page transition and smooth scrolling
document.addEventListener('DOMContentLoaded', function() {
    const enterBtn = document.getElementById('enter-btn');
    const landing = document.getElementById('landing');
    const main = document.getElementById('main');

    enterBtn.addEventListener('click', function() {
        landing.classList.remove('active');
        setTimeout(() => {
            main.classList.add('active');
        }, 500); // Half of transition time for smooth effect
    });

    // Smooth scrolling for navbar links
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
