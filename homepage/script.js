document.addEventListener('DOMContentLoaded', () => {
    // 1. Tab Interaction Logic
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button
            button.classList.add('active');

            // Show corresponding content
            const targetId = button.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // 2. Scroll Fade-in Animation (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
    
    // Add initial visibility for elements above fold
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach(el => {
            const rect = el.getBoundingClientRect();
            if(rect.top < window.innerHeight) {
                el.classList.add('visible');
            }
        });
    }, 100);

    // 3. Tooltip Interaction
    const tooltipTriggers = document.querySelectorAll('.tooltip-trigger');
    const tooltipBox = document.getElementById('term-tooltip');
    
    if (tooltipTriggers.length > 0 && tooltipBox) {
        const tooltipTitle = document.getElementById('tooltip-title');
        const tooltipDesc = document.getElementById('tooltip-desc');

        tooltipTriggers.forEach(trigger => {
            trigger.addEventListener('mouseenter', () => {
                const title = trigger.getAttribute('data-title');
                const desc = trigger.getAttribute('data-desc');
                
                tooltipTitle.textContent = title;
                tooltipDesc.textContent = desc;
                
                tooltipBox.classList.add('visible');
                
                const rect = trigger.getBoundingClientRect();
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
                
                let top = rect.bottom + scrollTop + 10;
                let left = rect.left + scrollLeft;
                
                tooltipBox.style.top = `${top}px`;
                tooltipBox.style.left = `${left}px`;
                
                // Adjust position if tooltip goes beyond right edge
                requestAnimationFrame(() => {
                    const boxRect = tooltipBox.getBoundingClientRect();
                    if (left + boxRect.width > window.innerWidth) {
                        left = window.innerWidth - boxRect.width - 20;
                        tooltipBox.style.left = `${left}px`;
                    }
                });
            });
            
            trigger.addEventListener('mouseleave', () => {
                tooltipBox.classList.remove('visible');
            });
        });
    }
});
