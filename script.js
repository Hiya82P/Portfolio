/* =========================================
   HIYA PAHARI — INTERACTIONS
========================================= */


/* -----------------------------------------
   1. SCROLL REVEAL
----------------------------------------- */

const revealElements = document.querySelectorAll(
    ".section-label, .about-content, .interests, .interest-row, .work-heading, .project, .toolkit-item, .journey-item, .personal-layout, .contact-link"
);

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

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

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* -----------------------------------------
   2. CUSTOM CURSOR
----------------------------------------- */

const cursor = document.querySelector(".cursor");

const cursorRing = document.querySelector(".cursor-ring");

const desktop = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

let mouseX = -100;
let mouseY = -100;

let ringX = -100;
let ringY = -100;

if (desktop) {

    window.addEventListener("mousemove", event => {

        mouseX = event.clientX;

        mouseY = event.clientY;

        cursor.style.left = mouseX + "px";

        cursor.style.top = mouseY + "px";

    });


    function animateRing() {

        ringX += (mouseX - ringX) * 0.12;

        ringY += (mouseY - ringY) * 0.12;

        cursorRing.style.left = ringX + "px";

        cursorRing.style.top = ringY + "px";

        requestAnimationFrame(animateRing);

    }

    animateRing();


    /* Hover interaction */

    document.querySelectorAll("a, button, .interest-row").forEach(item => {

        item.addEventListener("mouseenter", () => {

            cursorRing.classList.add("hovered");

        });

        item.addEventListener("mouseleave", () => {

            cursorRing.classList.remove("hovered");

        });

    });

}


/* -----------------------------------------
   3. ORBITAL PARALLAX
----------------------------------------- */

const orbit = document.querySelector(".orbit-container");

const orbitCenter = document.querySelector(".orbit-center");

if (desktop && orbit) {

    orbit.addEventListener("mousemove", event => {

        const rect = orbit.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;

        const y = (event.clientY - rect.top) / rect.height - 0.5;

        orbit.style.transform = `
            rotateX(${-y * 8}deg)
            rotateY(${x * 8}deg)
        `;

        orbitCenter.style.transform = `
            translate(${x * 10}px, ${y * 10}px)
        `;

    });


    orbit.addEventListener("mouseleave", () => {

        orbit.style.transform = "rotateX(0) rotateY(0)";

        orbitCenter.style.transform = "translate(0, 0)";

    });

}


/* -----------------------------------------
   4. MOBILE NAVIGATION
----------------------------------------- */

const menuButton = document.querySelector(".menu-button");

const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {

    const open = navLinks.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(open));

});


navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

    });

});


/* -----------------------------------------
   5. PROJECT HOVER PARALLAX
----------------------------------------- */

const projects = document.querySelectorAll(".project");

if (desktop) {

    projects.forEach(project => {

        const image = project.querySelector(".project-image");

        project.addEventListener("mousemove", event => {

            const rect = project.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;

            const y = (event.clientY - rect.top) / rect.height - 0.5;

            image.style.transform = `
                translateY(-4px)
                translate(${x * 3}px, ${y * 3}px)
            `;

        });


        project.addEventListener("mouseleave", () => {

            image.style.transform = "";

        });

    });

}


/* -----------------------------------------
   6. CURRENT YEAR
----------------------------------------- */

const year = document.querySelector(".footer-year");

if (year) {

    year.textContent = `© ${new Date().getFullYear()}`;

}
