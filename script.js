/**
 * @brief Script for williealcaraz.dev
 * 
 * Handles the typing animations for the hero name and section titles.
 * 
 * @author Willie Alcaraz | [Project]Zuki
 */

const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim();

document.addEventListener("DOMContentLoaded", () => {

    const TYPING_SPEED = 35; // ms per character for section titles (kept snappy)
    const MULTIWORD_TYPING_SPEED = 40; // ms per character for the multi-word name sequence (a bit slower)
    const START_DELAY = 1000; // ms before the hero name sequence begins
    const TITLE_START_DELAY = 500; // ms to wait after the hero name sequence finishes

    // Runs the callback once, the first time the container scrolls into view
    function onceVisible(containerId, callback, delay = 0) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(callback, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(container);
    }

    function setupTitleAnimation(containerId, textSpanId, fullText) {
        const textElement = document.getElementById(textSpanId);
        if (!textElement) return;

        onceVisible(containerId, () => {
            textElement.textContent = '';
            typeText(fullText, textElement, TYPING_SPEED);
        }, TITLE_START_DELAY);
    }

    function typeText(text, el, speed, callback) {
        let i = 0;
        function step() {
            if (i < text.length) {
                el.textContent += text.charAt(i);
                i++;
                setTimeout(step, speed);
            } else if (callback) {
                callback();
            }
        }
        step();
    }

    function backspaceText(el, speed, callback) {
        function step() {
            if (el.textContent.length > 0) {
                el.textContent = el.textContent.slice(0, -1);
                setTimeout(step, speed);
            } else {
                callback();
            }
        }
        step();
    }

    // Multi-word typing with backspace, ending on the final word without removing it.
    // Starts on load rather than on scroll so the chained title always runs.
    function setupMultiWordTyping(textSpanId, wordsArray, color, onComplete) {
        const textElement = document.getElementById(textSpanId);
        if (!textElement) return;

        setTimeout(() => {
            textElement.textContent = '';
            textElement.style.color = color;

            let idx = 0;
            (function runNext() {
                typeText(wordsArray[idx], textElement, MULTIWORD_TYPING_SPEED, () => {
                    if (idx === wordsArray.length - 1) {
                        if (onComplete) onComplete();
                        return;
                    }

                    setTimeout(() => {
                        backspaceText(textElement, Math.max(25, TYPING_SPEED - 10), () => {
                            idx++;
                            setTimeout(runNext, 400); // delay before next word begins
                        });
                    }, 250); // delay before backspace
                });
            })();
        }, START_DELAY);
    }

    // Section titles start typing once the hero name sequence has finished
    setupMultiWordTyping("name-text", ["Performer", "Photographer", "Developer", "Engineer", "Willie Alcaraz"], accentColor, () => {
        setupTitleAnimation("skills-title-container", "skills-title-text", "Tech Stack");
    });
});

/// **************************** EOF script.js **************************** ///
