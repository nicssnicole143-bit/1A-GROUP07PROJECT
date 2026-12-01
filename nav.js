on.addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeSidebar();
        }
    });

    // Dropdown menus
    document.querySelectorAll("[data-menu-dropdown]").forEach(function (button) {
        button.addEventListener("click", function () {
            const dropdownId = button.getAttribute("data-menu-dropdown");
            const dropdown = document.getElementById(dropdownId);

            if (!dropdown) return;

            dropdown.classList.toggle("show");

            const isOpen = dropdown.classList.contains("show");
            button.setAttribute("aria-expanded", String(isOpen));
        });
    });
});

