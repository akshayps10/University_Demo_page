
let menuToggle = document.getElementById('menuToggle');
let navMenu = document.querySelector('.nav-menu');
let form = document.getElementById('contactForm');

menuToggle.addEventListener('click', function() {
    navMenu.classList.toggle('active');
});

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let phone = document.getElementById('phone').value;
    let message = document.getElementById('message').value;
    
    if (name === '' || email === '' || phone === '' || message === '') {
        alert('All fields are required!');
        return;
    }
    
    if (!email.includes('@')) {
        alert('Email is not valid!');
        return;
    }
    
    alert('Thank you! Your message sent successfully.');
    form.reset();
});
