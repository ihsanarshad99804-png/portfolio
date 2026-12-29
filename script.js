// =============================================================
// PROJECT DATA — 5 PROJECTS
// =============================================================

(function startPortfolioLoader() {
    var loader = document.getElementById('portfolioLoader');
    if (!loader) {
        return;
    }

    loader.hidden = false;
    var dismissed = false;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function dismissLoader() {
        if (dismissed) {
            return;
        }

        dismissed = true;
        window.setTimeout(function() {
            loader.classList.add('is-hidden');
            loader.setAttribute('aria-hidden', 'true');
            window.setTimeout(function() {
                loader.hidden = true;
            }, reduceMotion ? 20 : 620);
        }, 0);
    }

    if (document.readyState === 'complete') {
        dismissLoader();
    } else {
        window.addEventListener('load', dismissLoader, { once: true });
        window.setTimeout(dismissLoader, 2400);
    }
})();

(function rotateHeroPhrases() {
    var phraseContainer = document.querySelector('#home .hero-rotator');
    var phrases = phraseContainer
        ? Array.from(phraseContainer.querySelectorAll('.hero-phrase'))
        : [];

    if (phrases.length < 2) {
        return;
    }

    phrases.forEach(function(phrase) {
        var phraseText = phrase.textContent.trim();
        var accessibleText = document.createElement('span');
        var visualText = document.createElement('span');
        var letterIndex = 0;

        accessibleText.className = 'hero-phrase-accessible';
        accessibleText.textContent = phraseText;
        visualText.className = 'hero-phrase-visual';
        visualText.setAttribute('aria-hidden', 'true');

        phraseText.split(/(\s+)/).forEach(function(part) {
            if (/^\s+$/.test(part)) {
                visualText.appendChild(document.createTextNode(part));
                return;
            }

            var word = document.createElement('span');
            word.className = 'hero-word';

            Array.from(part).forEach(function(character) {
                var letter = document.createElement('span');
                letter.className = 'hero-letter';
                letter.style.setProperty('--letter-index', letterIndex++);
                letter.textContent = character;
                word.appendChild(letter);
            });

            visualText.appendChild(word);
        });

        phrase.replaceChildren(accessibleText, visualText);
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    var activeIndex = 0;

    window.setInterval(function() {
        if (document.hidden) {
            return;
        }

        var current = phrases[activeIndex];
        var nextIndex = (activeIndex + 1) % phrases.length;
        var next = phrases[nextIndex];

        current.classList.remove('is-active');
        current.classList.add('is-leaving');
        current.setAttribute('aria-hidden', 'true');

        next.classList.remove('is-leaving');
        next.classList.add('is-active');
        next.setAttribute('aria-hidden', 'false');

        window.setTimeout(function() {
            current.classList.remove('is-leaving');
        }, 720);

        activeIndex = nextIndex;
    }, 5200);
})();

const projectsData = [

    {
        id: 'luxora',

        name: 'Luxora — E-Commerce Store',

        shortDesc:
            'Modern e-commerce fashion store with curated collections and seamless shopping.',

        desc:
            'A full-featured fashion e-commerce platform with product browsing, filtering, quick-add carts, and a premium brand experience. Built with modern UI/UX principles.',

        url:
            'https://e-commerce-store-tcjo.vercel.app',

        tech: [
            'React',
            'Next.js',
            'TypeScript',
            'Tailwind'
        ],

        thumb:
            'all projects pictures/1ss luxora.png',

        screenshots: [
            'all projects pictures/1ss luxora.png',
            'all projects pictures/2nd ss luxora.png',
            'all projects pictures/3rd ss luxora.png',
            'all projects pictures/4ry ss luxora.png',
            'all projects pictures/5th ss luxora.png',
            'all projects pictures/6th ss luxora.png'
        ]
    },

    {
        id: 'ember-ivy',

        name: 'Ember & Ivy — Restaurant',

        shortDesc:
            'Contemporary grill with fire-kissed ingredients and unforgettable dining.',

        desc:
            'A premium restaurant website showcasing signature dishes, menu exploration, online reservations, and a vibrant brand identity for a contemporary grill in downtown New York.',

        url:
            'https://ember-ivy-resturent.vercel.app',

        tech: [
            'React',
            'Next.js',
            'CSS Modules',
            'Framer Motion'
        ],

        thumb:
            'all projects pictures/1st ss ember-ivy-resturent.png',

        screenshots: [
            'all projects pictures/1st ss ember-ivy-resturent.png',
            'all projects pictures/2nd ss ember-ivy-resturent.png',
            'all projects pictures/3nd ss ember-ivy-resturent.png',
            'all projects pictures/4nd ss ember-ivy-resturent.png',
            'all projects pictures/5nd ss ember-ivy-resturent.png',
            'all projects pictures/6nd ss ember-ivy-resturent.png'
        ]
    },

    {
        id: 'taskflow',

        name: 'TaskFlow — Dashboard',

        shortDesc:
            'Collaborative task management with workspace productivity tracking.',

        desc:
            'A full-featured task management dashboard with project boards, team directories, calendar views, notifications, and real-time productivity analytics for modern teams.',

        url:
            'https://taskflow-dashboard-mu-woad.vercel.app',

        tech: [
            'React',
            'Node.js',
            'Express',
            'MongoDB'
        ],

        thumb:
            'all projects pictures/1st ss taskflow.png',

        screenshots: [
            'all projects pictures/1st ss taskflow.png',
            'all projects pictures/2st ss taskflow.png',
            'all projects pictures/3st ss taskflow.png',
            'all projects pictures/4st ss taskflow.png',
            'all projects pictures/5st ss taskflow.png',
            'all projects pictures/6st ss taskflow.png'
        ]
    },

    {
        id: 'medicarex',

        name: 'MedicareX — Healthcare',

        shortDesc:
            'Healthcare platform connecting patients with trusted doctors and specialists.',

        desc:
            'A comprehensive healthcare platform that helps patients find the right doctors, compare specialties, read reviews, and schedule appointments with ease across multiple cities.',

        url:
            'https://medicarex-omega.vercel.app',

        tech: [
            'React',
            'Node.js',
            'TypeScript',
            'Tailwind'
        ],

        thumb:
            'all projects pictures/1ss medicarex.png',

        screenshots: [
            'all projects pictures/1ss medicarex.png',
            'all projects pictures/2ss medicarex.png',
            'all projects pictures/3ss medicarex.png',
            'all projects pictures/4ss medicarex.png',
            'all projects pictures/5ss medicarex.png',
            'all projects pictures/6ss medicarex.png'
        ]
    },

    {
        id: 'propertyhub',

        name: 'PropertyHub — Real Estate',

        shortDesc:
            'Marketplace for discovering exceptional homes and investment opportunities.',

        desc:
            'A modern real estate marketplace with property listings, advanced search filters, saved shortlists, agent profiles, and a clean user dashboard for home seekers and investors.',

        url:
            'https://propertyhub-liard.vercel.app',

        tech: [
            'React',
            'Next.js',
            'TypeScript',
            'Tailwind'
        ],

        thumb:
            'all projects pictures/1ss propertry hub.png',

        screenshots: [
            'all projects pictures/1ss propertry hub.png',
            'all projects pictures/2ss propertry hub.png',
            'all projects pictures/3ss propertry hub.png',
            'all projects pictures/4ss propertry hub.png',
            'all projects pictures/5ss propertry hub.png',
            'all projects pictures/6ss propertry hub.png'
        ]
    }
];


// =============================================================
// RENDER PROJECT CARDS
// =============================================================

const grid =
    document.getElementById('projectsGrid');


function getAssetUrl(path) {

    return path
        .split('/')
        .map(encodeURIComponent)
        .join('/');

}


projectsData.forEach(function(p, idx) {

    const card =
        document.createElement('div');


    card.className =
        'project-card reveal';


    // Existing animation delays
    if (idx === 1) {

        card.classList.add(
            'delay-1'
        );

    }


    if (idx === 2) {

        card.classList.add(
            'delay-2'
        );

    }


    // Live Demo only for web projects
    const liveDemo =
        p.url
            ? `
                <a
                    href="${p.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-sm outline"
                >
                    Live Demo →
                </a>
            `
            : '';


    card.innerHTML = `

        <div class="project-image-wrap">

            <img
                src="${getAssetUrl(p.thumb)}"
                alt="${p.name}"
                loading="lazy"
            />

            <span class="project-badge">
                Project ${idx + 1}
            </span>

        </div>


        <div class="project-meta">

            <h3>
                ${p.name}
            </h3>


            <p>
                ${p.shortDesc}
            </p>


            <div class="project-tech">

                ${p.tech
                    .map(function(t) {

                        return `<span>${t}</span>`;

                    })
                    .join('')
                }

            </div>


            <div class="project-actions">

                <button
                    class="btn-sm"
                    data-project="${p.id}"
                >
                    View Gallery
                </button>

                ${liveDemo}

            </div>

        </div>

    `;


    const galleryButton =
        card.querySelector(
            '[data-project]'
        );


    galleryButton.addEventListener(
        'click',
        function(e) {

            e.stopPropagation();

            openGallery(p.id);

        }
    );


    card.addEventListener(
        'click',
        function(e) {

            if (
                e.target.closest('a') ||
                e.target.closest('button')
            ) {

                return;

            }


            openGallery(p.id);

        }
    );


    grid.appendChild(card);

});


// =============================================================
// GALLERY LOGIC
// =============================================================

let currentProject = null;

let currentIndex = 0;


const modal =
    document.getElementById(
        'projectModal'
    );


const track =
    document.getElementById(
        'modalTrack'
    );


const title =
    document.getElementById(
        'modalTitle'
    );


const desc =
    document.getElementById(
        'modalDesc'
    );


const counter =
    document.getElementById(
        'modalCounter'
    );


const prevBtn =
    document.getElementById(
        'modalPrev'
    );


const nextBtn =
    document.getElementById(
        'modalNext'
    );


const closeBtn =
    document.getElementById(
        'modalCloseBtn'
    );


const liveLink =
    document.getElementById(
        'modalLiveLink'
    );


// =============================================================
// OPEN GALLERY
// =============================================================

function openGallery(projectId) {

    const proj =
        projectsData.find(
            function(p) {

                return p.id === projectId;

            }
        );


    if (!proj) {

        return;

    }


    currentProject =
        proj;


    currentIndex =
        0;


    renderGallery(
        proj
    );


    modal.classList.add(
        'show'
    );


    document.body.style.overflow =
        'hidden';


    updateControls();

}


// =============================================================
// CLOSE GALLERY
// =============================================================

function closeGallery() {

    modal.classList.remove(
        'show'
    );


    document.body.style.overflow =
        '';

}


// =============================================================
// RENDER GALLERY
// =============================================================

function renderGallery(proj) {

    title.textContent =
        proj.name;


    desc.textContent =
        proj.desc;


    // Web projects show Live Demo
    if (proj.url) {

        liveLink.href =
            proj.url;


        liveLink.style.display =
            'inline-flex';

    }

    // Projects without a live URL hide Live Demo
    else {

        liveLink.removeAttribute(
            'href'
        );


        liveLink.style.display =
            'none';

    }


    track.innerHTML =
        '';


    proj.screenshots.forEach(
        function(src) {

            const slide =
                document.createElement(
                    'div'
                );


            slide.className =
                'modal-slide';


            const img =
                document.createElement(
                    'img'
                );


            img.src =
                getAssetUrl(src);


            img.alt =
                proj.name +
                ' screenshot';


            img.loading =
                'lazy';


            slide.appendChild(
                img
            );


            track.appendChild(
                slide
            );

        }
    );


    currentIndex =
        0;


    updateTrack();


    updateControls();

}


// =============================================================
// UPDATE GALLERY TRACK
// =============================================================

function updateTrack() {

    const slides =
        track.querySelectorAll(
            '.modal-slide'
        );


    if (!slides.length) {

        return;

    }


    track.style.transform =
        'translateX(-' +
        (
            currentIndex * 100
        ) +
        '%)';


    counter.textContent =
        (
            currentIndex + 1
        ) +
        ' / ' +
        slides.length;

}


// =============================================================
// UPDATE CONTROLS
// =============================================================

function updateControls() {

    const slides =
        track.querySelectorAll(
            '.modal-slide'
        );


    prevBtn.disabled =
        currentIndex === 0;


    nextBtn.disabled =
        currentIndex ===
        slides.length - 1;


    if (slides.length <= 1) {

        prevBtn.disabled =
            true;


        nextBtn.disabled =
            true;

    }

}


// =============================================================
// PREVIOUS
// =============================================================

function goPrev() {

    if (
        currentIndex > 0
    ) {

        currentIndex--;


        updateTrack();


        updateControls();

    }

}


// =============================================================
// NEXT
// =============================================================

function goNext() {

    const slides =
        track.querySelectorAll(
            '.modal-slide'
        );


    if (
        currentIndex <
        slides.length - 1
    ) {

        currentIndex++;


        updateTrack();


        updateControls();

    }

}


// =============================================================
// GALLERY EVENTS
// =============================================================

prevBtn.addEventListener(
    'click',
    goPrev
);


nextBtn.addEventListener(
    'click',
    goNext
);


closeBtn.addEventListener(
    'click',
    closeGallery
);


modal.addEventListener(
    'click',
    function(e) {

        if (
            e.target === modal
        ) {

            closeGallery();

        }

    }
);


document.addEventListener(
    'keydown',
    function(e) {

        if (
            !modal.classList.contains(
                'show'
            )
        ) {

            return;

        }


        if (
            e.key === 'Escape'
        ) {

            closeGallery();

        }


        if (
            e.key === 'ArrowLeft'
        ) {

            goPrev();

        }


        if (
            e.key === 'ArrowRight'
        ) {

            goNext();

        }

    }
);


// =============================================================
// SKILL CATEGORY FILTERS
// =============================================================

var skillFilters =
    document.querySelectorAll(
        '[data-skill-filter]'
    );


var skillCards =
    document.querySelectorAll(
        '[data-skill-category]'
    );


var skillFilterStatus =
    document.getElementById(
        'skillFilterStatus'
    );


skillFilters.forEach(
    function(filterButton) {

        filterButton.addEventListener(
            'click',
            function() {

                var selectedCategory =
                    filterButton.getAttribute(
                        'data-skill-filter'
                    );


                var visibleCount =
                    0;


                skillCards.forEach(
                    function(card) {

                        var isVisible =
                            selectedCategory === 'all' ||
                            card.getAttribute(
                                'data-skill-category'
                            ) === selectedCategory;


                        card.hidden =
                            !isVisible;


                        if (isVisible) {

                            visibleCount++;


                            card.classList.add(
                                'active'
                            );

                        }

                    }
                );


                skillFilters.forEach(
                    function(button) {

                        var isSelected =
                            button === filterButton;


                        button.classList.toggle(
                            'is-active',
                            isSelected
                        );


                        button.setAttribute(
                            'aria-pressed',
                            String(isSelected)
                        );

                    }
                );


                skillFilterStatus.textContent =
                    selectedCategory === 'all'
                        ? 'Showing all ' + visibleCount + ' skill categories.'
                        : 'Showing ' + filterButton.textContent.trim() + ' skills.';

            }
        );

    }
);


// =============================================================
// NAVBAR SCROLL
// =============================================================

var navbar =
    document.getElementById(
        'navbar'
    );


function handleNavbar() {

    if (
        window.scrollY > 50
    ) {

        navbar.classList.add(
            'scrolled'
        );

    }

    else {

        navbar.classList.remove(
            'scrolled'
        );

    }

}


window.addEventListener(
    'scroll',
    handleNavbar
);


handleNavbar();


// =============================================================
// MOBILE MENU
// =============================================================

var menuBtn =
    document.getElementById(
        'menuBtn'
    );


var navLinks =
    document.getElementById(
        'navLinks'
    );


menuBtn.addEventListener(
    'click',
    function() {

        var isOpen =
            navLinks.classList.toggle(
                'open'
            );


        menuBtn.setAttribute(
            'aria-expanded',
            String(isOpen)
        );


        menuBtn.textContent =
            isOpen
                ? '\u00d7'
                : '\u2630';

    }
);


navLinks
    .querySelectorAll('a')
    .forEach(
        function(link) {

            link.addEventListener(
                'click',
                function() {

                    navLinks.classList.remove(
                        'open'
                    );


                    menuBtn.setAttribute(
                        'aria-expanded',
                        'false'
                    );


                    menuBtn.textContent =
                        '\u2630';

                }
            );

        }
    );


// =============================================================
// SCROLL REVEAL
// =============================================================

var portfolioFooter = document.querySelector('footer');
if (portfolioFooter) {
    portfolioFooter.classList.add('reveal');
}

var staggeredRevealItems =
    document.querySelectorAll(
        '#projectsGrid > .project-card, #certificates .certificate-grid > .certificate-card, #skillsGrid > .skill, #services .individual-service-grid > .service-list-card, #workplace .studio-service-card'
    );

staggeredRevealItems.forEach(function(element) {
    element.classList.add('reveal');

    var revealSiblings = Array.from(element.parentElement.children).filter(function(sibling) {
        return sibling.matches('.project-card, .skill, .service-list-card, .studio-service-card');
    });

    var revealOrder = revealSiblings.indexOf(element);
    element.style.setProperty(
        '--reveal-delay',
        Math.min(revealOrder, 8) * 35 + 'ms'
    );
});

var aboutTextRevealItems =
    document.querySelectorAll(
        '#about .about-text > .reveal'
    );

aboutTextRevealItems.forEach(function(element, index) {
    element.style.setProperty(
        '--reveal-delay',
        Math.min(index, 5) * 75 + 'ms'
    );
});

var workplaceRevealItems =
    document.querySelectorAll(
        '#workplace .workplace-grid > .workplace-logo-card, #workplace .workplace-content > .workplace-company, #workplace .workplace-content > .section-title, #workplace .workplace-content > .workplace-location, #workplace .workplace-content > .workplace-description, #workplace .workplace-content > .workplace-actions'
    );

workplaceRevealItems.forEach(function(element, index) {
    element.classList.add('reveal');
    element.style.setProperty(
        '--reveal-delay',
        Math.min(index, 6) * 85 + 'ms'
    );
});

var revealElements =
    document.querySelectorAll(
        '.reveal'
    );

revealElements.forEach(function(element) {
    if (element.style.getPropertyValue('--reveal-delay')) {
        return;
    }

    var existingDelay = 0;
    if (element.classList.contains('delay-1')) {
        existingDelay = 100;
    } else if (element.classList.contains('delay-2')) {
        existingDelay = 200;
    } else if (element.classList.contains('delay-3')) {
        existingDelay = 300;
    }

    element.style.setProperty('--reveal-delay', existingDelay + 'ms');
});


var revealObserver =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(
                function(entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            'active'
                        );


                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    function(el) {

        revealObserver.observe(
            el
        );

    }
);


// =============================================================
// ANIMATED STAT COUNTERS
// =============================================================

var statNumbers =
    document.querySelectorAll(
        '.stat-number[data-count]'
    );


function animateCounter(
    element
) {

    if (
        element.dataset.animated === 'true'
    ) {

        return;

    }


    element.dataset.animated =
        'true';


    var target =
        parseInt(
            element.dataset.count,
            10
        );


    var suffix =
        element.dataset.suffix ||
        '';

    if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        element.textContent = target + suffix;
        return;
    }


    var duration =
        1200;


    var start =
        performance.now();


    function updateCounter(now) {

        var elapsed =
            now -
            start;


        var progress =
            Math.min(
                elapsed /
                duration,
                1
            );


        var eased =
            1 -
            Math.pow(
                1 -
                progress,
                3
            );


        var value =
            Math.round(
                target *
                eased
            );


        element.textContent =
            value +
            suffix;


        if (
            progress <
            1
        ) {

            requestAnimationFrame(
                updateCounter
            );

        }

    }


    requestAnimationFrame(
        updateCounter
    );

}


var counterObserver =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(
                function(entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        animateCounter(
                            entry.target
                        );


                        counterObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold:
                0.35
        }
    );


statNumbers.forEach(
    function(stat) {

        counterObserver.observe(
            stat
        );

    }
);


// =============================================================
// CUSTOM CURSOR
// =============================================================

var cursor =
    document.getElementById(
        'cursor'
    );


if (
    cursor &&
    window.innerWidth > 650 &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {

    var mouseX = 0;

    var mouseY = 0;

    var currentX = 0;

    var currentY = 0;


    document.addEventListener(
        'mousemove',
        function(e) {

            mouseX =
                e.clientX;

            mouseY =
                e.clientY;

        }
    );


    function animateCursor() {

        currentX +=
            (
                mouseX -
                currentX
            ) *
            0.15;


        currentY +=
            (
                mouseY -
                currentY
            ) *
            0.15;


        cursor.style.left =
            currentX +
            'px';


        cursor.style.top =
            currentY +
            'px';


        requestAnimationFrame(
            animateCursor
        );

    }


    animateCursor();


    document
        .querySelectorAll(
            'a, button, .service, .service-list-card, .studio-service-card, .skill, .platform, .hobby, .edu-card, .about-card, .project-card'
        )
        .forEach(
            function(el) {

                el.addEventListener(
                    'mouseenter',
                    function() {

                        cursor.classList.add(
                            'hover'
                        );

                    }
                );


                el.addEventListener(
                    'mouseleave',
                    function() {

                        cursor.classList.remove(
                            'hover'
                        );

                    }
                );

            }
        );

}


// =============================================================
// SMOOTH SCROLL
// =============================================================

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(
        function(link) {

            link.addEventListener(
                'click',
                function(e) {

                    var targetId =
                        link.getAttribute(
                            'href'
                        );


                    if (
                        !targetId ||
                        targetId === '#'
                    ) {

                        return;

                    }


                    var target =
                        document.querySelector(
                            targetId
                        );


                    if (!target) {

                        return;

                    }


                    e.preventDefault();


                    var offset =
                        navbar
                            ? navbar.offsetHeight
                            : 0;


                    var pos =
                        target
                            .getBoundingClientRect()
                            .top +
                        window.scrollY -
                        offset;


                    window.scrollTo(
                        {
                            top: pos,
                            behavior: 'smooth'
                        }
                    );

                }
            );

        }
    );


// =============================================================
// ACTIVE NAV
// =============================================================

var sections =
    document.querySelectorAll(
        'main section[id]'
    );


var navAnchors =
    document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );


var activeObserver =
    new IntersectionObserver(
        function(entries) {

            entries.forEach(
                function(entry) {

                    if (
                        !entry.isIntersecting
                    ) {

                        return;

                    }


                    var id =
                        entry.target.getAttribute(
                            'id'
                        );


                    navAnchors.forEach(
                        function(link) {

                            link.classList.toggle(
                                'active-link',
                                link.getAttribute(
                                    'href'
                                ) ===
                                '#' + id
                            );

                        }
                    );

                }
            );

        },
        {
            rootMargin:
                '-30% 0px -60% 0px'
        }
    );


sections.forEach(
    function(s) {

        activeObserver.observe(
            s
        );

    }
);


// =============================================================
// CONTACT FORM
// =============================================================

// =============================================================
// SERVICE CARD SELECTION AND CONTACT HANDOFF
// =============================================================

var serviceSelectionCards =
    document.querySelectorAll(
        '#services .service-list-card'
    );

var continueWithServiceButton =
    document.getElementById(
        'continueWithService'
    );

var serviceSelectionStatus =
    document.getElementById(
        'serviceSelectionStatus'
    );

var selectedServiceCard = null;

function selectServiceCard(card) {
    selectedServiceCard = card;

    serviceSelectionCards.forEach(function(serviceCard) {
        var isSelected = serviceCard === card;

        serviceCard.classList.toggle('is-selected', isSelected);
        serviceCard.setAttribute('aria-pressed', String(isSelected));
    });

    var serviceName = card.querySelector('h4').textContent.trim();

    serviceSelectionStatus.textContent =
        'Selected: ' + serviceName;

    continueWithServiceButton.disabled = false;
}

serviceSelectionCards.forEach(function(card) {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-pressed', 'false');

    card.addEventListener('click', function() {
        selectServiceCard(card);
    });

    card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectServiceCard(card);
        }
    });
});

