// ============================================
// Mobile Navigation Toggle
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const body = document.body;

// Create overlay element
let navOverlay = null;
if (window.innerWidth <= 768) {
    navOverlay = document.createElement('div');
    navOverlay.className = 'nav-overlay';
    document.body.appendChild(navOverlay);
}

if (hamburger && navMenu) {
    const toggleMenu = (isOpen) => {
        if (isOpen) {
            navMenu.classList.add('active');
            hamburger.classList.add('active');
            body.style.overflow = 'hidden';
            if (navOverlay) navOverlay.classList.add('active');
        } else {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            body.style.overflow = '';
            if (navOverlay) navOverlay.classList.remove('active');
        }
    };

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !navMenu.classList.contains('active');
        toggleMenu(isOpen);
    });

    // Close menu when clicking on overlay
    if (navOverlay) {
        navOverlay.addEventListener('click', () => {
            toggleMenu(false);
        });
    }

    // Close menu when clicking on a link (but don't prevent tab switching)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                toggleMenu(false);
            }
        });
    });

    // Close menu on window resize if it becomes desktop size
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            toggleMenu(false);
            if (navOverlay && navOverlay.parentNode) {
                navOverlay.parentNode.removeChild(navOverlay);
            }
        } else if (window.innerWidth <= 768 && !navOverlay) {
            navOverlay = document.createElement('div');
            navOverlay.className = 'nav-overlay';
            document.body.appendChild(navOverlay);
            navOverlay.addEventListener('click', () => {
                toggleMenu(false);
            });
        }
    });
}

// ============================================
// Navbar Scroll Effect
// ============================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// ============================================
// Tab Switching Functionality
// ============================================
const initTabs = () => {
    const tabLinks = document.querySelectorAll('.nav-link[data-tab]');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetTab = link.getAttribute('data-tab');
            
            // Remove active class from all links and contents
            tabLinks.forEach(l => l.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked link and corresponding content
            link.classList.add('active');
            const targetContent = document.getElementById(`tab-${targetTab}`);
            if (targetContent) {
                targetContent.classList.add('active');
                // Scroll to top of page
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // Handle buttons with data-tab attribute
    document.querySelectorAll('[data-tab]').forEach(button => {
        if (button.tagName === 'A' || button.tagName === 'BUTTON') {
            button.addEventListener('click', (e) => {
                const targetTab = button.getAttribute('data-tab');
                const targetLink = document.querySelector(`.nav-link[data-tab="${targetTab}"]`);
                if (targetLink) {
                    e.preventDefault();
                    targetLink.click();
                }
            });
        }
    });
};

// ============================================
// Animated Counter for Stats
// ============================================
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
};

// Keep the lab numbers current: count them from the Publications, Projects, and Team tabs
const updateLabStats = () => {
    const counts = {};
    document.querySelectorAll('#tab-publications .publications-list').forEach((list) => {
        let el = list.previousElementSibling;
        while (el && !el.classList.contains('section-header')) el = el.previousElementSibling;
        const label = el ? el.textContent.toLowerCase() : '';
        const n = list.querySelectorAll('.publication-item').length;
        if (label.includes('journal')) counts.journal = (counts.journal || 0) + n;
        else if (label.includes('conference')) counts.conference = (counts.conference || 0) + n;
        else if (label.includes('chapter')) counts.chapter = (counts.chapter || 0) + n;
    });
    if (typeof PROJECTS !== 'undefined') counts.projects = PROJECTS.length;
    let team = 0;
    document.querySelectorAll('#tab-team .team-section').forEach((section) => {
        const title = section.querySelector('.team-section-title');
        if (title && /alumni/i.test(title.textContent)) return;
        team += section.querySelectorAll('.team-card').length;
    });
    if (team) counts.team = team;
    document.querySelectorAll('.stat-number[data-count]').forEach((el) => {
        const value = counts[el.getAttribute('data-count')];
        if (value) el.setAttribute('data-target', value);
    });
};
updateLabStats();

// Intersection Observer for Stats Animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const target = parseInt(statNumber.getAttribute('data-target'));
            
            if (!statNumber.classList.contains('animated')) {
                statNumber.classList.add('animated');
                animateCounter(statNumber, target);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});

// ============================================
// Scroll Animations
// ============================================
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Animate research cards
document.querySelectorAll('.research-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    scrollObserver.observe(card);
});

