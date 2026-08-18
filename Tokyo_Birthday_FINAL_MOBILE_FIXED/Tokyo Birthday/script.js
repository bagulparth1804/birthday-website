/* =========================================
   TOKYO BIRTHDAY
   CINEMATIC OPENING — VERSION 2
========================================= */


const enterButton =
    document.getElementById("enterButton");

const birthdayMusic =
    document.getElementById("birthdayMusic");

const openingScreen =
    document.getElementById("openingScreen");

const birthdayScreen =
    document.getElementById("birthdayScreen");

const songChoiceScreen =
    document.getElementById("songChoiceScreen");

const songChoiceOptions =
    document.querySelectorAll("[data-choice-track]");

const siteParticleOverlay =
    document.getElementById("siteParticleOverlay");

const musicToggle =
    document.getElementById("musicToggle");

const musicVolume =
    document.getElementById("musicVolume");

const musicControl =
    document.getElementById("musicControl");

const musicTrackButton =
    document.getElementById("musicTrackButton");

const musicTrackMenu =
    document.getElementById("musicTrackMenu");

const musicTrackName =
    document.getElementById("musicTrackName");

const musicTrackOptions =
    document.querySelectorAll(".music-track-option");


/* =========================================
   GLOBAL SPARKLE ATMOSPHERE
========================================= */

const sparkleSymbols = [
    "✦",
    "✧",
    "⋆",
    "·"
];

function isConstrainedDevice() {
    return window.matchMedia("(max-width: 700px), (pointer: coarse)").matches
        || navigator.connection?.saveData === true
        || (navigator.deviceMemory && navigator.deviceMemory <= 4);
}

const GLOBAL_SPARKLE_COUNT = isConstrainedDevice() ? 10 : 42;
const GLOBAL_HEART_COUNT = isConstrainedDevice() ? 2 : 10;

function createSparkles() {

    if (!siteParticleOverlay || shouldReduceMotion()) {
        return;
    }

    for (let i = 0; i < GLOBAL_SPARKLE_COUNT; i++) {

        const sparkle =
            document.createElement("span");

        sparkle.classList.add("sparkle");

        sparkle.textContent =
            sparkleSymbols[
                Math.floor(
                    Math.random() *
                    sparkleSymbols.length
                )
            ];

        sparkle.style.left =
            Math.random() * 100 + "%";

        sparkle.style.top =
            Math.random() * 100 + "%";

        const duration =
            Math.random() * 5 + 5;

        sparkle.style.setProperty(
            "--size",
            (Math.random() * 0.75 + 0.35) + "rem"
        );

        sparkle.style.setProperty(
            "--duration",
            duration + "s"
        );

        /*
         * Negative delays make the field look fully alive
         * immediately instead of waiting for the first cycle.
         */
        sparkle.style.setProperty(
            "--delay",
            -(Math.random() * duration) + "s"
        );

        sparkle.style.setProperty(
            "--opacity",
            Math.random() * 0.45 + 0.35
        );

        siteParticleOverlay.appendChild(sparkle);
    }
}

function createHearts() {

    if (!siteParticleOverlay || shouldReduceMotion()) {
        return;
    }

    for (let i = 0; i < GLOBAL_HEART_COUNT; i++) {

        const heart =
            document.createElement("span");

        heart.classList.add("floating-heart");

        heart.textContent =
            Math.random() > 0.5
                ? "♡"
                : "♥";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.top =
            Math.random() * 100 + "%";

        const duration =
            Math.random() * 6 + 7;

        heart.style.setProperty(
            "--heart-size",
            (Math.random() * 0.65 + 0.45) + "rem"
        );

        heart.style.setProperty(
            "--heart-duration",
            duration + "s"
        );

        heart.style.setProperty(
            "--heart-delay",
            -(Math.random() * duration) + "s"
        );

        heart.style.setProperty(
            "--heart-opacity",
            Math.random() * 0.25 + 0.18
        );

        siteParticleOverlay.appendChild(heart);
    }
}

function shouldReduceMotion() {
    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
}

function prefersInstantScroll() {
    return isConstrainedDevice() || shouldReduceMotion();
}

createSparkles();
createHearts();

document.addEventListener("visibilitychange", () => {
    if (!siteParticleOverlay) return;
    siteParticleOverlay.style.visibility = document.hidden ? "hidden" : "visible";
});


/* =========================================
   TINY CINEMATIC CHIME
========================================= */