continueWithServiceButton.addEventListener('click', function() {
    if (!selectedServiceCard) {
        return;
    }

    var serviceName =
        selectedServiceCard.querySelector('h4').textContent.trim();

    var serviceProjectTypes = {
        'Website Development': 'Website Development',
        'Web Apps': 'Web Apps Development',
        'Software Development': 'Software Development',
        'Mobile Apps': 'Mobile App Development',
        'E-commerce': 'E-commerce Development',
        'Frontend Development': 'Frontend Development',
        'Backend Development': 'Backend Development',
        'Database Integration': 'Database Integration',
        'API Integration': 'API Integration',
        'Admin Dashboards': 'Admin Dashboard Development',
        'CRM & ERP': 'CRM & ERP Development',
        'Responsive Websites': 'Responsive Website Development',
        'Instagram Reels': 'Instagram Reels',
        'Facebook Reels': 'Facebook Reels',
        'YouTube Shorts': 'YouTube Shorts',
        'YouTube Videos': 'YouTube Video Editing',
        'Promotional Videos': 'Promotional Videos',
        'Social Media Videos': 'Social Media Videos',
        'Long-form Editing': 'Long-form Video Editing',
        'Captions & Subtitles': 'Captions & Subtitles',
        'Trimming & Sequencing': 'Trimming & Sequencing',
        'Transitions & Effects': 'Transitions & Effects',
        'Audio Synchronization': 'Audio Synchronization',
        'Color Correction': 'Color Correction'
    };

    var projectType =
        serviceProjectTypes[serviceName] || 'Other';

    var projectTypeField =
        document.getElementById('contactProjectType');

    var projectDetailsField =
        document.getElementById('contactDetails');

    var matchingOption = Array.from(projectTypeField.options).find(function(option) {
        return option.textContent.trim() === projectType;
    });

    if (matchingOption) {
        projectTypeField.value = matchingOption.value;
        projectTypeField.dispatchEvent(new Event('change', { bubbles: true }));
    }

    projectDetailsField.value =
        'I am interested in ' + serviceName + '. I would like to discuss my project requirements.';

    projectDetailsField.dispatchEvent(new Event('input', { bubbles: true }));

    var contactSection =
        document.getElementById('contact');

    var contactPosition =
        contactSection.getBoundingClientRect().top +
        window.scrollY -
        (navbar ? navbar.offsetHeight : 0);

    window.scrollTo({
        top: contactPosition,
        behavior: 'smooth'
    });
});

