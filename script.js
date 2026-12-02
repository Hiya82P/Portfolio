/* =========================================
   HIYA PAHARI — INTERACTIONS
========================================= */


/* -----------------------------------------
   1. SCROLL REVEAL ANIMATIONS
----------------------------------------- */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* -----------------------------------------
   2. MOBILE NAVIGATION
----------------------------------------- */

const menuToggle = document.querySelector(".menu-toggle");

const navCenter = document.querySelector(".nav-center");

menuToggle.addEventListener("click", () => {

    const isOpen = navCenter.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

document.querySelectorAll(".nav-center a").forEach(link => {

    link.addEventListener("click", () => {

        navCenter.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* -----------------------------------------
   3. CUSTOM CURSOR
----------------------------------------- */

const cursor = document.querySelector(".cursor-dot");

let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;

const desktopPointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (desktopPointer) {

    window.addEventListener("mousemove", (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;

    });

    function animateCursor() {

        cursorX += (mouseX - cursorX) * 0.25;
        cursorY += (mouseY - cursorY) * 0.25;

        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

}


/* -----------------------------------------
   4. SAND PARTICLE DISPLACEMENT
----------------------------------------- */

const canvas = document.getElementById("sand-canvas");

const ctx = canvas.getContext("2d");

let width;
let height;

let particles = [];

const particleCount = 65;

let pointer = {
    x: -1000,
    y: -1000,
    active: false
};


function resizeCanvas() {

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}


resizeCanvas();

window.addEventListener("resize", resizeCanvas);


class SandParticle {

    constructor() {

        this.x = Math.random() * window.innerWidth;

        this.y = Math.random() * window.innerHeight;

        this.originX = this.x;
        this.originY = this.y;

        this.vx = 0;
        this.vy = 0;

        this.radius = Math.random() * 1.6 + 0.5;

        this.alpha = Math.random() * 0.4 + 0.12;

    }


    update() {

        const dx = this.x - pointer.x;

        const dy = this.y - pointer.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        const interactionRadius = 110;


        // Displacement caused by cursor

        if (pointer.active && distance < interactionRadius) {

            const force = (interactionRadius - distance) / interactionRadius;

            const angle = Math.atan2(dy, dx);

            this.vx += Math.cos(angle) * force * 1.8;

            this.vy += Math.sin(angle) * force * 1.8;

        }


        // Return to original position

        const returnForce = 0.012;

        this.vx += (this.originX - this.x) * returnForce;

        this.vy += (this.originY - this.y) * returnForce;


        // Friction

        this.vx *= 0.90;

        this.vy *= 0.90;


        // Movement

        this.x += this.vx;

        this.y += this.vy;

    }


    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(116, 125, 97, ${this.alpha})`;

        ctx.fill();

    }

}


// Create particles

for (let i = 0; i < particleCount; i++) {

    particles.push(new SandParticle());

}


// Track pointer

if (desktopPointer) {

    window.addEventListener("mousemove", (event) => {

        pointer.x = event.clientX;

        pointer.y = event.clientY;

        pointer.active = true;

    });


    window.addEventListener("mouseleave", () => {

        pointer.active = false;

    });

}


// Animation loop

function animateSand() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {

        particle.update();

        particle.draw();

    });

    requestAnimationFrame(animateSand);

}


if (desktopPointer) {

    animateSand();

}


/* -----------------------------------------
   5. PROJECT CARD HOVER EFFECT
----------------------------------------- */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    const visual = card.querySelector(".project-visual");

    card.addEventListener("mouseenter", () => {

        visual.style.transition = "transform 0.5s ease";

        visual.style.transform = "scale(1.015)";

    });

    card.addEventListener("mouseleave", () => {

        visual.style.transform = "scale(1)";

    });

});


/* -----------------------------------------
   6. HERO PARALLAX
----------------------------------------- */

const hero = document.querySelector(".hero");

const heroTitle = document.querySelector(".hero-title");

if (desktopPointer) {

    hero.addEventListener("mousemove", (event) => {

        const rect = hero.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;

        const y = (event.clientY - rect.top) / rect.height - 0.5;

        heroTitle.style.transform = `
            translate(${x * 8}px, ${y * 8}px)
        `;

    });


    hero.addEventListener("mouseleave", () => {

        heroTitle.style.transform = "translate(0, 0)";

    });

}


/* -----------------------------------------
   7. CURRENT YEAR
----------------------------------------- */

const copyright = document.querySelector(".footer-copyright");

if (copyright) {

    copyright.textContent = `© ${new Date().getFullYear()} HIYA PAHARI`;

}
