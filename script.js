document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    const modal = document.getElementById('successModal');
    const form = document.getElementById('orderForm');

    /* ================= Мобильное меню ================= */
    const setMenuState = (open) => {
        nav.classList.toggle('is-open', open);
        burger.classList.toggle('is-active', open);
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
        document.body.classList.toggle('menu-open', open);
    };

    burger.addEventListener('click', () => {
        const isOpen = nav.classList.contains('is-open');
        setMenuState(!isOpen);
    });

    nav.querySelectorAll('.nav__link').forEach((link) => {
        link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('click', (e) => {
        if (!nav.classList.contains('is-open')) return;
        const clickInsideMenu = nav.contains(e.target);
        const clickOnBurger = burger.contains(e.target);
        if (!clickInsideMenu && !clickOnBurger) setMenuState(false);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (nav.classList.contains('is-open')) setMenuState(false);
        if (modal.classList.contains('is-open')) closeModal();
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 820 && nav.classList.contains('is-open')) {
                setMenuState(false);
            }
        }, 120);
    });

    /* ================= Плавная прокрутка ================= */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();

            const headerOffset = header ? header.offsetHeight + 12 : 0;
            const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    /* ================= Модальное окно ================= */
    const openModal = () => {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    modal.querySelectorAll('[data-close]').forEach((el) => {
        el.addEventListener('click', closeModal);
    });

    /* ================= Форма ================= */
    const fields = [
        form.querySelector('#name'),
        form.querySelector('#contact'),
        form.querySelector('#type')
    ];

    fields.forEach((field) => {
        field.addEventListener('input', () => field.classList.remove('is-invalid'));
        field.addEventListener('change', () => field.classList.remove('is-invalid'));
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = form.name.value.trim();
        const contact = form.contact.value.trim();
        const type = form.type.value;
        const comment = form.comment.value.trim();

        let hasError = false;

        if (!name) {
            form.name.classList.add('is-invalid');
            hasError = true;
        }
        if (!contact) {
            form.contact.classList.add('is-invalid');
            hasError = true;
        }
        if (!type) {
            form.type.classList.add('is-invalid');
            hasError = true;
        }

        if (hasError) {
            const firstInvalid = form.querySelector('.is-invalid');
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        console.log('Заявка:', { name, contact, type, comment });

        form.reset();
        openModal();
    });
});