// Animate team cards
document.querySelectorAll('.team-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    scrollObserver.observe(card);
});

// Preserve native image dimensions for sharper downscaling from full-resolution files
function setTeamImageIntrinsicSize(img) {
    if (img.naturalWidth > 0) {
        img.setAttribute('width', img.naturalWidth);
        img.setAttribute('height', img.naturalHeight);
    }
}

document.querySelectorAll('.team-card .team-image img').forEach(img => {
    setTeamImageIntrinsicSize(img);
    if (!img.complete) {
        img.addEventListener('load', () => setTeamImageIntrinsicSize(img), { once: true });
    }
});

// Animate publication items
document.querySelectorAll('.publication-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    scrollObserver.observe(item);
});

// Animate project cards
document.querySelectorAll('.project-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    scrollObserver.observe(card);
});

// Animate course cards
document.querySelectorAll('.course-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    scrollObserver.observe(card);
});


// ============================================
// Parallax Effect for Hero Section
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const particles = document.querySelector('.particles');
    
    if (hero && particles) {
        const rate = scrolled * 0.5;
        particles.style.transform = `translateY(${rate}px)`;
    }
});


// ============================================
// Group Pictures
// ============================================
// Keep all group-photo paths in one place. Add new JPG/JPEG/PNG/WebP/GIF/AVIF
// files here and they will appear in the Group Gallery.
// For fast loading, the gallery shows a web-sized copy from GroupPictures/web/
// (same file name, .jpg, about 1600 px). If no copy exists, the original is used.
const webPicture = (path) => {
    const name = path.split('/').pop().replace(/\.[^.]+$/, '');
    return `GroupPictures/web/${name}.jpg`;
};

const GROUP_PICTURES = [
    'GroupPictures/20241017_091501.jpg',
    'GroupPictures/20241017_092226.jpg',
    'GroupPictures/20241017_092245.jpg',
    'GroupPictures/20241017_095331.jpg',
    'GroupPictures/20241017_095346(0).jpg',
    'GroupPictures/20241017_095353.jpg',
    'GroupPictures/IMG_0979.JPEG',
    'GroupPictures/IMG_0992.JPEG',
    'GroupPictures/IMG_0999.JPEG',
    'GroupPictures/IMG_1005.JPEG',
    'GroupPictures/IMG_1006.JPEG',
    'GroupPictures/IMG_1016.JPG',
    'GroupPictures/IMG_1026.JPG',
    'GroupPictures/IMG_1062.JPEG',
    'GroupPictures/IMG_5565.JPG',
    'GroupPictures/IMG_5596.JPG',
    'GroupPictures/IMG_5598.JPG',
    'GroupPictures/IMG_5606.JPG',
    'GroupPictures/20251103_122339.jpg',
    'GroupPictures/Photo Dec 16 2025, 12 55 25 PM.jpg',
    'GroupPictures/Photo Dec 16 2025, 8 52 00 AM.jpg',
    'GroupPictures/Photo Dec 17 2025, 8 21 08 AM.jpg',
    'GroupPictures/Photo Dec 17 2025, 8 22 37 AM.jpg',
    'GroupPictures/Photo Dec 17 2025, 8 24 44 AM.jpg',
    'GroupPictures/Photo Dec 18 2025, 12 36 07 PM.jpg',
];

// ============================================
// Mosaic Background
// ============================================
const initMosaicBackground = () => {
    const mosaicContainer = document.getElementById('mosaicBackground');
    if (!mosaicContainer) return;

    // Reuse the centralized group-picture list
    const images = [...GROUP_PICTURES];

    // Shuffle array for randomness
    const shuffledImages = images.sort(() => Math.random() - 0.5);

    // Create mosaic items
    shuffledImages.forEach((imageSrc, index) => {
        const mosaicItem = document.createElement('div');
        mosaicItem.className = 'mosaic-item';
        
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = 'Lab Group Photo';
        img.loading = 'lazy';
        
        mosaicItem.appendChild(img);
        mosaicContainer.appendChild(mosaicItem);
    });
};

