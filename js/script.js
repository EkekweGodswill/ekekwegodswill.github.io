/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

const mobileNavQuery =
    window.matchMedia("(max-width: 950px)");

function setMobileNavOpen(open) {
    if (!menuToggle || !navLinks) return;

    const isOpen = mobileNavQuery.matches && open;
    navLinks.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    const icon = menuToggle.querySelector("i");

    if (icon) {
        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);
    }
}

if (menuToggle && navLinks) {
    setMobileNavOpen(false);

    menuToggle.addEventListener("click", () => {
        setMobileNavOpen(!navLinks.classList.contains("active"));
    });

    mobileNavQuery.addEventListener("change", () => {
        setMobileNavOpen(false);
    });
}


/* ==========================================
   CLOSE MOBILE MENU
========================================== */

document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener("click", () => {

            if (!navLinks || !menuToggle) return;

            setMobileNavOpen(false);

        });

    });

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navLinks && navLinks.classList.contains("active")) {
        setMobileNavOpen(false);
        if (menuToggle) menuToggle.focus();
    }
});


/* ==========================================
   FOOTER YEAR
========================================== */

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();


/* ==========================================
   CONTACT FORM
========================================== */

const contactForm =
    document.getElementById("contactForm");


if (contactForm) contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const message =
        document.getElementById("message").value;


    const subject =
        encodeURIComponent(
            `Portfolio Contact from ${name}`
        );

    const body =
        encodeURIComponent(
            `Name: ${name}\n\nEmail: ${email}\n\nMessage:\n${message}`
        );


    window.location.href =
        `mailto:ekekwegodswill@gmail.com?subject=${subject}&body=${body}`;

});


/* ==========================================
   NAVBAR SHADOW ON SCROLL
========================================== */

window.addEventListener("scroll", () => {

    const header =
        document.querySelector(".header");

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 5px 25px rgba(15,23,42,.08)";

    } else {

        header.style.boxShadow = "none";

    }

});


/* ==========================================
   SIMPLE SCROLL REVEAL
========================================== */

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                });
            },
            {
                threshold: 0.12
            }
        );

    document
        .querySelectorAll(
            ".project-card, .skill-card, .timeline-item, .cert-card"
        )
        .forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });
}


/* ==========================================
   ACTIVE NAV LINK ON SCROLL
========================================== */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navItems.forEach(a => a.classList.remove("nav-active"));
                const active = document.querySelector(
                    `.nav-links a[href="#${entry.target.id}"]`
                );
                if (active) active.classList.add("nav-active");
            }
        });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
);

sections.forEach(s => navObserver.observe(s));

/* ==========================================
   PROJECT DASHBOARDS
========================================== */

document.querySelectorAll(".dashboard-trigger").forEach(trigger => {
    const dialogId = trigger.getAttribute("aria-controls");
    const dialog = dialogId ? document.getElementById(dialogId) : null;
    const closeButton = dialog?.querySelector(".dashboard-dialog-close");

    if (!dialog || !closeButton) return;

    trigger.addEventListener("click", () => {
        dialog.showModal();
    });

    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});


/* ==========================================
   INTERACTIVE SKILL CARDS
========================================== */

document
    .querySelectorAll(".skill-card")
    .forEach(card => {

        const toggleCard = () => {
            const isActive = card.classList.toggle("is-active");
            card.setAttribute("aria-pressed", String(isActive));
        };

        card.addEventListener("click", toggleCard);

    });


/* ==========================================
   COUNT-UP ANIMATION
========================================== */

const statsSection = document.querySelector(".stats");
const statEls = document.querySelectorAll(".stat strong");

function countUp(el) {
    const target = parseInt(el.textContent);
    const suffix = el.textContent.replace(target, "");
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + suffix;
        if (current >= target) clearInterval(timer);
    }, 30);
}

const statsObserver = new IntersectionObserver(
    entries => {
        if (entries[0].isIntersecting) {
            statEls.forEach(countUp);
            statsObserver.disconnect();
        }
    },
    { threshold: 0.5 }
);

if (!prefersReducedMotion && statsSection) {
    statsObserver.observe(statsSection);
}


/* ==========================================
   TYPEWRITER EFFECT
========================================== */

const typewriterEl = document.querySelector(".hero h1 span");
const typewriterWords = ["Business Decisions.", "Actionable Insights.", "Measurable Results."];
let wordIndex = 0, charIndex = 0, deleting = false;

function typewrite() {
    const word = typewriterWords[wordIndex];
    typewriterEl.textContent = deleting
        ? word.slice(0, charIndex--)
        : word.slice(0, charIndex++);

    if (!deleting && charIndex > word.length) {
        setTimeout(() => { deleting = true; typewrite(); }, 1800);
        return;
    }
    if (deleting && charIndex < 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % typewriterWords.length;
    }
    setTimeout(typewrite, deleting ? 45 : 90);
}

if (typewriterEl && !prefersReducedMotion) typewrite();