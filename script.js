/**
 * @brief Script for williealcaraz.dev
 * 
 * Handles the hero tagline and section title typing animations.
 * 
 * @author Willie Alcaraz | [Project]Zuki
 */

document.addEventListener("DOMContentLoaded", () => {

    const TAGLINE_TYPING_SPEED = 28;
    const TITLE_START_DELAY = 500;
    const TAGLINE_TEXT = "Software Developer / Engineer · Las Vegas, Nevada";
    const TITLE_START_OFFSET = Math.ceil(TAGLINE_TEXT.length * 0.65);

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

    function setupTitleAnimation(containerId, textSpanId, fullText) {
        const textElement = document.getElementById(textSpanId);
        if (!textElement) return;

        onceVisible(containerId, () => {
            textElement.textContent = '';
            typeText(fullText, textElement, TAGLINE_TYPING_SPEED);
        }, TITLE_START_DELAY);
    }

    const taglineTextElement = document.getElementById("hero-tagline-text");
    if (taglineTextElement) {
        let titleAnimationStarted = false;

        setTimeout(() => {
            taglineTextElement.textContent = '';

            let typedChars = 0;
            const taglineInterval = setInterval(() => {
                if (typedChars < TAGLINE_TEXT.length) {
                    taglineTextElement.textContent += TAGLINE_TEXT.charAt(typedChars);
                    typedChars++;

                    if (!titleAnimationStarted && typedChars >= TITLE_START_OFFSET) {
                        titleAnimationStarted = true;
                        setupTitleAnimation("skills-title-container", "skills-title-text", "Tech Stack");
                    }
                } else {
                    clearInterval(taglineInterval);
                }
            }, TAGLINE_TYPING_SPEED);
        }, 600);
    } else {
        setupTitleAnimation("skills-title-container", "skills-title-text", "Tech Stack");
    }
});

/// **************************** EOF script.js **************************** ///
