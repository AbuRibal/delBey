document.addEventListener('DOMContentLoaded', function() {
    // بيانات الصور لكل طبق وحجم - صورة واحدة فقط
    const dishSizeImages = {
        // الاطباق ارئيسية 
        1: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        2: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        3: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        // pizza
        4: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        5: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        6: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        7: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        8: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        9: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        10: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        11: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        12: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        13: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        14: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        15: {
            mini: "images/",
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        // الاضافات
        16: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        17: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        18: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        19: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        20: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        // tacos
        31: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        32: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        33: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        34: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        35: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        36: {
            normal: "images/",
            semi: "images/",
            mega: "images/"
        },
        // plates
        37: {
            normal: "images/",
            semi: "images/",
        },
        38: {
            normal: "images/",
            semi: "images/",
        },
        39: {
            normal: "images/",
            semi: "images/",
        },
        40: {
            normal: "images/",
            semi: "images/",
        },
        41: {
            normal: "images/",
            semi: "images/",
        },
        42: {
            normal: "images/",
            semi: "images/",
        },

    };
    
    // تتبع الحجم الحالي لكل طبق
    const currentDishSizes = {};
    
    // متغيرات حالة
    let currentLanguage = 'ar';
    let currentTheme = 'light';
    let currentActiveSection = 'main-dishes';
    
    // تهيئة التطبيق
    function init() {
        setupEventListeners();
        updateLanguage(currentLanguage);
        updateTheme(currentTheme);
        initializeCurrentSizes();
    }
    
    // تهيئة الأحجام الحالية
    function initializeCurrentSizes() {
        document.querySelectorAll('.dish-card').forEach(card => {
            const dishId = card.getAttribute('data-dish-id');
            const activeSizeBtn = card.querySelector('.size-btn.active');
            if (activeSizeBtn) {
                const size = activeSizeBtn.getAttribute('data-size');
                currentDishSizes[dishId] = size;
            }
        });
    }
    
    // إعداد مستمعي الأحداث
    function setupEventListeners() {
        // أزرار اللغة والوضع فقط
        document.getElementById('languageBtn').addEventListener('click', toggleLanguage);
        document.getElementById('themeBtn').addEventListener('click', toggleTheme);
        
        // إزالة زر تغيير الصور من DOM
        const imageChangeBtn = document.getElementById('imageChangeBtn');
        if (imageChangeBtn) {
            imageChangeBtn.remove();
        }
        
        // أزرار التنقل بين الأقسام
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const sectionId = this.getAttribute('data-section');
                showSection(sectionId);
            });
        });
        
        // أزرار تغيير الحجم
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const card = this.closest('.dish-card');
                const dishId = card.getAttribute('data-dish-id');
                const size = this.getAttribute('data-size');
                const newPrice = this.getAttribute('data-price');
                
                // تحديث الحجم الحالي للطبق
                currentDishSizes[dishId] = size;
                
                // إزالة النشاط من جميع الأزرار
                const sizeBtns = card.querySelectorAll('.size-btn');
                sizeBtns.forEach(b => b.classList.remove('active'));
                
                // إضافة النشاط للزر المحدد
                this.classList.add('active');
                
                // تحديث السعر
                updatePrice(card, newPrice);
                
                // تحديث الصورة بناءً على الحجم الجديد
                updateDishImageBySize(dishId, size);
            });
        });
    }
    
    // تبديل اللغة
    function toggleLanguage() {
        currentLanguage = currentLanguage === 'ar' ? 'fr' : 'ar';
        updateLanguage(currentLanguage);
    }
    
    // تحديث اللغة في الصفحة
    function updateLanguage(lang) {
        // تحديث اتجاه النص
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
        
        // تحديث النصوص التي لها خاصية data-ar أو data-fr
        document.querySelectorAll('[data-ar], [data-fr]').forEach(element => {
            const text = element.getAttribute(`data-${lang}`);
            if (text && element.textContent !== text) {
                element.textContent = text;
            }
        });
        
        // تحديث زر اللغة
        const languageBtn = document.getElementById('languageBtn');
        languageBtn.title = lang === 'ar' ? 'Changer la langue' : 'تغيير اللغة';
    }
    
    // تبديل الوضع (فاتح/داكن)
    function toggleTheme() {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        updateTheme(currentTheme);
    }
    
    // تحديث الوضع في الصفحة
    function updateTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        
        // تحديث أيقونة الوضع
        const themeBtn = document.getElementById('themeBtn');
        const icon = themeBtn.querySelector('i');
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        themeBtn.title = theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح';
    }
    
    // تحديث صورة الطبق بناءً على الحجم المختار
    function updateDishImageBySize(dishId, size) {
        const sizeImage = dishSizeImages[dishId] && dishSizeImages[dishId][size];
        if (!sizeImage) return;
        
        // تحديث الصورة
        const card = document.querySelector(`.dish-card[data-dish-id="${dishId}"]`);
        if (card) {
            const img = card.querySelector('.dish-img');
            if (img) {
                // تأثير التلاشي
                img.style.opacity = '0.5';
                setTimeout(() => {
                    img.src = sizeImage;
                    // img.alt = `طبق ${dishId} حجم ${size}`;
                    img.style.opacity = '1';
                }, 200);
            }
        }
    }
    
    // عرض قسم معين وإخفاء الآخرين
    function showSection(sectionId) {
        // تحديث الأزرار النشطة
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-section') === sectionId) {
                btn.classList.add('active');
            }
        });
        
        // إخفاء جميع الأقسام
        document.querySelectorAll('.menu-section').forEach(section => {
            section.style.display = 'none';
        });
        
        // عرض القسم المحدد
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'block';
            currentActiveSection = sectionId;
            
            // تأثير ظهور القسم
            targetSection.style.animation = 'none';
            setTimeout(() => {
                targetSection.style.animation = 'fadeIn 0.5s ease';
            }, 10);
        }
    }
    
    // تحديث السعر بناءً على الحجم المختار
    function updatePrice(card, newPrice) {
        const priceElement = card.querySelector('.price-value');
        if (priceElement) {
            // تأثير تغيير السعر
            priceElement.style.transform = 'scale(1.2)';
            priceElement.style.color = 'var(--secondary-color)';
            
            setTimeout(() => {
                priceElement.textContent = newPrice;
                priceElement.style.transform = 'scale(1)';
                priceElement.style.color = 'var(--primary-color)';
            }, 200);
        }
    }
    
    // تهيئة التطبيق عند تحميل الصفحة
    init();
});