var contactForm =
    document.getElementById(
        'contactForm'
    );

var contactFormStatus =
    document.getElementById(
        'contactFormStatus'
    );

var contactSubmitButton =
    contactForm.querySelector(
        'button[type="submit"]'
    );

var contactSubmitLabel =
    contactSubmitButton.querySelector(
        '.submit-label'
    );

var contactFields = [
    {
        input: document.getElementById('contactName'),
        error: document.getElementById('contactNameError'),
        message: 'Please enter at least 2 characters for your name.'
    },
    {
        input: document.getElementById('contactEmail'),
        error: document.getElementById('contactEmailError'),
        message: 'Please enter a valid email address.'
    },
    {
        input: document.getElementById('contactProjectType'),
        error: document.getElementById('contactProjectTypeError'),
        message: 'Please select a project type.'
    },
    {
        input: document.getElementById('contactDetails'),
        error: document.getElementById('contactDetailsError'),
        message: 'Please add at least 20 characters about your project.'
    }
];

var contactValidationStarted = false;

function validateContactField(field) {
    var value = field.input.value.trim();
    var valid = true;

    if (field.input.name === 'name') {
        valid = value.length >= 2;
    } else if (field.input.name === 'email') {
        valid = value.length > 0 && field.input.checkValidity();
    } else if (field.input.name === 'projectType') {
        valid = value.length > 0;
    } else if (field.input.name === 'projectDetails') {
        valid = value.length >= 20;
    }

    field.input.setAttribute('aria-invalid', valid ? 'false' : 'true');
    field.error.textContent = valid ? '' : field.message;

    return valid;
}

