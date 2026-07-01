document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       1. HERO CAROUSEL ENGINE
       ========================================================================== */
    let currentSlideIndex = 0;
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');

    if (slides.length > 0) {
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            currentSlideIndex = (index + slides.length) % slides.length;

            slides[currentSlideIndex].classList.add('active');
            dots[currentSlideIndex].classList.add('active');
        }

        function nextSlide() {
            showSlide(currentSlideIndex + 1);
        }

        window.setSlide = function(index) {
            showSlide(index);
            clearInterval(autoCycle);
            autoCycle = setInterval(nextSlide, 5000);
        };

        let autoCycle = setInterval(nextSlide, 5000);
    }

    /* ==========================================================================
       2. SERVICES DUAL-DIVISION SWITCHER ENGINE (DIRECT ADDEVENTLISTENER)
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');

    tabButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Extract target panel element from matching data-target string
            const targetId = this.getAttribute('data-target');
            const targetPanel = document.getElementById(targetId);
            
            if (!targetPanel) return; // Exit structural loop safely if id error occurs

            // 1. Strip styling highlights from all interactive division buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));

            // 2. Shut down visual visibility states for all panels
            const panels = document.querySelectorAll('.tab-panel');
            panels.forEach(panel => panel.classList.remove('active'));

            // 3. Activate matching selections natively
            this.classList.add('active');
            targetPanel.classList.add('active');
        });
    });
});