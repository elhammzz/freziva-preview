
/* =========================================================
   FREZIVA - DEMO 04
   ROSE SPARKLE
   Pearl Particles | Random Glitter | Scroll Reveal
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const app = document.querySelector(".demo-four");

    if (!app) {
        return;
    }

    const particleContainer = app.querySelector(
        ".rose-hero__particles"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = window.matchMedia(
        "(max-width: 768px)"
    ).matches;


    /* =====================================================
       01. CONFIGURATION
    ===================================================== */

    const CONFIG = {
        heroParticles: isMobile ? 16 : 28,
        sparkleCount: isMobile ? 10 : 20,
        sparkleInterval: isMobile ? 1300 : 900,
        revealThreshold: 0.12
    };


    /* =====================================================
       02. HELPERS
    ===================================================== */

    const random = (min, max) => {
        return Math.random() * (max - min) + min;
    };


    /* =====================================================
       03. PEARL PARTICLES
    ===================================================== */

    function createPearlParticles() {

        if (!particleContainer || reduceMotion) {
            return;
        }

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < CONFIG.heroParticles; i++) {

            const particle = document.createElement("span");

            const size = random(2, 5);
            const left = random(2, 98);
            const top = random(4, 96);
            const duration = random(8, 19);
            const delay = random(-18, 0);

            particle.className = "rose-pearl-particle";

            particle.style.cssText = `
                position: absolute;
                left: ${left}%;
                top: ${top}%;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: radial-gradient(
                    circle at 35% 30%,
                    #ffffff 0%,
                    rgba(255, 236, 246, 0.95) 28%,
                    rgba(224, 163, 190, 0.45) 70%,
                    transparent 100%
                );
                box-shadow:
                    0 0 ${size * 2}px rgba(255, 228, 240, 0.35),
                    0 0 ${size * 4}px rgba(224, 163, 190, 0.18);
                opacity: ${random(0.25, 0.75)};
                animation:
                    rosePearlFloat ${duration}s
                    ${delay}s ease-in-out infinite;
                will-change: transform, opacity;
            `;

            fragment.appendChild(particle);
        }

        particleContainer.appendChild(fragment);
    }


    /* =====================================================
       04. RANDOM SPARKLE EFFECT
    ===================================================== */

    function createSparkleLayer() {

        if (reduceMotion) {
            return;
        }

        const layer = document.createElement("div");

        layer.className = "rose-sparkle-layer";
        layer.setAttribute("aria-hidden", "true");

        layer.style.cssText = `
            position: fixed;
            inset: 0;
            z-index: 5;
            pointer-events: none;
            overflow: hidden;
        `;

        document.body.appendChild(layer);

        let activeSparkles = 0;

        function createSparkle() {

            if (activeSparkles >= CONFIG.sparkleCount) {
                return;
            }

            const sparkle = document.createElement("span");
            const size = random(2, 4);
            const duration = random(1.2, 2.6);

            sparkle.className = "rose-random-sparkle";

            sparkle.style.cssText = `
                position: absolute;
                left: ${random(3, 97)}%;
                top: ${random(5, 95)}%;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: #fff5fa;
                box-shadow:
                    0 0 5px rgba(255, 244, 250, 0.9),
                    0 0 13px rgba(231, 157, 188, 0.65),
                    0 0 22px rgba(231, 157, 188, 0.25);
                opacity: 0;
                transform: scale(0.2);
                animation:
                    roseSparkleFlash ${duration}s
                    ease-in-out forwards;
            `;

            layer.appendChild(sparkle);

            activeSparkles++;

            sparkle.addEventListener(
                "animationend",
                () => {
                    sparkle.remove();
                    activeSparkles--;
                },
                { once: true }
            );
        }

        window.setInterval(
            createSparkle,
            CONFIG.sparkleInterval
        );
    }


    /* =====================================================
       05. SCROLL REVEAL
    ===================================================== */

    function initScrollReveal() {

        const revealElements = app.querySelectorAll(
            ".rose-section, " +
            ".rose-countdown__item, " +
            ".rose-contact-card, " +
            ".rose-newsletter"
        );

        if (!revealElements.length) {
            return;
        }

        if (
            reduceMotion ||
            !("IntersectionObserver" in window)
        ) {
            revealElements.forEach(element => {
                element.classList.add("rose-visible");
            });

            return;
        }

        revealElements.forEach((element, index) => {

            element.classList.add("rose-reveal-ready");

            element.style.transitionDelay =
                `${(index % 4) * 70}ms`;
        });

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add("rose-visible");

                    observer.unobserve(entry.target);
                });

            },
            {
                threshold: CONFIG.revealThreshold,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });
    }


    /* =====================================================
       06. THEME COLOR SYNC
    ===================================================== */

    function initThemeColor() {

        const themeMeta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (!themeMeta) {
            return;
        }

        function updateColor() {

            const theme =
                document.documentElement.dataset.theme;

            themeMeta.setAttribute(
                "content",
                theme === "light"
                    ? "#F9EDF2"
                    : "#260D1B"
            );
        }

        updateColor();

        const themeObserver = new MutationObserver(
            updateColor
        );

        themeObserver.observe(
            document.documentElement,
            {
                attributes: true,
                attributeFilter: ["data-theme"]
            }
        );
    }


    /* =====================================================
       07. ACCESSIBILITY
    ===================================================== */

    function initAccessibility() {

        if (particleContainer) {
            particleContainer.setAttribute(
                "aria-hidden",
                "true"
            );
        }

        const sparkleLayer = document.querySelector(
            ".rose-sparkle-layer"
        );

        if (sparkleLayer) {
            sparkleLayer.setAttribute(
                "aria-hidden",
                "true"
            );
        }
    }


