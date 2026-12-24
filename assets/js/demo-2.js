
/* =====================================================
   FREZIVA — DEMO 2
   COSMIC JOURNEY
   Custom Interactions
===================================================== */

document.addEventListener("DOMContentLoaded", async () => {

    "use strict";


    /* =====================================
       00. LOAD GLOBAL CONFIGURATION
    ===================================== */

    if (window.FREZIVA_CONFIG_READY) {
        await window.FREZIVA_CONFIG_READY;
    }

    const config = window.FREZIVA_CONFIG || {};


    /* =====================================
       01. CURRENT YEAR
    ===================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================
       02. SMOOTH SCROLL
    ===================================== */

    document.querySelectorAll(
        '.demo-two a[href^="#"]'
    ).forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    /* =====================================
       03. MOTION PREFERENCES
    ===================================== */

    const reducedMotionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const reducedMotion = reducedMotionQuery.matches;


    /* =====================================
       04. SCROLL REVEAL
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".progress-overview, " +
        ".timeline-item, " +
        ".countdown-panel, " +
        ".about-visual, " +
        ".about-content, " +
        ".feature-card, " +
        ".contact-item, " +
        ".journey-newsletter"
    );

    if (!reducedMotion && "IntersectionObserver" in window) {

        revealElements.forEach(element => {
            element.classList.add("journey-reveal");
        });

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }


    /* =====================================
       05. TIMELINE STAGGER
    ===================================== */

    const timelineItems = document.querySelectorAll(
        ".timeline-item"
    );

    timelineItems.forEach((item, index) => {

        item.style.setProperty(
            "--timeline-delay",
            `${index * 100}ms`
        );

    });


    /* =====================================
       06. TIMELINE SETTINGS
       Controlled by Admin Panel
    ===================================== */

    const timelineStages = [
        "planning",
        "design",
        "development",
        "review",
        "launch"
    ];

    const allowedStatuses = [
        "completed",
        "active",
        "upcoming"
    ];

    const defaultTimelineStatuses = {
        planning: "completed",
        design: "completed",
        development: "active",
        review: "upcoming",
        launch: "upcoming"
    };

    const timelineLabels = {

        completed: {
            fa: "تکمیل شده",
            en: "COMPLETED"
        },

        active: {
            fa: "در حال انجام",
            en: "IN PROGRESS"
        },

        upcoming: {
            review: {
                fa: "به‌زودی",
                en: "UPCOMING"
            },

            launch: {
                fa: "در انتظار",
                en: "WAITING"
            }
        }

    };

    const currentLanguage =
        document.documentElement.lang === "en"
            ? "en"
            : (config.defaultLanguage === "en" ? "en" : "fa");


    timelineItems.forEach((item, index) => {

        const stage = timelineStages[index];

        if (!stage) {
            return;
        }

        let status =
            config.timelineStatuses?.[stage] ??
            defaultTimelineStatuses[stage];

        if (!allowedStatuses.includes(status)) {
            status = defaultTimelineStatuses[stage];
        }

        item.classList.remove(
            "completed",
            "active",
            "upcoming"
        );

        item.classList.add(status);

        const marker = item.querySelector(".timeline-marker");

        if (marker) {

            marker.replaceChildren();

            if (status === "completed") {

                const icon = document.createElement("i");

                icon.className = "bi bi-check-lg";

                marker.appendChild(icon);

            } else {

                const indicator = document.createElement("span");

                marker.appendChild(indicator);

            }

        }

        const statusElement = item.querySelector(".timeline-status");

        if (statusElement) {

            let labels;

            if (status === "upcoming") {
                labels = timelineLabels.upcoming[stage];
            } else {
                labels = timelineLabels[status];
            }

            if (labels) {

                statusElement.setAttribute("data-fa", labels.fa);
                statusElement.setAttribute("data-en", labels.en);

                statusElement.textContent =
                    labels[currentLanguage];

            }

        }

    });


    /* =====================================
       07. PROGRESS NUMBER ANIMATION
       Controlled by Admin Panel
    ===================================== */

    const progressNumber = document.getElementById(
        "progressPercentage"
    );

    const progressFill = document.querySelector(
        ".progress-fill"
    );

    if (progressNumber && progressFill) {

        const configuredProgress = Number(
            config.progressPercentage
        );

        const targetValue =
            Number.isInteger(configuredProgress) &&
            configuredProgress >= 0 &&
            configuredProgress <= 100
                ? configuredProgress
                : 68;

        progressNumber.textContent = targetValue;

        progressFill.style.width = `${targetValue}%`;

        if (!reducedMotion) {

            progressNumber.textContent = "0";

            progressFill.style.width = "0%";

            let hasAnimated = false;

            const animateProgress = () => {

                if (hasAnimated) {
                    return;
                }

                hasAnimated = true;

                const duration = 1400;
                const startTime = performance.now();

                const updateProgress = currentTime => {

                    const elapsed = currentTime - startTime;

                    const ratio = Math.min(
                        elapsed / duration,
                        1
                    );

                    const eased = 1 - Math.pow(
                        1 - ratio,
                        3
                    );

                    const currentValue = Math.round(
                        targetValue * eased
                    );

                    progressNumber.textContent = currentValue;

                    progressFill.style.width =
                        `${targetValue * eased}%`;

                    if (ratio < 1) {

                        requestAnimationFrame(updateProgress);

                    } else {

                        progressNumber.textContent = targetValue;

                        progressFill.style.width =
                            `${targetValue}%`;

                    }

                };

                requestAnimationFrame(updateProgress);

            };


            if ("IntersectionObserver" in window) {

                const progressObserver = new IntersectionObserver(
                    (entries, observer) => {

                        entries.forEach(entry => {

                            if (!entry.isIntersecting) {
                                return;
                            }

                            animateProgress();

                            observer.unobserve(entry.target);

                        });

                    },
                    {
                        threshold: 0.35
                    }
                );

                progressObserver.observe(progressNumber);

            } else {

                animateProgress();

            }

        }

    }


    /* =====================================
       08. COSMIC MOUSE PARALLAX
       Desktop / Fine Pointer Only
    ===================================== */

    const cosmicScene = document.querySelector(
        ".demo-two .cosmic-scene"
    );

    const finePointerQuery = window.matchMedia(
        "(pointer: fine)"
    );

    if (
        cosmicScene &&
        !reducedMotion &&
        finePointerQuery.matches
    ) {

        const parallaxElements = [
            {
                selector: ".planet-atmosphere",
                strength: 5
            },
            {
                selector: ".planet-back-glow",
                strength: 9
            },
            {
                selector: ".planet-sphere",
                strength: 4
            },
            {
                selector: ".planet-ring-back",
                strength: 7
            },
            {
                selector: ".planet-ring-front",
                strength: 5
            },
            {
                selector: ".planet-orbit-one",
                strength: 9
            },
            {
                selector: ".planet-orbit-two",
                strength: 12
            },
            {
                selector: ".planet-orbit-three",
                strength: 6
            },
            {
                selector: ".cosmic-particle-one",
                strength: 15
            },
            {
                selector: ".cosmic-particle-two",
                strength: 11
            },
            {
                selector: ".cosmic-particle-three",
                strength: 17
            },
            {
                selector: ".cosmic-particle-four",
                strength: 9
            },
            {
                selector: ".cosmic-particle-five",
                strength: 13
            }
        ];

        const activeParallaxElements = [];

        parallaxElements.forEach(item => {

            const element = cosmicScene.querySelector(
                item.selector
            );

            if (!element) {
                return;
            }

            activeParallaxElements.push({
                element,
                strength: item.strength
            });

        });

        let pointerX = 0;
        let pointerY = 0;
        let animationFrame = null;

        const updateParallax = () => {

            activeParallaxElements.forEach(item => {

                const offsetX =
                    pointerX * item.strength;

                const offsetY =
                    pointerY * item.strength;

                /*
                 * Individual translate keeps existing
                 * CSS transform animations untouched.
                 */

                item.element.style.translate =
                    `${offsetX.toFixed(2)}px ${offsetY.toFixed(2)}px`;

            });

            animationFrame = null;

        };

        const requestParallaxUpdate = () => {

            if (animationFrame !== null) {
                return;
            }

            animationFrame = requestAnimationFrame(
                updateParallax
            );

        };

        const handlePointerMove = event => {

            const bounds = cosmicScene.getBoundingClientRect();

            if (
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom
            ) {
                return;
            }

            const centerX = bounds.left + bounds.width / 2;
            const centerY = bounds.top + bounds.height / 2;

            pointerX = Math.max(
                -1,
                Math.min(1, (event.clientX - centerX) / (bounds.width / 2))
            );

            pointerY = Math.max(
                -1,
                Math.min(1, (event.clientY - centerY) / (bounds.height / 2))
            );

            requestParallaxUpdate();

        };

        const resetParallax = () => {

            pointerX = 0;
            pointerY = 0;

            requestParallaxUpdate();

        };

        window.addEventListener(
            "pointermove",
            handlePointerMove,
            { passive: true }
        );

        window.addEventListener(
            "blur",
            resetParallax
        );

        cosmicScene.addEventListener(
            "pointerleave",
            resetParallax
        );

    }


    /* =====================================
       09. CONTACT COPY FEEDBACK
       Clipboard action is handled by main.js.
    ===================================== */

    document.querySelectorAll(
        ".demo-two .copy-btn"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".contact-item");

            if (!card) {
                return;
            }

            card.classList.add("copied");

            window.setTimeout(() => {
                card.classList.remove("copied");
            }, 1800);

        });

    });


    /* =====================================
       10. NEWSLETTER ACCESSIBILITY
       Form submission remains handled by main.js.
    ===================================== */

    const newsletterForm = document.getElementById(
        "newsletterForm"
    );

    if (newsletterForm) {

        const emailInput = document.getElementById(
            "newsletterEmail"
        );

        if (emailInput) {

            emailInput.addEventListener("input", () => {

                emailInput.setCustomValidity("");

            });

        }

    }


    /* =====================================
       11. INITIALIZE
    ===================================== */

    document.documentElement.classList.add(
        "demo-two-ready"
    );

    console.info(
        "FREZIVA Demo 2 initialized successfully."
    );

});



