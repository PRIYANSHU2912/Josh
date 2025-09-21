const navLinks = document.querySelectorAll('.navlinks a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    // add active to clicked
    link.classList.add('active');
  });
});



document.addEventListener('DOMContentLoaded', () => {
    const scrollTrack = document.querySelector('.scroll-track');
    const profiles = document.querySelectorAll('.profile');
    const dots = document.querySelectorAll('.dot');
    
    // Get the total number of original profiles
    const totalOriginalProfiles = 3; 

    // Calculate the width of one profile plus its gap
    const profileWidth = profiles[0].offsetWidth + 16; // 16px is the gap from your CSS

    let currentIndex = 0;
    
    // Function to update the carousel position
    function updateCarousel() {
        // Animate the slide
        scrollTrack.style.transition = 'transform 0.6s ease-in-out';
        scrollTrack.style.transform = `translateX(${-currentIndex * profileWidth}px)`;
    }

    // Function to update the active dot
    function updateDots() {
        dots.forEach((dot, index) => {
            // The active dot corresponds to the original profiles, so use a modulo operator
            if (index === currentIndex % totalOriginalProfiles) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // Auto-scroll functionality
    setInterval(() => {
        currentIndex++;
        updateCarousel();
    }, 3000); // Adjust scroll speed here

    // Listen for the CSS transition to end
    scrollTrack.addEventListener('transitionend', () => {
        // Check if we have scrolled to the duplicated set of profiles
        if (currentIndex >= totalOriginalProfiles) {
            // Instantly reset the position to the beginning without a transition
            scrollTrack.style.transition = 'none';
            currentIndex = 0;
            scrollTrack.style.transform = `translateX(${-currentIndex * profileWidth}px)`;
        }
        updateDots();
    });
});