function validateContactForm() {
    var firstInvalidField = null;

    contactFields.forEach(function(field) {
        if (!validateContactField(field) && !firstInvalidField) {
            firstInvalidField = field.input;
        }
    });

    if (firstInvalidField) {
        setContactStatus('Please correct the highlighted fields before sending.', 'error');
        firstInvalidField.focus();
        return false;
    }

    setContactStatus('', '');
    return true;
}

function setContactStatus(message, state) {
    contactFormStatus.textContent = message;
    contactFormStatus.className = 'contact-form-status' + (state ? ' is-' + state : '');
}

var contactSubmissionInFlight = false;

contactForm.addEventListener('input', function(e) {
    if (!contactValidationStarted) {
        return;
    }

    var field = contactFields.find(function(item) {
        return item.input === e.target;
    });

    if (field) {
        validateContactField(field);
        if (contactFields.every(function(item) {
            return item.input.getAttribute('aria-invalid') !== 'true';
        })) {
            setContactStatus('', '');
        }
    }
});

contactForm.addEventListener('change', function(e) {
    if (!contactValidationStarted) {
        return;
    }

    var field = contactFields.find(function(item) {
        return item.input === e.target;
    });

    if (field) {
        validateContactField(field);
        if (contactFields.every(function(item) {
            return item.input.getAttribute('aria-invalid') !== 'true';
        })) {
            setContactStatus('', '');
        }
    }
});

