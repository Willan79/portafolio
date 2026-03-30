document.querySelectorAll('a[href^="#"]').forEach(a => 
    a.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    })
);

window.addEventListener('scroll', () => 
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50)
);
