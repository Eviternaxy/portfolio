const img = document.getElementById("profileImage");

img.addEventListener("click", function () {
    if (img.src.includes("myself.jpg")) {
        img.src = "screnshot thumbnail/butterfly gif.gif";
    } else {
        img.src = "screnshot thumbnail/myself.jpg";
    }
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

const elements = document.querySelectorAll(".hidden");
elements.forEach(el => observer.observe(el));

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); 

        alert("Submitted!");

        form.reset(); 
    });
});