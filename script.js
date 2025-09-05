const v = document.getElementById('v');
v.muted = true; 
v.play().catch(() => {
    const resume = () => { v.play(); window.removeEventListener('click', resume); };
    window.addEventListener('click', resume, { once: true });
});
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".second-page .fade-up");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            } else {
                entry.target.classList.remove("visible");
            }
        });
    }, {threshold: 0.2});
    elements.forEach(el => observer.observe(el));
});
document.addEventListener("DOMContentLoaded", () => {
    const footer = document.querySelector("footer");
    const element = footer.querySelectorAll(".footer-link, .footer-logo, .footer-small");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                footer.classList.add("show");
                    elements.forEach((el) => el.style.animationPlayState = "running");
                    observer.unobserve(footer);
            }
        });
    }, {threshold: 0.2});
    elements.forEach((el) => el.style.animationPlayState = "paused");
        observer.observe(footer);
});
