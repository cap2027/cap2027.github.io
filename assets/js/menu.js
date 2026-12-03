// Mobile menu toggle + click/keyboard support for drop-down menus.
(function () {
  var nav = document.querySelector('.mainmenu');
  if (!nav) return;
  var toggle = nav.querySelector('.menu-toggle');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('.sub-toggle').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var li = btn.parentElement;
      var wasOpen = li.classList.contains('open');
      nav.querySelectorAll('.has-sub.open').forEach(function (x) {
        x.classList.remove('open');
        x.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', function () {
    nav.querySelectorAll('.has-sub.open').forEach(function (x) { x.classList.remove('open'); });
  });
})();
