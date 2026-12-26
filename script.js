const buttons = document.querySelectorAll('[data-filter]');
buttons.forEach(b => b.onclick = () => {
  buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('article').forEach(a => {
    a.hidden = b.dataset.filter !== 'all' && a.dataset.type !== b.dataset.filter;
  });
});

const box = document.querySelector('dialog');
document.querySelectorAll('.media img').forEach(img => {
  const hide = () => img.hidden = true; // keeps the placeholder visible
  img.onerror = hide;
  if (img.complete && !img.naturalWidth) hide();
  img.onclick = () => {
    const big = box.querySelector('img');
    big.src = img.src;
    big.alt = img.alt;
    box.showModal();
  };
});