contactForm.addEventListener(
    'submit',
    async function(e) {
        e.preventDefault();

        if (contactSubmissionInFlight) {
            return;
        }

        contactSubmissionInFlight = true;

        contactValidationStarted = true;
        if (!validateContactForm()) {
            contactSubmissionInFlight = false;
            return;
        }

        var formData =
            new FormData(contactForm);

        if (formData.get('website')) {
            setContactStatus('Unable to send this message. Please try again or email me directly.', 'error');
            contactSubmissionInFlight = false;
            return;
        }

        var endpoint =
            contactForm.getAttribute('data-endpoint');

        if (!endpoint) {
            setContactStatus(
                'The message service is unavailable. Please try again later.',
                'error'
            );
            contactSubmissionInFlight = false;
            return;
        }

        contactSubmitButton.disabled = true;
        contactSubmitLabel.textContent = 'Sending...';
        setContactStatus('Sending your message...', 'pending');

        try {
            var response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(Object.fromEntries(formData.entries()))
            });

            var result = await response.json().catch(function() {
                return null;
            });

            if (!response.ok || !result || !result.ok) {
                setContactStatus(
                    (result && result.error) ||
                        (!result
                            ? 'The message service returned an unexpected response (HTTP ' + response.status + '). Please contact the site owner.'
                            : 'Your message could not be sent. Please try again later.'),
                    'error'
                );
                return;
            }

            setContactStatus('Thanks! Your message was sent successfully.', 'success');
            contactForm.reset();
            contactValidationStarted = false;
            contactFields.forEach(function(field) {
                field.input.removeAttribute('aria-invalid');
                field.error.textContent = '';
            });
        } catch (error) {
            setContactStatus('We could not reach the message service. Please try again later.', 'error');
        } finally {
            contactSubmissionInFlight = false;
            contactSubmitButton.disabled = false;
            contactSubmitLabel.textContent = 'Send Message';
        }
    }
);


