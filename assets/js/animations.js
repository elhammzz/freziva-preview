
/* =========================================
   FREZIVA - GSAP ANIMATIONS
   Modern Creative Edition
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* 01. CHECK GSAP */

    if (typeof gsap === "undefined") {
        console.warn("FREZIVA: GSAP library not found.");
        return;
    }

    /* 02. ACCESSIBILITY */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
        return;
    }

    /* 03. DEFAULT SETTINGS */

    gsap.defaults({
        ease: "power3.out",
        duration: 0.8
    });

    /*
       Reusable reveal animation.
       Temporary animation styles are removed
       after the animation is completed.
    */

    const reveal = (element, options = {}) => {

        if (!element) return;

        const {
            y = 20,
            duration = 0.8,
            delay = 0
        } = options;

        gsap.fromTo(
            element,
            {
                y,
                autoAlpha: 0
            },
            {
                y: 0,
                autoAlpha: 1,
                duration,
                delay,
                clearProps: "opacity,visibility,transform"
            }
        );
    };


    /* =====================================
       04. HERO INTRO
    ===================================== */

    const heroTimeline = gsap.timeline();

    heroTimeline
        .fromTo(
            ".brand",
            { y: -20, autoAlpha: 0 },
            {
                y: 0,
                autoAlpha: 1,
                duration: 0.8,
                clearProps: "opacity,visibility,transform"
            }
        )
        .fromTo(
            ".header-actions",
            { y: -15, autoAlpha: 0 },
            {
                y: 0,
                autoAlpha: 1,
                duration: 0.6,
                clearProps: "opacity,visibility,transform"
            },
            "-=0.5"
        )
        .fromTo(
            ".coming-soon-content .section-label",
            { y: 20, autoAlpha: 0 },
            {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
                clearProps: "opacity,visibility,transform"
            },
            "-=0.2"
        )
        .fromTo(
            ".coming-soon-content h1",
            { y: 35, autoAlpha: 0 },
            {
                y: 0,
                autoAlpha: 1,
                duration: 1,
                clearProps: "opacity,visibility,transform"
            },
            "-=0.35"
        )
        .fromTo(
            ".hero-description",
            { y: 20, autoAlpha: 0 },
            {
                y: 0,
                autoAlpha: 1,
                duration: 0.8,
                clearProps: "opacity,visibility,transform"
            },
            "-=0.5"
        )
        .fromTo(
            ".countdown-item",
            { y: 25, autoAlpha: 0 },
            {
                y: 0,
                autoAlpha: 1,
                stagger: 0.12,
                duration: 0.7,
                clearProps: "opacity,visibility,transform"
            },
            "-=0.35"
        )
        .fromTo(
            ".scroll-link",
            { y: 15, autoAlpha: 0 },
            {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
                clearProps: "opacity,visibility,transform"
            },
            "-=0.25"
        );


    /* =====================================
       05. SCROLL ANIMATIONS
    ===================================== */

    const animatedSections = document.querySelectorAll(
        ".about-section, .contact-section, .newsletter-section"
    );

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const section = entry.target;

            const container = section.querySelector(".container");

            if (!container) {
                obs.unobserve(section);
                return;
            }

            /* Section Heading */

            reveal(
                container.querySelector(".section-label"),
                { y: 20, duration: 0.7 }
            );

            reveal(
                container.querySelector("h2"),
                { y: 25, duration: 0.8, delay: 0.1 }
            );

            /* About Description */

            if (section.classList.contains("about-section")) {

                reveal(
                    container.querySelector(":scope > p"),
                    { y: 20, duration: 0.8, delay: 0.2 }
                );

            }

            /* Social Links */

            const socialLinks = section.querySelectorAll(
                ".social-links a"
            );

            if (socialLinks.length) {

                reveal(
                    socialLinks,
                    { y: 20, duration: 0.7, delay: 0.2 }
                );

            }

            /* Contact Cards */

            const contactCards = section.querySelectorAll(
                ".contact-item"
            );

            if (contactCards.length) {

                reveal(
                    contactCards,
                    { y: 25, duration: 0.8, delay: 0.2 }
                );

            }

            /* Newsletter */

            const newsletterForm = section.querySelector(
                ".newsletter-form"
            );

            if (newsletterForm) {

                reveal(
                    newsletterForm,
                    { y: 25, duration: 0.8, delay: 0.25 }
                );

            }

            obs.unobserve(section);

        });

    }, {
        threshold: 0.15
    });


    animatedSections.forEach(section => {
        observer.observe(section);
    });

});
