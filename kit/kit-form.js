/* Beastkind – Beast Detective Kit form (EN + ES forms; PT/FR/DE/IT/JA use the EN form and show a link to the kit PDF in their language).
   Uses a neutral age screen (birth year) + 18+ checkbox (COPPA).
   Each page sets data-form-id (one email-service form per language) and data-lang. */
(function () {
  var box = document.getElementById('kitbox'); if (!box) return;
  var L = {
    en: { pick: 'Year of birth', send: 'Sending…',
      ok: '🎉 Done! Check your inbox: your Detective Kit is on its way.',
      kid: 'This form is for grown-ups. Ask a parent or teacher to get the kit for you!',
      err: 'Oops, something went wrong. Please try again or email contact@beastkind.com.',
      need: 'Choose your year of birth and tick the box.' },
    es: { pick: 'Año de nacimiento', send: 'Enviando…',
      ok: '🎉 ¡Listo! Revisa tu correo: ahí está tu Kit de Detective.',
      kid: 'Este formulario es para adultos. ¡Pide a tu papá, tu mamá o tu maestra que lo pidan por ti!',
      err: 'Ups, algo falló. Inténtalo de nuevo o escríbenos a contact@beastkind.com.',
      need: 'Elige tu año de nacimiento y marca la casilla.' },
    pt: { pick: 'Ano de nascimento', send: 'Enviando…',
      ok: '🎉 Pronto! Confira seu e-mail (os e-mails, por enquanto, são em inglês). E aqui está o kit em português:', file: 'kit-detetive-beasts-pt.pdf', dl: 'Baixar o kit (PDF)',
      kid: 'Este formulário é para adultos. Peça para sua mãe, seu pai ou seu professor pedirem por você!',
      err: 'Ops, algo deu errado. Tente de novo ou escreva para contact@beastkind.com.',
      need: 'Escolha seu ano de nascimento e marque a caixa.' },
    fr: { pick: 'Année de naissance', send: 'Envoi…',
      ok: '🎉 C’est fait ! Regardez vos e-mails (en anglais pour l’instant). Et voici le kit en français :', file: 'kit-detective-beasts-fr.pdf', dl: 'Télécharger le kit (PDF)',
      kid: 'Ce formulaire est pour les adultes. Demande à un parent ou à ton enseignant de le faire pour toi !',
      err: 'Oups, une erreur est survenue. Réessayez ou écrivez à contact@beastkind.com.',
      need: 'Choisissez votre année de naissance et cochez la case.' },
    de: { pick: 'Geburtsjahr', send: 'Wird gesendet…',
      ok: '🎉 Fertig! Schauen Sie in Ihr Postfach (E-Mails vorerst auf Englisch). Und hier ist das Set auf Deutsch:', file: 'beast-detektiv-set-de.pdf', dl: 'Set herunterladen (PDF)',
      kid: 'Dieses Formular ist für Erwachsene. Bitte deine Eltern oder deine Lehrkraft, es für dich auszufüllen!',
      err: 'Hoppla, etwas ist schiefgelaufen. Bitte erneut versuchen oder an contact@beastkind.com schreiben.',
      need: 'Wählen Sie Ihr Geburtsjahr und setzen Sie das Häkchen.' },
    it: { pick: 'Anno di nascita', send: 'Invio…',
      ok: '🎉 Fatto! Controlla la posta (per ora le e-mail sono in inglese). Ed ecco il kit in italiano:', file: 'kit-detective-beasts-it.pdf', dl: 'Scarica il kit (PDF)',
      kid: 'Questo modulo è per gli adulti. Chiedi a un genitore o all’insegnante di farlo per te!',
      err: 'Ops, qualcosa è andato storto. Riprova o scrivi a contact@beastkind.com.',
      need: 'Scegli l’anno di nascita e spunta la casella.' },
    ja: { pick: '生まれた年', send: '送信中…',
      ok: '🎉 完了！ メールを確認してください（メールは今のところ英語です）。日本語のキットはこちら：', file: 'beast-tantei-kit-ja.pdf', dl: 'キットをダウンロード（PDF）',
      kid: 'このフォームは大人用です。おうちの人や先生にたのんでね！',
      err: 'エラーが発生しました。もう一度お試しいただくか、contact@beastkind.com までご連絡ください。',
      need: '生まれた年を選び、チェックを入れてください。' }
  };
  var t = L[box.dataset.lang] || L.en;
  var f = box.querySelector('form'), m = box.querySelector('.kitmsg'), sel = f.querySelector('select');
  function ev(n) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'kit-' + n + '-' + (box.dataset.lang || 'en'), title: 'Kit ' + n, event: true }); } catch (e) {} }
  var started = false;
  f.addEventListener('focusin', function () { if (!started) { started = true; ev('start'); } });
  var y = new Date().getFullYear();
  sel.innerHTML = '<option value="">' + t.pick + '</option>';
  for (var i = y; i >= y - 100; i--) sel.innerHTML += '<option>' + i + '</option>';
  function block() { f.style.display = 'none'; m.textContent = t.kid; }
  try { if (localStorage.getItem('bk_kid')) block(); } catch (e) {}
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var yr = parseInt(sel.value, 10);
    if (!yr || !f.adult.checked) { m.textContent = t.need; ev('incomplete'); return; }
    if (y - yr < 18) { try { localStorage.setItem('bk_kid', '1'); } catch (e) {} ev('under18'); block(); return; }
    m.textContent = t.send;
    var d = new FormData(); d.append('email_address', f.email.value); d.append('fields[language]', box.dataset.lang);
    fetch('https://app.kit.com/forms/' + box.dataset.formId + '/subscriptions', { method: 'POST', body: d, headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { if (j.status === 'failed') throw 0; m.textContent = t.ok; ev('ok'); if (t.file) { var k = document.createElement('a'); k.href = '../kit/' + t.file; k.target = '_blank'; k.rel = 'noopener'; k.textContent = ' ' + t.dl; k.style.fontWeight = '800'; m.appendChild(k); } f.reset(); })
      .catch(function () { m.textContent = t.err; ev('error'); });
  });
})();
