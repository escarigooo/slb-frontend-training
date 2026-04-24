(function () {
    const emblaRoot = document.querySelector("[data-embla-accessibility]");
    if (!emblaRoot || typeof EmblaCarousel !== "function" || typeof EmblaCarouselAccessibility !== "function") {
        return;
    }

    const viewport = emblaRoot.querySelector(".embla__viewport");
    const prevButton = emblaRoot.querySelector(".embla__button--prev");
    const nextButton = emblaRoot.querySelector(".embla__button--next");
    const dotsRoot = emblaRoot.querySelector(".embla__dots");
    const liveRegion = emblaRoot.querySelector(".embla__live-region");

    const emblaApi = EmblaCarousel(
        viewport,
        { align: "center", loop: false },
        [
            EmblaCarouselAccessibility({
                announceChanges: true,
                carouselAriaLabel: "Cartões Benfica Pet",
                previousButtonAriaLabel: "Ir para o cartão anterior",
                nextButtonAriaLabel: "Ir para o cartão seguinte",
                liveRegionContent: function (_, firstSlideIndex, __, totalSlides) {
                    return "A mostrar cartão " + (firstSlideIndex + 1) + " de " + totalSlides;
                }
            })
        ]
    );

    const dotButtons = emblaApi.snapList().map(function (_, index) {
        const button = document.createElement("button");
        button.className = "embla__dot";
        button.type = "button";
        button.addEventListener("click", function () {
            emblaApi.goTo(index);
        });
        dotsRoot.appendChild(button);
        return button;
    });

    function updateControls() {
        const selectedIndex = emblaApi.selectedSnap();
        prevButton.disabled = !emblaApi.canGoToPrev();
        nextButton.disabled = !emblaApi.canGoToNext();

        dotButtons.forEach(function (button, index) {
            button.classList.toggle("is-selected", index === selectedIndex);
        });
    }

    prevButton.addEventListener("click", function () {
        emblaApi.goToPrev();
    });

    nextButton.addEventListener("click", function () {
        emblaApi.goToNext();
    });

    emblaApi.plugins().accessibility?.setupPrevAndNextButtons(prevButton, nextButton);
    emblaApi.plugins().accessibility?.setupDotButtons(dotsRoot);
    emblaApi.plugins().accessibility?.setupLiveRegion(liveRegion);

    emblaApi.on("init", updateControls);
    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);
    updateControls();
})();
