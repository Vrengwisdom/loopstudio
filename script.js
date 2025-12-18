const mobileMenu = document.querySelector('#mobileMenu');
const closeMenu = document.querySelector('#closeMenu');
const menuToggle = document.querySelector('showMenu');

menuToggle.addEventListener('click', function() {
    mobileMenu.classList.add('active');
});

closeMenu.addEventListener('click', function() {
    mobileMenu.classList.remove('active');
});

// var mobileLinks = document.querySelectorAll('.mobile-nav-links a');
// mobileLinks.forEach(function(link) {
//     link.addEventListener('click', function() {
//         mobileMenu.classList.remove('active');
//     });
// });