const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
  const toggle = dropdown.querySelector('a');

  toggle.addEventListener('click', function(e) {
    e.preventDefault();
    
    dropdowns.forEach(item => {
      if (item !== dropdown) {
        item.classList.remove('active');
      }
    });

    dropdown.classList.toggle('active');
  });
});

document.addEventListener('click', function(e) {
  if (!e.target.closest('.dropdown')) {
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('active');
    });
  }
});