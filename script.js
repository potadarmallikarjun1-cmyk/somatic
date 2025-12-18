
    window.addEventListener("scroll", function () {
        var navbar = document.querySelector(".fixed-nav");
        if (window.scrollY > 50) {
            navbar.classList.add("navbar-fixed");
        } else {
            navbar.classList.remove("navbar-fixed");
        }
    });

