/* LocaFiles — petits compléments du site. Tout le contenu se lit sans ce fichier. */
(function () {
  'use strict';

  /* ---------- Téléchargements : mettre en avant la version faite pour cet appareil ---------- */
  function platform() {
    var ua = navigator.userAgent || '';
    var hint = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    if (/android/i.test(ua)) return 'android';
    // Un iPad récent se présente comme un Mac : l'écran tactile le trahit.
    if (/iPhone|iPad|iPod/.test(ua) || (/Mac/.test(hint) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Win/i.test(hint) || /Windows/i.test(ua)) return 'windows';
    if (/Mac/i.test(hint) || /Macintosh/i.test(ua)) return 'mac';
    if (/Linux|X11|CrOS/i.test(hint + ' ' + ua)) return 'linux';
    return '';
  }

  var grid = document.querySelector('[data-downloads]');
  if (grid) {
    var mine = grid.querySelector('[data-platform="' + platform() + '"]');
    if (mine) {
      mine.classList.add('is-yours');
      var badge = document.createElement('span');
      badge.className = 'dl-yours';
      badge.textContent = grid.getAttribute('data-yours') || '';
      mine.appendChild(badge);
    }
  }
})();
