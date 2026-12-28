/* Shared color preference. Keep the setting across page navigation. */
(function () {
  const root = document.documentElement;
  root.dataset.layout = 'artistic';
  const options = {theme: ['dark', 'light']};
  const key = name => 'ot-portfolio-' + name;
  function saved(name) {
    try { return localStorage.getItem(key(name)); } catch { return null; }
  }
  function sync() {
    for (const name of Object.keys(options)) {
      document.querySelectorAll('[data-view-' + name + ']').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset['view' + name[0].toUpperCase() + name.slice(1)] === root.dataset[name]));
      });
    }
  }
  function set(name, value, persist = true) {
    if (!options[name]?.includes(value)) return;
    root.dataset[name] = value;
    if (persist) { try { localStorage.setItem(key(name), value); } catch { /* storage unavailable */ } }
    sync();
    window.dispatchEvent(new Event('portfolio-view-change'));
  }
  for (const name of Object.keys(options)) set(name, options[name].includes(saved(name)) ? saved(name) : options[name][0], false);
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-view-theme]');
    if (!button) return;
    set("theme", button.dataset.viewTheme);
  });
  document.addEventListener('DOMContentLoaded', sync);
  new MutationObserver(records => {
    if (records.some(record => Array.from(record.addedNodes).some(node => node.nodeType === 1 && (node.matches?.('.view-controls') || node.querySelector?.('.view-controls'))))) sync();
  }).observe(root, {childList:true, subtree:true});
  window.addEventListener('storage', event => {
    for (const name of Object.keys(options)) if (event.key === key(name)) set(name, event.newValue || options[name][0], false);
  });
})();