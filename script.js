const letter = document.getElementById("letter");
const paper = document.getElementById("paper");
const button = document.getElementById("releaseButton");
const message = document.getElementById("message");

button.addEventListener("click", () => {
    if (!letter.value.trim()) return;

    letter.value = "";
    letter.disabled = true;
    paper.classList.add("release");
    button.disabled = true;

    setTimeout(() => {
        paper.hidden = true;
        message.textContent = "Nothing needs to come of this.";
        button.textContent = "another page.";
        button.disabled = false;

        button.onclick = () => {
            paper.hidden = false;
            paper.classList.remove("release");
            letter.disabled = false;
            message.textContent = "";
            button.textContent = "let it go.";
            button.onclick = null;
            letter.focus();
        };
    }, 1200);
});

window.addEventListener("pagehide", () => {
    letter.value = "";
});