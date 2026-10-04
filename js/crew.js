/* =====================================
   YOFREZ.CREW
   CREW JAVASCRIPT
===================================== */


document.addEventListener(
    "DOMContentLoaded",
    function () {


        /* =====================================
           SCROLL REVEAL
        ===================================== */

        const revealElements = document.querySelectorAll(
            ".section-heading, .gallery-item, .crew-member, .bts-item, .wall-item, .crew-intro"
        );


        const observer = new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("show");

                            observer.unobserve(entry.target);

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


        revealElements.forEach(
            function (element) {

                element.classList.add("reveal");

                observer.observe(element);

            }
        );



        /* =====================================
           LIGHTBOX
        ===================================== */

        const lightbox =
            document.getElementById("lightbox");


        const lightboxImage =
            document.getElementById("lightbox-image");


        const lightboxCounter =
            document.getElementById("lightbox-counter");


        const closeButton =
            document.querySelector(".lightbox-close");


        const previousButton =
            document.querySelector(".lightbox-prev");


        const nextButton =
            document.querySelector(".lightbox-next");



        /* =====================================
           COLLECT ALL PHOTOS
        ===================================== */

        const photos =
            document.querySelectorAll(
                ".gallery-item img, .wall-item img, .bts-item img"
            );


        let currentIndex = 0;



        /* =====================================
           OPEN LIGHTBOX
        ===================================== */

        function openLightbox(index) {

            if (!photos.length) return;


            currentIndex = index;


            lightboxImage.src =
                photos[currentIndex].src;


            lightboxCounter.textContent =
                String(currentIndex + 1).padStart(2, "0")
                +
                " / "
                +
                String(photos.length).padStart(2, "0");


            lightbox.classList.add("active");


            document.body.style.overflow = "hidden";

        }



        /* =====================================
           CLOSE LIGHTBOX
        ===================================== */

        function closeLightbox() {

            lightbox.classList.remove("active");


            document.body.style.overflow = "";

        }



        /* =====================================
           NEXT PHOTO
        ===================================== */

        function nextPhoto() {

            currentIndex++;


            if (currentIndex >= photos.length) {

                currentIndex = 0;

            }


            openLightbox(currentIndex);

        }



        /* =====================================
           PREVIOUS PHOTO
        ===================================== */

        function previousPhoto() {

            currentIndex--;


            if (currentIndex < 0) {

                currentIndex = photos.length - 1;

            }


            openLightbox(currentIndex);

        }



        /* =====================================
           PHOTO CLICK
        ===================================== */

        photos.forEach(
            function (photo, index) {

                photo.parentElement.addEventListener(
                    "click",
                    function () {

                        openLightbox(index);

                    }
                );

            }
        );



        /* =====================================
           BUTTON EVENTS
        ===================================== */

        closeButton.addEventListener(
            "click",
            closeLightbox
        );


        nextButton.addEventListener(
            "click",
            nextPhoto
        );


        previousButton.addEventListener(
            "click",
            previousPhoto
        );



        /* =====================================
           CLICK OUTSIDE IMAGE
        ===================================== */

        lightbox.addEventListener(
            "click",
            function (event) {

                if (event.target === lightbox) {

                    closeLightbox();

                }

            }
        );



        /* =====================================
           KEYBOARD CONTROL
        ===================================== */

        document.addEventListener(
            "keydown",
            function (event) {

                if (
                    !lightbox.classList.contains("active")
                ) {

                    return;

                }


                if (event.key === "Escape") {

                    closeLightbox();

                }


                if (event.key === "ArrowRight") {

                    nextPhoto();

                }


                if (event.key === "ArrowLeft") {

                    previousPhoto();

                }

            }
        );



        /* =====================================
           TOUCH / SWIPE
        ===================================== */

        let touchStartX = 0;


        let touchEndX = 0;


        lightbox.addEventListener(
            "touchstart",
            function (event) {

                touchStartX =
                    event.changedTouches[0].screenX;

            }
        );


        lightbox.addEventListener(
            "touchend",
            function (event) {

                touchEndX =
                    event.changedTouches[0].screenX;


                const difference =
                    touchStartX - touchEndX;


                if (Math.abs(difference) < 50) {

                    return;

                }


                if (difference > 0) {

                    nextPhoto();

                } else {

                    previousPhoto();

                }

            }
        );


    }
);