/* Protection : empêche l'enregistrement des images et la copie du texte. */
(function () {
  var css =
    'html,body{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'input,textarea,[contenteditable]{-webkit-user-select:text;user-select:text}' +
    'img,video,picture,svg{-webkit-user-drag:none;user-drag:none;-webkit-touch-callout:none}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function editable(el) {
    return el && el.closest && el.closest('input,textarea,[contenteditable]');
  }

  // Clic droit (menu « Enregistrer l'image », « Copier »)
  document.addEventListener('contextmenu', function (e) {
    if (!editable(e.target)) e.preventDefault();
  });
  // Glisser une image vers le bureau
  document.addEventListener('dragstart', function (e) {
    if (!editable(e.target)) e.preventDefault();
  });
  // Sélection, copie, coupe
  ['selectstart', 'copy', 'cut'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (!editable(e.target)) e.preventDefault();
    });
  });
  // Raccourcis : Ctrl/Cmd + C, A, S, U, P, X et outils de développement
  document.addEventListener('keydown', function (e) {
    if (editable(e.target)) return;
    var k = (e.key || '').toLowerCase();
    var mod = e.ctrlKey || e.metaKey;
    if (
      (mod && ['c', 'a', 's', 'u', 'p', 'x'].indexOf(k) !== -1) ||
      k === 'f12' ||
      (mod && e.shiftKey && ['i', 'j', 'c'].indexOf(k) !== -1) ||
      (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].indexOf(k) !== -1)
    ) {
      e.preventDefault();
    }
  });

  // Vidéos : retirer le bouton de téléchargement
  function lockMedia(root) {
    (root.querySelectorAll ? root : document).querySelectorAll('video').forEach(function (v) {
      v.setAttribute('controlsList', 'nodownload noremoteplayback');
      v.setAttribute('disablePictureInPicture', '');
    });
    (root.querySelectorAll ? root : document).querySelectorAll('img').forEach(function (img) {
      img.setAttribute('draggable', 'false');
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    lockMedia(document);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (n) {
          if (n.nodeType === 1) lockMedia(n.parentNode || n);
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  });
})();
