document.addEventListener('DOMContentLoaded', () => {
    
    const orderForm = document.getElementById('orderForm');
    const orderResult = document.getElementById('orderResult');

    const validationRules = {
        serviceType: {
            validate: (val) => val !== '',
            message: 'Пожалуйста, выберите тип услуги.'
        },
        clientName: {
            validate: (val) => /^[a-zA-Zа-яА-ЯёЁ\s\-]{2,40}$/.test(val),
            message: 'Введите имя (2-40 букв, без цифр и спецсимволов).'
        },
        clientEmail: {
            validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
            message: 'Введите корректный email (например: name@domain.com).'
        },
        prefDate: {
            validate: (val) => {
                if (!val) return false;
                const selected = new Date(val);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return selected >= today;
            },
            message: 'Дата не может быть в прошлом.'
        }
    };

    const showError = (fieldId, message) => {
        const input = document.getElementById(fieldId);
        const errorEl = document.getElementById(`${fieldId}Error`);
        input.classList.add('form-input--error');
        input.classList.remove('form-input--success');
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = message;
    };

    const clearError = (fieldId) => {
        const input = document.getElementById(fieldId);
        const errorEl = document.getElementById(`${fieldId}Error`);
        input.classList.remove('form-input--error');
        input.classList.add('form-input--success');
        input.setAttribute('aria-invalid', 'false');
        errorEl.textContent = '';
    };

    Object.keys(validationRules).forEach(fieldId => {
        const input = document.getElementById(fieldId);
        input?.addEventListener('input', () => {
            const rule = validationRules[fieldId];
            if (rule.validate(input.value.trim())) {
                clearError(fieldId);
            } else {
                showError(fieldId, rule.message);
            }
        });
    });

    orderForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        Object.keys(validationRules).forEach(fieldId => {
            const input = document.getElementById(fieldId);
            const rule = validationRules[fieldId];
            if (!rule.validate(input.value.trim())) {
                showError(fieldId, rule.message);
                isValid = false;
            }
        });

        if (!isValid) {
            const firstError = orderForm.querySelector('.form-input--error');
            firstError?.focus();
            return;
        }

        const formData = {
            service: document.getElementById('serviceType').options[document.getElementById('serviceType').selectedIndex]?.text || '',
            name: document.getElementById('clientName').value.trim(),
            email: document.getElementById('clientEmail').value.trim(),
            date: document.getElementById('prefDate').value
        };

        orderResult.hidden = false;
        orderResult.innerHTML = `
            <h3 style="margin:0 0 0.5rem 0; color:#16a34a;">✅ Заказ успешно оформлен!</h3>
            <ul style="margin:0; padding-left:1.2rem; font-size:14px;">
                <li><strong>Услуга:</strong> ${formData.service}</li>
                <li><strong>Клиент:</strong> ${formData.name}</li>
                <li><strong>Email:</strong> ${formData.email}</li>
                <li><strong>Дата:</strong> ${formData.date}</li>
            </ul>
        `;
        
        orderForm.reset();
        Object.keys(validationRules).forEach(clearError);
    });


    const mainTitle = document.querySelector('.title');
    if (mainTitle) {
        mainTitle.style.color = '#ffd429';
        mainTitle.classList.add('header__title-animated');
    }

    const footer = document.querySelector('.footer');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100 && currentScrollY > lastScrollY) {
            footer?.classList.add('footer--scrolled');
        } else {
            footer?.classList.remove('footer--scrolled');
        }
        lastScrollY = currentScrollY;
    }, { passive: true });


    const callbackForm = document.getElementById('callbackForm');
    callbackForm?.addEventListener('submit', (e) => {
        if (callbackForm.checkValidity()) {
            e.preventDefault();
            alert('✅ Спасибо! Мы перезвоним вам в ближайшее время.');
            callbackForm.reset();
        }
    });
});