(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('site-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // FAQ accordion: one open at a time
  var questions = Array.prototype.slice.call(document.querySelectorAll('.faq__q'));
  function setOpen(btn, open) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.faq__sign').textContent = open ? '−' : '+';
    if (panel) panel.hidden = !open;
  }
  questions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wasOpen = btn.getAttribute('aria-expanded') === 'true';
      questions.forEach(function (b) { setOpen(b, false); });
      if (!wasOpen) setOpen(btn, true);
    });
  });

  // Estimate form
  var form = document.getElementById('estimate-form');
  var thanks = document.getElementById('form-thanks');
  if (form && thanks) {
    var errorEl = form.querySelector('.form__error');
    var submitBtn = form.querySelector('button[type="submit"]');

    function showError(msg) {
      errorEl.textContent = msg;
      errorEl.hidden = false;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errorEl.hidden = true;

      var invalid = null;
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.willValidate) return;
        var ok = el.checkValidity();
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !invalid) invalid = el;
      });
      if (invalid) {
        showError('Please add your name and phone number so we can reach you.');
        invalid.focus();
        return;
      }

      function done() {
        form.hidden = true;
        thanks.hidden = false;
        thanks.focus();
      }

      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {
        // No form service connected yet: don't pretend the request was sent.
        errorEl.innerHTML = 'Online requests aren’t connected yet. Please call or text <a href="tel:+19283104849">928-310-4849</a> and we’ll set up your free inspection.';
        errorEl.hidden = false;
        return;
      }

      submitBtn.disabled = true;
      fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      }).then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        done();
      }).catch(function () {
        showError('Sorry, something went wrong sending your request. Please call or text 928-310-4849.');
      }).then(function () {
        submitBtn.disabled = false;
      });
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
