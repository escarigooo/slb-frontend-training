(function () {
    const emblaRoot = document.querySelector("[data-embla-basic]");
    if (!emblaRoot || typeof EmblaCarousel !== "function") {
        return;
    }

    const viewport = emblaRoot.querySelector(".embla__viewport");
    const prevButton = emblaRoot.querySelector("[data-embla-basic-prev]");
    const nextButton = emblaRoot.querySelector("[data-embla-basic-next]");
    const emblaApi = EmblaCarousel(viewport, { loop: false });

    function updateButtons() {
        prevButton.disabled = !emblaApi.canGoToPrev();
        nextButton.disabled = !emblaApi.canGoToNext();
    }

    prevButton.addEventListener("click", function () {
        emblaApi.goToPrev();
    });

    nextButton.addEventListener("click", function () {
        emblaApi.goToNext();
    });

    emblaApi.on("init", updateButtons);
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);
    updateButtons();
})();
