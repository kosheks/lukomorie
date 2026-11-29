// Лукоморье · Lukomorie — small progressive enhancements.
// Every page reads fine without this file; it adds the About menu,
// the schedule and media filters, and the policies accordion.
(function () {
  'use strict';

  // Controls that only make sense with JavaScript are shipped hidden.
  document.querySelectorAll('.lk-js-only').forEach(function (el) { el.hidden = false; });

  // Hamburger: on narrow screens the nav and Enroll button sit in a panel
  // that is collapsed until the Menu button opens it (see site.css).
  var burger = document.querySelector('.lk-burger');
  var panel = document.getElementById('lk-navpanel');
  if (burger && panel) {
    var setMenu = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
    };
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true' && getComputedStyle(burger).display !== 'none') {
        setMenu(false);
        burger.focus();
      }
    });
  }

  // Header dropdowns (About, Classes). Opening one closes the others.
  var dropdowns = [];
  document.querySelectorAll('.lk-dropdown > button[aria-controls]').forEach(function (btn) {
    var menu = document.getElementById(btn.getAttribute('aria-controls'));
    if (!menu) return;
    var dd = {
      btn: btn,
      menu: menu,
      set: function (open) {
        btn.setAttribute('aria-expanded', String(open));
        menu.hidden = !open;
      },
    };
    dropdowns.push(dd);
    btn.addEventListener('click', function () {
      // In the mobile menu the sub-pages are always shown, so there is nothing to toggle.
      if (burger && getComputedStyle(burger).display !== 'none') return;
      var open = btn.getAttribute('aria-expanded') !== 'true';
      dropdowns.forEach(function (other) { if (other !== dd) other.set(false); });
      dd.set(open);
    });
  });
  document.addEventListener('click', function (e) {
    dropdowns.forEach(function (dd) {
      if (!dd.btn.contains(e.target) && !dd.menu.contains(e.target)) dd.set(false);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    dropdowns.forEach(function (dd) {
      if (dd.btn.getAttribute('aria-expanded') === 'true') {
        dd.set(false);
        dd.btn.focus();
      }
    });
  });

  // Pill filters: buttons in [data-filter] show only items whose data-key matches.
  document.querySelectorAll('[data-filter]').forEach(function (group) {
    var section = group.closest('section');
    var items = section.querySelectorAll('[data-key]');
    var buttons = group.querySelectorAll('button[data-value]');
    var status = section.querySelector('[role="status"]');
    var caption = section.querySelector('caption[data-all]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-value');
        var shown = 0;
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        items.forEach(function (item) {
          var match = value === 'all' || item.getAttribute('data-key') === value;
          item.hidden = !match;
          if (match) shown++;
        });
        if (status) {
          var tpl = status.getAttribute(shown === 1 ? 'data-count-one' : 'data-count-other');
          status.textContent = tpl.replace('{n}', shown);
        }
        if (caption) {
          caption.textContent = value === 'all'
            ? caption.getAttribute('data-all')
            : caption.getAttribute('data-day') + btn.getAttribute('data-name');
        }
      });
    });
  });

  // Policies accordion: all panels are open in the HTML; keep only the first open.
  var accordion = document.querySelector('[data-accordion]');
  if (accordion) {
    var toggles = accordion.querySelectorAll('.lk-acc');
    var allBtn = document.querySelector('[data-accordion-all]');
    var setPanel = function (btn, open) {
      btn.setAttribute('aria-expanded', String(open));
      document.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
    };
    var syncAll = function () {
      if (!allBtn) return;
      var allOpen = Array.prototype.every.call(toggles, function (b) { return b.getAttribute('aria-expanded') === 'true'; });
      allBtn.textContent = allBtn.getAttribute(allOpen ? 'data-collapse' : 'data-expand');
      allBtn.dataset.open = allOpen ? '1' : '';
    };
    toggles.forEach(function (btn, i) {
      setPanel(btn, i === 0);
      btn.addEventListener('click', function () {
        setPanel(btn, btn.getAttribute('aria-expanded') !== 'true');
        syncAll();
      });
    });
    if (allBtn) {
      allBtn.addEventListener('click', function () {
        var open = !allBtn.dataset.open;
        toggles.forEach(function (b) { setPanel(b, open); });
        syncAll();
      });
    }
    syncAll();
  }
})();