// ============================================
// Group Gallery
// ============================================
const initGroupGallery = () => {
    const galleryGrid = document.getElementById('groupGalleryGrid');
    if (!galleryGrid) return;

    GROUP_PICTURES.forEach((imageSrc, index) => {
        const item = document.createElement('button');
        item.className = 'group-gallery-item';
        item.type = 'button';
        item.setAttribute('aria-label', `Open group photo ${index + 1}`);

        const img = document.createElement('img');
        img.src = webPicture(imageSrc);
        img.alt = `GeoAI Lab group photo ${index + 1}`;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('error', () => {
            if (img.src.indexOf('/web/') !== -1) img.src = imageSrc;
        }, { once: true });

        item.appendChild(img);
        item.addEventListener('click', () => openGalleryLightbox(img.currentSrc || img.src, img.alt));
        galleryGrid.appendChild(item);
    });
};

const openGalleryLightbox = (imageSrc, altText) => {
    const lightbox = document.createElement('div');
    lightbox.className = 'gallery-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Group photo viewer');

    const img = document.createElement('img');
    img.src = imageSrc;
    img.alt = altText;

    const closeButton = document.createElement('button');
    closeButton.className = 'gallery-lightbox-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Close photo');
    closeButton.innerHTML = '&times;';

    const close = () => {
        document.removeEventListener('keydown', handleKeydown);
        lightbox.remove();
        document.body.style.overflow = '';
    };
    const handleKeydown = (event) => {
        if (event.key === 'Escape') close();
    };

    closeButton.addEventListener('click', close);
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) close();
    });
    document.addEventListener('keydown', handleKeydown);

    lightbox.appendChild(closeButton);
    lightbox.appendChild(img);
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    closeButton.focus();
};

// ============================================
// Show More News
// ============================================
const initShowMoreNews = () => {
    const showMoreNewsBtn = document.getElementById('showMoreNews');
    if (showMoreNewsBtn) {
        showMoreNewsBtn.addEventListener('click', () => {
            const hiddenNews = document.querySelectorAll('.news-item-hidden');
            hiddenNews.forEach(item => {
                item.style.display = 'block';
                item.classList.remove('news-item-hidden');
            });
            showMoreNewsBtn.style.display = 'none';
        });
    }
};

// ============================================
// Show More Publications
// ============================================
const initShowMorePublications = () => {
    const showMorePublicationsBtn = document.getElementById('showMorePublications');
    if (showMorePublicationsBtn) {
        showMorePublicationsBtn.addEventListener('click', () => {
            const hiddenPubs = document.querySelectorAll('.publication-item-hidden');
            hiddenPubs.forEach(item => {
                item.style.display = 'grid';
                item.classList.remove('publication-item-hidden');
            });
            showMorePublicationsBtn.style.display = 'none';
        });
    }
};

// ============================================
// Research Themes & Projects (data in projects.js)
// ============================================
const LINK_ICONS = { app: '🗺️', code: '💻', data: '🗂️', post: '📣', doc: '📄' };

// Display settings for the Projects tab
const SHOW_PROJECT_TEAM = false; // true = show the "Team:" line in each project panel
const ONGOING_PREVIEW_COUNT = 4; // ongoing cards shown before the "…" card
let showAllOngoing = false;
const projectFilter = { theme: null, method: null };
let visibleProjects = [];

const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const themeById = (id) => (typeof THEMES !== 'undefined' ? THEMES.find((t) => t.id === id) : null);

const animateIn = (el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${index * 0.08}s, transform 0.6s ease ${index * 0.08}s`;
    scrollObserver.observe(el);
};

const goToTab = (tab) => {
    const link = document.querySelector(`.nav-link[data-tab="${tab}"]`);
    if (link) link.click();
};

const setHash = (hash) => {
    const url = window.location.pathname + window.location.search + (hash ? `#${hash}` : '');
    history.replaceState(null, '', url);
};

const renderThemes = () => {
    const grid = document.getElementById('themeGrid');
    if (!grid) return;
    THEMES.forEach((theme, index) => {
        const count = PROJECTS.filter((p) => p.theme === theme.id).length;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'research-card theme-card';
        card.innerHTML = `
            <div class="card-icon" aria-hidden="true">${theme.icon}</div>
            <h3>${escapeHtml(theme.name)}</h3>
            <p>${escapeHtml(theme.text)}</p>
            <span class="theme-card-link">${count} project${count === 1 ? '' : 's'} <span aria-hidden="true">→</span></span>
            <div class="card-hover-effect"></div>`;
        card.addEventListener('click', () => {
            projectFilter.theme = theme.id;
            projectFilter.method = null;
            renderProjects();
            goToTab('projects');
        });
        grid.appendChild(card);
        animateIn(card, index);
    });

    const chips = document.getElementById('methodChips');
    if (!chips) return;
    METHODS.forEach((method) => {
        if (!PROJECTS.some((p) => p.methods.includes(method))) return;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'method-chip';
        chip.textContent = method;
        chip.addEventListener('click', () => {
            projectFilter.theme = null;
            projectFilter.method = method;
            renderProjects();
            goToTab('projects');
        });
        chips.appendChild(chip);
    });
};

