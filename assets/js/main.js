
/* =========================================
   FREZIVA - MAIN JAVASCRIPT
   Language + Theme + Newsletter + Contact
========================================= */


/* =========================================
   01. MAIN APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", async () => {

    "use strict";

    // Wait for PHP public settings
    await window.FREZIVA_CONFIG_READY;

    const config = window.FREZIVA_CONFIG || {};

    const storage = config.storage || {
        language: "freziva-language",
        theme: "freziva-theme"
    };


    /* =====================================
       02. TRANSLATIONS
    ===================================== */

    const translations = {

        fa: {
            pageTitle: "FREZIVA | به‌زودی",
            pageDescription: "FREZIVA یک قالب حرفه‌ای و مدرن صفحه در دست ساخت است.",
            languageButton: "EN",
            languageLabel: "تغییر زبان به انگلیسی",
            themeLabelDark: "تغییر به حالت روشن",
            themeLabelLight: "تغییر به حالت تاریک",
            emailPlaceholder: "آدرس ایمیل شما",
            emailLabel: "آدرس ایمیل",
            subscribeSuccess: "عضویت شما با موفقیت انجام شد!",
            subscribeError: "لطفاً یک آدرس ایمیل معتبر وارد کنید."
        },

        en: {
            pageTitle: "FREZIVA | Coming Soon",
            pageDescription: "FREZIVA is a premium and modern Coming Soon HTML template.",
            languageButton: "FA",
            languageLabel: "Switch language to Persian",
            themeLabelDark: "Switch to light mode",
            themeLabelLight: "Switch to dark mode",
            emailPlaceholder: "Your email address",
            emailLabel: "Email address",
            subscribeSuccess: "You have successfully subscribed!",
            subscribeError: "Please enter a valid email address."
        }

    };


    /* =====================================
       03. DOM ELEMENTS
    ===================================== */

    const html = document.documentElement;

    const languageToggle = document.getElementById("languageToggle");
    const languageLabel = document.getElementById("languageLabel");

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterEmail = document.getElementById("newsletterEmail");
    const formMessage = document.getElementById("formMessage");

    const pageDescription = document.querySelector(
        'meta[name="description"]'
    );

    const themeColor = document.querySelector(
        'meta[name="theme-color"]'
    );


    /* =====================================
       04. STORAGE HELPERS
    ===================================== */

    function getStoredValue(key, fallback) {

        try {

            const value = localStorage.getItem(key);

            return value || fallback;

        } catch (error) {

            return fallback;

        }

    }


    function saveValue(key, value) {

        try {

            localStorage.setItem(key, value);

        } catch (error) {

            console.warn("FREZIVA: Local storage is unavailable.");

        }

    }


    /* =====================================
       05. LANGUAGE SYSTEM
    ===================================== */

    function changeLanguage(language) {

        if (!["fa", "en"].includes(language)) {
            language = "fa";
        }

        const isEnglish = language === "en";
        const currentTranslation = translations[language];

        // HTML language and direction
        html.lang = language;
        html.dir = isEnglish ? "ltr" : "rtl";

        // Update typography for selected language
        if (window.FREZIVA_TYPOGRAPHY) {
            window.FREZIVA_TYPOGRAPHY.setLanguage();
        }

        // Translate elements
        document.querySelectorAll("[data-fa][data-en]").forEach(element => {

            element.textContent = element.dataset[language];

        });

        // Update bilingual copy buttons
        document.querySelectorAll(
            ".copy-btn[data-copy-fa][data-copy-en]"
        ).forEach(button => {

            button.dataset.copy = isEnglish
                ? button.dataset.copyEn
                : button.dataset.copyFa;

            button.title = isEnglish
                ? "Copy"
                : "کپی";

        });

        // Translate placeholders
        document.querySelectorAll(
            "[data-placeholder-fa][data-placeholder-en]"
        ).forEach(element => {

            element.placeholder = element.dataset[
                isEnglish ? "placeholderEn" : "placeholderFa"
            ];

        });

        // Page title
        document.title = currentTranslation.pageTitle;

        // Meta description
        if (pageDescription) {
            pageDescription.content = currentTranslation.pageDescription;
        }

        // Language button
        if (languageLabel) {
            languageLabel.textContent = currentTranslation.languageButton;
        }

        if (languageToggle) {
            languageToggle.setAttribute(
                "aria-label",
                currentTranslation.languageLabel
            );
        }

        // Newsletter email accessibility label
        if (newsletterEmail) {
            newsletterEmail.setAttribute(
                "aria-label",
                currentTranslation.emailLabel
            );
        }

        // Clear old newsletter message
        if (formMessage) {
            formMessage.textContent = "";
        }

        // Newsletter arrow direction
        const newsletterArrow = document.querySelector(
            ".newsletter-form button i"
        );

        if (newsletterArrow) {

            newsletterArrow.classList.toggle(
                "bi-arrow-left",
                isEnglish
            );

            newsletterArrow.classList.toggle(
                "bi-arrow-right",
                !isEnglish
            );

        }

        // Save language
        saveValue(storage.language, language);

    }


    /* =====================================
       06. THEME SYSTEM
    ===================================== */

    function changeTheme(theme) {

        if (!["dark", "light"].includes(theme)) {
            theme = "dark";
        }

        html.dataset.theme = theme;

        const isDark = theme === "dark";

        // Theme icon
        if (themeIcon) {

            themeIcon.classList.toggle("bi-sun", isDark);
            themeIcon.classList.toggle("bi-moon", !isDark);

        }

        // Theme accessibility label
        if (themeToggle) {

            const language = html.lang === "en" ? "en" : "fa";
            const currentTranslation = translations[language];

            themeToggle.setAttribute(
                "aria-label",
                isDark
                    ? currentTranslation.themeLabelDark
                    : currentTranslation.themeLabelLight
            );

        }

        // Browser theme color
        if (themeColor) {

            themeColor.content = isDark
                ? "#101114"
                : "#f7f6f2";

        }

        // Save theme
        saveValue(storage.theme, theme);

    }


    /* =====================================
       07. LANGUAGE BUTTON
    ===================================== */

    if (languageToggle) {

        languageToggle.addEventListener("click", () => {

            const newLanguage = html.lang === "fa"
                ? "en"
                : "fa";

            changeLanguage(newLanguage);

            // Refresh theme accessibility label
            changeTheme(html.dataset.theme);

        });

    }


    /* =====================================
       08. THEME BUTTON
    ===================================== */

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const newTheme = html.dataset.theme === "dark"
                ? "light"
                : "dark";

            changeTheme(newTheme);

        });

    }


    /* =====================================
       09. NEWSLETTER FORM
    ===================================== */

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            const language = html.lang;
            const currentTranslation = translations[language];

            if (!newsletterEmail || !newsletterEmail.checkValidity()) {

                if (formMessage) {
                    formMessage.textContent = currentTranslation.subscribeError;
                }

                newsletterEmail?.focus();
                return;

            }

            const submitButton = newsletterForm.querySelector(
                'button[type="submit"]'
            );

            if (submitButton) {
                submitButton.disabled = true;
            }

            if (formMessage) {

                formMessage.textContent = language === "en"
                    ? "Please wait..."
                    : "لطفاً صبر کنید...";

            }

            try {

                const formData = new FormData(newsletterForm);

                const response = await fetch("subscribe.php", {
                    method: "POST",
                    body: formData
                });

                const result = await response.json();

                if (!response.ok || !result.success) {

                    const messages = {

                        invalid_email: language === "en"
                            ? "Please enter a valid email address."
                            : "لطفاً یک آدرس ایمیل معتبر وارد کنید.",

                        already_subscribed: language === "en"
                            ? "This email is already subscribed."
                            : "این ایمیل قبلاً عضو شده است.",

                        server_error: language === "en"
                            ? "Something went wrong. Please try again."
                            : "خطایی رخ داد. لطفاً دوباره تلاش کنید."

                    };

                    throw new Error(
                        messages[result.message] || messages.server_error
                    );

                }

                if (formMessage) {
                    formMessage.textContent = currentTranslation.subscribeSuccess;
                }

                newsletterForm.reset();

            } catch (error) {

                if (formMessage) {

                    formMessage.textContent = error.message ||
                        (language === "en"
                            ? "Connection error. Please try again."
                            : "خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.");

                }

            } finally {

                if (submitButton) {
                    submitButton.disabled = false;
                }

            }

        });

    }


    /* =====================================
       10. INITIALIZE SETTINGS
    ===================================== */

    const defaultLanguage = ["fa", "en"].includes(config.defaultLanguage)
        ? config.defaultLanguage
        : "fa";

    const defaultTheme = ["dark", "light"].includes(config.defaultTheme)
        ? config.defaultTheme
        : "dark";

    const storedLanguage = getStoredValue(
        storage.language,
        defaultLanguage
    );

    const storedTheme = getStoredValue(
        storage.theme,
        defaultTheme
    );

    const savedLanguage = ["fa", "en"].includes(storedLanguage)
        ? storedLanguage
        : defaultLanguage;

    const savedTheme = ["dark", "light"].includes(storedTheme)
        ? storedTheme
        : defaultTheme;

    changeLanguage(savedLanguage);
    changeTheme(savedTheme);

});



