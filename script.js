// Slider functionality
const slider = document.querySelector('.slider');
const slideTrack = document.querySelector('.slide-track');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
let scrollAmount = 0;
const slideWidth = 250; // Width of each slide plus margin

// Pause slider animation on hover
if (slideTrack) {
    slideTrack.addEventListener('mouseover', () => {
        slideTrack.style.animationPlayState = 'paused';
    });

    slideTrack.addEventListener('mouseout', () => {
        slideTrack.style.animationPlayState = 'running';
    });
}

// Navigation button functionality

// Scroll Animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    function checkScroll() {
        const triggerBottom = window.innerHeight * 0.8;
        
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                element.classList.add('visible');
            }
        });
    }
    
    // Check elements on initial load
    checkScroll();
    
    // Check elements on scroll
    window.addEventListener('scroll', checkScroll);
});
if (prevButton && nextButton && slideTrack) {
    // Previous button click
    prevButton.addEventListener('click', () => {
        // Pause the animation
        slideTrack.style.animation = 'none';
        
        // Move slides to the right (showing previous slides)
        scrollAmount += slideWidth;
        
        // Reset if we've scrolled too far right
        if (scrollAmount > 0) {
            scrollAmount = -(slideWidth * 7); // Jump to end of non-duplicated slides
        }
        
        slideTrack.style.transform = `translateX(${scrollAmount}px)`;
        
        // Resume animation after a delay
        setTimeout(() => {
            slideTrack.style.transform = '';
            slideTrack.style.animation = 'scroll 30s linear infinite';
        }, 1000);
    });

    // Next button click
    nextButton.addEventListener('click', () => {
        // Pause the animation
        slideTrack.style.animation = 'none';
        
        // Move slides to the left (showing next slides)
        scrollAmount -= slideWidth;
        
        // Reset if we've scrolled too far left
        if (scrollAmount < -(slideWidth * 7)) {
            scrollAmount = 0; // Jump back to start
        }
        
        slideTrack.style.transform = `translateX(${scrollAmount}px)`;
        
        // Resume animation after a delay
        setTimeout(() => {
            slideTrack.style.transform = '';
            slideTrack.style.animation = 'scroll 30s linear infinite';
        }, 1000);
    });
}