const renderFilters = () => {
    const bar = document.getElementById('projectFilters');
    if (!bar) return;
    bar.innerHTML = '';
    const addChip = (label, active, onClick, extraClass = '') => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `filter-chip ${extraClass}${active ? ' active' : ''}`;
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
        chip.innerHTML = label;
        chip.addEventListener('click', onClick);
        bar.appendChild(chip);
    };
    addChip('All', !projectFilter.theme && !projectFilter.method, () => {
        projectFilter.theme = null;
        projectFilter.method = null;
        renderProjects();
    });
    THEMES.forEach((theme) => {
        addChip(`${theme.icon} ${escapeHtml(theme.name)}`, projectFilter.theme === theme.id, () => {
            projectFilter.theme = projectFilter.theme === theme.id ? null : theme.id;
            projectFilter.method = null;
            renderProjects();
        });
    });
    if (projectFilter.method) {
        addChip(
            `${escapeHtml(projectFilter.method)} <span aria-hidden="true">×</span>`,
            true,
            () => {
                projectFilter.method = null;
                renderProjects();
            },
            'filter-chip-method'
        );
    }
};

const buildProjectCard = (project, index) => {
    const theme = themeById(project.theme);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `proj-card proj-card-${project.status}`;
    card.setAttribute('aria-label', `Open project: ${project.title}`);

    let media = '';
    if (project.status === 'published' && project.figures && project.figures.length) {
        media = `<div class="proj-card-media"><img src="${project.figures[0].src}" alt="" loading="lazy" decoding="async" /></div>`;
    }

    let resources = '';
    if (project.status === 'published') {
        const items = [];
        if (project.publications && project.publications.length) items.push('📄 Paper');
        const types = new Set((project.links || []).map((l) => l.type));
        if (types.has('app')) items.push('🗺️ Web Map');
        if (types.has('code')) items.push('💻 Code');
        if (types.has('data')) items.push('🗂️ Data');
        resources = `<div class="proj-card-resources">${items.map((i) => `<span>${i}</span>`).join('')}</div>`;
    }

    card.innerHTML = `
        ${media}
        <div class="proj-card-body">
            <div class="proj-card-tags">
                ${theme ? `<span class="proj-theme-tag">${theme.icon} ${escapeHtml(theme.name)}</span>` : ''}
                ${project.status === 'ongoing' ? '<span class="proj-status-tag">Ongoing</span>' : ''}
            </div>
            <h3 class="proj-card-title">${escapeHtml(project.title)}</h3>
            <p class="proj-card-summary">${escapeHtml(project.summary)}</p>
            ${resources}
            <span class="proj-card-more">${project.status === 'ongoing' ? 'Read more' : 'View project'} <span aria-hidden="true">→</span></span>
        </div>`;
    card.addEventListener('click', () => openProject(project.id));
    animateIn(card, index);
    return card;
};

// "…" card: reveals the remaining ongoing projects (or collapses them again)
const buildMoreCard = (hiddenCount, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'proj-card proj-card-more-toggle';
    const expanding = hiddenCount > 0;
    card.setAttribute('aria-expanded', expanding ? 'false' : 'true');
    card.innerHTML = expanding
        ? `<span class="proj-more-dots" aria-hidden="true">…</span>
           <span class="proj-more-label">${hiddenCount} more ongoing project${hiddenCount === 1 ? '' : 's'}</span>
           <span class="proj-card-more">Show all <span aria-hidden="true">↓</span></span>`
        : `<span class="proj-more-dots" aria-hidden="true">−</span>
           <span class="proj-more-label">Showing all ongoing projects</span>
           <span class="proj-card-more">Show fewer <span aria-hidden="true">↑</span></span>`;
    card.addEventListener('click', () => {
        showAllOngoing = expanding;
        renderProjects();
        const grid = document.getElementById('ongoingGrid');
        const target = expanding ? grid.children[ONGOING_PREVIEW_COUNT] : document.getElementById('ongoingGroup');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: expanding ? 'nearest' : 'start' });
    });
    animateIn(card, index);
    return card;
};