/* =========================================
   11. CONTACT INTERACTIVE GOLDEN GLOW
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contactCards = document.querySelectorAll(
        ".contact-item"
    );

    const hasFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!hasFinePointer) return;

    contactCards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

        });

        card.addEventListener("pointerleave", () => {

            card.style.setProperty("--mouse-x", "50%");
            card.style.setProperty("--mouse-y", "50%");

        });

    });

});



/* =========================================
   12. CONTACT COPY TO CLIPBOARD
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".copy-btn").forEach(button => {

        button.addEventListener("click", async () => {

            const text = button.dataset.copy;

            const card = button.closest(".contact-item");

            if (!text || !card) return;

            const feedback = card.querySelector(".copy-feedback");
            const icon = button.querySelector("i");

            if (!feedback || !icon) return;

            const isEnglish = document.documentElement.lang === "en";

            try {

                await navigator.clipboard.writeText(text);

                icon.className = "bi bi-check2";

                feedback.classList.add("show");

                feedback.textContent = isEnglish
                    ? "Copied!"
                    : "کپی شد!";

                button.title = isEnglish
                    ? "Copied!"
                    : "کپی شد!";

            } catch (error) {

                feedback.textContent = isEnglish
                    ? "Copy failed"
                    : "کپی انجام نشد";

                feedback.classList.add("show");

                return;

            }

            setTimeout(() => {

                icon.className = "bi bi-clipboard";

                feedback.classList.remove("show");

                button.title = isEnglish
                    ? "Copy"
                    : "کپی";

            }, 1800);

        });

    });

});



/* =========================================
   FREZIVA - LUXURY PRELOADER CONTROL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("pageLoader");
    const progressBar = document.getElementById("loaderProgressBar");
    const progressFill = document.getElementById("loaderProgressFill");
    const percentage = document.getElementById("loaderPercentage");

    if (!loader || !progressFill || !percentage) {
        return;
    }

    // Update loading progress
    function updateLoaderProgress(value) {

        const progress = Math.min(100, Math.max(0, value));

        progressFill.style.width = `${progress}%`;
        percentage.textContent = `${progress}%`;

        if (progressBar) {
            progressBar.setAttribute(
                "aria-valuenow",
                String(progress)
            );
        }

    }

    // First loading milestone
    updateLoaderProgress(35);

    // Wait for public configuration
    const configReady = Promise.resolve(
        window.FREZIVA_CONFIG_READY
    ).catch(error => {

        console.warn(
            "FREZIVA: Configuration could not be loaded.",
            error
        );

    });

    // Wait for all page resources
    const pageReady = document.readyState === "complete"
        ? Promise.resolve()
        : new Promise(resolve => {
            window.addEventListener("load", resolve, {
                once: true
            });
        });

    configReady.then(() => {
        updateLoaderProgress(75);
    });

    // Finish when page and configuration are ready
    Promise.all([configReady, pageReady]).then(() => {

        updateLoaderProgress(100);

        // Allow the final progress animation to finish
        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.pointerEvents = "none";

            // Hide after fade-out
            setTimeout(() => {

                loader.style.visibility = "hidden";
                loader.setAttribute("aria-hidden", "true");

            }, 750);

        }, 350);

    });

});