// =============================================================
// 3D TILT
// =============================================================

var tiltCards =
    document.querySelectorAll(
            '.service, .service-list-card, .studio-service-card, .platform, .hobby, .edu-card, .project-card, .contact-info-card'
    );


if (
    window.innerWidth > 900 &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {

    tiltCards.forEach(
        function(card) {
            var tiltFrame = 0;
            var latestPointerEvent = null;

            card.addEventListener(
                'pointermove',
                function(e) {
                    if (e.pointerType && e.pointerType !== 'mouse') {
                        return;
                    }

                    latestPointerEvent = e;
                    if (tiltFrame) {
                        return;
                    }

                    tiltFrame = window.requestAnimationFrame(function() {
                        tiltFrame = 0;
                        if (!latestPointerEvent) {
                            return;
                        }

                        var rect = card.getBoundingClientRect();
                        if (!rect.width || !rect.height) {
                            return;
                        }

                        var x = latestPointerEvent.clientX - rect.left;
                        var y = latestPointerEvent.clientY - rect.top;
                        var rx = ((y - rect.height / 2) / (rect.height / 2)) * -4;
                        var ry = ((x - rect.width / 2) / (rect.width / 2)) * 4;

                        card.classList.add('has-3d-tilt');
                        card.style.transform =
                            'translateY(-6px) perspective(900px) rotateX(' +
                            rx +
                            'deg) rotateY(' +
                            ry +
                            'deg) scale(1.015)';
                    });

                }
            );


            card.addEventListener(
                'pointerleave',
                function() {
                    latestPointerEvent = null;
                    if (tiltFrame) {
                        window.cancelAnimationFrame(tiltFrame);
                        tiltFrame = 0;
                    }
                    card.style.transform =
                        '';
                    card.classList.remove('has-3d-tilt');
                }
            );

        }
    );

}


// =============================================================
// PARALLAX
// =============================================================

var pElements =
    document.querySelectorAll(
        '.about-card, .edu-card, .service, .skill, .platform, .hobby, .contact-info-card'
    );


var pTimeout;


function handleParallax() {

    pElements.forEach(
        function(el) {

            if (el.classList.contains('has-3d-tilt')) {
                return;
            }

            var rect =
                el.getBoundingClientRect();


            if (
                rect.top <
                    window.innerHeight &&
                rect.bottom >
                    0
            ) {

                var yPos =
                    (
                        rect.top +
                        rect.height / 2 -
                        window.innerHeight / 2
                    ) *
                    0.02;


                if (
                    window.innerWidth > 900 &&
                    !el.classList.contains(
                        'contact-info-card'
                    )
                ) {

                    el.style.transform =
                        'translateY(' +
                        (
                            yPos * 0.3
                        ) +
                        'px)';

                }

            }

        }
    );

}


if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener(
        'scroll',
        function() {

            clearTimeout(
                pTimeout
            );


            pTimeout =
                setTimeout(
                    handleParallax,
                    10
                );

        }
    );
}