const renderProjects = () => {
    if (typeof PROJECTS === 'undefined') return;
    renderFilters();
    const matches = PROJECTS.filter(
        (p) =>
            (!projectFilter.theme || p.theme === projectFilter.theme) &&
            (!projectFilter.method || p.methods.includes(projectFilter.method))
    );
    const published = matches.filter((p) => p.status === 'published');
    const ongoing = matches.filter((p) => p.status === 'ongoing');
    visibleProjects = [...published, ...ongoing];

    [
        ['publishedGroup', 'publishedGrid', published],
        ['ongoingGroup', 'ongoingGrid', ongoing],
    ].forEach(([groupId, gridId, list]) => {
        const group = document.getElementById(groupId);
        const grid = document.getElementById(gridId);
        if (!group || !grid) return;
        grid.innerHTML = '';
        const isOngoing = gridId === 'ongoingGrid';
        const collapse = isOngoing && !showAllOngoing && list.length > ONGOING_PREVIEW_COUNT;
        const shown = collapse ? list.slice(0, ONGOING_PREVIEW_COUNT) : list;
        shown.forEach((project, index) => grid.appendChild(buildProjectCard(project, index)));
        if (isOngoing && list.length > ONGOING_PREVIEW_COUNT) {
            grid.appendChild(buildMoreCard(collapse ? list.length - ONGOING_PREVIEW_COUNT : 0, shown.length));
        }
        group.hidden = list.length === 0;
    });
    // Interactive web maps (links open in a new tab)
    let toolCount = 0;
    const toolGroup = document.getElementById('webToolsGroup');
    const toolGrid = document.getElementById('webToolsGrid');
    if (toolGroup && toolGrid && typeof WEB_TOOLS !== 'undefined') {
        toolGrid.innerHTML = '';
        const tools = WEB_TOOLS.filter(
            (t) =>
                (!projectFilter.theme || t.theme === projectFilter.theme) &&
                (!projectFilter.method ||
                    PROJECTS.some((p) => p.id === t.project && p.methods.includes(projectFilter.method)))
        );
        tools.forEach((tool, index) => {
            const theme = themeById(tool.theme);
            const card = document.createElement('a');
            card.className = `tool-card tool-theme-${tool.theme}`;
            card.href = tool.url;
            card.target = '_blank';
            card.rel = 'noopener';
            card.setAttribute('aria-label', `${tool.title} (opens in a new tab)`);
            const header = tool.image
                ? `<div class="tool-card-head tool-card-head-image"><img src="${tool.image}" alt="" loading="lazy" /></div>`
                : `<div class="tool-card-head"><span class="tool-card-icon" aria-hidden="true">${tool.icon}</span></div>`;
            card.innerHTML = `
                ${header}
                <span class="tool-live"><span class="tool-live-dot"></span>Live web map</span>
                <div class="tool-card-body">
                    ${theme ? `<span class="proj-theme-tag">${theme.icon} ${escapeHtml(theme.name)}</span>` : ''}
                    <h4>${escapeHtml(tool.title)}</h4>
                    <p>${escapeHtml(tool.text)}</p>
                    <span class="tool-card-open">Open web map <span aria-hidden="true">↗</span></span>
                </div>`;
            animateIn(card, index);
            toolGrid.appendChild(card);
        });
        toolCount = tools.length;
        toolGroup.hidden = toolCount === 0;
    }

    const empty = document.getElementById('projectEmpty');
    if (empty) empty.hidden = matches.length + toolCount > 0;
};

// ---------- Project detail panel ----------
let projectModal = null;
let lastFocused = null;
let currentFigure = 0;

const ensureProjectModal = () => {
    if (projectModal) return projectModal;
    projectModal = document.createElement('div');
    projectModal.className = 'proj-modal';
    projectModal.setAttribute('role', 'dialog');
    projectModal.setAttribute('aria-modal', 'true');
    projectModal.setAttribute('aria-labelledby', 'projModalTitle');
    projectModal.hidden = true;
    projectModal.innerHTML = '<div class="proj-modal-panel" tabindex="-1"></div>';
    projectModal.addEventListener('click', (event) => {
        if (event.target === projectModal) closeProject();
    });
    document.addEventListener('keydown', (event) => {
        if (projectModal.hidden) return;
        if (event.key === 'Escape') closeProject();
        if (event.key === 'ArrowRight' && event.target.tagName !== 'INPUT') showFigure(currentFigure + 1);
        if (event.key === 'ArrowLeft' && event.target.tagName !== 'INPUT') showFigure(currentFigure - 1);
    });
    document.body.appendChild(projectModal);
    return projectModal;
};

