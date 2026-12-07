/* Bouton WhatsApp flottant, présent sur toutes les pages. */
(function () {
  var css =
    '.wa-flottant{position:fixed;right:20px;bottom:20px;z-index:9999;width:56px;height:56px;border-radius:50%;' +
    'background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;' +
    'box-shadow:0 4px 14px rgba(0,0,0,.3);transition:transform .2s ease,box-shadow .2s ease}' +
    '.wa-flottant:hover{transform:scale(1.08);box-shadow:0 6px 20px rgba(0,0,0,.4)}' +
    '.wa-flottant svg{width:30px;height:30px}' +
    '@media (max-width:600px){.wa-flottant{right:16px;bottom:16px;width:52px;height:52px}}';

  function ajouter() {
    if (document.querySelector('.wa-flottant')) return;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var a = document.createElement('a');
    a.className = 'wa-flottant';
    a.href = 'https://wa.me/212708986812';
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Contact Zakaria on WhatsApp');
    a.title = 'Contact me on WhatsApp';
    a.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.46-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.23-.73-.66-1.23-1.47-1.37-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.88 2.4 1 2.56c.12.17 1.74 2.65 4.21 3.72.59.25 1.05.41 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg>';
    document.body.appendChild(a);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ajouter);
  else ajouter();
})();
