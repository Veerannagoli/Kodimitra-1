(function () {
  var ICONS = {
    calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M7.5 3v4M16.5 3v4M4 9.5h16M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01"/>',
    hen: '<path d="M7 19c-2-1.5-3-4-3-6.5C4 8 7.5 5 12 5c4.2 0 7 2.8 7 6.5 0 3.5-2.4 6.5-6 7.5"/><path d="M9 5c-.8-1.5-.2-3 1.2-3.5.2 1.4 1.1 2 2.3 2.1.8-1.2 2.2-1.5 3.3-.7-.6 1.2-1.4 1.7-2.7 2"/><path d="m18.5 10 3 1.5-3 1.5M9 13h.01M14 12h.01M10 17c1.2 1 2.5 1.3 4 1.2M8 21h8"/>',
    doctor: '<path d="M6 3v5a4 4 0 0 0 8 0V3M4 3h4M12 3h4M10 12v2a5 5 0 0 0 10 0v-1"/><circle cx="20" cy="10" r="2"/><path d="M10 17v4M7 21h6"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 4.5v15A2.5 2.5 0 0 1 6.5 17H20M8 6h8M8 10h8"/>'
  };
  var grid = document.getElementById('service-grid');
  var list = window.KODIMETRAA_SERVICES || [];

  // Rebuild the cards from links.js (the HTML already has the same 4 cards as a fallback).
  if (grid && list.length) {
    grid.innerHTML = '';
    list.forEach(function (s) {
      var a = document.createElement('a');
      a.className = 'service-card';
      a.href = s.url;
      if (s.external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.innerHTML =
        '<span class="card-icon"><svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[s.icon] || ICONS.book) + '</svg></span>' +
        '<span class="card-title"></span><span class="card-subtitle"></span>' +
        '<span class="card-arrow" aria-hidden="true">' + (s.external ? '↗' : '→') + '</span>';
      a.querySelector('.card-title').textContent = s.title;
      a.querySelector('.card-subtitle').textContent = s.subtitle;
      grid.appendChild(a);
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
