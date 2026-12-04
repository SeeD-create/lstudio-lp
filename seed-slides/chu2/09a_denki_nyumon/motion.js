(() => {
  for (const slide of document.querySelectorAll('.slide')) {
    const caption = slide.querySelector('.water-caption');
    if (!slide.querySelector('.ripples')) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'water-control';
    button.dataset.noTap = '';
    let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function update() {
      slide.classList.toggle('water-paused', paused || slide.hidden || document.hidden);
      button.textContent = paused ? '▶ 再生' : 'Ⅱ 一時停止';
    }
    button.onclick = () => { paused = !paused; update(); };
    caption.append(button);
    new MutationObserver(update).observe(slide, {attributes:true, attributeFilter:['hidden']});
    document.addEventListener('visibilitychange', update);
    update();
  }
})();
