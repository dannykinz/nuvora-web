const navWrap = document.querySelector('.nav-wrap');
const updateNavbar = () => navWrap.classList.toggle('is-scrolled', window.scrollY > 24);
updateNavbar();
window.addEventListener('scroll', updateNavbar, { passive: true });

const questions = [...document.querySelectorAll('.faq-list details')];
questions.forEach(question => {
    question.addEventListener('toggle', () => {
        if (question.open) {
            questions.forEach(item => {
                if (item !== question) item.open = false;
            });
        }
    });
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = [0.16, 1, 0.3, 1];

if (!prefersReducedMotion) {
    (async () => {
        try {
            const [{ default: Lenis }, { animate, inView, scroll, stagger }] = await Promise.all([
                import('https://cdn.jsdelivr.net/npm/lenis@1/+esm'),
                import('https://cdn.jsdelivr.net/npm/motion@11/+esm'),
            ]);

            const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
            const raf = time => {
                lenis.raf(time);
                requestAnimationFrame(raf);
            };
            requestAnimationFrame(raf);

            document.querySelectorAll('a[href^="#"]').forEach(link => {
                const hash = link.getAttribute('href');
                const target = hash.length > 1 ? document.querySelector(hash) : null;
                if (!target) return;
                link.addEventListener('click', event => {
                    event.preventDefault();
                    lenis.scrollTo(target, { offset: -16 });
                });
            });

            questions.forEach(question => {
                question.addEventListener('toggle', () => {
                    if (!question.open) return;
                    const answer = question.querySelector('.faq-answer');
                    if (answer) animate(answer, { opacity: [0, 1], y: [14, 0] }, { duration: 0.5, easing: EASE });
                });
            });

            animate(
                document.querySelectorAll('.hero-line, .lead, .actions'),
                { opacity: [0, 1], y: [30, 0] },
                { duration: 0.9, delay: stagger(0.12), easing: EASE },
            );

            const revealSelector = [
                '.kicker',
                '.section-title',
                '.section-copy',
                '.risk-card',
                '.why-image',
                '.metric-card',
                '.optimization-copy b',
                '.optimization-photo',
                '.quote-card',
                '.journey-card',
                '.price-card',
                '.result-card',
                '.faq-list details',
                '.cta-content h2',
                '.cta-content p',
                '.cta-row',
            ].join(', ');

            document.querySelectorAll('.page-section, .final-cta').forEach(section => {
                const items = section.querySelectorAll(revealSelector);
                if (!items.length) return;
                inView(
                    section,
                    () => {
                        animate(
                            items,
                            { opacity: [0, 1], y: [36, 0] },
                            { duration: 0.8, delay: stagger(0.08), easing: EASE },
                        );
                    },
                    { amount: 0.2 },
                );
            });

            document.querySelectorAll('[data-count]').forEach(el => {
                const target = parseFloat(el.dataset.count);
                inView(
                    el,
                    () => {
                        animate(0, target, {
                            duration: 1.4,
                            easing: EASE,
                            onUpdate: value => {
                                el.textContent = Math.round(value);
                            },
                        });
                    },
                    { amount: 0.6 },
                );
            });

            document.querySelectorAll('.why-image img, .optimization-photo img').forEach(img => {
                const wrap = img.closest('.why-image, .optimization-photo');
                scroll(
                    animate(
                        img,
                        { transform: ['translateY(-24px) scale(1.12)', 'translateY(24px) scale(1.12)'] },
                        { easing: 'linear' },
                    ),
                    { target: wrap, offset: ['start end', 'end start'] },
                );
            });
        } catch (error) {
            document.documentElement.classList.remove('js');
            console.warn('Nuvora: premium animations disabled —', error);
        }
    })();
} else {
    document.documentElement.classList.remove('js');
}
