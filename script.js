// build seed field grid
  const field = document.getElementById('seedField');
  const cols = 24, rows = 14;
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      const dot = document.createElement('span');
      const delay = (r*cols+c) * 0.012;
      dot.style.animationDelay = delay + 's, ' + (2 + Math.random()*3) + 's';
      field.appendChild(dot);
    }
  }

  // mobile menu (simple toggle reveal)
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    const open = links.style.display === 'flex';
    links.style.display = open ? 'none' : 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'absolute';
    links.style.top = '72px';
    links.style.left = '0';
    links.style.right = '0';
    links.style.background = 'rgba(28,31,23,0.98)';
    links.style.padding = '24px 32px';
    links.style.gap = '18px';
  });

  // form handling (static site — no backend)
  const form = document.getElementById('demoForm');
  const success = document.getElementById('successMsg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    success.classList.add('show');
    form.querySelector('button[type="submit"]').textContent = 'Request sent';
    form.querySelectorAll('input, select, textarea').forEach(el => el.disabled = true);
  });
