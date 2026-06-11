// Interactive UI Mechanics & Micro-interactions
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const glassCard = document.querySelector('.hero-dashboard-glass');

    // 1. Navbar Glassmorphism Adaptive Density Scroll Handler
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.style.background = 'rgba(10, 10, 12, 0.8)';
            navbar.style.padding = '12px 40px';
            navbar.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 12, 0.5)';
            navbar.style.padding = '15px 40px';
            navbar.style.boxShadow = 'none';
        }
    });

    // 2. 3D Parallax Reflection Tilt Effect on the Glass Dashboard
    if (glassCard) {
        glassCard.addEventListener('mousemove', (e) => {
            const rect = glassCard.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside element
            const y = e.clientY - rect.top;  // y coordinate inside element

            // Normalize coordinate system relative to center (ranges -0.5 to 0.5)
            const xc = ((x / rect.width) - 0.5);
            const yc = ((y / rect.height) - 0.5);

            // Compute structural rotational vectors
            const tiltX = yc * 15; // Max 15 degree inclination
            const tiltY = -(xc * 15);

            glassCard.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
        });

        glassCard.addEventListener('mouseleave', () => {
            // Smoothly ease configuration back to standard flat baseline position
            glassCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    }
});