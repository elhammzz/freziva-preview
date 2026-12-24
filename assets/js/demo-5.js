
/* =========================================
   FREZIVA - DEMO 05
   BOTANICAL RAIN ENGINE v2.0
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================
       01. ELEMENT REFERENCES
    ====================================== */

    const html = document.documentElement;
    const body = document.body;

    const rainContainer = document.getElementById("botanicalRain");

    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterEmail = document.getElementById("newsletterEmail");
    const formMessage = document.getElementById("formMessage");

    const currentYear = document.getElementById("currentYear");

    /* =====================================
       02. ENVIRONMENT
    ====================================== */

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let prefersReducedMotion = motionPreference.matches;

    /* =====================================
       03. CURRENT YEAR
    ====================================== */

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* =====================================
       04. LANGUAGE PLACEHOLDERS
    ====================================== */

    const updatePlaceholders = () => {

        const isPersian = html.lang.toLowerCase().startsWith("fa");

        document.querySelectorAll(
            "[data-fa-placeholder], [data-en-placeholder]"
        ).forEach(input => {

            const value = isPersian
                ? input.dataset.faPlaceholder
                : input.dataset.enPlaceholder;

            if (value) {
                input.placeholder = value;
            }

        });

    };

    updatePlaceholders();

    const languageObserver = new MutationObserver(updatePlaceholders);

    languageObserver.observe(html, {
        attributes: true,
        attributeFilter: ["lang", "dir"]
    });

    /* =====================================
       05. SCROLL REVEAL
    ====================================== */

    const revealElements = document.querySelectorAll(".reveal-item");

    let revealObserver = null;

    const setupReveal = () => {

        if (revealObserver) {
            revealObserver.disconnect();
        }

        if ("IntersectionObserver" in window && !prefersReducedMotion) {

            revealObserver = new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) return;

                        const element = entry.target;

                        const siblings = element.parentElement
                            ? Array.from(
                                element.parentElement.querySelectorAll(".reveal-item")
                            )
                            : [];

                        const index = siblings.indexOf(element);

                        element.style.transitionDelay =
                            `${Math.min(index * 100, 350)}ms`;

                        element.classList.add("is-visible");

                        observer.unobserve(element);

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );

            revealElements.forEach(element => {
                if (!element.classList.contains("is-visible")) {
                    revealObserver.observe(element);
                }
            });

        } else {

            revealElements.forEach(element => {
                element.classList.add("is-visible");
            });

        }

    };

    setupReveal();
/* =====================================
   06. BOTANICAL RAIN ENGINE
   FULL PAGE CONTINUOUS BOTANICAL RAIN
====================================== */

