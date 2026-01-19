// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

   
   

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Typing effect for hero subtitle (optional enhancement)
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const text = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            heroSubtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }

    // Start typing effect after a delay
    setTimeout(typeWriter, 1000);
});
function openVideoModal(videoSrc) {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("modalVideo");
    const source = document.getElementById("modalVideoSource");
    const iframe = document.getElementById("modalIframe");

    modal.style.display = "flex";

    // Reset
    video.style.display = "none";
    iframe.style.display = "none";
    video.pause();

    if (videoSrc.includes("youtube.com")) {
        iframe.src = videoSrc;
        iframe.style.display = "block";
    } else {
        source.src = videoSrc;
        video.load();
        video.style.display = "block";
        video.play();
    }
}

function closeVideoModal() {
    const modal = document.getElementById("videoModal");
    modal.style.display = "none";

    // Stop video when closed
    const video = modal.querySelector("video");
    if (video) video.pause();

    const iframe = modal.querySelector("iframe");
    if (iframe) iframe.src = iframe.src;
}
// Make entire project card clickable
document.querySelectorAll(".clickable-project").forEach(card => {
    card.addEventListener("click", () => {
        const link = card.getAttribute("data-link");
        if (link) {
            window.open(link, "_blank");
        }
    });
});

// Prevent card click when clicking buttons/links inside
document.querySelectorAll(".project-link").forEach(link => {
    link.addEventListener("click", event => {
        event.stopPropagation();
    });
});
const projectScreenshots = {
    smartcampus: [
        "photos/SH-1.png",
        "photos/SH-2.png",
        "photos/SH-3.png",
        "photos/SH-4.png",
        "photos/SH-5.png",
        "photos/SH-6.png",
        "photos/SH-7.png",
        "photos/SH-8.png",
        "photos/SH-9.png",
        "photos/SH-10.png",
        "photos/SH-11.png",
        "photos/SH-12.png",
        "photos/SH-13.png"
    ]
};

let currentProject = "";
let currentIndex = 0;

function openScreenshotsModal(projectKey) {
    currentProject = projectKey;
    currentIndex = 0;

    const modal = document.getElementById("screenshotsModal");
    modal.style.display = "flex";

    updateScreenshot();
}

function closeScreenshotsModal() {
    document.getElementById("screenshotsModal").style.display = "none";
}

function nextScreenshot() {
    const list = projectScreenshots[currentProject];
    currentIndex = (currentIndex + 1) % list.length;
    updateScreenshot();
}

function prevScreenshot() {
    const list = projectScreenshots[currentProject];
    currentIndex = (currentIndex - 1 + list.length) % list.length;
    updateScreenshot();
}

function updateScreenshot() {
    const img = document.getElementById("screenshotImage");
    const counter = document.getElementById("screenshotCounter");
    const list = projectScreenshots[currentProject];

    img.src = list[currentIndex];
    counter.textContent = `${currentIndex + 1} / ${list.length}`;
}

