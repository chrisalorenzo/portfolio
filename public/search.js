// Site search: a dialog over the static Pagefind index in /pagefind/.
// Opens from the header button, "/" (when not typing) or Cmd/Ctrl-K.
// Shared by the portfolio and the blog; change it in both or in neither.
(() => {
  const dlg = document.getElementById('search');
  if (!dlg) return;
  const form = dlg.querySelector('form');
  const input = dlg.querySelector('input');
  const list = dlg.querySelector('.search-results');
  const status = dlg.querySelector('.search-status');
  let pagefind;
  let timer;
  let seq = 0;

  const load = () => {
    pagefind ??= import('/pagefind/pagefind.js').then(async (m) => {
      await m.options({ excerptLength: 22 });
      m.init();
      return m;
    });
    return pagefind;
  };

  const open = () => {
    if (dlg.open) return;
    dlg.showModal();
    input.select();
    load().catch(() => {
      status.textContent = 'Search is not available in this build.';
    });
  };

  for (const b of document.querySelectorAll('[data-search-open]')) b.addEventListener('click', open);
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    const cmdK = e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey);
    const slash = e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey;
    if (cmdK || slash) {
      e.preventDefault();
      open();
    }
  });
  dlg.querySelector('.search-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });

  // Excerpts come back as text with <mark> around the hits. Build them as
  // text nodes so nothing from the index is ever parsed as HTML.
  const excerpt = (raw) => {
    const span = document.createElement('span');
    raw.split(/(<mark>.*?<\/mark>)/g).forEach((part) => {
      const hit = /^<mark>(.*)<\/mark>$/.exec(part);
      const text = (hit ? hit[1] : part).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
      if (hit) {
        const m = document.createElement('mark');
        m.textContent = text;
        span.append(m);
      } else if (text) span.append(text);
    });
    return span;
  };

  const run = async () => {
    const q = input.value.trim();
    const mine = ++seq;
    if (!q) {
      list.replaceChildren();
      status.textContent = '';
      return;
    }
    const m = await load();
    const res = await m.search(q);
    const data = await Promise.all(res.results.slice(0, 8).map((r) => r.data()));
    if (mine !== seq) return;
    list.replaceChildren(
      ...data.map((d) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = d.url;
        const title = document.createElement('strong');
        title.textContent = d.meta.title || d.url;
        a.append(title, excerpt(d.excerpt || ''));
        li.append(a);
        return li;
      }),
    );
    const n = res.results.length;
    status.textContent = n ? `${n} result${n === 1 ? '' : 's'}${n > 8 ? ', top 8 shown' : ''}. Enter opens the first.` : 'No results.';
  };

  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(run, 100);
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearTimeout(timer);
    await run();
    const first = list.querySelector('a');
    if (first) location.href = first.href;
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const links = [...list.querySelectorAll('a')];
    if (!links.length) return;
    e.preventDefault();
    const i = links.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') (links[i + 1] || links[0]).focus();
    else if (i <= 0) input.focus();
    else links[i - 1].focus();
  });
})();
