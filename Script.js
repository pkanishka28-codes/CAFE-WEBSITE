// Select all category buttons
const buttons = document.querySelectorAll(".tab-btn");

// Select all menu sections
const menuContents = document.querySelectorAll(".menu-content");

// Add click event to each button
buttons.forEach((button) => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        buttons.forEach((btn) => {
            btn.classList.remove("active");
        });

        // Hide all menu categories
        menuContents.forEach((content) => {
            content.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        // Get target menu id
        const target = button.getAttribute("data-menu");

        // Show selected menu
        document.getElementById(target).classList.add("active");

    });

});