document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEYS = {
        lang: 'delbey_lang',
        theme: 'delbey_theme'
    };

    // صور مخصصة لكل طبق حسب الحجم (يمكن استبدال أي مسار بصورة مخصصة للحجم)
    const dishSizeImages = {
        1: { mini: 'images/pizza-margherita.jpg', normal: 'images/pizza-margherita.jpg', semi: 'images/pizza-4cheese.jpg', mega: 'images/pizza-meat.jpg' },
        2: { mini: 'images/burger.jpg', normal: 'images/burger.jpg', semi: 'images/burger.jpg', mega: 'images/burger.jpg' },
        3: { mini: 'images/pasta.jpg', normal: 'images/pasta.jpg', semi: 'images/pasta.jpg', mega: 'images/pasta.jpg' },
        4: { mini: 'images/pizza-margherita.jpg', normal: 'images/pizza-margherita.jpg', semi: 'images/pizza-4cheese.jpg', mega: 'images/pizza-meat.jpg' },
        5: { mini: 'images/pizza-tuna.jpg', normal: 'images/pizza-tuna.jpg', semi: 'images/pizza-tuna.jpg', mega: 'images/pizza-meat.jpg' },
        6: { mini: 'images/pizza-chicken.jpg', normal: 'images/pizza-chicken.jpg', semi: 'images/pizza-4cheese.jpg', mega: 'images/pizza-meat.jpg' },
        7: { mini: 'images/pizza-chicken.jpg', normal: 'images/pizza-chicken.jpg', semi: 'images/pizza-chicken.jpg', mega: 'images/pizza-meat.jpg' },
        8: { mini: 'images/pizza-meat.jpg', normal: 'images/pizza-meat.jpg', semi: 'images/pizza-meat.jpg', mega: 'images/pizza-meat.jpg' },
        9: { mini: 'images/pizza-meat.jpg', normal: 'images/pizza-meat.jpg', semi: 'images/pizza-meat.jpg', mega: 'images/pizza-meat.jpg' },
        10: { normal: 'images/pizza-chicken.jpg', semi: 'images/pizza-4cheese.jpg', mega: 'images/pizza-meat.jpg' },
        11: { normal: 'images/pizza-meat.jpg', semi: 'images/pizza-meat.jpg', mega: 'images/pizza-4cheese.jpg' },
        12: { normal: 'images/pizza-4cheese.jpg', semi: 'images/pizza-4cheese.jpg', mega: 'images/pizza-4cheese.jpg' },
        13: { normal: 'images/pizza-margherita.jpg', semi: 'images/pizza-tuna.jpg', mega: 'images/pizza-meat.jpg' },
        14: { normal: 'images/pizza-tuna.jpg', semi: 'images/pizza-chicken.jpg', mega: 'images/pizza-meat.jpg' },
        15: { normal: 'images/pizza-4cheese.jpg', semi: 'images/pizza-chicken.jpg', mega: 'images/pizza-meat.jpg' },
        16: { normal: 'images/supplements.jpg', semi: 'images/cheese.jpg', mega: 'images/pizza-4cheese.jpg' },
        17: { normal: 'images/supplements.jpg', semi: 'images/cheese.jpg', mega: 'images/pizza-4cheese.jpg' },
        18: { normal: 'images/supplements.jpg', semi: 'images/cheese.jpg', mega: 'images/pizza-4cheese.jpg' },
        19: { normal: 'images/supplements.jpg', semi: 'images/supplements.jpg', mega: 'images/supplements.jpg' },
        20: { normal: 'images/supplements.jpg', semi: 'images/supplements.jpg', mega: 'images/supplements.jpg' },
        31: { normal: 'images/tacos.jpg', semi: 'images/tacos.jpg', mega: 'images/tacos.jpg' },
        32: { normal: 'images/tacos.jpg', semi: 'images/tacos.jpg', mega: 'images/tacos.jpg' },
        33: { normal: 'images/tacos.jpg', semi: 'images/tacos.jpg', mega: 'images/tacos.jpg' },
        34: { normal: 'images/tacos.jpg', semi: 'images/tacos.jpg', mega: 'images/tacos.jpg' },
        35: { normal: 'images/tacos.jpg', semi: 'images/tacos.jpg', mega: 'images/tacos.jpg' },
        36: { normal: 'images/tacos.jpg', semi: 'images/tacos.jpg', mega: 'images/tacos.jpg' },
        37: { normal: 'images/plat.jpg', semi: 'images/plat.jpg' },
        38: { normal: 'images/plat.jpg', semi: 'images/plat.jpg' },
        39: { normal: 'images/plat.jpg', semi: 'images/plat.jpg' },
        41: { normal: 'images/plat.jpg', semi: 'images/plat.jpg' },
        42: { normal: 'images/plat.jpg', semi: 'images/plat.jpg' }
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
        initializeDishImagesAndBadges();
        setupEventListeners();
        updateLanguage(currentLanguage);
        updateTheme(currentTheme);
        showSection(currentActiveSection);
    }

    function initializeDishImagesAndBadges() {
        document.querySelectorAll('.dish-card').forEach((card) => {
            const activeSizeBtn = card.querySelector('.size-btn.active');
            const imgContainer = card.querySelector('.dish-img-container');
            if (!activeSizeBtn || !imgContainer) return;

            const size = activeSizeBtn.getAttribute('data-size');
            imgContainer.setAttribute('data-active-size', size);

            let badge = imgContainer.querySelector('.dish-size-badge');
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'dish-size-badge';
                imgContainer.appendChild(badge);
            }
            syncBadgeWithButton(badge, activeSizeBtn);
        });
    }

    function syncBadgeWithButton(badge, sizeBtn) {
        if (!badge || !sizeBtn) return;
        const sizeName = sizeBtn.querySelector('.size-name');
        if (!sizeName) return;

        const arLabel = sizeName.getAttribute('data-ar') || sizeName.textContent;
        const frLabel = sizeName.getAttribute('data-fr') || sizeName.textContent;
        badge.setAttribute('data-ar', arLabel);
        badge.setAttribute('data-fr', frLabel);
        badge.textContent = currentLanguage === 'ar' ? arLabel : frLabel;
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
                const dishId = card.getAttribute('data-dish-id');
                const size = btn.getAttribute('data-size');
                const newPrice = btn.getAttribute('data-price');

                card.querySelectorAll('.size-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');

                updatePrice(card, newPrice);
                updateDishImageBySize(card, dishId, size, btn);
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

    function updateDishImageBySize(card, dishId, size, sizeBtn) {
        const imgContainer = card.querySelector('.dish-img-container');
        const img = card.querySelector('.dish-img');
        if (!imgContainer || !img) return;

        imgContainer.setAttribute('data-active-size', size);

        const badge = imgContainer.querySelector('.dish-size-badge');
        syncBadgeWithButton(badge, sizeBtn);

        const sizeImage = dishSizeImages[dishId]?.[size];
        if (sizeImage && !img.getAttribute('src')?.endsWith(sizeImage)) {
            img.style.opacity = '0.45';
            setTimeout(() => {
                img.src = sizeImage;
                img.style.opacity = '1';
            }, 150);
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
