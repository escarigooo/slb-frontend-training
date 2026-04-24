(() => {
    const nav = document.querySelector("[data-auto-hide-header]");

    if (!nav) {
        return;
    }

    let lastY = window.scrollY || window.pageYOffset || 0;
    const threshold = 8;

    const onScroll = () => {
        const currentY = window.scrollY || window.pageYOffset || 0;
        const delta = currentY - lastY;

        if (currentY <= 0) {
            nav.classList.remove("is-hidden");
            nav.classList.remove("is-elevated");
            lastY = currentY;
            return;
        }

        nav.classList.add("is-elevated");

        if (delta > threshold) {
            nav.classList.add("is-hidden");
        } else if (delta < -threshold) {
            nav.classList.remove("is-hidden");
        }

        lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
})();