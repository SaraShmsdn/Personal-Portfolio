const html = document.documentElement;

const scrollToTopBtn = document.getElementById('scroll-to-top');

const buttons = document.querySelectorAll(".portfolio-filter");
const items = document.querySelectorAll(".portfolio-item");

const track = document.getElementById('testimonials-carousel');
const cards = document.querySelectorAll('.testimonial-card');
const indicators = document.querySelectorAll('.carousel-indicator');
const nextBtn = document.getElementById('next-testimonial');
const prevBtn = document.getElementById('prev-testimonial');

const toggleBtn = document.getElementById("settings-toggle");
const sidebar = document.getElementById("settings-sidebar");
const closeBtn = document.getElementById("close-settings");


//--------------changing mode
document.getElementById('theme-toggle-button').addEventListener('click', () => {
    if (html.classList.contains('dark')) {
        html.classList.remove('dark'); // Light mode
    } else {
        html.classList.add('dark'); // Dark mode
    }
});

//--------------scrollspy alternative + scroll to top button visibility
window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 88; // Get the current scroll position; 88 the nav height
    document.querySelectorAll("section[id]").forEach(section => {
        const top = section.offsetTop; // Get the start of the section
        const height = section.offsetHeight; // Get the height of the section
        //top + height end of the section
        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll(".nav-links a").forEach(a => {
                a.classList.remove("active");
                if (a.getAttribute("href") === `#${section.id}`) {
                    a.classList.add("active");
                }
            });
        }
    });
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.remove('opacity-0', 'invisible');
        scrollToTopBtn.classList.add('opacity-100', 'visible');
    } else {
        scrollToTopBtn.classList.add('opacity-0', 'invisible');
        scrollToTopBtn.classList.remove('opacity-100', 'visible');
    }
});

//--------------scroll to top
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

//--------------navs&tabs alternative
buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;

        buttons.forEach(b => {
            b.classList.remove("active");
            b.classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
            b.classList.add(
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300",
                "border",
                "border-slate-300",
                "dark:border-slate-700"
            );
            b.setAttribute("aria-pressed", "false");
        });

        btn.classList.add("active");
        btn.classList.remove(
            "bg-white",
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300",
            "border",
            "border-slate-300",
            "dark:border-slate-700"
        );
        btn.classList.add("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        btn.setAttribute("aria-pressed", "true");

        items.forEach(item => {
            const category = item.dataset.category;

            if (filter === "all" || category === filter) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }
        });
    });
});


//--------------carousel alternative
let currentIndex = 0;

//Determine cards visible based on breakpoints
function getCardsInView() {
    if (window.innerWidth >= 1024) return 3; // lg:w-1/3
    if (window.innerWidth >= 640) return 2;  // sm:w-1/2
    return 1;                                // w-full
}

//Navigation Function
function updateCarousel(index) {
    const cardsInView = getCardsInView();
    const maxIndex = cards.length - cardsInView;

    // Boundary check
    if (index < 0) index = 0;
    if (index > maxIndex) index = maxIndex;

    currentIndex = index;

    // Movement
    const percentage = currentIndex * (100 / cardsInView);
    track.style.transform = `translateX(${percentage}%)`;

    // Update Indicators
    indicators.forEach((dot, i) => {
        const isActive = i === currentIndex;
        dot.setAttribute('aria-selected', isActive);
        if (isActive) {
            dot.classList.add('bg-accent');
            dot.classList.remove('bg-slate-400', 'dark:bg-slate-600');
        } else {
            dot.classList.remove('bg-accent');
            dot.classList.add('bg-slate-400', 'dark:bg-slate-600');
        }
    });
}

//Next/Prev Buttons
nextBtn.addEventListener('click', () => {
    const maxIndex = cards.length - getCardsInView();
    if (currentIndex < maxIndex) {
        updateCarousel(currentIndex + 1);
    } else {
        updateCarousel(0); // Loop to start
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        updateCarousel(currentIndex - 1);
    } else {
        updateCarousel(cards.length - getCardsInView()); // Loop to end
    }
});

//Dots
indicators.forEach((indicator) => {
    indicator.addEventListener('click', () => {
        const index = parseInt(indicator.getAttribute('data-index'));
        updateCarousel(index);
    });
});


window.addEventListener('resize', () => {
    updateCarousel(0); // Reset position on resize to prevent layout breaking
});

//Initial Setup
updateCarousel(0);

//--------------settings sidebar
const SIDEBAR_WIDTH = 320; // w-80 = 320px
function openSidebar() {
    sidebar.classList.remove("translate-x-full");
    sidebar.classList.add("translate-x-0");

    toggleBtn.style.right = `${SIDEBAR_WIDTH}px`;

    sidebar.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
    sidebar.classList.add("translate-x-full");
    sidebar.classList.remove("translate-x-0");

    toggleBtn.style.right = "0px";

    sidebar.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
}

function toggleSidebar() {
    const isOpen = !sidebar.classList.contains("translate-x-full");
    if (isOpen) closeSidebar();
    else openSidebar();
}

toggleBtn.addEventListener("click", toggleSidebar);
closeBtn.addEventListener("click", closeSidebar);