/* =========================================
   FREZIVA - DEMO 2 COSMIC LOADER
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================
       ELEMENTS
    ====================================== */

    const loader = document.getElementById("cosmicLoader");
    const loaderFill = document.getElementById("cosmicLoaderFill");
    const loaderPercent = document.getElementById("cosmicLoaderPercent");

    // Stop if loader elements do not exist
    if (!loader || !loaderFill || !loaderPercent) {
        return;
    }

    /* =====================================
       SETTINGS
    ====================================== */

    const SETTINGS = {
        interval: 80,
        maxProgress: 92,
        fadeDelay: 500,
        fallbackDelay: 15000
    };

    /* =====================================
       STATE
    ====================================== */

    let progress = 0;
    let progressInterval = null;
    let isCompleted = false;
    let isHidden = false;
    let fallbackTimer = null;

    const prefersReducedMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* =====================================
       ACCESSIBILITY
    ====================================== */

    const progressTrack = loader.querySelector(
        ".cosmic-loader-track"
    );

    if (progressTrack) {
        progressTrack.setAttribute("role", "progressbar");
        progressTrack.setAttribute("aria-label", "Page loading");
        progressTrack.setAttribute("aria-valuemin", "0");
        progressTrack.setAttribute("aria-valuemax", "100");
        progressTrack.setAttribute("aria-valuenow", "0");
    }

    /* =====================================
       UPDATE PROGRESS
    ====================================== */

    function updateProgress(value) {

        progress = Math.min(100, Math.max(0, value));

        const roundedProgress = Math.round(progress);

        loaderFill.style.width = roundedProgress + "%";

        loaderPercent.textContent = roundedProgress + "%";

        if (progressTrack) {
            progressTrack.setAttribute(
                "aria-valuenow",
                roundedProgress
            );
        }
    }

    /* =====================================
       PROGRESS ANIMATION
    ====================================== */

    function startProgress() {

        if (progressInterval || isCompleted) {
            return;
        }

        progressInterval = setInterval(() => {

            if (isCompleted) {
                return;
            }

            let increment = 0;

            if (progress < 30) {
                increment = 2.5;
            } else if (progress < 60) {
                increment = 1.4;
            } else if (progress < 80) {
                increment = 0.7;
            } else if (progress < SETTINGS.maxProgress) {
                increment = 0.25;
            }

            if (progress < SETTINGS.maxProgress) {
                updateProgress(
                    Math.min(
                        SETTINGS.maxProgress,
                        progress + increment
                    )
                );
            }

        }, SETTINGS.interval);
    }

    /* =====================================
       COMPLETE LOADING
    ====================================== */

    function completeLoading() {

        if (isCompleted) {
            return;
        }

        isCompleted = true;

        clearInterval(progressInterval);
        clearTimeout(fallbackTimer);

        progressInterval = null;

        // Complete progress bar
        updateProgress(100);

        // Wait for the final progress animation
        setTimeout(() => {
            hideLoader();
        }, prefersReducedMotion ? 0 : SETTINGS.fadeDelay);
    }

    /* =====================================
       HIDE LOADER
    ====================================== */

    function hideLoader() {

        if (isHidden) {
            return;
        }

        isHidden = true;

        loader.classList.add("is-hidden");

        loader.setAttribute("aria-hidden", "true");

        // Remove loader from accessibility tree
        // and interactions after the transition
        setTimeout(() => {

            loader.style.pointerEvents = "none";

        }, prefersReducedMotion ? 0 : 850);
    }

    /* =====================================
       INITIALIZE LOADER
    ====================================== */

    updateProgress(0);

    startProgress();

    /* =====================================
       PAGE LOAD EVENT
    ====================================== */

    window.addEventListener("load", () => {

        completeLoading();

    }, { once: true });

    // Handle cases where the page has already loaded
    if (document.readyState === "complete") {

        completeLoading();

    }

    /* =====================================
       FALLBACK PROTECTION
    ====================================== */

    fallbackTimer = setTimeout(() => {

        completeLoading();

    }, SETTINGS.fallbackDelay);

});
