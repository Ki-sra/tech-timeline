document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('id');

    const loader = document.getElementById('loader');
    const display = document.getElementById('event-display');
    const errorMsg = document.getElementById('error-msg');

    if (!eventId) {
        showError();
        return;
    }

    try {
        const response = await fetch('events.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const events = await response.json();
        const eventData = events.find(e => e.id === eventId);

        if (eventData) {
            populateEvent(eventData);
        } else {
            showError();
        }
    } catch (error) {
        console.error("Failed to load events data:", error);
        showError();
    }

    function populateEvent(data) {
        // Update Title tag
        document.title = `${data.title} - Tech Timeline`;

        // Update DOM elements
        document.getElementById('event-year').textContent = data.year;
        document.getElementById('event-title').textContent = data.title;
        document.getElementById('event-body').innerHTML = data.detailedDescription;

        // Handle Image
        const heroContainer = document.getElementById('event-hero-container');
        if (data.image) {
            heroContainer.innerHTML = `<img src="${data.image}" alt="${data.title}" class="event-hero-img">`;
        } else {
            // Fallback icon based on title or ID
            let iconClass = 'fa-globe'; // Default generic
            if(data.id === '1989') iconClass = 'fa-globe';
            else if(data.id === '2007') iconClass = 'fa-mobile-screen-button';
            
            heroContainer.innerHTML = `<div class="event-hero-icon"><i class="fa-solid ${iconClass}"></i></div>`;
        }

        // Hide loader, show display
        loader.style.display = 'none';
        display.style.display = 'block';
        
        // Minor animation for entry
        display.style.opacity = '0';
        display.style.transform = 'translateY(20px)';
        display.style.transition = 'all 0.5s ease';
        setTimeout(() => {
            display.style.opacity = '1';
            display.style.transform = 'translateY(0)';
        }, 50);
    }

    function showError() {
        loader.style.display = 'none';
        errorMsg.style.display = 'block';
    }
});
