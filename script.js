function toggleMenu() {
    document.getElementById("menu").classList.toggle("show");
}

// Typing animation
const text = ["Backend Developer", "Java Programmer", "AI Enthusiast"];
let i = 0, j = 0, current = "", isDeleting = false;

function type() {
    current = text[i];
    document.getElementById("typing").textContent = current.substring(0, j);

    if (!isDeleting && j < current.length) j++;
    else if (isDeleting && j > 0) j--;
    else {
        isDeleting = !isDeleting;
        if (!isDeleting) i = (i + 1) % text.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}
type();