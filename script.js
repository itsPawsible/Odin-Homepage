

// Select all the elements we want to animate
const hiddenElements = document.querySelectorAll('.hidden');

// Create the observer
// The callback function will run every time an observed element's visibility changes.
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // entry.isIntersecting is a boolean (true/false)
        if (entry.isIntersecting) {
            // If the element is on screen, add the 'show' class
            entry.target.classList.add('show');
            
            // Optional: Stop observing the element after it's visible
            // This prevents the animation from re-running
            observer.unobserve(entry.target);
        }
        // We don't need an 'else' here, because we only want the animation to happen once, on the way in.
    });
}, {
    
    threshold: 0.15 // Fire when 15% of the element is visible
});

// Tell the observer to watch each of our hidden elements
hiddenElements.forEach((element) => {
    observer.observe(element);
});