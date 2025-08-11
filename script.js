function switchLang() {
    const elements = document.querySelectorAll('[data-en]');
    const currentLang = document.body.getAttribute('data-lang') || 'en';
    const newLang = currentLang === 'en' ? 'ua' : 'en';
    document.body.setAttribute('data-lang', newLang);
    elements.forEach(el => {
        el.textContent = el.getAttribute('data-' + newLang);
    });
}