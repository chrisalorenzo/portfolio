for (const opener of document.querySelectorAll('[data-diagram-open]')) {
  const dialog = document.getElementById(opener.dataset.diagramOpen);
  if (typeof dialog?.showModal !== 'function') continue;

  opener.hidden = false;
  opener.addEventListener('click', () => dialog.showModal());
}
