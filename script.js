const text = ["AI Developer", "Full Stack Developer", "ML Engineer"];
let i = 0, j = 0;
let currentText = "", isDeleting = false;

function type() {
    currentText = text[i];

    if (isDeleting) {
        document.querySelector(".typing").textContent = currentText.substring(0, j--);
    } else {
        document.querySelector(".typing").textContent = currentText.substring(0, j++);
    }

    if (!isDeleting && j === currentText.length) {
        isDeleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % text.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}

type();