function playChime() {

    const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;


    if (!AudioContext) {
        return;
    }


    const audioContext =
        new AudioContext();


    const oscillator =
        audioContext.createOscillator();


    const gain =
        audioContext.createGain();


    oscillator.type = "sine";


    /*
     * A soft high note.
     */

    oscillator.frequency.setValueAtTime(
        659.25,
        audioContext.currentTime
    );


    oscillator.frequency.exponentialRampToValueAtTime(
        987.77,
        audioContext.currentTime + 0.45
    );


    gain.gain.setValueAtTime(
        0.0001,
        audioContext.currentTime
    );


    gain.gain.exponentialRampToValueAtTime(
        0.08,
        audioContext.currentTime + 0.03
    );


    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.7
    );


    oscillator.connect(gain);

    gain.connect(
        audioContext.destination
    );


    oscillator.start();

    oscillator.stop(
        audioContext.currentTime + 0.7
    );

}


/* =========================================
   MUSIC PLAYLIST
========================================= */

const musicTracks = [
    { name: "YAD", src: "assets/music/YAD.mp3", group: "Parth picks" },
    { name: "Pardesiya", src: "assets/music/Pardesiya.mp3", group: "Parth picks" },
    { name: "Ishq Shava", src: "assets/music/Ishq-Shava.mp3", group: "Parth picks" },
    { name: "Zaroor", src: "assets/music/Zaroor.mp3", group: "Moon picks" },
    { name: "Nadaaniyan", src: "assets/music/Nadaaniyan.mp3", group: "Moon picks" },
    { name: "Haan Tu Hain", src: "assets/music/Haan-Tu-Hain.mp3", group: "Moon picks" },
    { name: "Maine Khud Ko", src: "assets/music/Maine-Khud-Ko.mp3", group: "Moon picks" },
    { name: "Nazm Nazm", src: "assets/music/Nazm-Nazm.mp3", group: "Moon picks" },
    { name: "Sufiyana Sham", src: "assets/music/Sufiyana-Sham.mp3", group: "For Moon" }
];

let currentTrackIndex = 0;
let musicFadeTimer = null;

function setActiveTrackUI(index) {
    const track = musicTracks[index];
    if (!track) return;

    if (musicTrackName) musicTrackName.textContent = track.name;

    musicTrackOptions.forEach((option, optionIndex) => {
        const active = optionIndex === index;
        option.classList.toggle("active", active);
        option.setAttribute("aria-selected", String(active));
    });
}

function closeTrackMenu() {
    if (!musicTrackMenu || !musicTrackButton) return;
    musicTrackMenu.classList.remove("open");
    musicTrackButton.setAttribute("aria-expanded", "false");
}

function fadeToTrack(index) {
    if (!birthdayMusic || index === currentTrackIndex) {
        closeTrackMenu();
        return;
    }

    const track = musicTracks[index];
    if (!track) return;

    const targetVolume = Number(musicVolume?.value ?? 0.75);
    const wasMuted = birthdayMusic.muted;
    const wasPlaying = !birthdayMusic.paused;
    const startedFromUserGesture = wasPlaying || (musicControl && musicControl.classList.contains("armed"));

    clearInterval(musicFadeTimer);

    if (birthdayMusic.paused || wasMuted) {
        birthdayMusic.pause();
        birthdayMusic.src = track.src;
        birthdayMusic.load();
        birthdayMusic.volume = targetVolume;
        birthdayMusic.muted = wasMuted;
        birthdayMusic.loop = true;
        currentTrackIndex = index;
        setActiveTrackUI(index);
        closeTrackMenu();

        if (wasPlaying) {
            const p = birthdayMusic.play();
            if (p) p.catch(() => {});
        }
        return;
    }

    let volume = birthdayMusic.volume;
    const fadeOutStep = Math.max(volume / 8, 0.02);

    musicFadeTimer = setInterval(() => {
        volume = Math.max(0, volume - fadeOutStep);
        birthdayMusic.volume = volume;

        if (volume <= 0.001) {
            clearInterval(musicFadeTimer);
            birthdayMusic.pause();
            birthdayMusic.src = track.src;
            birthdayMusic.load();
            birthdayMusic.currentTime = 0;
            birthdayMusic.loop = true;
            birthdayMusic.muted = false;
            birthdayMusic.volume = 0;
            currentTrackIndex = index;
            setActiveTrackUI(index);
            closeTrackMenu();

            const p = startedFromUserGesture ? birthdayMusic.play() : null;
            if (p) p.catch(() => {});

            let fadeIn = 0;
            musicFadeTimer = setInterval(() => {
                fadeIn = Math.min(targetVolume, fadeIn + Math.max(targetVolume / 10, 0.025));
                birthdayMusic.volume = fadeIn;
                if (fadeIn >= targetVolume - 0.001) {
                    clearInterval(musicFadeTimer);
                    birthdayMusic.volume = targetVolume;
                }
            }, 45);
        }
    }, 45);
}

