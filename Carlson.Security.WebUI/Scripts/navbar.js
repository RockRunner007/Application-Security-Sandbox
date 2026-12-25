// Opens and closes the menu on small screens. This is the only Bootstrap script feature the site uses.
document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".navbar-toggle");
    var menu = document.querySelector(".navbar-collapse");
    if (!button || !menu) { return; }
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", function () {
        var open = menu.classList.toggle("in");
        button.setAttribute("aria-expanded", String(open));
    });
});
