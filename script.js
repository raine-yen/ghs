
// Change between light mode and dark mode
function darkMode() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// Remember the theme when changing pages
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// Update the progress bar and parallax
function updateScroll() {
    let scroll = window.scrollY;
    let height = document.documentElement.scrollHeight - window.innerHeight;

    let percent = 0;

    if (height > 0) {
        percent = (scroll / height) * 100;
    }

    document.getElementById("progress").style.width = percent + "%";

    let picture = document.querySelector(".hero-picture");

    if (picture && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        let movement = Math.min(scroll * 0.3, 80);
        picture.style.transform = "translateY(" + movement + "px)";
    }
}

window.addEventListener("scroll", updateScroll);
window.addEventListener("resize", updateScroll);
updateScroll();