if (musicTrackButton) {
    musicTrackButton.addEventListener("click", (event) => {
        event.stopPropagation();
        if (!musicTrackMenu) return;
        const open = musicTrackMenu.classList.toggle("open");
        musicTrackButton.setAttribute("aria-expanded", String(open));
        if (open) showMusicControls(false);
    });
}

musicTrackOptions.forEach((option) => {
    option.addEventListener("click", (event) => {
        event.stopPropagation();
        fadeToTrack(Number(option.dataset.track));
    });
});

document.addEventListener("click", (event) => {
    if (musicControl && !musicControl.contains(event.target)) closeTrackMenu();
});


/* =========================================
   SONG CHOICE SCREEN
========================================= */

function openSongChoiceScreen() {
    if (!songChoiceScreen) return;

    songChoiceScreen.classList.add("active");
    songChoiceScreen.setAttribute("aria-hidden", "false");
    document.body.classList.add("song-choice-open");

    requestAnimationFrame(() => {
        songChoiceScreen.scrollIntoView({
            behavior: prefersInstantScroll() ? "auto" : "smooth",
            block: "start"
        });
    });
}

function startSelectedSong(index) {
    const track = musicTracks[index];
    if (!track || !birthdayMusic) return;

    currentTrackIndex = index;
    setActiveTrackUI(index);
    birthdayMusic.pause();
    birthdayMusic.src = track.src;
    birthdayMusic.load();
    birthdayMusic.currentTime = 0;
    birthdayMusic.loop = true;
    birthdayMusic.volume = Number(musicVolume?.value ?? 0.75);
    birthdayMusic.muted = false;

    const promise = birthdayMusic.play();
    if (promise) promise.catch(() => {});
}

songChoiceOptions.forEach((option) => {
    option.addEventListener("click", () => {
        const index = Number(option.dataset.choiceTrack);
        const track = musicTracks[index];
        if (!track || option.disabled) return;

        if (musicControl) {
            musicControl.classList.add("armed");
            musicControl.classList.remove("is-hidden");
        }

        startSelectedSong(index);

        songChoiceScreen?.classList.add("leaving");
        songChoiceScreen?.setAttribute("aria-hidden", "true");
        document.body.classList.remove("song-choice-open");

        setTimeout(() => {
            birthdayScreen?.classList.add("active");
            document.body.classList.remove("intro-locked");
            birthdayScreen?.scrollIntoView({
                behavior: prefersInstantScroll() ? "auto" : "smooth"
            });
        }, 500);

        setTimeout(() => {
            if (!songChoiceScreen) return;
            songChoiceScreen.classList.remove("active");
            songChoiceScreen.style.display = "none";
        }, 850);
    });
});


/* =========================================
   ENTER BUTTON
========================================= */

enterButton.addEventListener(
    "click",
    () => {

        /*
         * IMPORTANT:
         *
         * The browser allows audio here
         * because the user actually clicked.
         */

        playChime();

        /*
         * Enter now leads to a tiny song-choice chapter.
         * Music intentionally does NOT start yet: the visitor chooses it.
         */
        openingScreen.classList.add("leaving");

        setTimeout(() => {
            openingScreen.style.display = "none";
            openSongChoiceScreen();
        }, 650);


    }
);

/* =====================================================
   SLIDING MUSIC CONTROLS
   Hidden during the opening + birthday hero.
   Reveals only once the visitor starts scrolling.
===================================================== */

let musicHideTimer = null;

function showMusicControls(autoHide = true) {
    if (!musicControl || !musicControl.classList.contains("armed")) return;

    musicControl.classList.remove("is-hidden");
    musicControl.classList.add("is-visible");
    clearTimeout(musicHideTimer);

    if (autoHide) {
        musicHideTimer = setTimeout(() => {
            if (!musicControl.matches(":hover") && !musicControl.contains(document.activeElement)) {
                musicControl.classList.remove("is-visible");
                musicControl.classList.add("is-hidden");
            }
        }, 3500);
    }
}

function maybeRevealMusicControls() {
    if (!musicControl || !birthdayScreen || !musicControl.classList.contains("armed")) return;

    // Do not show controls on the opening or first birthday screen.
    const revealPoint = birthdayScreen.offsetTop + birthdayScreen.offsetHeight * 0.65;
    if (window.scrollY >= revealPoint) {
        showMusicControls(true);
    }
}

window.addEventListener("scroll", maybeRevealMusicControls, { passive: true });

