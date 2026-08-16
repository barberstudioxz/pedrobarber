/* =========================
   MENU MOBILE
========================= */

const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", () => {
    nav.classList.toggle("active");

    const aberto = nav.classList.contains("active");

    menuButton.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );
});


/* =========================
   FECHAR MENU
========================= */

document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuButton.setAttribute(
            "aria-label",
            "Abrir menu"
        );

    });

});


/* =========================
   HEADER + PROGRESSO
========================= */

const header = document.getElementById("header");
const progress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {

    /* Header */

    if (window.scrollY > 30) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }


    /* Barra de progresso */

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percentage =
        documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

    progress.style.width = `${percentage}%`;

});


/* =========================
   ANIMAÇÕES AO SCROLL
========================= */

const revealElements =
    document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach(element => {
    observer.observe(element);
});


/* =========================
   ANO AUTOMÁTICO
========================= */

document.getElementById("year").textContent =
    new Date().getFullYear();