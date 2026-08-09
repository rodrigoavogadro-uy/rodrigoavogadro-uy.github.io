// ========================================
// MENÚ MOBILE (HAMBURGUESA)
// ========================================

document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("mobileMenuBtn");
    const navLinks = document.querySelectorAll(".nav-menu a");

    btn.addEventListener("click", function () {
        const isOpen = document.body.classList.toggle("menu-open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Cerrar el panel al hacer click en cualquier link (navegación a una sección)
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            document.body.classList.remove("menu-open");
            btn.setAttribute("aria-expanded", "false");
        });
    });
});