
/* =========================================
   FREZIVA - GLOBAL CONFIGURATION
========================================= */

window.FREZIVA_CONFIG = {

    // Fallback settings
    launchTimestamp: new Date("2027-01-01T20:00:00+03:30").getTime(),

    // Default language: fa | en
    defaultLanguage: "fa",

    // Default theme: dark | light
    defaultTheme: "dark",

    // Default timezone
    timeZone: "Asia/Tehran",

    // Default typography package
    typographyPackage: "01",

    // Default progress percentage
    progressPercentage: 68,

    // Default timeline statuses
    timelineStatuses: {
        planning: "completed",
        design: "completed",
        development: "active",
        review: "upcoming",
        launch: "upcoming"
    },

    // Local storage keys
    storage: {
        language: "freziva-language",
        theme: "freziva-theme",
        typography: "freziva-typography-package"
    }

};


/* =========================================
   LOAD PUBLIC SETTINGS FROM PHP
========================================= */

window.FREZIVA_CONFIG_READY = fetch("settings-public.php", {
    cache: "no-store"
})
.then(response => {

    if (!response.ok) {
        throw new Error("Unable to load FREZIVA settings.");
    }

    return response.json();

})
.then(settings => {

    // Launch timestamp
    if (
        typeof settings.launchTimestamp === "number" &&
        Number.isFinite(settings.launchTimestamp)
    ) {
        window.FREZIVA_CONFIG.launchTimestamp = settings.launchTimestamp;
    }

    // Default language
    if (["fa", "en"].includes(settings.defaultLanguage)) {
        window.FREZIVA_CONFIG.defaultLanguage = settings.defaultLanguage;
    }

    // Default theme
    if (["dark", "light"].includes(settings.defaultTheme)) {
        window.FREZIVA_CONFIG.defaultTheme = settings.defaultTheme;
    }

    // Time zone
    if (typeof settings.timeZone === "string") {
        window.FREZIVA_CONFIG.timeZone = settings.timeZone;
    }

    // Typography package
    if (
        typeof settings.typographyPackage === "string" &&
        /^(0[1-9]|1[0-9]|20)$/.test(settings.typographyPackage)
    ) {
        window.FREZIVA_CONFIG.typographyPackage = settings.typographyPackage;
    }

    // Progress percentage
    if (
        Number.isInteger(settings.progressPercentage) &&
        settings.progressPercentage >= 0 &&
        settings.progressPercentage <= 100
    ) {
        window.FREZIVA_CONFIG.progressPercentage = settings.progressPercentage;
    }

    // Timeline statuses
    const allowedStatuses = [
        "completed",
        "active",
        "upcoming"
    ];

    const timelineStages = [
        "planning",
        "design",
        "development",
        "review",
        "launch"
    ];

    if (
        settings.timelineStatuses &&
        typeof settings.timelineStatuses === "object" &&
        !Array.isArray(settings.timelineStatuses)
    ) {

        timelineStages.forEach(stage => {

            const status = settings.timelineStatuses[stage];

            if (allowedStatuses.includes(status)) {
                window.FREZIVA_CONFIG.timelineStatuses[stage] = status;
            }

        });

    }

})
.catch(error => {

    console.error("FREZIVA settings:", error);

});
