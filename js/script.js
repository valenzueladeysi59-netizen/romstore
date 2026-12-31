
document.addEventListener("DOMContentLoaded", function () {

    // IMÁGENES DE LOS PRODUCTOS

    const galleries = {
        clasico: [
            "images/clasico-1.webp",
            "images/clasico-2.webp",
            "images/clasico-3.webp",
            "images/clasico-4.webp",
            "images/clasico-5.webp"
        ],

        especial: [
            "images/especial-1.webp",
            "images/especial-2.webp",
            "images/especial-3.webp",
            "images/especial-4.webp",
            "images/especial-5.webp"
        ],

        tarjetero: [
            "images/tarjetero-1.webp",
            "images/tarjetero-2.webp",
            "images/tarjetero-3.webp",
            "images/tarjetero-4.webp",
            "images/tarjetero-5.webp"
        ]
    };

    // CONFIGURAR LOS CARRUSELES

    document.querySelectorAll(".carousel").forEach(function (carousel) {

        const name = carousel.dataset.gallery;
        const images = galleries[name];

        if (!images) return;

        const image = carousel.querySelector(".carousel-image");
        const dotsContainer = carousel.querySelector(".carousel-dots");
        const previous = carousel.querySelector(".prev");
        const next = carousel.querySelector(".next");

        let current = 0;
        let timer;

        function showImage(index) {

            current = (index + images.length) % images.length;

            image.src = images[current];

            const dots = dotsContainer.querySelectorAll(".carousel-dot");

            dots.forEach(function (dot, i) {
                dot.classList.toggle("active", i === current);
            });
        }

        function restartTimer() {

            clearInterval(timer);

            timer = setInterval(function () {
                showImage(current + 1);
            }, 3000);

        }

        // CREAR INDICADORES

        images.forEach(function (_, index) {

            const dot = document.createElement("button");

            dot.className = "carousel-dot";
            dot.type = "button";
            dot.setAttribute("aria-label", "Ver imagen " + (index + 1));

            dot.addEventListener("click", function (event) {
                event.stopPropagation();
                showImage(index);
                restartTimer();
            });

            dotsContainer.appendChild(dot);

        });

        // BOTÓN ANTERIOR

        previous.addEventListener("click", function (event) {
            event.stopPropagation();
            showImage(current - 1);
            restartTimer();
        });

        // BOTÓN SIGUIENTE

        next.addEventListener("click", function (event) {
            event.stopPropagation();
            showImage(current + 1);
            restartTimer();
        });

        // ABRIR GALERÍA

        image.addEventListener("click", function () {
            openGallery(name, current);
        });

        showImage(0);
        restartTimer();

    });


    // GALERÍA AMPLIADA

    const modal = document.getElementById("galleryModal");
    const modalImage = document.getElementById("modalImage");
    const modalClose = document.getElementById("modalClose");
    const modalPrev = document.getElementById("modalPrev");
    const modalNext = document.getElementById("modalNext");
    const modalCounter = document.getElementById("modalCounter");

    let activeGallery = "clasico";
    let activeIndex = 0;

    function openGallery(name, index) {

        activeGallery = name;
        activeIndex = index;

        showModalImage();

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    }

    function showModalImage() {

        const images = galleries[activeGallery];

        activeIndex = (activeIndex + images.length) % images.length;

        modalImage.src = images[activeIndex];

        modalCounter.textContent =
            (activeIndex + 1) + " de " + images.length;

    }

    function closeGallery() {

        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }

    modalClose.addEventListener("click", closeGallery);

    modalPrev.addEventListener("click", function () {
        activeIndex--;
        showModalImage();
    });

    modalNext.addEventListener("click", function () {
        activeIndex++;
        showModalImage();
    });

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeGallery();
        }

    });


    // TECLADO DE LA GALERÍA

    document.addEventListener("keydown", function (event) {

        if (!modal.classList.contains("open")) return;

        if (event.key === "Escape") {
            closeGallery();
        }

        if (event.key === "ArrowLeft") {
            activeIndex--;
            showModalImage();
        }

        if (event.key === "ArrowRight") {
            activeIndex++;
            showModalImage();
        }

    });


    // VENTANA PRÓXIMAMENTE

    window.mostrarProximamente = function () {

        const proximamente = document.getElementById("modalProximamente");

        proximamente.classList.add("active");
        proximamente.setAttribute("aria-hidden", "false");

    };

    window.cerrarProximamente = function () {

        const proximamente = document.getElementById("modalProximamente");

        proximamente.classList.remove("active");
        proximamente.setAttribute("aria-hidden", "true");

    };

    const modalProximamente = document.getElementById("modalProximamente");

    modalProximamente.addEventListener("click", function (event) {

        if (event.target === modalProximamente) {
            window.cerrarProximamente();
        }

    });


    // MODO CLARO Y OSCURO

    const themeToggle = document.getElementById("themeToggle");

    const temaGuardado = localStorage.getItem("romstore-theme");

    if (temaGuardado === "dark") {
        document.body.classList.add("dark-mode");
    }

    function actualizarBotonTema() {

        const oscuro = document.body.classList.contains("dark-mode");

        themeToggle.textContent = oscuro
            ? "☀️ Modo claro"
            : "🌙 Modo oscuro";

    }

    actualizarBotonTema();

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const oscuro = document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "romstore-theme",
            oscuro ? "dark" : "light"
        );

        actualizarBotonTema();

    });

});
