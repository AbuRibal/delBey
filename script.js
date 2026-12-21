document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEYS = {
        lang: 'delbey_lang',
        theme: 'delbey_theme'
    };

    let currentLanguage = localStorage.getItem(STORAGE_KEYS.lang) || 'ar';
    let currentTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
    let currentActiveSection = 'all';

    const searchInput = document.getElementById('menuSearch');
    const clearSearchBtn = document.getElementById('clearSearch');
    const noResultsEl = document.getElementById('noResults');
    const languageBtn = document.getElementById('languageBtn');
    const themeBtn = document.getElementById('themeBtn');

    function init() {
        setupEventListeners();
        updateLanguage(currentLanguage);
        updateTheme(currentTheme);
        showSection(currentActiveSection);
    }

    function setupEventListeners() {
        languageBtn.addEventListener('click', toggleLanguage);
        themeBtn.addEventListener('click', toggleTheme);

        document.querySelectorAll('.nav-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const sectionId = btn.getAttribute('data-section');
                if (searchInput && searchInput.value.trim() !== '') {
                    searchInput.value = '';
                    clearSearchBtn.classList.remove('visible');
                }
                showSection(sectionId);
            });
        });

        document.querySelectorAll('.size-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const card = btn.closest('.dish-card');
                const newPrice = btn.getAttribute('data-price');

                card.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');

                updatePrice(card, newPrice);
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', handleSearch);
        }

        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', () => {
                searchInput.value = '';
                clearSearchBtn.classList.remove('visible');
                noResultsEl.style.display = 'none';
                document.querySelectorAll('.dish-card').forEach((card) => {
                    card.style.display = '';
                });
                showSection(currentActiveSection);
                searchInput.focus();
            });
        }
    }

    function handleSearch() {
        const query = searchInput.value.trim().toLowerCase();
        clearSearchBtn.classList.toggle('visible', query.length > 0);

        if (!query) {
            noResultsEl.style.display = 'none';
            document.querySelectorAll('.dish-card').forEach((card) => {
                card.style.display = '';
            });
            showSection(currentActiveSection);
            return;
        }

        let totalMatches = 0;

        document.querySelectorAll('.menu-section').forEach((section) => {
            let sectionMatches = 0;
            section.querySelectorAll('.dish-card').forEach((card) => {
                const nameEl = card.querySelector('.dish-name');
                const arName = (nameEl?.getAttribute('data-ar') || '').toLowerCase();
                const frName = (nameEl?.getAttribute('data-fr') || '').toLowerCase();
                const visibleName = (nameEl?.textContent || '').toLowerCase();

                const isMatch =
                    arName.includes(query) ||
                    frName.includes(query) ||
                    visibleName.includes(query);

                card.style.display = isMatch ? '' : 'none';
                if (isMatch) {
                    sectionMatches++;
                    totalMatches++;
                }
            });

            section.style.display = sectionMatches > 0 ? 'block' : 'none';
        });

        noResultsEl.style.display = totalMatches === 0 ? 'block' : 'none';
    }

    function toggleLanguage() {
        currentLanguage = currentLanguage === 'ar' ? 'fr' : 'ar';
        localStorage.setItem(STORAGE_KEYS.lang, currentLanguage);
        updateLanguage(currentLanguage);
    }

    function updateLanguage(lang) {
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;

        document.querySelectorAll('[data-ar], [data-fr]').forEach((element) => {
            const text = element.getAttribute(`data-${lang}`);
            if (text !== null && element.textContent !== text) {
                element.textContent = text;
            }
        });

        if (searchInput) {
            const placeholder = searchInput.getAttribute(`data-placeholder-${lang}`);
            if (placeholder) {
                searchInput.placeholder = placeholder;
            }
        }

        const langBadge = languageBtn.querySelector('.lang-label');
        if (langBadge) {
            langBadge.textContent = lang === 'ar' ? 'FR' : 'ع';
        }
        languageBtn.title = lang === 'ar' ? 'Changer en Français' : 'التبديل إلى العربية';
        updateThemeTitle();
    }

    function toggleTheme() {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem(STORAGE_KEYS.theme, currentTheme);
        updateTheme(currentTheme);
    }

    function updateTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const icon = themeBtn.querySelector('i');
        if (icon) {
            icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        }
        updateThemeTitle();
    }

    function updateThemeTitle() {
        if (currentLanguage === 'ar') {
            themeBtn.title = currentTheme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح';
        } else {
            themeBtn.title = currentTheme === 'light' ? 'Mode Sombre' : 'Mode Clair';
        }
    }

    function showSection(sectionId) {
        currentActiveSection = sectionId;

        document.querySelectorAll('.nav-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-section') === sectionId);
        });

        noResultsEl.style.display = 'none';

        document.querySelectorAll('.menu-section').forEach((section) => {
            section.querySelectorAll('.dish-card').forEach((card) => {
                card.style.display = '';
            });

            if (sectionId === 'all' || section.id === sectionId) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    }

    function updatePrice(card, newPrice) {
        const priceElement = card.querySelector('.price-value');
        if (!priceElement || !newPrice) return;

        priceElement.style.transform = 'scale(1.18)';
        priceElement.style.color = 'var(--secondary-color)';

        setTimeout(() => {
            priceElement.textContent = newPrice;
            priceElement.style.transform = 'scale(1)';
            priceElement.style.color = 'var(--primary-color)';
        }, 160);
    }

    init();
});
