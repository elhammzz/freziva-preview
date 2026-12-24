
/* =========================================================
   FREZIVA - DEMO 03
   ARCTIC METALLIC EXPERIENCE
   Cinematic Loader + 3D Motion System
========================================================= */


document.addEventListener("DOMContentLoaded", () => {
   

    const app = document.querySelector("#demo3-app");
    const hero = document.querySelector(".demo3-hero");

    if (!app || !hero) return;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
    console.log("DEMO 03 CHECK:", {
    gsap: typeof gsap,
    app: !!app,
    hero: !!hero,
    reduceMotion: reduceMotion,
    header: !!document.querySelector(".demo3-header"),
    heroContent: !!document.querySelector(".hero-content")
});

    /* Keep page visible when animation is unavailable */

    if (typeof gsap === "undefined" || reduceMotion) {
        console.info("FREZIVA: Static mode enabled.");
        return;
    }

    const header = document.querySelector(".demo3-header");
    const heroContent = document.querySelector(".hero-content");

    if (!heroContent) return;

    const heroElements = heroContent.querySelectorAll(
        ".hero-eyebrow, h1, p, .hero-button, .btn"
    );

    const pageShards = gsap.utils.toArray(
        ".crystal-field .crystal"
    );

    /* =====================================================
       01. LOADER HTML
    ===================================================== */

    const loader = document.createElement("div");

    loader.className = "demo3-metal-loader";

    loader.innerHTML = `
        <div class="metal-loader-atmosphere"></div>
        <div class="metal-loader-grid"></div>

        <div class="metal-loader-particles"></div>

        <div class="metal-loader-scene">

            <div class="metal-shard shard-a"></div>
            <div class="metal-shard shard-b"></div>
            <div class="metal-shard shard-c"></div>
            <div class="metal-shard shard-d"></div>
            <div class="metal-shard shard-e"></div>
            <div class="metal-shard shard-f"></div>
            <div class="metal-shard shard-g"></div>

            <div class="metal-line line-a"></div>
            <div class="metal-line line-b"></div>
            <div class="metal-line line-c"></div>

        </div>

        <div class="metal-loader-brand">
            <div class="metal-brand-name">FREZIVA</div>
            <div class="metal-brand-line"></div>
            <div class="metal-brand-caption">
                A NEW EXPERIENCE IS FORMING
            </div>
        </div>

        <div class="metal-loader-counter">00</div>
    `;

    /* =====================================================
       02. LOADER CSS
    ===================================================== */

    const style = document.createElement("style");

    style.textContent = `

        .demo3-metal-loader {
            --loader-cyan: #00D6C9;
            --loader-mint: #B9F7F0;

            position: fixed;
            inset: 0;
            z-index: 999999;

            display: flex;
            align-items: center;
            justify-content: center;

            overflow: hidden;
            isolation: isolate;

            background: #07151C;
            color: #E8F5F4;

            perspective: 1400px;
        }

        /* BACKGROUND */

        .metal-loader-atmosphere {
            position: absolute;
            inset: 0;

            background:
                radial-gradient(
                    ellipse at 50% 45%,
                    rgba(0,214,201,.15),
                    transparent 42%
                ),
                radial-gradient(
                    ellipse at 15% 80%,
                    rgba(0,100,115,.15),
                    transparent 38%
                ),
                linear-gradient(
                    145deg,
                    #07151C,
                    #102830 55%,
                    #06151C
                );
        }

        .metal-loader-grid {
            position: absolute;
            inset: -30%;

            opacity: .12;

            background-image:
                linear-gradient(
                    rgba(0,214,201,.12) 1px,
                    transparent 1px
                ),
                linear-gradient(
                    90deg,
                    rgba(0,214,201,.12) 1px,
                    transparent 1px
                );

            background-size: 65px 65px;

            transform:
                perspective(800px)
                rotateX(62deg)
                scale(1.5);
        }

        /* PARTICLES */

        .metal-loader-particles {
            position: absolute;
            inset: 0;
            pointer-events: none;
        }

        .metal-loader-particle {
            position: absolute;

            width: 3px;
            height: 3px;

            border-radius: 50%;

            background: #B9F7F0;

            box-shadow:
                0 0 8px #00D6C9,
                0 0 18px #00D6C9;
        }

        /* METALLIC COMPOSITION */

        .metal-loader-scene {
            position: absolute;

            width: min(680px, 94vw);
            height: min(490px, 75vh);

            left: 50%;
            top: 43%;

            transform: translate(-50%, -50%);

            transform-style: preserve-3d;
        }

        .metal-shard {
            position: absolute;

            left: 50%;
            top: 50%;

            opacity: 0;

            transform-style: preserve-3d;

            border: 1px solid rgba(185,247,240,.4);

            background:
                linear-gradient(
                    145deg,
                    rgba(255,255,255,.42),
                    transparent 22%
                ),
                linear-gradient(
                    125deg,
                    #819398,
                    #263A41 25%,
                    #101D24 50%,
                    #50666B 72%,
                    #0B1A21
                );

            box-shadow:
                inset 1px 1px 2px rgba(255,255,255,.35),
                inset -5px -5px 12px rgba(0,0,0,.45),
                0 15px 30px rgba(0,0,0,.45),
                0 0 20px rgba(0,214,201,.10);

            will-change: transform;
        }

        .metal-shard::before {
            content: "";

            position: absolute;
            inset: 0;

            background:
                linear-gradient(
                    135deg,
                    rgba(255,255,255,.65),
                    transparent 18%,
                    transparent 72%,
                    rgba(0,214,201,.3)
                );

            clip-path: inherit;
        }

        .metal-shard::after {
            content: "";

            position: absolute;

            width: 75%;
            height: 2px;

            left: 10%;
            top: 20%;

            background:
                linear-gradient(
                    90deg,
                    transparent,
                    rgba(255,255,255,.9),
                    rgba(0,214,201,.75),
                    transparent
                );

            box-shadow: 0 0 10px rgba(0,214,201,.5);

            transform: rotate(-25deg);
        }

        /* SHARD A */

        .shard-a {
            width: 190px;
            height: 245px;

            margin: -130px 0 0 -100px;

            clip-path: polygon(
                25% 0%,
                100% 20%,
                78% 100%,
                0% 76%
            );

            z-index: 5;
        }

        /* SHARD B */

        .shard-b {
            width: 145px;
            height: 205px;

            margin: -115px 0 0 -245px;

            clip-path: polygon(
                42% 0%,
                100% 28%,
                70% 100%,
                0% 72%
            );

            z-index: 3;
        }

        /* SHARD C */

        .shard-c {
            width: 165px;
            height: 220px;

            margin: -105px 0 0 95px;

            clip-path: polygon(
                20% 0%,
                100% 35%,
                75% 100%,
                0% 65%
            );

            z-index: 4;
        }

        /* SHARD D */

        .shard-d {
            width: 190px;
            height: 105px;

            margin: 45px 0 0 -215px;

            clip-path: polygon(
                0% 25%,
                80% 0%,
                100% 75%,
                20% 100%
            );

            z-index: 6;
        }

        /* SHARD E */

        .shard-e {
            width: 185px;
            height: 125px;

            margin: 50px 0 0 55px;

            clip-path: polygon(
                20% 0%,
                100% 20%,
                75% 100%,
                0% 75%
            );

            z-index: 2;
        }

        /* SHARD F */

        .shard-f {
            width: 90px;
            height: 140px;

            margin: -205px 0 0 30px;

            clip-path: polygon(
                35% 0%,
                100% 30%,
                65% 100%,
                0% 70%
            );

            z-index: 7;
        }

        /* SHARD G */

        .shard-g {
            width: 100px;
            height: 145px;

            margin: 90px 0 0 -35px;

            clip-path: polygon(
                25% 0%,
                100% 25%,
                75% 100%,
                0% 70%
            );

            z-index: 4;
        }

        /* ENERGY LINES */

        .metal-line {
            position: absolute;

            width: 180px;
            height: 1px;

            left: 50%;
            top: 50%;

            transform-origin: center;

            background:
                linear-gradient(
                    90deg,
                    transparent,
                    rgba(0,214,201,.85),
                    transparent
                );

            box-shadow: 0 0 12px rgba(0,214,201,.5);

            opacity: 0;
        }

        .line-a {
            margin: -110px 0 0 -290px;
            transform: rotate(28deg);
        }

        .line-b {
            margin: 120px 0 0 110px;
            transform: rotate(-32deg);
        }

        .line-c {
            margin: -190px 0 0 100px;
            transform: rotate(65deg);
        }

        /* BRAND */

        .metal-loader-brand {
            position: absolute;

            left: 50%;
            top: 76%;

            width: 100%;

            text-align: center;

            transform: translateX(-50%);
        }

        .metal-brand-name {
            font-size: clamp(25px, 4vw, 35px);
            font-weight: 800;
            letter-spacing: 10px;

            color: #E8FFFC;

            text-shadow:
                0 0 20px rgba(0,214,201,.4);
        }

        .metal-brand-line {
            width: 0;
            height: 1px;

            margin: 14px auto;

            background:
                linear-gradient(
                    90deg,
                    transparent,
                    #00D6C9,
                    transparent
                );
        }

        .metal-brand-caption {
            font-size: 9px;
            letter-spacing: 3px;

            color: #9ACBC5;

            opacity: 0;
        }

        /* COUNTER */

        .metal-loader-counter {
            position: absolute;

            bottom: 30px;
            right: 35px;

            font-size: 12px;
            letter-spacing: 3px;

            color: rgba(185,247,240,.7);

            font-variant-numeric: tabular-nums;
        }

        /* LIGHT THEME */

        html[data-theme="light"] .demo3-metal-loader {
            background: #E8F5F4;
            color: #102B31;
        }

        html[data-theme="light"] .metal-loader-atmosphere {
            background:
                radial-gradient(
                    ellipse at 50% 45%,
                    rgba(0,175,165,.16),
                    transparent 42%
                ),
                linear-gradient(
                    145deg,
                    #E8F5F4,
                    #D5EAE8,
                    #F7FCFB
                );
        }

        html[data-theme="light"] .metal-loader-grid {
            opacity: .22;
        }

        html[data-theme="light"] .metal-shard {
            background:
                linear-gradient(
                    145deg,
                    rgba(255,255,255,.9),
                    transparent 22%
                ),
                linear-gradient(
                    125deg,
                    #FFFFFF,
                    #AFC4C3 28%,
                    #829A9A 52%,
                    #E6F0EF 75%,
                    #9EB6B5
                );

            border-color: rgba(0,130,125,.35);

            box-shadow:
                inset 1px 1px 2px rgba(255,255,255,.9),
                inset -4px -4px 12px rgba(50,80,80,.12),
                0 15px 30px rgba(30,70,70,.18);
        }

        html[data-theme="light"] .metal-brand-name {
            color: #102B31;
            text-shadow: none;
        }

        html[data-theme="light"] .metal-brand-caption,
        html[data-theme="light"] .metal-loader-counter {
            color: #527477;
        }

        /* MOBILE */

        @media (max-width: 600px) {

            .metal-loader-scene {
                width: 100vw;
                height: 390px;
                top: 43%;
            }

            .shard-a {
                width: 120px;
                height: 165px;
                margin: -95px 0 0 -65px;
            }

            .shard-b {
                width: 90px;
                height: 135px;
                margin: -75px 0 0 -150px;
            }

            .shard-c {
                width: 100px;
                height: 145px;
                margin: -70px 0 0 55px;
            }

            .shard-d {
                width: 120px;
                height: 70px;
                margin: 30px 0 0 -135px;
            }

            .shard-e {
                width: 115px;
                height: 80px;
                margin: 35px 0 0 30px;
            }

            .shard-f {
                width: 60px;
                height: 90px;
                margin: -135px 0 0 15px;
            }

            .shard-g {
                width: 65px;
                height: 95px;
                margin: 65px 0 0 -20px;
            }

            .metal-loader-brand {
                top: 72%;
            }

            .metal-loader-counter {
                right: 18px;
                bottom: 18px;
            }
        }

    `;

    document.head.appendChild(style);
    document.body.appendChild(loader);

    /* =====================================================
       03. PARTICLES
    ===================================================== */

    const particleContainer = loader.querySelector(
        ".metal-loader-particles"
    );

    const particles = [];

    for (let i = 0; i < 48; i++) {

        const particle = document.createElement("span");

        particle.className = "metal-loader-particle";

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        particle.style.opacity =
            Math.random() * 0.65 + 0.15;

        particleContainer.appendChild(particle);

        particles.push(particle);
    }

    /* =====================================================
       04. SELECT ELEMENTS
    ===================================================== */

    const shards = gsap.utils.toArray(
        ".metal-shard",
        loader
    );

    const lines = gsap.utils.toArray(
        ".metal-line",
        loader
    );

    const brand = loader.querySelector(".metal-brand-name");
    const brandLine = loader.querySelector(".metal-brand-line");
    const caption = loader.querySelector(".metal-brand-caption");
    const counter = loader.querySelector(".metal-loader-counter");

    /* =====================================================
       05. INITIAL STATES
    ===================================================== */

    gsap.set(header, {
        autoAlpha: 0,
        y: -20
    });

    gsap.set(heroElements, {
        autoAlpha: 0,
        y: 30
    });

    gsap.set(pageShards, {
        autoAlpha: 0,
        scale: 0.7
    });

    gsap.set(shards, {
        autoAlpha: 0,
        scale: 0.15,
        transformPerspective: 1200,
        transformOrigin: "center center"
    });

    gsap.set(lines, {
        autoAlpha: 0,
        scaleX: 0
    });

    gsap.set([brand, caption], {
        autoAlpha: 0
    });

    gsap.set(brandLine, {
        width: 0
    });

    gsap.set(counter, {
        autoAlpha: 0
    });

    /* =====================================================
       06. LOADER TIMELINE
    ===================================================== */
const timeline = gsap.timeline({

    defaults: {
        ease: "power3.out"
    },

    onComplete: () => {

        /* REMOVE LOADER */
        loader.remove();
        style.remove();

        /* CREATE PAGE ENTRANCE TIMELINE */
        const entranceTimeline = gsap.timeline({

            onComplete: () => {

                /* RESTORE CSS TRANSFORMS */
                gsap.set(header, {
                    clearProps: "transform"
                });

                gsap.set(heroElements, {
                    clearProps: "transform"
                });

                gsap.set(pageShards, {
                    clearProps: "transform"
                });

                /* START 3D MOTION */
                startPageMotion();
            }

        });

        /* HEADER */
        if (header) {
            entranceTimeline.fromTo(
                header,
                { autoAlpha: 0, y: -25 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.9,
                    ease: "power3.out"
                }
            );
        }

        /* HERO CONTENT */
        if (heroElements.length) {
            entranceTimeline.fromTo(
                heroElements,
                { autoAlpha: 0, y: 35 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.18,
                    ease: "power3.out"
                },
                "-=0.55"
            );
        }

        /* CRYSTALS */
        if (pageShards.length) {
            entranceTimeline.fromTo(
                pageShards,
                { autoAlpha: 0, scale: 0.7 },
                {
                    autoAlpha: 1,
                    scale: 1,
                    duration: 1.2,
                    stagger: {
                        each: 0.14,
                        from: "random"
                    },
                    ease: "back.out(1.5)"
                },
                "-=0.65"
            );
        }

    }

});
    

    /* BACKGROUND REVEAL */

    timeline
        .fromTo(
            ".metal-loader-atmosphere",
            { autoAlpha: 0 },
            {
                autoAlpha: 1,
                duration: 1.1
            }
        )

        .fromTo(
            ".metal-loader-grid",
            {
                autoAlpha: 0,
                scale: 1.25
            },
            {
                autoAlpha: 1,
                scale: 1,
                duration: 1.5
            },
            "-=0.7"
        );

    /* PARTICLES GATHER */

    timeline.fromTo(
        particles,

        {
            x: () => gsap.utils.random(-180, 180),
            y: () => gsap.utils.random(-140, 140),
            scale: 0,
            autoAlpha: 0
        },

        {
            x: 0,
            y: 0,
            scale: 1,
            autoAlpha: 0.8,

            stagger: {
                each: 0.012,
                from: "random"
            },

            duration: 1.5,
            ease: "power2.out"
        },

        "-=0.5"
    );

    /* METALLIC SHARDS ARRIVAL */

    const shardPositions = [
        { x: -210, y: -100, z: -120, rx: 35, ry: -45, rz: -35 },
        { x: 220, y: -120, z: -80, rx: -25, ry: 40, rz: 35 },
        { x: -250, y: 90, z: 70, rx: 40, ry: -35, rz: 55 },
        { x: 250, y: 100, z: -90, rx: -35, ry: 30, rz: -40 },
        { x: 80, y: -220, z: 100, rx: 25, ry: 50, rz: 30 },
        { x: -100, y: 210, z: -60, rx: -30, ry: -45, rz: -25 },
        { x: 170, y: 190, z: 90, rx: 45, ry: 25, rz: 45 }
    ];

    shards.forEach((shard, index) => {

        const pos = shardPositions[index];

        timeline.fromTo(
            shard,

            {
                x: pos.x,
                y: pos.y,
                z: pos.z,

                rotationX: pos.rx,
                rotationY: pos.ry,
                rotationZ: pos.rz,

                scale: 0.12,
                autoAlpha: 0
            },

            {
                x: 0,
                y: 0,
                z: 0,

                rotationX: 0,
                rotationY: 0,
                rotationZ: 0,

                scale: 1,
                autoAlpha: 1,

                duration: 1.4,
                ease: "back.out(1.3)"
            },

            1.4 + index * 0.12
        );

    });

    /* ENERGY LINES */

    timeline.to(
        lines,
        {
            autoAlpha: 0.85,
            scaleX: 1,
            stagger: 0.16,
            duration: 0.9,
            ease: "power2.out"
        },
        2.3
    );

    /* METAL REFLECTION */

    timeline.to(
        shards,
        {
            filter:
                "brightness(1.35) drop-shadow(0 0 20px rgba(0,214,201,.35))",

            stagger: 0.08,
            duration: 0.7,
            yoyo: true,
            repeat: 1
        },
        3.1
    );

    /* BRAND REVEAL */

    timeline
        .fromTo(
            brand,

            {
                y: 25,
                letterSpacing: "22px",
                autoAlpha: 0
            },

            {
                y: 0,
                letterSpacing: "10px",
                autoAlpha: 1,
                duration: 1
            },

            3.7
        )

        .to(
            brandLine,
            {
                width: 150,
                duration: 0.8
            },
            "-=0.35"
        )

        .to(
            caption,
            {
                autoAlpha: 1,
                duration: 0.7
            },
            "-=0.25"
        );

    /* COUNTER */

    timeline.fromTo(
        counter,

        {
            autoAlpha: 0
        },

        {
            autoAlpha: 1,
            duration: 0.3,

            onStart: () => {

                const progress = { value: 0 };

                gsap.to(progress, {
                    value: 100,
                    duration: 1.2,
                    ease: "power1.inOut",

                    onUpdate: () => {
                        counter.textContent =
                            String(
                                Math.round(progress.value)
                            ).padStart(2, "0");
                    }
                });
            }
        },

        3.8
    );

    /* =====================================================
   LOADER EXIT
===================================================== */

timeline.to(
    loader,
    {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.2,
        ease: "power4.inOut"
    },
    5.0
);

    /* =====================================================
   07. PAGE REVEAL
   CINEMATIC SEQUENTIAL ENTRANCE
===================================================== */

/* FIRST: REMOVE LOADER */

timeline.to(
    loader,
    {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.2,
        ease: "power4.inOut"
    },
    5.0
);


/* SECOND: HEADER ENTRANCE */

timeline.to(
    header,
    {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out"
    },
    6.3
);


/* THIRD: HERO CONTENT ENTRANCE */

timeline.to(
    heroElements,
    {
        autoAlpha: 1,
        y: 0,

        stagger: {
            each: 0.18,
            from: "start"
        },

        duration: 1,
        ease: "power3.out"
    },
    6.45
);


/* FOURTH: METALLIC CRYSTALS ENTRANCE */

timeline.to(
    pageShards,
    {
        autoAlpha: 1,
        scale: 1,

        stagger: {
            each: 0.14,
            from: "random"
        },

        duration: 1.25,
        ease: "back.out(1.5)"
    },
    6.35
);


   /* =========================================
   ARCTIC METALLIC — 3D MOTION ENGINE V2
========================================= */

/* =========================================
   ARCTIC METALLIC — 3D MOTION ENGINE V3
========================================= */

function startPageMotion() {

    const app = document.querySelector("#demo3-app");

    if (!app || typeof gsap === "undefined") {
        console.warn("FREZIVA: Motion engine unavailable.");
        return;
    }

    const shards = gsap.utils.toArray(
        "#demo3-app .crystal-field .crystal"
    );

    if (!shards.length) {
        console.warn("FREZIVA: No crystals found.");
        return;
    }

    if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    const profiles = [
        { x: 18, y: -15, z: 28, angle: 13, scale: 1.04, time: 5.2 },
        { x: -16, y: 18, z: -20, angle: -11, scale: 1.03, time: 6.1 },
        { x: 13, y: 20, z: 32, angle: 15, scale: 1.045, time: 5.6 },
        { x: -20, y: -13, z: -25, angle: -14, scale: 1.035, time: 6.5 },
        { x: 17, y: -19, z: 22, angle: 12, scale: 1.04, time: 5.8 },
        { x: -13, y: 16, z: -18, angle: -12, scale: 1.03, time: 6.3 },
        { x: 19, y: 14, z: 26, angle: 14, scale: 1.045, time: 5.4 }
    ];

    shards.forEach((shard, index) => {

        const profile = profiles[index % profiles.length];

        const state = {
            x: 0,
            y: 0,
            z: 0,
            angle: 0,
            scale: 1
        };

        const updateMotion = () => {

            shard.style.setProperty("--motion-x", `${state.x}px`);
            shard.style.setProperty("--motion-y", `${state.y}px`);
            shard.style.setProperty("--motion-z", `${state.z}px`);
            shard.style.setProperty("--motion-angle", `${state.angle}deg`);
            shard.style.setProperty("--motion-scale", state.scale);

        };

        gsap.to(state, {

            x: profile.x,
            y: profile.y,
            z: profile.z,
            angle: profile.angle,
            scale: profile.scale,

            duration: profile.time,
            delay: index * 0.35,

            repeat: -1,
            yoyo: true,

            ease: "sine.inOut",

            onUpdate: updateMotion

        });

    });

}





     
/* =========================================
   FREZIVA DEMO 03 - CONTACT COPY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const copyButtons = document.querySelectorAll(".contact-copy");
    const message = document.getElementById("contactCopyMessage");

    copyButtons.forEach((button) => {

        button.addEventListener("click", async () => {

            const language = document.documentElement.lang;
            const value = language.startsWith("en")
                ? (button.dataset.copyEn || button.dataset.copy)
                : (button.dataset.copyFa || button.dataset.copy);

            if (!value || !navigator.clipboard) {
                if (message) {
                    message.textContent = language.startsWith("en")
                        ? "Copy is not available."
                        : "امکان کپی در این مرورگر وجود ندارد.";
                }
                return;
            }

            try {
                await navigator.clipboard.writeText(value);

                if (message) {
                    message.textContent = language.startsWith("en")
                        ? "Copied successfully."
                        : "با موفقیت کپی شد.";
                }

            } catch (error) {

                if (message) {
                    message.textContent = language.startsWith("en")
                        ? "Unable to copy."
                        : "کپی انجام نشد.";
                }

            }

        });

    });

});

});