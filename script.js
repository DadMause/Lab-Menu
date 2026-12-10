$(document).ready(function () {
    const $dvd = $("#dvd-logo");
    const dvdImages = [
        "LR8/dvd1.png",
        "LR8/dvd2.png",
        "LR8/dvd3.png",
        "LR8/dvd4.png",
        "LR8/dvd5.png",
        "LR8/dvd6.png",
        "LR8/dvd7.png"
    ];

    let currentImgIndex = 0;
    let posX = 30;
    let posY = 80;
    let speedX = 3;
    let speedY = 3;
    let dvdTimer = null;

    function changeDvdImage() {
        currentImgIndex = (currentImgIndex + 1) % dvdImages.length;
        $dvd.attr("src", dvdImages[currentImgIndex]);
    }

    function startDvdAnimation() {
        $dvd.addClass("visible");
        if (dvdTimer !== null) return;

        dvdTimer = setInterval(function () {
            const screenWidth = $(window).width();
            const screenHeight = $(window).height();
            const imgWidth = $dvd.outerWidth() || 170;
            const imgHeight = $dvd.outerHeight() || 85;

            let hitWall = false;
            posX += speedX;
            posY += speedY;

            if (posX + imgWidth >= screenWidth) {
                posX = screenWidth - imgWidth;
                speedX = -Math.abs(speedX);
                hitWall = true;
            } else if (posX <= 0) {
                posX = 0;
                speedX = Math.abs(speedX);
                hitWall = true;
            }

            if (posY + imgHeight >= screenHeight) {
                posY = screenHeight - imgHeight;
                speedY = -Math.abs(speedY);
                hitWall = true;
            } else if (posY <= 0) {
                posY = 0;
                speedY = Math.abs(speedY);
                hitWall = true;
            }

            if (hitWall) {
                changeDvdImage();
            }

            $dvd.css({
                left: posX + "px",
                top: posY + "px"
            });
        }, 20);
    }

    function stopDvdAnimation() {
        $dvd.removeClass("visible");
        if (dvdTimer !== null) {
            clearInterval(dvdTimer);
            dvdTimer = null;
        }
    }

    function switchBackground(labKey) {
        $(".bg-layer").removeClass("active");
        $(`#bg-${labKey}`).addClass("active");

        if (labKey === "lr8") {
            startDvdAnimation();
        } else {
            stopDvdAnimation();
        }
    }

    $(".lab-card").on("mouseenter focusin", function () {
        const labKey = $(this).data("lab");
        switchBackground(labKey);
    });

    $(".lab-card").on("mouseleave", function () {
        switchBackground("default");
    });

    $(".lab-card").on("click", function (e) {
        if (!$(e.target).closest("a.lab-link").length) {
            const $link = $(this).find("a.lab-link");
            $link[0].click();
        }
    });
});