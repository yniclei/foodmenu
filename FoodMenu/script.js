// 1. DELETE THE OLD revealItems() and DOMContentLoaded block entirely.

// 2. KEEP your Filter Logic, but update it to trigger the Observer
function filterMenu(event, category) {
    const cards = document.querySelectorAll('.dish-card');
    const btns = document.querySelectorAll('.filter-btn');
    
    btns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    cards.forEach(card => {
        card.classList.remove('show');
        if (category === 'all' || card.dataset.cat === category) {
            card.style.display = 'block';
            // Re-observe the card so it animates again when shown
            dishObserver.observe(card); 
        } else {
            card.style.display = 'none';
        }
    });
}

// 3. The Grand Entrance Logic
let dishObserver; // Make it global so filterMenu can see it

window.addEventListener("load", function() {
    const loader = document.getElementById("loader-wrapper");
    
    setTimeout(() => {
        document.body.classList.add("start-reveal");

        setTimeout(() => {
            loader.classList.add("loader-hidden");
            // START THE SENSOR HERE
            initScrollReveal();
        }, 400);
    }, 2000);
});

function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    dishObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                dishObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.dish-card').forEach(card => {
        dishObserver.observe(card);
    });
}