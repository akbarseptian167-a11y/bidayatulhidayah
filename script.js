document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. MOBILE MENU TOGGLE ---
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            menuToggle.classList.toggle("open");
        });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu.classList.contains("active")) {
                navMenu.classList.remove("active");
            }
        });
    });


    // --- 2. ACCORDION SYSTEM FOR FAQ ---
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", function() {
            const item = this.parentElement;
            const answer = this.nextElementSibling;

            if (item.classList.contains("active")) {
                item.classList.remove("active");
                answer.style.maxHeight = null;
            } else {
                document.querySelectorAll(".faq-item").forEach(el => {
                    el.classList.remove("active");
                    if (el.querySelector(".faq-answer")) {
                        el.querySelector(".faq-answer").style.maxHeight = null;
                    }
                });

                item.classList.add("active");
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });


    // --- 3. DYNAMIC ACTIVE NAVIGATION TRACKING ON SCROLL ---
    const sections = document.querySelectorAll("section[id]");

    function trackNavigation() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 80;
            const sectionId = current.getAttribute("id");
            const targetLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (targetLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    targetLink.classList.add("active");
                } else {
                    targetLink.classList.remove("active");
                }
            }
        });
    }
    window.addEventListener("scroll", trackNavigation);


    // --- 4. INTERSECTION OBSERVER FOR SCALE-UP SCROLL ANIMATION ---
    const scaleElements = document.querySelectorAll(".scale-up");

    const appearanceOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    };

    const appearanceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add("appear");
            observer.unobserve(entry.target); 
        });
    }, appearanceOptions);

    scaleElements.forEach(element => {
        appearanceObserver.observe(element);
    });
});