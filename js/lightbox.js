// ========================================
// LIGHTBOX PARA IMÁGENES DE PROYECTOS
// ========================================

function openLightbox(src, alt) {
    const lightbox = document.getElementById("imageLightbox");
    const img = document.getElementById("lightboxImg");

    img.src = src;
    img.alt = alt;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    const lightbox = document.getElementById("imageLightbox");

    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";
}

document.addEventListener("DOMContentLoaded", function () {
    const lightbox = document.getElementById("imageLightbox");
    const closeBtn = document.getElementById("lightboxClose");

    closeBtn.addEventListener("click", closeLightbox);

    // Cerrar al hacer click fuera de la imagen (en el fondo oscuro)
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Cerrar con la tecla ESC
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }
    });
});