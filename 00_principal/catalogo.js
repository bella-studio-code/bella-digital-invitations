
// ── Fondo, formas que se transforman y destellos ──
(function () {
  // Capas de fondo (imagen y velo)
  const bg = document.createElement('div');
  bg.className = 'bg-layer';
  const veil = document.createElement('div');
  veil.className = 'bg-overlay';
  document.body.insertBefore(veil, document.body.firstChild);
  document.body.insertBefore(bg, document.body.firstChild);
  // Contenedor de efectos recortado al tamaño de la página
  const fx = document.createElement('div');
  fx.className = 'fx';
  document.body.insertBefore(fx, document.body.firstChild);

  // Formas que se transforman (morphing)
  const ns = 'http://www.w3.org/2000/svg';
  const blobs = [
    {cls: 'm1', id: 'gA', c1: '#e8d5a3', c2: '#d4a0a0', dur: '16s', values: [
      'M200,60 C300,80 340,180 320,260 C300,340 200,360 120,320 C40,280 50,170 90,110 C120,70 160,50 200,60Z',
      'M190,40 C310,60 360,190 330,270 C300,350 210,340 140,330 C60,320 30,200 70,120 C100,60 150,30 190,40Z',
      'M200,60 C300,80 340,180 320,260 C300,340 200,360 120,320 C40,280 50,170 90,110 C120,70 160,50 200,60Z']},
    {cls: 'm2', id: 'gB', c1: '#f3c9c4', c2: '#c9a84c', dur: '20s', values: [
      'M200,40 C320,70 350,200 300,300 C250,370 130,350 80,280 C30,210 60,90 120,60 C150,45 175,35 200,40Z',
      'M210,60 C340,90 330,230 290,300 C240,360 150,370 100,310 C50,250 40,120 110,80 C140,62 180,52 210,60Z',
      'M200,40 C320,70 350,200 300,300 C250,370 130,350 80,280 C30,210 60,90 120,60 C150,45 175,35 200,40Z']}
  ];
  const frag = document.createDocumentFragment();
  blobs.forEach(b => {
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'morph ' + b.cls);
    svg.setAttribute('viewBox', '0 0 400 400');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `
      <defs><radialGradient id="${b.id}" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="${b.c1}" stop-opacity="0.9"/>
        <stop offset="1" stop-color="${b.c2}" stop-opacity="0"/>
      </radialGradient></defs>
      <path fill="url(#${b.id})">
        <animate attributeName="d" dur="${b.dur}" repeatCount="indefinite" calcMode="spline"
          keyTimes="0;0.5;1" keySplines="0.4 0 0.2 1;0.4 0 0.2 1"
          values="${b.values.join(';')}"/>
      </path>`;
    frag.appendChild(svg);
  });
  fx.appendChild(frag);

  // Destellos que caen de arriba abajo
  const container = document.createElement('div');
  container.className = 'sparkle-container';
  fx.appendChild(container);
  const count = window.innerWidth < 768 ? 44 : 38;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    const white = Math.random() < 0.45;
    s.className = 'sparkle' + (white ? ' white' : '');
    const size = 3 + Math.random() * 7;
    const fall = 7 + Math.random() * 9;
    // Delay negativo: ya están cayendo al abrir la página
    s.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px; height: ${size}px;
      animation-duration: ${fall}s, ${2.5 + Math.random() * 2}s;
      animation-delay: ${-Math.random() * fall}s, 0s;`;
    container.appendChild(s);
  }
})();

// ── Copiar al portapapeles ──
function copyToClipboard(text, el) {
  navigator.clipboard.writeText(text).then(() => {
    const toast = el.querySelector('.copy-toast');
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1800);
  });
}

// ── Rebote al tocar ──
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.jumpy');
  if (!el) return;
  el.classList.remove('jump');
  void el.offsetWidth;
  el.classList.add('jump');
});
document.addEventListener('animationend', e => {
  if (e.animationName === 'jump') e.target.classList.remove('jump');
});

// ── Página activa en el menú ──
(function () {
  const page = document.body.dataset.page;
  document.querySelectorAll('nav .pill[data-page]').forEach(a => {
    if (a.dataset.page === page) a.setAttribute('aria-current', 'page');
  });
})();

