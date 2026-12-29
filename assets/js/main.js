(() => {
  const root = document.documentElement;
  const lang = document.querySelector('#lang');
  const theme = document.querySelector('#theme');
  const nodes = [...document.querySelectorAll('[data-en]')];
  nodes.forEach(n => n.dataset.pt = n.textContent);
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k,v) => { try { localStorage.setItem(k,v); } catch {} };
  function language(v) {
    root.lang = v === 'en' ? 'en' : 'pt-BR';
    nodes.forEach(n => n.textContent = n.dataset[v]);
    lang.textContent = v === 'en' ? 'PT' : 'EN';
    lang.setAttribute('aria-label', v === 'en' ? 'Mudar para português' : 'Switch to English');
    theme.setAttribute('aria-label', v === 'en' ? 'Toggle color theme' : 'Alternar tema de cores');
    set('lc-lang',v);
  }
  function appearance(v) {
    root.dataset.theme = v;
    theme.setAttribute('aria-pressed', String(v === 'light'));
    theme.textContent = v === 'light' ? '☾' : '☀';
    set('lc-theme',v);
  }
  language(get('lc-lang') === 'en' ? 'en' : 'pt');
  appearance(get('lc-theme') === 'light' ? 'light' : 'dark');
  lang.addEventListener('click', () => language(root.lang === 'en' ? 'pt' : 'en'));
  theme.addEventListener('click', () => appearance(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelectorAll('[data-category]').forEach(x => x.hidden = b.dataset.filter !== 'all' && x.dataset.category !== b.dataset.filter);
  }));
})();