window.addEventListener("mousemove", (event) => {
    if (!musicControl || !musicControl.classList.contains("armed")) return;
    if (window.scrollY < window.innerHeight * 0.9) return;
    if (window.innerWidth - event.clientX < 80) showMusicControls(false);
});

window.addEventListener("touchstart", (event) => {
    if (!musicControl || !musicControl.classList.contains("armed")) return;
    if (window.scrollY < window.innerHeight * 0.9) return;
    const x = event.touches[0]?.clientX ?? 0;
    if (window.innerWidth - x < 56) showMusicControls(false);
}, { passive: true });

if (musicControl) {
    musicControl.addEventListener("mouseenter", () => clearTimeout(musicHideTimer));
    musicControl.addEventListener("mouseleave", () => showMusicControls(true));
    musicControl.addEventListener("touchstart", () => {
        clearTimeout(musicHideTimer);
        showMusicControls(false);
    }, { passive: true });
}

/* =====================================================
   PERSONAL LETTER — SCROLL REVEAL
===================================================== */


const revealItems = document.querySelectorAll(".reveal-item");

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px"
    }
);


revealItems.forEach((item) => {

    revealObserver.observe(item);

});


/* =====================================================
   FINAL MOBILE FIX — CINEMATIC AGE-GAP SECTION
   Keeps all existing music / clips / interactions untouched.
===================================================== */

(() => {
    const section = document.getElementById("ageGapSection");
    if (!section) return;

    const scenes = Array.from(section.querySelectorAll(".age-gap-scene"));
    const dots = Array.from(section.querySelectorAll(".age-gap-progress-dot"));
    if (!scenes.length) return;

    let raf = 0;
    let inView = false;
    const phoneQuery = window.matchMedia("(max-width: 700px)");
    const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

    scenes[0].classList.add("is-active");
    scenes[0].setAttribute("aria-hidden", "false");
    if (dots[0]) dots[0].classList.add("is-current");

    function syncSectionHeight() {
        if (phoneQuery.matches) {
            section.style.removeProperty("height");
            section.style.removeProperty("min-height");
            section.style.removeProperty("overflow");
            return;
        }

        const vh = Math.max(window.innerHeight, 1);
        section.style.setProperty("height", `${vh * (scenes.length + 0.001)}px`, "important");
        section.style.setProperty("min-height", `${vh * (scenes.length + 0.001)}px`, "important");
        section.style.setProperty("overflow", "visible", "important");
    }

    function update() {
        raf = 0;

        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
            inView = false;
            return;
        }

        inView = true;

        const sectionTop = rect.top + window.scrollY;
        const viewport = Math.max(window.innerHeight, 1);
        const travel = Math.max(section.offsetHeight - viewport, 1);

        const progress = clamp(
            (window.scrollY - sectionTop) / travel,
            0,
            0.999999
        );

        const sceneFloat = progress * scenes.length;
        const active = Math.min(
            Math.floor(sceneFloat),
            scenes.length - 1
        );
        const local = sceneFloat - active;
        const skipProgressVar = phoneQuery.matches;

        scenes.forEach((scene, index) => {
            const isActive = index === active;
            scene.classList.toggle("is-active", isActive);
            scene.setAttribute("aria-hidden", isActive ? "false" : "true");
            if (!skipProgressVar) {
                scene.style.setProperty(
                    "--scene-progress",
                    isActive ? String(local) : "0"
                );
            }
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle("is-current", index === active);
        });
    }

    function requestUpdate() {
        if (!raf) raf = requestAnimationFrame(update);
    }

    function rebuild() {
        syncSectionHeight();
        requestUpdate();
    }

    syncSectionHeight();
    requestAnimationFrame(rebuild);

    window.addEventListener("scroll", () => {
        if (!inView && !raf) {
            const rect = section.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        }
        requestUpdate();
    }, { passive: true });

    let resizeTimer = 0;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(rebuild, phoneQuery.matches ? 280 : 60);
    }, { passive: true });

    window.addEventListener("orientationchange", () => {
        setTimeout(rebuild, 280);
    }, { passive: true });

    if (window.visualViewport && !phoneQuery.matches) {
        window.visualViewport.addEventListener("resize", rebuild, { passive: true });
    }
})();


/* =========================================
   MUSIC CONTROLS
========================================= */

if (musicVolume) {
    musicVolume.addEventListener("input", () => {
        const value = Number(musicVolume.value);
        birthdayMusic.volume = value;

        if (value > 0 && birthdayMusic.muted) {
            birthdayMusic.muted = false;
            if (musicToggle) {
                musicToggle.textContent = "♫";
                musicToggle.setAttribute("aria-label", "Mute music");
                musicToggle.setAttribute("aria-pressed", "false");
            }
        }
    });
}

