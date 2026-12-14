
const letter = document.getElementById("letter");
const stage = document.getElementById("stage");
const releaseOptions = document.getElementById("releaseOptions");
const afterRelease = document.getElementById("afterRelease");
const resetButton = document.getElementById("resetButton");
const message = document.getElementById("message");

const buttons = document.querySelectorAll("[data-release]");

const durations = {
    envelope: 3200,
    trash: 2600,
    airplane: 3100,
    dissolve: 2800
};

let isReleasing = false;
let releaseTimer = null;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// Enable release options only when something is written.
function updateButtons() {
    const hasText = letter.value.trim().length > 0;

    buttons.forEach(button => {
        button.disabled = !hasText || isReleasing;
    });
}

letter.addEventListener("input", updateButtons);

// Release the letter.
function releaseLetter(type) {
    if (isReleasing || !letter.value.trim()) return;
    if (!Object.hasOwn(durations, type)) return;

    isReleasing = true;

    // Erase the writing immediately.
    letter.value = "";
    letter.disabled = true;

    updateButtons();

    releaseOptions.hidden = true;
    stage.classList.add(`${type}-release`);

    const duration = reducedMotion.matches
        ? 50
        : durations[type];

    releaseTimer = setTimeout(() => {
        stage.hidden = true;
        afterRelease.hidden = false;

        message.textContent = "Nothing needs to come of this.";

        resetButton.focus();
        releaseTimer = null;
    }, duration);
}

// Connect each disposal option.
buttons.forEach(button => {
    button.addEventListener("click", () => {
        releaseLetter(button.dataset.release);
    });
});

// Begin another letter.
function resetLetter() {
    clearTimeout(releaseTimer);

    stage.classList.remove(
        "envelope-release",
        "trash-release",
        "airplane-release",
        "dissolve-release"
    );

    letter.value = "";
    letter.disabled = false;

    stage.hidden = false;
    releaseOptions.hidden = false;
    afterRelease.hidden = true;

    message.textContent = "";
    isReleasing = false;
    releaseTimer = null;

    updateButtons();
}

resetButton.addEventListener("click", () => {
    resetLetter();
    letter.focus();
});

// Clear the letter when leaving the page.
window.addEventListener("pagehide", resetLetter);

// Clear restored content when returning to the page.
window.addEventListener("pageshow", resetLetter);

// Initialize the writing area.
resetLetter();
