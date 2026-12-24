
/* =========================================
   FREZIVA - COUNTDOWN
========================================= */

document.addEventListener("DOMContentLoaded", async () => {

    // Wait until settings are loaded from PHP
    await window.FREZIVA_CONFIG_READY;

    const config = window.FREZIVA_CONFIG;

    if (
        !config ||
        typeof config.launchTimestamp !== "number" ||
        !Number.isFinite(config.launchTimestamp)
    ) {
        console.error("FREZIVA: Invalid launch timestamp!");
        return;
    }

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        console.error("FREZIVA: Countdown elements not found!");
        return;
    }

    const targetDate = config.launchTimestamp;

    let countdownInterval;

/* =====================================
   UPDATE ELEMENT WITH ANIMATION
===================================== */

function updateElement(element, value) {

    const newValue = String(value).padStart(2, "0");

    // Skip unchanged values
    if (element.textContent === newValue) {
        return;
    }

    // Update number
    element.textContent = newValue;

    // Find countdown card for both demos
    const card = element.closest(
        ".countdown-item, .countdown-box"
    );

    if (!card) return;

    // Restart animation
    card.classList.remove("is-changing");

    // Force browser reflow
    void card.offsetWidth;

    // Trigger animation
    card.classList.add("is-changing");

}
    

    /* =====================================
       COUNTDOWN CALCULATION
    ===================================== */

    function updateCountdown() {

        const now = Date.now();
        const distance = targetDate - now;

        if (distance <= 0) {

            updateElement(daysElement, 0);
            updateElement(hoursElement, 0);
            updateElement(minutesElement, 0);
            updateElement(secondsElement, 0);

            clearInterval(countdownInterval);

            return;
        }

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (distance / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (distance / 1000) % 60
        );


        /* =====================================
           UPDATE COUNTDOWN VALUES
        ===================================== */

        updateElement(daysElement, days);
        updateElement(hoursElement, hours);
        updateElement(minutesElement, minutes);
        updateElement(secondsElement, seconds);

    }


    /* =====================================
       INITIALIZE COUNTDOWN
    ===================================== */

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 1000);

});