if (musicToggle) {
    musicToggle.addEventListener("click", () => {
        birthdayMusic.muted = !birthdayMusic.muted;

        if (birthdayMusic.muted) {
            musicToggle.textContent = "×";
            musicToggle.setAttribute("aria-label", "Unmute music");
            musicToggle.setAttribute("aria-pressed", "true");
        } else {
            musicToggle.textContent = "♫";
            musicToggle.setAttribute("aria-label", "Mute music");
            musicToggle.setAttribute("aria-pressed", "false");

            if (birthdayMusic.paused) {
                const musicPromise = birthdayMusic.play();
                if (musicPromise) musicPromise.catch(() => {});
            }
        }
    });
}

/* =====================================================
   BY THE WAY — HORIZONTAL CLIPS
   Clip audio temporarily takes over from the page music.
===================================================== */
(() => {
    const wrap = document.getElementById("bywayWrap");
    const tab = document.getElementById("bywayTab");
    const close = document.getElementById("bywayClose");
    const next = document.getElementById("clipNext");
    const count = document.getElementById("clipCount");
    const cards = Array.from(document.querySelectorAll(".clip-card"));
    const clips = cards.map(card => card.querySelector(".birthday-clip"));

    if (!wrap || !tab || !cards.length) return;

    let activeClip = 0;
    let musicWasPlaying = false;
    let musicWasMuted = false;
    let musicWasVolume = 0.75;
    let musicWasTime = 0;
    let musicSessionSaved = false;

    function saveAndPausePageMusic() {
        if (!birthdayMusic) return;

        if (!musicSessionSaved) {
            musicWasPlaying = !birthdayMusic.paused;
            musicWasMuted = birthdayMusic.muted;
            musicWasVolume = birthdayMusic.volume;
            musicWasTime = birthdayMusic.currentTime;
            musicSessionSaved = true;
        }

        birthdayMusic.pause();
    }

    function restorePageMusic() {
        if (!birthdayMusic || !musicSessionSaved) return;

        birthdayMusic.volume = musicWasVolume;
        birthdayMusic.muted = musicWasMuted;

        if (musicWasPlaying && !musicWasMuted) {
            const promise = birthdayMusic.play();
            if (promise) promise.catch(() => {});
        }

        musicSessionSaved = false;
    }

    function pauseAllClips() {
        clips.forEach(video => {
            video.pause();
        });
    }

    function playActiveClip() {
        const video = clips[activeClip];
        if (!video) return;

        saveAndPausePageMusic();
        video.currentTime = 0;
        const promise = video.play();
        if (promise) promise.catch(() => {});
    }

    function updateClipUI() {
        cards.forEach((card, index) => {
            const isActive = index === activeClip;
            card.classList.toggle("is-active", isActive);
            card.setAttribute("aria-hidden", String(!isActive));
        });

        if (count) count.textContent = `${String(activeClip + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
        if (next) {
            next.innerHTML = activeClip === cards.length - 1
                ? 'close clips <span>×</span>'
                : 'another one <span>→</span>';
        }
    }

    function openClips() {
        wrap.classList.add("is-open");
        tab.setAttribute("aria-expanded", "true");
        const panel = document.getElementById("bywayPanel");
        if (panel) panel.setAttribute("aria-hidden", "false");

        activeClip = 0;
        updateClipUI();
        playActiveClip();
    }

    function closeClips() {
        pauseAllClips();
        wrap.classList.remove("is-open");
        tab.setAttribute("aria-expanded", "false");
        const panel = document.getElementById("bywayPanel");
        if (panel) panel.setAttribute("aria-hidden", "true");
        restorePageMusic();
    }

    function showNextClip() {
        if (activeClip >= cards.length - 1) {
            closeClips();
            return;
        }

        const oldIndex = activeClip;
        activeClip += 1;
        saveAndPausePageMusic();
        pauseAllClips();

        cards[oldIndex].classList.remove("is-active");
        cards[oldIndex].classList.add("is-leaving");
        updateClipUI();
        window.setTimeout(() => cards[oldIndex].classList.remove("is-leaving"), 720);
        playActiveClip();
    }

    tab.addEventListener("click", openClips);
    if (close) close.addEventListener("click", closeClips);
    if (next) next.addEventListener("click", showNextClip);

    clips.forEach((video) => {
        video.addEventListener("play", () => {
            saveAndPausePageMusic();
        });

        video.addEventListener("ended", () => {
            if (video === clips[activeClip]) {
                restorePageMusic();
            }
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && wrap.classList.contains("is-open")) {
            closeClips();
        }
    });
})();
