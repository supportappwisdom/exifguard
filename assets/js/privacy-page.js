(function () {
  'use strict';

  var content = window.EXIFGUARD_PRIVACY;
  var title = document.getElementById('policy-title');
  var updated = document.getElementById('policy-updated');
  var intro = document.getElementById('policy-intro');
  var sections = document.getElementById('policy-sections');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));

  function render(lang) {
    var policy = content[lang] || content.en;
    document.documentElement.lang = lang;
    document.title = 'ExifGuard · ' + policy.title;
    title.textContent = policy.title;
    updated.textContent = policy.updated;
    intro.textContent = policy.intro;
    sections.replaceChildren();

    policy.sections.forEach(function (item) {
      var section = document.createElement('section');
      section.className = 'policy-section';
      var heading = document.createElement('h2');
      heading.textContent = item.title;
      var body = document.createElement('p');
      body.textContent = item.body;
      section.appendChild(heading);
      section.appendChild(body);
      sections.appendChild(section);
    });

    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
    try {
      localStorage.setItem('exifguard-privacy-lang', lang);
    } catch (error) {
      // Language persistence is optional; private browsing may reject storage.
    }
  }

  var requested = '';
  try {
    requested = new URLSearchParams(window.location.search).get('lang') || '';
  } catch (error) {
    // URLSearchParams is available in current browsers; ignore if unavailable.
  }

  var saved = requested;
  if (!content[saved]) {
    try {
      saved = localStorage.getItem('exifguard-privacy-lang') || 'en';
    } catch (error) {
      // Use the browser language when storage is unavailable.
    }
  }
  if (!content[saved]) {
    var browserLang = navigator.language || 'en';
    saved = browserLang.indexOf('zh-Hant') === 0 || browserLang.indexOf('zh-TW') === 0 || browserLang.indexOf('zh-HK') === 0
      ? 'zh-Hant'
      : browserLang.indexOf('zh') === 0
        ? 'zh'
        : browserLang.indexOf('de') === 0
          ? 'de'
          : browserLang.indexOf('ja') === 0
            ? 'ja'
            : 'en';
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      render(button.dataset.lang);
    });
  });
  render(saved);
})();