const showFigure = (index) => {
    if (!projectModal) return;
    const figures = projectModal.querySelectorAll('.proj-figure');
    if (figures.length < 2) return;
    currentFigure = (index + figures.length) % figures.length;
    figures.forEach((f, i) => f.classList.toggle('active', i === currentFigure));
    projectModal.querySelectorAll('.proj-thumb').forEach((t, i) => {
        t.classList.toggle('active', i === currentFigure);
        t.setAttribute('aria-current', i === currentFigure ? 'true' : 'false');
    });
};

const renderDescription = (parts) =>
    parts
        .map((part) =>
            Array.isArray(part)
                ? `<ul>${part.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
                : `<p>${escapeHtml(part)}</p>`
        )
        .join('');

const openProject = (id) => {
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;
    const modal = ensureProjectModal();
    const panel = modal.querySelector('.proj-modal-panel');
    const theme = themeById(project.theme);
    const isPublished = project.status === 'published';
    const figures = isPublished ? project.figures || [] : [];
    currentFigure = 0;

    let figureHtml = '';
    if (figures.length) {
        figureHtml = `
            <div class="proj-figures">
                ${figures
                    .map(
                        (f, i) => `
                    <figure class="proj-figure${i === 0 ? ' active' : ''}">
                        <a href="${f.src}" target="_blank" rel="noopener" title="Open full-size image">
                            <img src="${f.src}" alt="${escapeHtml(f.caption)}" />
                        </a>
                        <figcaption>${escapeHtml(f.caption)}</figcaption>
                    </figure>`
                    )
                    .join('')}
                ${
                    figures.length > 1
                        ? `<button type="button" class="proj-fig-nav prev" aria-label="Previous figure">‹</button>
                           <button type="button" class="proj-fig-nav next" aria-label="Next figure">›</button>`
                        : ''
                }
            </div>
            ${
                figures.length > 1
                    ? `<div class="proj-thumbs">${figures
                          .map(
                              (f, i) =>
                                  `<button type="button" class="proj-thumb${i === 0 ? ' active' : ''}" aria-label="Show figure ${i + 1}"><img src="${f.src}" alt="" loading="lazy" /></button>`
                          )
                          .join('')}</div>`
                    : ''
            }`;
    }

    const pubs = isPublished && project.publications && project.publications.length
        ? `<h3 class="proj-section-title">Publications</h3>
           <ul class="proj-pubs">${project.publications
               .map(
                   (p) => `<li><a href="${p.url}" target="_blank" rel="noopener">${escapeHtml(p.label)}</a>
                           <span class="proj-pub-venue">${escapeHtml(p.venue)}</span></li>`
               )
               .join('')}</ul>`
        : '';

    const links = isPublished && project.links && project.links.length
        ? `<h3 class="proj-section-title">Explore</h3>
           <div class="proj-links">${project.links
               .map(
                   (l) => `<a class="proj-link-btn" href="${l.url}" target="_blank" rel="noopener">
                           <span aria-hidden="true">${LINK_ICONS[l.type] || '🔗'}</span> ${escapeHtml(l.label)}</a>`
               )
               .join('')}</div>`
        : '';

    const position = visibleProjects.findIndex((p) => p.id === id);
    const list = position === -1 ? PROJECTS : visibleProjects;
    const at = list.findIndex((p) => p.id === id);
    const prev = list.length > 1 ? list[(at - 1 + list.length) % list.length] : null;
    const next = list.length > 1 ? list[(at + 1) % list.length] : null;

    panel.innerHTML = `
        <button type="button" class="proj-modal-close" aria-label="Close project">&times;</button>
        ${figureHtml}
        <div class="proj-modal-body">
            <div class="proj-card-tags">
                ${theme ? `<span class="proj-theme-tag">${theme.icon} ${escapeHtml(theme.name)}</span>` : ''}
                ${project.methods.map((m) => `<span class="proj-method-tag">${escapeHtml(m)}</span>`).join('')}
                ${(project.tags || []).map((t) => `<span class="proj-method-tag">${escapeHtml(t)}</span>`).join('')}
                ${!isPublished ? '<span class="proj-status-tag">Ongoing</span>' : ''}
            </div>
            <h2 class="proj-modal-title" id="projModalTitle">${escapeHtml(project.title)}</h2>
            ${
                SHOW_PROJECT_TEAM // hidden for now; set SHOW_PROJECT_TEAM = true to show team members again
                    ? `<p class="proj-team"><strong>Team:</strong> ${project.team.map(escapeHtml).join(', ')}</p>`
                    : ''
            }
            <div class="proj-description">${renderDescription(project.description)}</div>
            ${pubs}
            ${links}
            ${
                prev && next
                    ? `<div class="proj-pager">
                        <button type="button" class="proj-pager-btn" data-go="${prev.id}"><span aria-hidden="true">←</span> ${escapeHtml(prev.title)}</button>
                        <button type="button" class="proj-pager-btn next" data-go="${next.id}">${escapeHtml(next.title)} <span aria-hidden="true">→</span></button>
                       </div>`
                    : ''
            }
        </div>`;

    panel.querySelector('.proj-modal-close').addEventListener('click', closeProject);
    panel.querySelectorAll('.proj-thumb').forEach((thumb, i) => thumb.addEventListener('click', () => showFigure(i)));
    const prevBtn = panel.querySelector('.proj-fig-nav.prev');
    const nextBtn = panel.querySelector('.proj-fig-nav.next');
    if (prevBtn) prevBtn.addEventListener('click', () => showFigure(currentFigure - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showFigure(currentFigure + 1));
    panel.querySelectorAll('.proj-pager-btn').forEach((btn) =>
        btn.addEventListener('click', () => openProject(btn.getAttribute('data-go')))
    );

    if (modal.hidden) lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    panel.scrollTop = 0;
    panel.focus();
    setHash(`projects/${project.id}`);
};

const closeProject = () => {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    setHash('projects');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
};

// Shareable links: #projects opens the tab, #projects/<id> opens a project
const routeFromHash = () => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash.startsWith('projects')) return;
    goToTab('projects');
    const id = hash.split('/')[1];
    if (id) openProject(decodeURIComponent(id));
};

const initProjects = () => {
    if (typeof PROJECTS === 'undefined' || typeof THEMES === 'undefined') return;
    renderThemes();
    renderProjects();
    document.querySelectorAll('.nav-link[data-tab]').forEach((link) => {
        link.addEventListener('click', () => {
            if (projectModal && !projectModal.hidden) {
                projectModal.hidden = true;
                document.body.style.overflow = '';
            }
            setHash(link.getAttribute('data-tab') === 'projects' ? 'projects' : '');
        });
    });
    window.addEventListener('hashchange', routeFromHash);
    routeFromHash();
};

// ============================================
// Home Slider (5 slides)
// ============================================
const SLIDE_DURATION = 8000; // ms each slide stays up when playing

const buildSlideContent = () => {
    if (typeof THEMES === 'undefined' || typeof PROJECTS === 'undefined') return;

    // Slide 4: research themes
    const themeGrid = document.getElementById('slideThemes');
    if (themeGrid) {
        THEMES.forEach((theme) => {
            const count = PROJECTS.filter((p) => p.theme === theme.id).length;
            const tile = document.createElement('button');
            tile.type = 'button';
            tile.className = 'slide-theme';
            tile.innerHTML = `
                <span class="slide-theme-icon" aria-hidden="true">${theme.icon}</span>
                <h3>${escapeHtml(theme.name)}</h3>
                <p>${escapeHtml(theme.text)}</p>
                <span class="slide-theme-count">${count} project${count === 1 ? '' : 's'} →</span>`;
            tile.addEventListener('click', () => {
                projectFilter.theme = theme.id;
                projectFilter.method = null;
                renderProjects();
                goToTab('projects');
            });
            themeGrid.appendChild(tile);
        });
    }

    // Slide 5: featured (published) projects
    const projectGrid = document.getElementById('slideProjects');
    if (projectGrid) {
        PROJECTS.filter((p) => p.status === 'published' && p.figures && p.figures.length).forEach((project) => {
            const theme = themeById(project.theme);
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'slide-project';
            card.setAttribute('aria-label', `Open project: ${project.title}`);
            card.innerHTML = `
                <div class="slide-project-media"><img src="${project.figures[0].src}" alt="" loading="lazy" decoding="async" /></div>
                <div class="slide-project-body">
                    ${theme ? `<span class="proj-theme-tag">${theme.icon} ${escapeHtml(theme.name)}</span>` : ''}
                    <h3>${escapeHtml(project.title)}</h3>
                    <span class="slide-project-more">View project →</span>
                </div>`;
            card.addEventListener('click', () => {
                projectFilter.theme = null;
                projectFilter.method = null;
                renderProjects();
                goToTab('projects');
                openProject(project.id);
            });
            projectGrid.appendChild(card);
        });
    }
};

const initHomeSlider = () => {
    const slider = document.getElementById('homeSlider');
    if (!slider) return;
    buildSlideContent();

    const slides = Array.from(slider.querySelectorAll('.slide'));
    const dotsWrap = document.getElementById('slideDots');
    const pauseBtn = document.getElementById('slidePause');
    const progress = document.getElementById('slideProgress');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let current = 0;
    let timer = null;
    let userPaused = reduceMotion; // no autoplay for reduced-motion visitors
    let hoverPaused = false;

    slider.style.setProperty('--slide-duration', `${SLIDE_DURATION}ms`);

    const dots = slides.map((slide, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', slide.getAttribute('aria-label') || `Slide ${i + 1}`);
        dot.addEventListener('click', () => goTo(i, true));
        dotsWrap.appendChild(dot);
        return dot;
    });

    const homeVisible = () => {
        const home = document.getElementById('tab-home');
        return home && home.classList.contains('active') && !document.hidden;
    };

    const restartProgress = () => {
        progress.classList.remove('running');
        void progress.offsetWidth; // restart the CSS animation
        if (!userPaused) progress.classList.add('running');
    };

    const schedule = () => {
        clearTimeout(timer);
        if (userPaused) return;
        timer = setTimeout(function tick() {
            if (hoverPaused || !homeVisible()) {
                timer = setTimeout(tick, 1000);
                return;
            }
            goTo(current + 1);
        }, SLIDE_DURATION);
    };

    function goTo(index, fromUser = false) {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            const active = i === current;
            slide.classList.toggle('is-active', active);
            slide.setAttribute('aria-hidden', active ? 'false' : 'true');
            if (active) slide.removeAttribute('inert');
            else slide.setAttribute('inert', '');
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === current);
            dot.setAttribute('aria-selected', i === current ? 'true' : 'false');
        });
        if (fromUser) hoverPaused = false;
        restartProgress();
        schedule();
    }

    const setPaused = (paused) => {
        userPaused = paused;
        slider.classList.toggle('is-paused', paused);
        pauseBtn.textContent = paused ? '▶' : '❚❚';
        pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
        restartProgress();
        schedule();
    };

    document.getElementById('slidePrev').addEventListener('click', () => goTo(current - 1, true));
    document.getElementById('slideNext').addEventListener('click', () => goTo(current + 1, true));
    pauseBtn.addEventListener('click', () => setPaused(!userPaused));

    // Keep playing when the mouse hovers. Pause only while a keyboard user
    // is tabbing through the slider (or when the pause button is pressed).
    slider.addEventListener('focusin', (e) => {
        if (!e.target.matches(':focus-visible')) return;
        hoverPaused = true;
        slider.classList.add('is-paused');
    });
    slider.addEventListener('focusout', (e) => {
        if (!slider.contains(e.relatedTarget)) {
            hoverPaused = false;
            if (!userPaused) slider.classList.remove('is-paused');
        }
    });

    // Keyboard arrows when focus is in the slider
    slider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') goTo(current + 1, true);
        if (e.key === 'ArrowLeft') goTo(current - 1, true);
    });

    // Swipe on touch screens
    let startX = null;
    let startY = null;
    slider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });
    slider.addEventListener('touchend', (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) goTo(current + (dx < 0 ? 1 : -1), true);
        startX = null;
    });

    if (userPaused) setPaused(true);
    goTo(0);
};

// ============================================
// Initialize on page load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize tabs
    initTabs();
    
    // Initialize mosaic background
    initMosaicBackground();

    // Initialize group gallery
    initGroupGallery();
    
    // Initialize show more buttons
    initShowMoreNews();
    initShowMorePublications();

    // Initialize research themes and projects
    initProjects();

    // Initialize the home slider (uses the project data above)
    initHomeSlider();
    
    // Add fade-in animation to page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

