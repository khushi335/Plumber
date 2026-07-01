document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".tab-panel");

    buttons.forEach(button => {
        button.addEventListener("click", function () {

            const target = this.getAttribute("data-target");

            buttons.forEach(btn => {
                btn.classList.remove("active");
            });

            panels.forEach(panel => {
                panel.classList.remove("active");
            });

            this.classList.add("active");

            const selectedPanel =
                document.getElementById(target);

            if (selectedPanel) {
                selectedPanel.classList.add("active");
            }
        });
    });

});