const createBotanicalRain = () => {

    if (!rainContainer || prefersReducedMotion) return;

    const isMobile = window.innerWidth < 768;

    /* Set rain layer to the complete document height */
    const updateRainHeight = () => {

        const pageHeight = Math.max(
            document.body.scrollHeight,
            document.documentElement.scrollHeight
        );

        rainContainer.style.height = `${pageHeight}px`;
        rainContainer.style.minHeight = `${pageHeight}px`;

    };

    updateRainHeight();

    /* Flower SVG symbols already exist in the HTML */
    const flowerSymbols = [
        "#flower-blossom",
        "#flower-pink",
        "#flower-wild"
    ];

    const createElement = (type, index, total) => {

        const element = document.createElement("span");

        element.className = `rain-element rain-generated ${type}`;

        const pageHeight = Math.max(
            document.body.scrollHeight,
            document.documentElement.scrollHeight
        );

        const size = type === "rain-flower"
            ? 15 + Math.random() * 23
            : type === "rain-leaf"
                ? 13 + Math.random() * 22
                : 7 + Math.random() * 15;

        const startX = Math.random() * 100;
        const startY = Math.random() * pageHeight;

        const duration = type === "rain-flower"
            ? 19000 + Math.random() * 19000
            : 14000 + Math.random() * 20000;

        const drift = -130 + Math.random() * 260;
        const rotation = Math.random() * 360;
        const rotationEnd = rotation + (Math.random() > 0.5 ? 240 : -240);
        const opacity = 0.32 + Math.random() * 0.55;

        element.style.left = `${startX}%`;
        element.style.top = `${startY}px`;
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        element.style.opacity = opacity.toFixed(2);

        if (type === "rain-flower") {

            const svgNS = "http://www.w3.org/2000/svg";

            const svg = document.createElementNS(svgNS, "svg");
            svg.setAttribute("viewBox", "0 0 120 120");
            svg.setAttribute("aria-hidden", "true");

            const use = document.createElementNS(svgNS, "use");

            const symbol = flowerSymbols[
                Math.floor(Math.random() * flowerSymbols.length)
            ];

            use.setAttribute("href", symbol);

            svg.appendChild(use);
            element.appendChild(svg);

        }

        rainContainer.appendChild(element);

        /* Each element falls within its own area of the full page */
        const fallDistance = 280 + Math.random() * 650;

        const animation = element.animate(
            [
                {
                    transform: `translate3d(0, -${fallDistance / 2}px, 0) rotate(${rotation}deg)`,
                    opacity: 0
                },
                {
                    transform: `translate3d(${drift * 0.35}px, 0, 0) rotate(${rotation + 100}deg)`,
                    opacity: opacity,
                    offset: 0.35
                },
                {
                    transform: `translate3d(${drift}px, ${fallDistance}px, 0) rotate(${rotationEnd}deg)`,
                    opacity: 0
                }
            ],
            {
                duration,
                delay: -Math.random() * duration,
                iterations: Infinity,
                easing: "linear"
            }
        );

        element._rainAnimation = animation;

    };

    /* Remove previously generated rain before rebuilding */
    rainContainer.querySelectorAll(".rain-generated").forEach(element => {
        element.remove();
    });

    const flowerCount = isMobile ? 38 : 65;
    const leafCount = isMobile ? 24 : 42;
    const petalCount = isMobile ? 55 : 85;

    const totalCount = flowerCount + leafCount + petalCount;

    for (let i = 0; i < totalCount; i++) {

        let type;

        if (i < flowerCount) {
            type = "rain-flower";
        } else if (i < flowerCount + leafCount) {
            type = "rain-leaf";
        } else {
            type = "rain-petal";
        }

        createElement(type, i, totalCount);

    }

    /* Keep the rain layer synchronized with page height */
    if ("ResizeObserver" in window) {

        const pageResizeObserver = new ResizeObserver(() => {
            updateRainHeight();
        });

        pageResizeObserver.observe(document.body);
        pageResizeObserver.observe(document.documentElement);

    }

    window.addEventListener("resize", updateRainHeight);

};

createBotanicalRain();
    
    /* =====================================
       07. THEME CHANGE RESPONSE
    ====================================== */

    const updateTheme = () => {

        const activeTheme = html.dataset.theme || "dark";

        body.dataset.activeTheme = activeTheme;

        const themeMeta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (themeMeta) {

            themeMeta.setAttribute(
                "content",
                activeTheme === "light"
                    ? "#F1F0E7"
                    : "#14251F"
            );

        }

    };

    updateTheme();

    const themeObserver = new MutationObserver(updateTheme);

    themeObserver.observe(html, {
        attributes: true,
        attributeFilter: ["data-theme"]
    });

    /* =====================================
       08. NEWSLETTER MESSAGE
    ====================================== */

    const showFormMessage = (message, type = "success") => {

        if (!formMessage) return;

        formMessage.textContent = message;

        formMessage.classList.remove("error", "success");

        formMessage.classList.add(type);

    };

    /* =====================================
       09. NEWSLETTER SUBMISSION
    ====================================== */

    if (newsletterForm && newsletterEmail) {

        newsletterForm.addEventListener("submit", async event => {

            event.preventDefault();

            const email = newsletterEmail.value.trim();

            const isPersian = html.lang.toLowerCase().startsWith("fa");

            if (!email) {

                showFormMessage(
                    isPersian
                        ? "لطفاً آدرس ایمیل خود را وارد کنید."
                        : "Please enter your email address.",
                    "error"
                );

                return;

            }

            if (!newsletterEmail.checkValidity()) {

                showFormMessage(
                    isPersian
                        ? "لطفاً یک آدرس ایمیل معتبر وارد کنید."
                        : "Please enter a valid email address.",
                    "error"
                );

                newsletterEmail.focus();

                return;

            }

            const submitButton = newsletterForm.querySelector(
                'button[type="submit"]'
            );

            if (!submitButton) return;

            const originalButtonHTML = submitButton.innerHTML;

            submitButton.disabled = true;

            submitButton.innerHTML = `
                <span>${isPersian ? "در حال ثبت..." : "SUBMITTING..."}</span>
                <i class="bi bi-arrow-repeat"></i>
            `;

            showFormMessage(
                isPersian
                    ? "در حال ارسال اطلاعات..."
                    : "Submitting your email..."
            );

            try {

                const response = await fetch(newsletterForm.action, {
                    method: "POST",
                    body: new FormData(newsletterForm),
                    headers: {
                        "X-Requested-With": "XMLHttpRequest",
                        "Accept": "application/json"
                    }
                });

                const responseText = await response.text();

                let result;

                try {
                    result = JSON.parse(responseText);
                } catch {
                    throw new Error("Invalid server response.");
                }

                if (!response.ok || result.success !== true) {
                    throw new Error(
                        result.message || "Newsletter submission failed."
                    );
                }

                showFormMessage(
                    result.message || (
                        isPersian
                            ? "ایمیل شما با موفقیت ثبت شد. ممنون از همراهی شما!"
                            : "Your email has been registered successfully. Thank you!"
                    )
                );

                newsletterForm.reset();

                updatePlaceholders();

            } catch (error) {

                console.error("FREZIVA Newsletter Error:", error);

                showFormMessage(
                    isPersian
                        ? "ثبت ایمیل انجام نشد. لطفاً دوباره تلاش کنید."
                        : "Unable to submit your email. Please try again.",
                    "error"
                );

            } finally {

                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonHTML;

            }

        });

    }



