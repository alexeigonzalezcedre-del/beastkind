/* Beastkind – Beast Detective Kit form (EN + ES).
   Uses a neutral age screen (birth year) + 18+ checkbox (COPPA).
   Each page sets data-form-id (one email-service form per language) and data-lang. */
(function () {
  var box = document.getElementById('kitbox'); if (!box) return;
  var es = box.dataset.lang === 'es';
  var t = es ? {
    pick: 'Año de nacimiento', send: 'Enviando…',
    ok: '🎉 ¡Listo! Revisa tu correo: ahí está tu Kit de Detective.',
    kid: 'Este formulario es para adultos. ¡Pide a tu papá, tu mamá o tu maestra que lo pidan por ti!',
    err: 'Ups, algo falló. Inténtalo de nuevo o escríbenos a beastkindbooks@gmail.com.',
    need: 'Elige tu año de nacimiento y marca la casilla.'
  } : {
    pick: 'Year of birth', send: 'Sending…',
    ok: '🎉 Done! Check your inbox: your Detective Kit is on its way.',
    kid: 'This form is for grown-ups. Ask a parent or teacher to get the kit for you!',
    err: 'Oops, something went wrong. Please try again or email beastkindbooks@gmail.com.',
    need: 'Choose your year of birth and tick the box.'
  };
  var f = box.querySelector('form'), m = box.querySelector('.kitmsg'), sel = f.querySelector('select');
  var y = new Date().getFullYear();
  sel.innerHTML = '<option value="">' + t.pick + '</option>';
  for (var i = y; i >= y - 100; i--) sel.innerHTML += '<option>' + i + '</option>';
  function block() { f.style.display = 'none'; m.textContent = t.kid; }
  try { if (localStorage.getItem('bk_kid')) block(); } catch (e) {}
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var yr = parseInt(sel.value, 10);
    if (!yr || !f.adult.checked) { m.textContent = t.need; return; }
    if (y - yr < 18) { try { localStorage.setItem('bk_kid', '1'); } catch (e) {} block(); return; }
    m.textContent = t.send;
    var d = new FormData(); d.append('email_address', f.email.value); d.append('fields[language]', box.dataset.lang);
    fetch('https://app.kit.com/forms/' + box.dataset.formId + '/subscriptions', { method: 'POST', body: d, headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { if (j.status === 'failed') throw 0; m.textContent = t.ok; f.reset(); })
      .catch(function () { m.textContent = t.err; });
  });
})();
