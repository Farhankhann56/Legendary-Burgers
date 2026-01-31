 // Hamburger menu
    const ham = document.querySelector('.hamburger');
    const links = document.querySelector('.nav-links');

    ham.addEventListener('click', () => {
      links.classList.toggle('active');
      ham.classList.toggle('active');
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
      document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 80);
    });

    // Menu filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.menu-card').forEach(card => {
          card.style.display = (filter === 'all' || card.classList.contains(filter)) ? '' : 'none';
        });
      });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        links.classList.remove('active');
        ham.classList.remove('active');
      });
    });