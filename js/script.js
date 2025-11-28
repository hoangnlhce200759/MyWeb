document.addEventListener("DOMContentLoaded", function () {
    // ===== CAROUSEL =====
    const carousel = document.getElementById("carousel");
    if (carousel) {
        const images = carousel.querySelectorAll("img");
        const prevBtn = carousel.querySelector(".prev");
        const nextBtn = carousel.querySelector(".next");
        let index = 0;

        function showImage(i) {
            images.forEach((img, pos) => {
                img.classList.toggle("active", pos === i);
            });
        }

        prevBtn.addEventListener("click", () => {
            index = (index - 1 + images.length) % images.length;
            showImage(index);
        });

        nextBtn.addEventListener("click", () => {
            index = (index + 1) % images.length;
            showImage(index);
        });
    }

    // ===== BACK TO TOP BUTTON =====
    const backBtn = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 250) {
            backBtn.style.display = "block";
        } else {
            backBtn.style.display = "none";
        }
    });

    backBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // ===== DARK MODE TOGGLE =====
    const darkToggle = document.getElementById("darkToggle");

    // Đọc trạng thái lưu trong localStorage (nếu có)

if (darkToggle) {

    // Load saved mode
    if (localStorage.getItem("dark-mode") === "on") {
        document.body.classList.add("dark-mode");
        darkToggle.setAttribute("aria-pressed", "true");
        darkToggle.textContent = "Light mode";
    }

    // Toggle dark mode
    darkToggle.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        darkToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
        darkToggle.textContent = isDark ? "Light mode" : "Dark mode";
        localStorage.setItem("dark-mode", isDark ? "on" : "off");
    });
}
});
