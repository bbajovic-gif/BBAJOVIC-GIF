/* Keep the featured comics stable until midnight in Toronto. */
(function () {
  const calendar = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const labels = {
    manga: 'Manga', tpb: 'TPB', series: 'Series & Single Issues', 'graphic-novel': 'Graphic Novel'
  };
  const coverPath = /^assets\/comic-covers\/[a-z0-9_.-]+$/i;
  function dayNumber(date = new Date()) {
    const parts = Object.fromEntries(calendar.formatToParts(date).map(p => [p.type, p.value]));
    return Date.UTC(+parts.year, +parts.month - 1, +parts.day) / 86400000;
  }
  function select(records, day) {
    const pool = records.filter(r => r.id && r.title && coverPath.test(r.cover))
      .sort((a, b) => a.id.localeCompare(b.id));
    if (!pool.length) return [];
    const picks = new Set();
    for (const category of Object.keys(labels)) {
      const group = pool.filter(r => r.category === category);
      if (group.length) picks.add(group[day % group.length]);
    }
    for (let offset = 0; offset < pool.length && picks.size < 6; offset++) {
      picks.add(pool[(day * 7 + offset) % pool.length]);
    }
    return [...picks];
  }
  if (typeof module !== 'undefined') module.exports = {dayNumber, select};
  if (typeof document === 'undefined') return;
  const grid = document.querySelector('#bbaya-comic-picks .records');
  if (!grid) return;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
  let records, shownDay;
  function draw() {
    shownDay = dayNumber();
    const picks = select(records, shownDay);
    if (!picks.length) {
      grid.textContent = 'No featured comics today.';
      return;
    }
    grid.innerHTML = picks.map(item => {
      const query = [item.title, item.issue, item.variant].filter(Boolean).join(' ');
      const url = 'library/comics.html?q=' + encodeURIComponent(query);
      const price = Number.isFinite(item.asking_price) && item.asking_price > 0
        ? 'CA$' + item.asking_price.toFixed(2) : 'Inquire for price';
      return `<article class="record"><a href="${escape(url)}"><div class="sleeve">
        <img src="library/${escape(item.cover)}" alt="" loading="lazy">
        <span class="home-format-badge">${escape(labels[item.category] || item.format)}</span>
        </div><h3>${escape(item.title)}</h3></a>
        <p>${escape([item.issue, item.publisher].filter(Boolean).join(' · '))}</p>
        <div class="price">${price}</div><a class="record-link" href="${escape(url)}">View comic →</a></article>`;
    }).join('');
  }
  fetch('library/comics.json', {cache: 'no-store'})
    .then(response => {
      if (!response.ok) throw new Error('Comics catalog unavailable');
      return response.json();
    })
    .then(data => {
      records = Array.isArray(data.records) ? data.records : [];
      draw();
    })
    .catch(() => { grid.textContent = 'Featured comics could not load.'; });
  setInterval(() => { if (records && dayNumber() !== shownDay) draw(); }, 60000);
})();