/* =====================================
   10. CONTACT COPY FUNCTION
   EMAIL / PHONE / LOCATION
====================================== */

const contactCopyButtons = document.querySelectorAll(".contact-copy");

contactCopyButtons.forEach(button => {

    button.addEventListener("click", async () => {

        const textToCopy = button.dataset.copy;

        if (!textToCopy) return;

        const icon = button.querySelector("i");
        const originalIcon = icon ? icon.className : "";

        const isPersian = html.lang.toLowerCase().startsWith("fa");

        try {

            await navigator.clipboard.writeText(textToCopy);

            if (icon) {
                icon.className = "bi bi-check2";
            }

            button.classList.add("copied");

            button.setAttribute(
                "aria-label",
                isPersian ? "کپی شد" : "Copied"
            );

            setTimeout(() => {

                if (icon) {
                    icon.className = originalIcon;
                }

                button.classList.remove("copied");

                button.setAttribute(
                    "aria-label",
                    isPersian ? "کپی کردن" : "Copy"
                );

            }, 1800);

        } catch (error) {

            console.error("FREZIVA Copy Error:", error);

            if (isPersian) {
                alert("کپی انجام نشد. لطفاً آدرس را دستی کپی کنید.");
            } else {
                alert("Copy failed. Please copy the text manually.");
            }

        }

    });

});


  


/* =====================================
   BOTANICAL COUNTDOWN MOTION
====================================== */

const countdownNumberIds = [
    "days",
    "hours",
    "minutes",
    "seconds"
];

countdownNumberIds.forEach(id => {

    const number = document.getElementById(id);

    if (!number || number.dataset.motionReady === "true") {
        return;
    }

    number.dataset.motionReady = "true";

    let previousValue = number.textContent;

    const observer = new MutationObserver(() => {

        const currentValue = number.textContent;

        if (currentValue === previousValue) {
            return;
        }

        previousValue = currentValue;

        number.classList.remove("countdown-changing");

        void number.offsetWidth;

        number.classList.add("countdown-changing");

    });

    observer.observe(number, {
        childList: true,
        characterData: true,
        subtree: true
    });

});

    /* =====================================
       11. INITIALIZATION
    ====================================== */

    console.info(
        "%c FREZIVA - BOTANICAL RAIN v2.0 ",
        "background:#233D32;color:#D8DCC8;padding:8px 14px;font-weight:bold;"
    );

    console.info("Demo 05 initialized successfully.");

});



/* =========================================
   19. FAIRY GARDEN LOADER
========================================= */

(function () {

    const loader = document.getElementById("fairyLoader");

    if (!loader) return;

    const minimumDisplayTime = 2200;
    const startTime = Date.now();

    function hideFairyLoader() {

        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(
            0,
            minimumDisplayTime - elapsedTime
        );

        setTimeout(function () {

            loader.classList.add("is-loaded");

            setTimeout(function () {
                loader.remove();
            }, 1200);

        }, remainingTime);
    }

    if (document.readyState === "complete") {
        hideFairyLoader();
    } else {
        window.addEventListener("load", hideFairyLoader, {
            once: true
        });
    }

})();