var ambientGrid =
    document.querySelector('.grid-bg');

var heroVisual =
    document.querySelector('#home .hero-visual');

var heroImageFrame =
    document.querySelector('#home .hero-image-frame');

if (
    heroVisual &&
    heroImageFrame &&
    window.innerWidth > 900 &&
    window.matchMedia('(hover: hover)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    heroVisual.addEventListener('pointermove', function(e) {
        if (e.pointerType && e.pointerType !== 'mouse') {
            return;
        }

        var rect = heroVisual.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;

        heroImageFrame.style.setProperty('--hero-rotate-x', (-y * 4) + 'deg');
        heroImageFrame.style.setProperty('--hero-rotate-y', (x * 5) + 'deg');
    }, { passive: true });

    heroVisual.addEventListener('pointerleave', function() {
        heroImageFrame.style.setProperty('--hero-rotate-x', '0deg');
        heroImageFrame.style.setProperty('--hero-rotate-y', '0deg');
    }, { passive: true });
}

if (
    ambientGrid &&
    window.matchMedia('(hover: hover)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    var pointerFrame = 0;
    var pointerTargetX = 0;
    var pointerTargetY = 0;

    window.addEventListener('pointermove', function(e) {
        if (e.pointerType && e.pointerType !== 'mouse') {
            return;
        }

        pointerTargetX = ((e.clientX / window.innerWidth) - 0.5) * -9;
        pointerTargetY = ((e.clientY / window.innerHeight) - 0.5) * -7;

        if (pointerFrame) {
            return;
        }

        pointerFrame = window.requestAnimationFrame(function() {
            pointerFrame = 0;
            ambientGrid.style.setProperty('--pointer-x', pointerTargetX + 'px');
            ambientGrid.style.setProperty('--pointer-y', pointerTargetY + 'px');
        });
    }, { passive: true });

    window.addEventListener('pointerleave', function() {
        ambientGrid.style.setProperty('--pointer-x', '0px');
        ambientGrid.style.setProperty('--pointer-y', '0px');
    }, { passive: true });
}


// =============================================================
// CONSOLE
// =============================================================

console.log(
    '%c🚀 Portfolio Loaded — 5 Projects!',
    'color:#42e17b; font-size:14px;'
);