/* =====================================================
   08. PEARL COUNTDOWN NUMBER ANIMATION
===================================================== */

function initCountdownAnimation() {

    if (reduceMotion) {
        return;
    }

    const countdownNumbers = [
        app.querySelector("#days"),
        app.querySelector("#hours"),
        app.querySelector("#minutes"),
        app.querySelector("#seconds")
    ].filter(Boolean);

    if (!countdownNumbers.length) {
        return;
    }

    countdownNumbers.forEach(number => {
        number.dataset.previousValue = number.textContent.trim();
    });

    const observer = new MutationObserver(() => {

        countdownNumbers.forEach(number => {

            const currentValue = number.textContent.trim();
            const previousValue = number.dataset.previousValue;

            if (currentValue === previousValue) {
                return;
            }

            number.dataset.previousValue = currentValue;

            number.classList.remove("rose-number-changing");

            void number.offsetWidth;

            number.classList.add("rose-number-changing");

        });

    });

    countdownNumbers.forEach(number => {
        observer.observe(number, {
            childList: true,
            characterData: true,
            subtree: true
        });
    });
}


    /* =====================================================
       09. INITIALIZE
    ===================================================== */

    createPearlParticles();

    createSparkleLayer();

    initScrollReveal();

    initThemeColor();

    initAccessibility();
    initCountdownAnimation();


    /* =====================================================
       10. READY
    ===================================================== */

    console.info(
        "FREZIVA Demo 04 - Rose Sparkle initialized."
    );



/* =========================================================
   11. ROSE PEARL LOADER
========================================================= */

function initRoseLoader() {
    const loader = document.getElementById("roseLoader");

    if (!loader) return;

    const hideLoader = () => {
        loader.classList.add("is-hidden");

        window.setTimeout(() => {
            loader.remove();
        }, 900);
    };

    if (document.readyState === "complete") {
        window.setTimeout(hideLoader, 500);
    } else {
        window.addEventListener("load", () => {
            window.setTimeout(hideLoader, 500);
        }, { once: true });
    }
}

initRoseLoader();


});
