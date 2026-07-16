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
