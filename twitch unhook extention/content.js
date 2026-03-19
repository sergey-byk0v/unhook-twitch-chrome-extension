function updateVisibility() {
    const path = window.location.pathname;
    const isHome = path === "/" || path === "/directory" || path === "/directory/following";

    if (isHome) {
        document.body.classList.add('hide-main-content');
    } else {
        document.body.classList.remove('hide-main-content');
    }
}

setInterval(updateVisibility, 500);
updateVisibility();