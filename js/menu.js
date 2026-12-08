document.querySelectorAll('.site-menu').forEach((menu) => {
  const toggle = menu.querySelector('summary');

  document.addEventListener('click', (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      toggle.focus();
      event.preventDefault();
    }
  });

  menu.addEventListener('click', (event) => {
    // Let the browser follow the link before hiding its containing panel.
    if (event.target.closest('a')) setTimeout(() => { menu.open = false; }, 0);
  });
});
