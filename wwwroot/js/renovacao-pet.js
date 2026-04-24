(() => {
    const petCards = Array.from(document.querySelectorAll("[data-pet-card]"));
    const summaryTrack = document.querySelector("[data-pet-summary-track]");
    const summaryScroller = summaryTrack?.closest(".pet-summary-cards");
    const summaryPagination = document.querySelector("[data-pet-summary-pagination]");
    const summaryDetails = document.querySelector("[data-renovacao-summary-details]");
    const mobileSummaryDetails = document.querySelector("[data-mobile-summary-details]");

    if (!summaryTrack || !summaryScroller) {
        return;
    }

    if (summaryDetails && mobileSummaryDetails && !mobileSummaryDetails.children.length) {
        mobileSummaryDetails.append(summaryDetails.cloneNode(true));
    }

    const countTargets = Array.from(document.querySelectorAll("[data-selected-pet-count]"));
    const pvpTargets = Array.from(document.querySelectorAll("[data-selected-pet-pvp]"));
    const totalTargets = Array.from(document.querySelectorAll("[data-selected-pet-total]"));

    const currencyFormatter = new Intl.NumberFormat("pt-PT", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    const formatCurrency = (value) => `${currencyFormatter.format(value)}\u20ac`;

    const getSelectedPets = () => petCards
        .filter((card) => !card.disabled && card.classList.contains("is-selected"))
        .map((card) => ({
            id: card.dataset.petId,
            name: card.dataset.petName,
            image: card.dataset.petImage,
            imageAlt: card.dataset.petImageAlt,
            memberSince: card.dataset.petMemberSince,
            price: Number(card.dataset.petPrice || 0),
            cardImage: card.dataset.petCardImage,
            cardAlt: card.dataset.petCardAlt
        }));

    const getSummaryPets = () => Array.from(summaryTrack.children)
        .map((card) => ({
            id: card.dataset.summaryPetId || ""
        }));

    const createSummaryCard = (pet) => {
        const item = document.createElement("article");
        item.className = "pet-summary-cards__item";
        item.dataset.summaryPetId = pet.id;

        const preview = document.createElement("div");
        preview.className = "pet-card-preview";

        const templateImage = document.createElement("img");
        templateImage.className = "pet-card-preview__template";
        templateImage.src = pet.cardImage;
        templateImage.alt = pet.cardAlt || `Cartao Benfica Pet ${pet.name}`;
        templateImage.draggable = false;

        const photo = document.createElement("img");
        photo.className = "pet-card-preview__photo";
        photo.src = pet.image;
        photo.alt = pet.imageAlt || pet.name;
        photo.draggable = false;

        const data = document.createElement("div");
        data.className = "pet-card-preview__data";
        data.setAttribute("aria-label", "Dados do cartao Benfica Pet");

        const name = document.createElement("strong");
        name.textContent = `NOME ${pet.name}`;

        const memberSince = document.createElement("span");
        memberSince.textContent = `DESDE ${pet.memberSince}`;

        data.append(name, memberSince);
        preview.append(templateImage, photo, data);
        item.append(preview);
        return item;
    };

    const getMostVisibleCardIndex = () => {
        const cards = Array.from(summaryTrack.children);

        if (!cards.length) {
            return -1;
        }

        const scrollerRect = summaryScroller.getBoundingClientRect();

        return cards.reduce((mostVisibleIndex, card, index) => {
            const cardRect = card.getBoundingClientRect();
            const visibleWidth = Math.max(
                0,
                Math.min(cardRect.right, scrollerRect.right) - Math.max(cardRect.left, scrollerRect.left)
            );
            const mostVisibleCard = cards[mostVisibleIndex];
            const mostVisibleCardRect = mostVisibleCard.getBoundingClientRect();
            const mostVisibleWidth = Math.max(
                0,
                Math.min(mostVisibleCardRect.right, scrollerRect.right) - Math.max(mostVisibleCardRect.left, scrollerRect.left)
            );

            return visibleWidth > mostVisibleWidth ? index : mostVisibleIndex;
        }, 0);
    };

    const setActiveDot = () => {
        if (!summaryPagination) {
            return;
        }

        const dots = Array.from(summaryPagination.children);
        const activeIndex = getMostVisibleCardIndex();

        if (activeIndex < 0 || !dots.length) {
            return;
        }

        dots.forEach((dot, index) => {
            dot.classList.toggle("is-active", index === activeIndex);
            dot.setAttribute("aria-current", index === activeIndex ? "true" : "false");
        });
    };

    const renderPagination = (selectedPets) => {
        if (!summaryPagination) {
            return;
        }

        if (selectedPets.length <= 1) {
            summaryPagination.replaceChildren();
            return;
        }

        const dots = selectedPets.map((pet, index) => {
            const dot = document.createElement("button");
            dot.className = "pet-summary-cards__dot";
            dot.type = "button";
            dot.setAttribute("aria-label", `Ver cartao ${index + 1} de ${selectedPets.length}${pet.name ? `: ${pet.name}` : ""}`);
            dot.addEventListener("click", () => {
                const targetCard = summaryTrack.children[index];

                if (!targetCard) {
                    return;
                }

                const targetLeft = targetCard.offsetLeft - summaryTrack.offsetLeft;

                summaryScroller.scrollTo({
                    left: targetLeft,
                    behavior: "smooth"
                });
            });

            return dot;
        });

        summaryPagination.replaceChildren(...dots);
        setActiveDot();
    };

    const updateSummary = () => {
        const selectedPets = getSelectedPets();
        const total = selectedPets.reduce((sum, pet) => sum + pet.price, 0);
        const totalLabel = formatCurrency(total);

        summaryTrack.replaceChildren(...selectedPets.map(createSummaryCard));
        summaryScroller.scrollTo({ left: 0 });
        renderPagination(selectedPets);

        countTargets.forEach((target) => {
            target.textContent = selectedPets.length;
        });

        pvpTargets.forEach((target) => {
            target.textContent = totalLabel;
        });

        totalTargets.forEach((target) => {
            target.textContent = totalLabel;
        });
    };

    const updateOfferSummary = (groupTitle) => {
        const selectedOptions = Array
            .from(document.querySelectorAll(`[data-pet-offer-card][data-group-title="${groupTitle}"] [data-offer-option].is-selected`))
            .map((button) => button.textContent.trim())
            .filter(Boolean);
        const uniqueOptions = Array.from(new Set(selectedOptions));

        document
            .querySelectorAll(`[data-summary-offer-row][data-summary-group="${groupTitle}"]`)
            .forEach((row) => {
                row.classList.toggle("is-hidden", selectedOptions.length === 0);

                row.querySelectorAll("[data-summary-offer-count]").forEach((target) => {
                    target.textContent = String(selectedOptions.length);
                });

                row.querySelectorAll("[data-summary-offer-option]").forEach((target) => {
                    target.textContent = uniqueOptions.join(", ");
                });
            });
    };

    petCards.forEach((card) => {
        if (card.disabled) {
            return;
        }

        card.addEventListener("click", () => {
            const isSelected = card.classList.toggle("is-selected");
            card.setAttribute("aria-pressed", String(isSelected));
            updateSummary();
        });
    });

    document.querySelectorAll("[data-pet-offer-card]").forEach((card) => {
        const optionButtons = Array.from(card.querySelectorAll("[data-offer-option]"));

        optionButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const shouldSelect = !button.classList.contains("is-selected");

                optionButtons.forEach((optionButton) => {
                    const isSelected = shouldSelect && optionButton === button;
                    optionButton.classList.toggle("is-selected", isSelected);
                    optionButton.setAttribute("aria-pressed", String(isSelected));
                });

                updateOfferSummary(card.dataset.groupTitle);
            });
        });
    });

    let scrollFrame = null;
    let dragState = null;

    summaryScroller.addEventListener("scroll", () => {
        if (scrollFrame) {
            return;
        }

        scrollFrame = window.requestAnimationFrame(() => {
            setActiveDot();
            scrollFrame = null;
        });
    });

    summaryScroller.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) {
            return;
        }

        dragState = {
            pointerId: event.pointerId,
            startX: event.clientX,
            scrollLeft: summaryScroller.scrollLeft
        };

        summaryScroller.classList.add("is-dragging");
        summaryScroller.setPointerCapture(event.pointerId);
    });

    summaryScroller.addEventListener("pointermove", (event) => {
        if (!dragState || dragState.pointerId !== event.pointerId) {
            return;
        }

        const distance = event.clientX - dragState.startX;
        summaryScroller.scrollLeft = dragState.scrollLeft - distance;
        event.preventDefault();
    });

    const stopDragging = (event) => {
        if (!dragState || dragState.pointerId !== event.pointerId) {
            return;
        }

        summaryScroller.classList.remove("is-dragging");
        summaryScroller.releasePointerCapture(event.pointerId);
        dragState = null;

        setActiveDot();
    };

    summaryScroller.addEventListener("pointerup", stopDragging);
    summaryScroller.addEventListener("pointercancel", stopDragging);

    if (petCards.length) {
        updateSummary();
    } else {
        renderPagination(getSummaryPets());
    }

})();
