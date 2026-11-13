/* Shared catalogue and whole-lesson print controls; outside teaching canvas. */
(() => {
  const script = document.currentScript;
  const printUrl = new URL(script.dataset.printUrl, document.baseURI);
  const home = new URL(script.dataset.homeUrl, document.baseURI);
  const install = () => {
    const toolbar = document.querySelector('#toolbar, .toolbar, #controls, .controls');
    if (!toolbar || document.getElementById('seed-print-button')) return;
    let back = [...toolbar.querySelectorAll('a')].find(a => /教材一覧/.test(a.textContent));
    if (!back) { back = document.createElement('a'); toolbar.prepend(back); }
    back.id = 'seed-catalog-link'; back.href = home.href; back.textContent = '↩ 教材一覧へ戻る';
    back.dataset.noTap = ''; back.addEventListener('click', e => e.stopPropagation());
    const button = document.createElement('button');
    button.id = 'seed-print-button'; button.type = 'button'; button.textContent = '印刷';
    button.title = 'この教材を、解答入り・1ページ1スライドで印刷'; button.dataset.noTap = '';
    button.addEventListener('click', e => {
      e.stopPropagation(); const url = new URL(printUrl); url.searchParams.set('auto', '1');
      const opened = window.open(url.href, '_blank');
      if (!opened) location.href = url.href;
    });
    button.addEventListener('keydown', e => e.stopPropagation()); toolbar.append(button);
    toolbar.classList.add('seed-print-toolbar');
    const style = document.createElement('style');
    style.textContent = `.seed-print-toolbar{max-width:calc(100vw - 12px)!important;overflow-x:auto;justify-content:flex-start!important}.seed-print-toolbar>*{flex-shrink:0}#seed-catalog-link,#seed-print-button{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;padding:6px 10px;border:1px solid #99856a;border-radius:5px;background:#534b3e;color:#fff4dc;text-decoration:none;font:600 13px/1.4 "Yu Gothic",sans-serif;cursor:pointer}#seed-print-button{background:#24566b}#seed-catalog-link:focus-visible,#seed-print-button:focus-visible{outline:3px solid #f0c778;outline-offset:2px}@media print{.toolbar,#toolbar,.controls,#controls{display:none!important}}`;
    document.head.append(style);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, {once:true}); else install();
})();
