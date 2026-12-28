/*
 * Chargé avant le reste, sur les pages qui montrent des démos : annonce tout de suite que le script est là, pour que
 * la version à lire ne s'affiche pas un instant avant de disparaître. Si les démos ne démarrent pas, elle revient.
 */
(function (root) {
  root.classList.add('js-demo');
  document.addEventListener('DOMContentLoaded', function () {
    if (!root.classList.contains('demo-ready')) root.classList.remove('js-demo');
  });
})(document.documentElement);
