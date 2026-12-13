(function () {
  'use strict';

  var ENDPOINT = 'https://splitforms.com/api/submit';
  var ACCESS_KEY = '7843b40afd044f69b1e8bcf8cfb564af';
  var form = document.getElementById('contactForm');
  var submit = document.getElementById('formSubmit');
  var status = document.getElementById('formStatus');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    submit.disabled = true;
    status.textContent = '送信しています。しばらくお待ちください。';

    var data = new URLSearchParams(new FormData(form));
    data.set('access_key', ACCESS_KEY);
    if (data.get('website')) data.set('botcheck', data.get('website'));
    data.delete('website');

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
    }).then(async function (response) {
      var result = await response.json();
      if (!response.ok || result.success !== true) {
        var code = /^[a-z_]{1,40}$/.test(result.code || '') ? ' ' + result.code : '';
        throw new Error('SplitForms HTTP ' + response.status + code);
      }
      sessionStorage.setItem('apocal-contact-complete', String(Date.now()));
      window.location.assign('/contact/thanks.html');
    }).catch(function (error) {
      console.warn('Contact form submit failed:', error.name,
        /^SplitForms HTTP /.test(error.message) ? error.message : '');
      submit.disabled = false;
      status.textContent = '送信に失敗しました。時間をおいて再度お試しください。';
    });
  });
})();
