document.addEventListener('DOMContentLoaded', () => {
    
    // Sticky Header Background
    const header = document.querySelector('.sticky-header');
    const scrollThreshold = 50;

    window.addEventListener('scroll', () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-toggle');
    // In a real app we'd need a mobile menu container to toggle. 
    // For this wireframe, we'll just log it or add a simple alert for now as I didn't markup a hidden menu.
    // Let's add basic smooth scrolling for anchor links which is the main nav function on one-page sites.

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Form Submission Handling
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                alert('Thank you for your request! We will be in touch within 48 hours.');
                btn.innerText = 'Sent!';
                btn.style.backgroundColor = '#4CAF50';
                btn.style.borderColor = '#4CAF50';
                form.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.style.backgroundColor = '';
                    btn.style.borderColor = '';
                }, 3000);
            }, 1500);
        });
    }

    // Video Placeholder Interaction
    const videoPlaceholder = document.querySelector('.video-placeholder-container');
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', () => {
             alert('Video functionality would open a modal or play video here.');
        });
    }

});
