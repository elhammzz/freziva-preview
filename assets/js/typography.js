
/* =====================================================
   FREZIVA - Typography Engine
   Version: 1.1.0
   20 Typography Packages | Persian + English
===================================================== */

(() => {
    "use strict";

    /* -----------------------------------------------
       1. Typography Roles
    ----------------------------------------------- */

    const ROLES = [
        "heading",
        "subtitle",
        "body",
        "countdown",
        "button",
        "navigation",
        "form"
    ];

    const ROLE_SETTINGS = {
        heading: {
            fa: { size: 3.2, lineHeight: 1.35, weight: 800, spacing: 0 },
            en: { size: 3.6, lineHeight: 1.2, weight: 800, spacing: "-0.04em" }
        },
        subtitle: {
            fa: { size: 1.25, lineHeight: 1.7, weight: 600, spacing: 0 },
            en: { size: 1.3, lineHeight: 1.5, weight: 600, spacing: "0.01em" }
        },
        body: {
            fa: { size: 1, lineHeight: 1.9, weight: 400, spacing: 0 },
            en: { size: 1, lineHeight: 1.8, weight: 400, spacing: "0.01em" }
        },
        countdown: {
            fa: { size: 2.6, lineHeight: 1.2, weight: 700, spacing: 0 },
            en: { size: 2.8, lineHeight: 1.1, weight: 700, spacing: "-0.02em" }
        },
        button: {
            fa: { size: 0.95, lineHeight: 1.5, weight: 600, spacing: 0 },
            en: { size: 0.9, lineHeight: 1.5, weight: 600, spacing: "0.04em" }
        },
        navigation: {
            fa: { size: 0.9, lineHeight: 1.5, weight: 600, spacing: 0 },
            en: { size: 0.85, lineHeight: 1.5, weight: 600, spacing: "0.06em" }
        },
        form: {
            fa: { size: 0.95, lineHeight: 1.6, weight: 400, spacing: 0 },
            en: { size: 0.95, lineHeight: 1.6, weight: 400, spacing: "0.01em" }
        }
    };


    /* -----------------------------------------------
       2. Available Font Weights
    ----------------------------------------------- */

    const FONT_WEIGHTS = {
        Vazirmatn: [400, 500, 600, 700, 800],
        Estedad: [400, 500, 600, 700, 800],
        Shabnam: [400, 500, 700],
        Sahel: [400, 600, 700],
        Lalezar: [400],
        Gandom: [400],
        Parastoo: [400, 700],
        Tanha: [400],

        Inter: [100, 200, 300, 400, 500, 600, 700, 800, 900],
        "Cormorant Garamond": [400, 500, 600, 700],
        "DM Serif Display": [400],
        "Josefin Sans": [400, 500, 600, 700],
        Montserrat: [400, 500, 600, 700],
        Oswald: [400, 500, 600, 700],
        "Playfair Display": [400, 500, 600, 700],
        Poppins: [400, 500, 600, 700]
    };


    /* -----------------------------------------------
       3. Typography Packages
    ----------------------------------------------- */

    const PACKAGE_DATA = [

        {
            id: "01",
            name: "Modern Elegance",
            description: "مدرن، متعادل و حرفه‌ای",
            fa: ["Estedad", "Vazirmatn", "Shabnam", "Vazirmatn", "Estedad", "Vazirmatn", "Shabnam"],
            en: ["Inter", "Inter", "Inter", "Oswald", "Inter", "Inter", "Inter"],
            scale: 1
        },

        {
            id: "02",
            name: "Luxury Serif",
            description: "لوکس و کلاسیک",
            fa: ["Parastoo", "Shabnam", "Parastoo", "Sahel", "Shabnam", "Shabnam", "Parastoo"],
            en: ["Playfair Display", "Cormorant Garamond", "Cormorant Garamond", "Cormorant Garamond", "Montserrat", "Montserrat", "Montserrat"],
            scale: 1.04
        },

        {
            id: "03",
            name: "Minimal Clean",
            description: "ساده و مینیمال",
            fa: ["Vazirmatn", "Vazirmatn", "Vazirmatn", "Vazirmatn", "Vazirmatn", "Vazirmatn", "Vazirmatn"],
            en: ["Inter", "Inter", "Inter", "Inter", "Inter", "Inter", "Inter"],
            scale: 0.96
        },

        {
            id: "04",
            name: "Creative Bold",
            description: "جسور و خلاق",
            fa: ["Lalezar", "Estedad", "Shabnam", "Lalezar", "Estedad", "Estedad", "Shabnam"],
            en: ["Oswald", "Montserrat", "Poppins", "Oswald", "Montserrat", "Oswald", "Poppins"],
            scale: 1.08
        },

        {
            id: "05",
            name: "Royal Heritage",
            description: "اصیل و سلطنتی",
            fa: ["Lalezar", "Parastoo", "Parastoo", "Sahel", "Shabnam", "Parastoo", "Shabnam"],
            en: ["DM Serif Display", "Cormorant Garamond", "Cormorant Garamond", "Oswald", "Montserrat", "Cormorant Garamond", "Montserrat"],
            scale: 1.05
        },

        {
            id: "06",
            name: "Editorial",
            description: "مجله‌ای و حرفه‌ای",
            fa: ["Parastoo", "Sahel", "Parastoo", "Vazirmatn", "Sahel", "Sahel", "Parastoo"],
            en: ["Playfair Display", "Cormorant Garamond", "Inter", "Oswald", "Montserrat", "Josefin Sans", "Inter"],
            scale: 1.02
        },

        {
            id: "07",
            name: "Digital Future",
            description: "تکنولوژیک و آینده‌نگر",
            fa: ["Estedad", "Vazirmatn", "Shabnam", "Estedad", "Estedad", "Vazirmatn", "Vazirmatn"],
            en: ["Montserrat", "Inter", "Inter", "Oswald", "Montserrat", "Montserrat", "Inter"],
            scale: 1
        },

        {
            id: "08",
            name: "Soft Luxury",
            description: "لطیف و لوکس",
            fa: ["Tanha", "Shabnam", "Tanha", "Shabnam", "Shabnam", "Shabnam", "Tanha"],
            en: ["Cormorant Garamond", "Josefin Sans", "Cormorant Garamond", "Cormorant Garamond", "Josefin Sans", "Josefin Sans", "Josefin Sans"],
            scale: 1.06
        },

        {
            id: "09",
            name: "Corporate Pro",
            description: "رسمی و شرکتی",
            fa: ["Vazirmatn", "Estedad", "Vazirmatn", "Vazirmatn", "Estedad", "Vazirmatn", "Vazirmatn"],
            en: ["Inter", "Montserrat", "Inter", "Oswald", "Inter", "Inter", "Inter"],
            scale: 0.98
        },

        {
            id: "10",
            name: "Artistic",
            description: "هنری و متفاوت",
            fa: ["Gandom", "Tanha", "Gandom", "Lalezar", "Sahel", "Tanha", "Gandom"],
            en: ["Josefin Sans", "Cormorant Garamond", "Poppins", "Oswald", "Josefin Sans", "Josefin Sans", "Poppins"],
            scale: 1.04
        },

        {
            id: "11",
            name: "Fashion House",
            description: "فشن و لوکس",
            fa: ["Lalezar", "Shabnam", "Parastoo", "Sahel", "Shabnam", "Shabnam", "Shabnam"],
            en: ["Playfair Display", "Montserrat", "Cormorant Garamond", "Oswald", "Montserrat", "Montserrat", "Montserrat"],
            scale: 1.05
        },

        {
            id: "12",
            name: "Elegant Classic",
            description: "کلاسیک و ظریف",
            fa: ["Parastoo", "Tanha", "Parastoo", "Shabnam", "Tanha", "Tanha", "Parastoo"],
            en: ["Cormorant Garamond", "Cormorant Garamond", "Cormorant Garamond", "Cormorant Garamond", "Josefin Sans", "Josefin Sans", "Josefin Sans"],
            scale: 1.03
        },

        {
            id: "13",
            name: "Neo Minimal",
            description: "مینیمال معاصر",
            fa: ["Vazirmatn", "Sahel", "Vazirmatn", "Vazirmatn", "Sahel", "Vazirmatn", "Vazirmatn"],
            en: ["Inter", "Josefin Sans", "Inter", "Inter", "Inter", "Inter", "Inter"],
            scale: 0.95
        },

        {
            id: "14",
            name: "Bold Impact",
            description: "قدرتمند و برجسته",
            fa: ["Lalezar", "Estedad", "Estedad", "Lalezar", "Estedad", "Estedad", "Estedad"],
            en: ["Oswald", "Oswald", "Montserrat", "Oswald", "Montserrat", "Oswald", "Montserrat"],
            scale: 1.1
        },

        {
            id: "15",
            name: "Organic Style",
            description: "طبیعی و آرام",
            fa: ["Gandom", "Shabnam", "Tanha", "Sahel", "Shabnam", "Shabnam", "Tanha"],
            en: ["Cormorant Garamond", "Poppins", "Cormorant Garamond", "Cormorant Garamond", "Poppins", "Poppins", "Poppins"],
            scale: 1.02
        },

        {
            id: "16",
            name: "Urban Modern",
            description: "شهری و مدرن",
            fa: ["Estedad", "Vazirmatn", "Sahel", "Vazirmatn", "Estedad", "Vazirmatn", "Estedad"],
            en: ["Oswald", "Inter", "Montserrat", "Oswald", "Montserrat", "Oswald", "Inter"],
            scale: 1
        },

        {
            id: "17",
            name: "Premium Studio",
            description: "استودیویی و پریمیوم",
            fa: ["Parastoo", "Estedad", "Shabnam", "Vazirmatn", "Estedad", "Estedad", "Shabnam"],
            en: ["DM Serif Display", "Montserrat", "Inter", "Oswald", "Montserrat", "Montserrat", "Inter"],
            scale: 1.06
        },

        {
            id: "18",
            name: "Timeless",
            description: "ماندگار و متعادل",
            fa: ["Shabnam", "Vazirmatn", "Shabnam", "Vazirmatn", "Vazirmatn", "Vazirmatn", "Shabnam"],
            en: ["Playfair Display", "Inter", "Inter", "Oswald", "Inter", "Inter", "Inter"],
            scale: 1
        },

        {
            id: "19",
            name: "Creative Editorial",
            description: "خلاق و تحریریه‌ای",
            fa: ["Gandom", "Parastoo", "Sahel", "Lalezar", "Parastoo", "Sahel", "Sahel"],
            en: ["Playfair Display", "Josefin Sans", "Cormorant Garamond", "Oswald", "Josefin Sans", "Josefin Sans", "Josefin Sans"],
            scale: 1.07
        },

        {
            id: "20",
            name: "Signature Gold",
            description: "خاص و لوکس",
            fa: ["Lalezar", "Parastoo", "Shabnam", "Sahel", "Estedad", "Shabnam", "Shabnam"],
            en: ["DM Serif Display", "Cormorant Garamond", "Inter", "Oswald", "Montserrat", "Montserrat", "Inter"],
            scale: 1.08
        }

    ];


    /* -----------------------------------------------
       4. Build Independent Role Settings
    ----------------------------------------------- */

    function getSupportedWeight(font, desiredWeight) {
        const available = FONT_WEIGHTS[font] || [400];

        return available.reduce((closest, current) => {
            return Math.abs(current - desiredWeight) <
                Math.abs(closest - desiredWeight)
                ? current
                : closest;
        }, available[0]);
    }


    function buildLocale(fonts, language, scale) {
        const result = {};

        ROLES.forEach((role, index) => {
            const settings = ROLE_SETTINGS[role][language];
            const font = fonts[index];

            result[role] = {
                fontFamily: `"${font}", ${language === "fa" ? "sans-serif" : "serif"}`,
                fontWeight: getSupportedWeight(font, settings.weight),
                fontSize: `${(settings.size * scale).toFixed(3)}rem`,
                lineHeight: settings.lineHeight,
                letterSpacing: typeof settings.spacing === "number"
                    ? `${settings.spacing}em`
                    : settings.spacing
            };
        });

        return result;
    }


    const PACKAGES = PACKAGE_DATA.map(item => ({
        id: item.id,
        name: item.name,
        description: item.description,
        fa: buildLocale(item.fa, "fa", item.scale),
        en: buildLocale(item.en, "en", item.scale)
    }));


    /* -----------------------------------------------
       5. Typography Engine
    ----------------------------------------------- */

    const STORAGE_KEY = "freziva-typography-package";
    const DEFAULT_PACKAGE = "01";

    let currentPackageId = DEFAULT_PACKAGE;


    function isValidPackageId(id) {
        return typeof id === "string" &&
            /^(0[1-9]|1[0-9]|20)$/.test(id) &&
            PACKAGES.some(item => item.id === id);
    }


    function getLanguage() {
        const htmlLanguage = (
            document.documentElement.lang || "fa"
        ).toLowerCase();

        return htmlLanguage.startsWith("en") ? "en" : "fa";
    }


    function getPackage(packageId) {
        return PACKAGES.find(item => item.id === String(packageId));
    }


    function applyPackage(packageId) {
        const selectedPackage = getPackage(packageId);

        if (!selectedPackage) {
            console.warn("FREZIVA Typography: Invalid package ID.");
            return false;
        }

        const language = getLanguage();
        const styles = selectedPackage[language];
        const root = document.documentElement;

        ROLES.forEach(role => {
            const style = styles[role];

            root.style.setProperty(`--typo-${role}-family`, style.fontFamily);
            root.style.setProperty(`--typo-${role}-weight`, style.fontWeight);
            root.style.setProperty(`--typo-${role}-size`, style.fontSize);
            root.style.setProperty(`--typo-${role}-line-height`, style.lineHeight);
            root.style.setProperty(`--typo-${role}-letter-spacing`, style.letterSpacing);
        });

        root.dataset.typography = selectedPackage.id;
        currentPackageId = selectedPackage.id;

        return true;
    }


    function setPackage(packageId) {
        const id = String(packageId);

        if (!isValidPackageId(id)) {
            return false;
        }

        const success = applyPackage(id);

        if (!success) {
            return false;
        }

        try {
            localStorage.setItem(STORAGE_KEY, id);
        } catch (error) {
            console.warn("FREZIVA Typography: Storage unavailable.");
        }

        return true;
    }


    function setLanguage() {
        return applyPackage(currentPackageId);
    }


    function getCurrent() {
        return {
            id: currentPackageId,
            language: getLanguage(),
            package: getPackage(currentPackageId)
        };
    }


    function getPackages() {
        return PACKAGES.map(item => ({
            id: item.id,
            name: item.name,
            description: item.description
        }));
    }


    /* -----------------------------------------------
       6. Initialize
       Admin setting has priority over localStorage.
    ----------------------------------------------- */

    async function initialize() {

        // Wait for public settings if config.js is available.
        if (window.FREZIVA_CONFIG_READY &&
            typeof window.FREZIVA_CONFIG_READY.then === "function") {

            try {
                await window.FREZIVA_CONFIG_READY;
            } catch (error) {
                console.warn("FREZIVA Typography: Public settings unavailable.");
            }
        }

        const config = window.FREZIVA_CONFIG || {};

        // Admin-selected package has priority.
        if (isValidPackageId(config.typographyPackage)) {

            currentPackageId = config.typographyPackage;

        } else {

            // Use localStorage only as a fallback.
            try {
                const savedPackage = localStorage.getItem(STORAGE_KEY);

                if (isValidPackageId(savedPackage)) {
                    currentPackageId = savedPackage;
                }
            } catch (error) {
                console.warn("FREZIVA Typography: Storage unavailable.");
            }
        }

        // Synchronize local storage with the selected package.
        try {
            localStorage.setItem(STORAGE_KEY, currentPackageId);
        } catch (error) {
            console.warn("FREZIVA Typography: Storage unavailable.");
        }

        applyPackage(currentPackageId);
    }


    /* -----------------------------------------------
       7. Public API
    ----------------------------------------------- */

    window.FREZIVA_TYPOGRAPHY = {
        version: "1.1.0",
        packages: getPackages,
        getCurrent: getCurrent,
        setPackage: setPackage,
        setLanguage: setLanguage,
        apply: applyPackage
    };


    /* -----------------------------------------------
       8. Start Engine
    ----------------------------------------------- */

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

})();
