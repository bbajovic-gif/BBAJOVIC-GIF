const viewer = document.getElementById('viewer');
const shot = document.createElement('img');
viewer.prepend(shot);
shot.src = document.querySelector('.zoomshot').href;
shot.alt = '';
if (typeof viewer.showModal === 'function') {
  document.querySelectorAll('.zoomshot').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      viewer.classList.remove('full');
      shot.src = link.href;
      shot.alt = link.querySelector('img').alt;
      viewer.querySelector('p').textContent = shot.alt;
      viewer.showModal();
      viewer.scrollTo(0, 0);
    });
  });
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
  shot.onclick = e => {
    const rect = shot.getBoundingClientRect();
    const fit = Math.min(rect.width / shot.naturalWidth, rect.height / shot.naturalHeight);
    const x = (e.clientX - rect.left - rect.width / 2) / fit + shot.naturalWidth / 2;
    const y = (e.clientY - rect.top - rect.height / 2) / fit + shot.naturalHeight / 2;
    if (viewer.classList.toggle('full')) {
      viewer.scrollTo(x - viewer.clientWidth / 2, y - viewer.clientHeight / 2);
    } else viewer.scrollTo(0, 0);
  };
}

document.querySelectorAll('.switchrow button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.switchrow button').forEach(tab => {
      const active = tab === button;
      tab.setAttribute('aria-pressed', String(active));
      document.getElementById(tab.dataset.for).hidden = !active;
    });
  });
});
