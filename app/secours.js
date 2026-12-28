/*
 * Écran de secours : LocaFiles ne peut pas démarrer, le plus souvent parce que le navigateur (ou, sur
 * Android, « Android System WebView ») est trop ancien. Le programme principal ne se lit alors même pas.
 *
 * Ce fichier est chargé avant tous les autres et ne dépend d'aucun. Il est écrit dans le JavaScript d'il y
 * a quinze ans (ni « const », ni « => », ni gabarits) : il doit marcher là où le reste ne marche pas.
 * Il n'agit que sur une vraie erreur, jamais parce que le démarrage est lent.
 */
(function () {
  var agent = navigator.userAgent || '';
  var shown = false;

  /** Que mettre à jour, en français et en anglais. */
  function advice() {
    if (/Android/.test(agent)) {
      // Application installée : son moteur est un composant d'Android, mis à jour par le Play Store.
      if (/; wv\)/.test(agent) || window.androidBridge)
        return [
          'Ouvrez le Play Store, cherchez « Android System WebView », puis touchez « Mettre à jour ». Faites la même chose pour « Google Chrome ». Rouvrez ensuite LocaFiles.',
          'Open the Play Store, search for “Android System WebView”, then tap “Update”. Do the same for “Google Chrome”. Then open LocaFiles again.'
        ];
      return ['Ouvrez le Play Store et mettez votre navigateur à jour, par exemple « Google Chrome ». Rouvrez ensuite LocaFiles.', 'Open the Play Store and update your browser, for example “Google Chrome”. Then open LocaFiles again.'];
    }
    if (/iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1))
      return ['Ouvrez « Réglages », « Général », puis « Mise à jour logicielle ». Rouvrez ensuite LocaFiles.', 'Open “Settings”, “General”, then “Software Update”. Then open LocaFiles again.'];
    return ['Mettez votre navigateur à jour, ou ouvrez LocaFiles avec Google Chrome ou Microsoft Edge.', 'Update your browser, or open LocaFiles with Google Chrome or Microsoft Edge.'];
  }

  function preferred() {
    var saved = null;
    try {
      saved = localStorage.getItem('safeloc.lang');
    } catch (e) {
      /* stockage indisponible */
    }
    var wanted = saved ? [saved] : navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'fr'];
    for (var i = 0; i < wanted.length; i++) {
      var code = wanted[i].toLowerCase().split('-')[0];
      if (code === 'fr' || code === 'en') return code;
    }
    return 'en';
  }

  function add(parent, tag, text, style) {
    var el = document.createElement(tag);
    if (text) el.appendChild(document.createTextNode(text.replace(/« /g, '«\u00a0').replace(/ ([»?!:;])/g, '\u00a0$1')));
    if (style) el.style.cssText = style;
    parent.appendChild(el);
    return el;
  }

  /** `loading` : le programme n'est pas arrivé (connexion coupée) ; sinon il est arrivé et n'a pas pu se lancer. */
  function show(loading) {
    if (shown) return;
    shown = true;
    var how = advice();
    var fr = {
      lang: 'fr',
      title: 'LocaFiles ne peut pas démarrer',
      why: loading ? 'Une partie de LocaFiles n’a pas pu être chargée. Vérifiez votre connexion à Internet, puis touchez « Réessayer ».' : 'Le plus souvent, un programme de cet appareil est trop ancien pour LocaFiles.',
      how: loading ? '' : how[0],
      safe: 'Vos fichiers ne sont pas touchés.',
      again: 'Réessayer'
    };
    var en = {
      lang: 'en',
      title: 'LocaFiles cannot start',
      why: loading ? 'Part of LocaFiles could not be loaded. Check your Internet connection, then tap “Try again”.' : 'Most often, a program on this device is too old for LocaFiles.',
      how: loading ? '' : how[1],
      safe: 'Your files are not affected.',
      again: 'Try again'
    };
    var texts = preferred() === 'fr' ? [fr, en] : [en, fr];
    // Un élément à part, hors de celui de l'application : si elle démarre malgré tout, rien ne la gêne.
    var box = add(document.body, 'div', '', 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483647;overflow:auto;background:#03182d;color:#fff;font:18px/1.5 system-ui,-apple-system,Roboto,Arial,sans-serif');
    box.id = 'secours';
    box.setAttribute('role', 'alert');
    var page = add(box, 'div', '', 'max-width:560px;margin:0 auto;padding:48px 24px');
    for (var i = 0; i < texts.length; i++) {
      var part = add(page, 'div', '', i ? 'margin-top:32px;padding-top:32px;border-top:1px solid #4a6078' : '');
      part.lang = texts[i].lang;
      add(part, i ? 'h2' : 'h1', texts[i].title, 'margin:0 0 12px;font-size:24px;line-height:1.3;color:#fff');
      add(part, 'p', texts[i].why, 'margin:0 0 12px');
      if (texts[i].how) add(part, 'p', texts[i].how, 'margin:0 0 12px');
      add(part, 'p', texts[i].safe, 'margin:0 0 20px');
      var button = add(part, 'button', texts[i].again, 'min-height:48px;padding:10px 24px;border:0;border-radius:12px;background:#fff;color:#03182d;font:inherit;font-weight:600;cursor:pointer');
      button.type = 'button';
      button.onclick = function () {
        location.reload();
      };
    }
  }

  /**
   * Chrome et WebView avant la version 97 : la page s'ouvrirait, mais la politique de sécurité y interdit le
   * calcul des empreintes, et aucune copie n'aboutirait. On essaie vraiment ; le numéro seul ne suffit pas.
   */
  function cannotCopy() {
    var version = /Chrom(?:e|ium)\/(\d+)/.exec(agent);
    if (!version || Number(version[1]) >= 97) return false;
    try {
      new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0]));
      return false;
    } catch (e) {
      return true;
    }
  }

  if (!('noModule' in document.createElement('script')) || cannotCopy()) {
    // Rien d'autre ne doit démarrer derrière ce message, surtout pas une sauvegarde automatique.
    // (Pas window.stop() : la page ne s'afficherait plus du tout.)
    var stop = document.createElement('meta');
    stop.httpEquiv = 'Content-Security-Policy';
    stop.content = "script-src 'none'";
    document.head.appendChild(stop);
    document.addEventListener('DOMContentLoaded', function () {
      show(false);
    });
    return;
  }

  /** L'application a affiché quelque chose. */
  function started() {
    var root = document.getElementById('root');
    return !!(root && root.firstChild);
  }

  /** Une erreur est survenue : si, la page entièrement chargée, l'application n'a toujours rien affiché, on le dit. */
  function check(loading) {
    function later() {
      setTimeout(function () {
        if (started()) return;
        show(loading);
        // L'application a fini par s'ouvrir (appareil très lent) : le message ne doit pas la cacher.
        var watch = setInterval(function () {
          if (!started()) return;
          clearInterval(watch);
          var box = document.getElementById('secours');
          if (box) box.parentNode.removeChild(box);
        }, 500);
      }, 1500);
    }
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later);
  }

  window.addEventListener(
    'error',
    function (event) {
      var target = event.target;
      if (target && target !== window) {
        // Un fichier qui n'arrive pas : seul le programme principal empêche de démarrer.
        if (target.tagName === 'SCRIPT' && target.type === 'module') check(true);
      } else check(false);
    },
    true
  );
})();
