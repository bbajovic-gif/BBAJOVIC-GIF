// Anchor each leader to the current screenshot, even when the labels wrap.
document.querySelectorAll('.annotated').forEach(panel => {
  const picture = panel.querySelector('.picture');
  const boxes = [...panel.querySelectorAll('button')];
  const arrows = [...picture.querySelectorAll('i')];
  const below = panel.classList.contains('bottom');
  let selected = -1;
  function draw() {
    const frame = picture.getBoundingClientRect();
    const narrow = matchMedia('(max-width:610px)').matches;
    arrows.forEach((arrow, i) => {
      const box = boxes[i].getBoundingClientRect();
      const x = (narrow ? frame.width * (i + 0.5) / 3 : box.left + box.width / 2 - frame.left);
      const y = narrow ? (below ? frame.height + 18 : -18) : (below ? box.top : box.bottom) - frame.top;
      const dx = frame.width * Number(arrow.dataset.x) / 100 - x;
      const dy = frame.height * Number(arrow.dataset.y) / 100 - y;
      const angle = Math.atan2(dy, dx);
      const length = Math.max(1, Math.hypot(dx,dy) - (narrow ? 8 : 12));
      Object.assign(arrow.style, { left:x+'px', top:y+'px', width:length+'px', transform:'rotate('+angle+'rad)' });
      arrow.style.setProperty('--back', -angle+'rad');
    });
  }
  boxes.forEach((button, i) => button.addEventListener('click', () => {
    selected = selected === i ? -1 : i;
    boxes.forEach((box,n) => box.setAttribute('aria-pressed',String(n === selected)));
    arrows.forEach((arrow,n) => arrow.hidden = selected >= 0 && n !== selected);
  }));
  new ResizeObserver(draw).observe(panel);
  picture.querySelector('img').addEventListener('load',draw);
  window.addEventListener('resize',draw);
  draw();
});
