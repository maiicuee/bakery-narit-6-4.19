document.querySelectorAll('header a').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const samePage = link.pathname === location.pathname;

    if (window.scrollY === 0) {
      if (!samePage) location.href = link.href;
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!samePage) {
      setTimeout(() => location.href = link.href, 600);
    }
  });
});

document.querySelectorAll('nav a').forEach(link => {
  if (link.pathname === location.pathname) {
    link.classList.add('active');
  }
});