(function () {
    function initBasicEmbla() {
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
    }

    function initAccessibilityEmbla() {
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
                    carouselAriaLabel: "Cartoes Benfica Pet",
                    previousButtonAriaLabel: "Ir para o cartao anterior",
                    nextButtonAriaLabel: "Ir para o cartao seguinte",
                    liveRegionContent: function (_, firstSlideIndex, __, totalSlides) {
                        return "A mostrar cartao " + (firstSlideIndex + 1) + " de " + totalSlides;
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
    }

    function initAutoScrollEmbla() {
        const emblaRoot = document.querySelector("[data-embla-autoscroll-lab]");
        if (!emblaRoot || typeof EmblaCarousel !== "function" || typeof EmblaCarouselAutoScroll !== "function") {
            return;
        }

        const viewport = emblaRoot.querySelector(".embla__viewport");
        const hoverTarget = emblaRoot.querySelector(".embla__viewport");
        const prevButton = emblaRoot.querySelector("[data-embla-autoscroll-prev]");
        const nextButton = emblaRoot.querySelector("[data-embla-autoscroll-next]");
        const toggleButton = emblaRoot.querySelector("[data-embla-autoscroll-toggle]");

        const emblaApi = EmblaCarousel(
            viewport,
            { loop: true, align: "start" },
            [EmblaCarouselAutoScroll({ playOnInit: false, startDelay: 0 })]
        );

        const autoScroll = emblaApi.plugins().autoScroll;
        let userStopped = false;
        let resumeTimeoutId = null;

        function updateButton() {
            const isPlaying = autoScroll?.isPlaying() === true;
            toggleButton.textContent = isPlaying ? "Stop auto scroll" : "Start auto scroll";
            toggleButton.setAttribute("aria-pressed", String(isPlaying));
        }

        function startAutoScroll(delay) {
            autoScroll?.play(delay || 0);
            updateButton();
        }

        function stopAutoScroll() {
            autoScroll?.stop();
            updateButton();
        }

        function clearResumeTimeout() {
            if (resumeTimeoutId !== null) {
                window.clearTimeout(resumeTimeoutId);
                resumeTimeoutId = null;
            }
        }

        function handleManualNavigation(navigate) {
            const wasPlaying = autoScroll?.isPlaying() === true;
            clearResumeTimeout();
            stopAutoScroll();
            navigate();

            if (!userStopped && wasPlaying) {
                resumeTimeoutId = window.setTimeout(function () {
                    startAutoScroll(1000);
                    resumeTimeoutId = null;
                }, 0);
            }
        }

        startAutoScroll(0);

        prevButton.addEventListener("click", function () {
            handleManualNavigation(function () {
                emblaApi.goToPrev();
            });
        });

        nextButton.addEventListener("click", function () {
            handleManualNavigation(function () {
                emblaApi.goToNext();
            });
        });

        toggleButton.addEventListener("click", function () {
            if (!autoScroll) {
                return;
            }

            if (autoScroll.isPlaying()) {
                userStopped = true;
                clearResumeTimeout();
                stopAutoScroll();
            } else {
                userStopped = false;
                startAutoScroll(0);
            }
        });

        hoverTarget.addEventListener("mouseenter", function () {
            stopAutoScroll();
        });

        hoverTarget.addEventListener("mouseleave", function () {
            if (!userStopped) {
                startAutoScroll(0);
            }
        });

        emblaApi.on("autoscroll:play", updateButton);
        emblaApi.on("autoscroll:stop", updateButton);
        updateButton();
    }

    function initAnimalAutoScrollEmbla() {
        const emblaRoot = document.querySelector("[data-embla-animal-autoscroll]");
        if (!emblaRoot || typeof EmblaCarousel !== "function" || typeof EmblaCarouselAutoScroll !== "function") {
            return;
        }

        const viewport = emblaRoot.querySelector(".embla__viewport");
        const hoverTarget = emblaRoot.querySelector(".embla__viewport");
        const prevButton = emblaRoot.querySelector("[data-embla-animal-prev]");
        const nextButton = emblaRoot.querySelector("[data-embla-animal-next]");
        const toggleButton = emblaRoot.querySelector("[data-embla-animal-toggle]");

        const emblaApi = EmblaCarousel(
            viewport,
            { loop: true, align: "center" },
            [EmblaCarouselAutoScroll({ playOnInit: false, startDelay: 0 })]
        );

        const autoScroll = emblaApi.plugins().autoScroll;
        let userStopped = false;
        let resumeTimeoutId = null;

        function updateButton() {
            const isPlaying = autoScroll?.isPlaying() === true;
            toggleButton.textContent = isPlaying ? "Stop auto scroll" : "Start auto scroll";
            toggleButton.setAttribute("aria-pressed", String(isPlaying));
        }

        function startAutoScroll(delay) {
            autoScroll?.play(delay || 0);
            updateButton();
        }

        function stopAutoScroll() {
            autoScroll?.stop();
            updateButton();
        }

        function clearResumeTimeout() {
            if (resumeTimeoutId !== null) {
                window.clearTimeout(resumeTimeoutId);
                resumeTimeoutId = null;
            }
        }

        function handleManualNavigation(navigate) {
            const wasPlaying = autoScroll?.isPlaying() === true;
            clearResumeTimeout();
            stopAutoScroll();
            navigate();

            if (!userStopped && wasPlaying) {
                resumeTimeoutId = window.setTimeout(function () {
                    startAutoScroll(1000);
                    resumeTimeoutId = null;
                }, 0);
            }
        }

        startAutoScroll(0);

        prevButton.addEventListener("click", function () {
            handleManualNavigation(function () {
                emblaApi.goToPrev();
            });
        });

        nextButton.addEventListener("click", function () {
            handleManualNavigation(function () {
                emblaApi.goToNext();
            });
        });

        toggleButton.addEventListener("click", function () {
            if (!autoScroll) {
                return;
            }

            if (autoScroll.isPlaying()) {
                userStopped = true;
                clearResumeTimeout();
                stopAutoScroll();
            } else {
                userStopped = false;
                startAutoScroll(0);
            }
        });

        hoverTarget.addEventListener("mouseenter", function () {
            stopAutoScroll();
        });

        hoverTarget.addEventListener("mouseleave", function () {
            if (!userStopped) {
                startAutoScroll(0);
            }
        });

        emblaApi.on("autoscroll:play", updateButton);
        emblaApi.on("autoscroll:stop", updateButton);
        updateButton();
    }

    initBasicEmbla();
    initAccessibilityEmbla();
    initAutoScrollEmbla();
    initAnimalAutoScrollEmbla();
})();
