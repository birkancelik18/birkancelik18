// ============================================
// PORTFOLIO SCRIPT
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initTheme();
    initNavigation();
    initDynamicContent();
    initScrollSpy();
    initRouting();
    setCurrentYear();
});

// ============================================
// COLOR THEME
// ============================================
function initTheme() {
    const root = document.documentElement;
    const button = document.getElementById('themeToggle');
    if (!button) return;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const applyTheme = theme => {
        root.dataset.theme = theme;
        const nextTheme = theme === 'light' ? 'dark' : 'light';
        const action = `Switch to ${nextTheme} theme`;
        button.setAttribute('aria-label', action);
        button.title = action;
        themeColor?.setAttribute('content', theme === 'light' ? '#F8F7F4' : '#0F0E0D');
    };
    applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
    button.addEventListener('click', () => {
        const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        applyTheme(theme);
        try { window.localStorage.setItem('portfolio-theme', theme); } catch (_) {}
    });
    window.addEventListener('storage', event => {
        if (event.key === 'portfolio-theme') applyTheme(event.newValue === 'dark' ? 'dark' : 'light');
    });
}

// ============================================
// NAVIGATION
// ============================================
function motionBehavior() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

function initNavigation() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    const navbar = document.getElementById('navbar');
    if (!toggle || !menu || !navbar) return;
    const mobile = window.matchMedia('(max-width: 768px)');
    let open = false;

    const setOpen = (next, restoreFocus = false) => {
        open = mobile.matches && next;
        menu.classList.toggle('active', open);
        toggle.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        menu.inert = mobile.matches && !open;
        if (menu.inert) menu.setAttribute('aria-hidden', 'true');
        else menu.removeAttribute('aria-hidden');
        document.body.classList.toggle('nav-open', open);
        document.documentElement.classList.toggle('nav-open', open);
        if (restoreFocus) toggle.focus();
    };
    toggle.addEventListener('click', () => setOpen(!open));
    mobile.addEventListener('change', () => setOpen(false));
    setOpen(false);

    document.addEventListener('keydown', event => {
        if (!open) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            setOpen(false, true);
        } else if (event.key === 'Tab') {
            const targets = [...navbar.querySelectorAll('a[href], button')].filter(target => target.getClientRects().length > 0);
            const first = targets[0];
            const last = targets[targets.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault(); last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault(); first.focus();
            }
        }
    });

    document.addEventListener('click', event => {
        const link = event.target.closest('.nav-link, .nav-logo, [data-scroll-target]');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#') || href.includes('/')) return;
        const section = document.getElementById(href.slice(1));
        if (!section) return;
        event.preventDefault();
        setOpen(false);
        navigateToHome(true, section.id);
    });
    window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 30), { passive: true });
}

// ============================================
// HOME SECTION SCROLLING
// ============================================
function scrollToHomeSection(section, behavior = motionBehavior()) {
    section.scrollIntoView({ block: 'start', behavior });
}

// ============================================
// DYNAMIC CONTENT
// ============================================

function initDynamicContent() {
    renderAbout();
    renderDimensions();
    renderProjects();
    initProjectFiltering();
    renderExperience();
    renderContact();
}

function renderAbout() {
    const aboutContent = document.getElementById('aboutContent');
    if (!aboutContent || !aboutData) return;
    aboutContent.innerHTML = `
        <div class="about-text">
            <h1 class="about-name">${aboutData.name}</h1>
            <p class="about-bio">${aboutData.bio}</p>
            <p class="about-interests">${aboutData.interests}</p>
            <div class="about-actions">
                <button type="button" id="emailMe" aria-haspopup="dialog" aria-controls="emailOptions">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
                    Email me
                </button>
                ${contactData.socialLinks.github ? `<a href="${contactData.socialLinks.github}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>` : ''}
            </div>
        </div>
        <figure class="about-image-container">
            <img src="${aboutData.profileImage}" alt="Birkan with Furhat, a social robot" class="about-image" width="512" height="512" fetchpriority="high">
            <figcaption class="portrait-note" aria-hidden="true">
                <svg viewBox="0 0 128 90" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <g stroke-width="2.5" transform="rotate(-8 44 24)">
                        <path d="M17 7 9 30M10 10Q18 7 29 7M10 20l13-3M28 17c-8 22 4 9 9 0-5 15-1 13 4 8M44 17l-2 12q5-14 11-12M55 29l8-24-6 19c13-16 5 5 10 5M80 20c-5-8-15 9-9 9 3 0 7-6 9-11-3 13-1 13 5 7M94 9c-10 26-4 23 3 17M84 18l16-3"/>
                    </g>
                    <path stroke-width="2" d="M57 42c8 27 35 33 65 21m-13-5 14 4-10 11"/>
                </svg>
            </figcaption>
        </figure>
    `;
}

function renderDimensions() {
    const grid = document.getElementById('dimensionsGrid');
    if (!grid || !dimensionsData) return;
    grid.innerHTML = Object.values(dimensionsData).map(dimension => `
        <a href="#dimension/${dimension.id}" class="dimension-card" data-dimension="${dimension.id}" aria-label="Explore ${dimension.subtitle}">
            <div class="dimension-card-content">
                <h3 class="dimension-title">${dimension.subtitle}</h3>
                <p class="dimension-summary">${dimension.summary || dimension.pageContent.highlights[0]}</p>
            </div>
            <span class="dimension-arrow" aria-hidden="true">↗</span>
        </a>
    `).join('');
    grid.querySelectorAll('.dimension-card').forEach(link => {
        link.addEventListener('click', event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigateToDimension(link.dataset.dimension);
        });
    });
}

function renderProjects() {
    const track = document.getElementById('projectsGrid');
    if (!track || !projectsData) return;
    const year = project => Math.max(0, ...(String(project.date).match(/\d{4}/g) || []).map(Number));
    const priority = project => project.featured ?? Number.MAX_SAFE_INTEGER;
    const sortedProjects = [...projectsData].sort((a, b) => priority(a) - priority(b) || year(b) - year(a));
    track.innerHTML = sortedProjects.map(project => {
        const title = project.cardTitle || project.title;
        const summary = project.cardSummary || project.description;
        return `
            <article class="project-card" data-dimensions="${project.dimensions.join(',')}" data-project-id="${project.id}">
                <a href="#project/${project.id}" class="project-card-link" data-project-id="${project.id}" aria-labelledby="project-title-${project.id}">
                    <div class="project-card-media">
                        <img src="${project.thumbnail || project.image}" alt="" class="project-image" width="960" height="600" loading="${project.featured ? 'eager' : 'lazy'}" decoding="async" onerror="this.hidden=true">
                    </div>
                    <div class="project-card-content">
                        <div class="project-card-meta"><span class="project-card-date">${project.date}</span></div>
                        <h3 class="project-title" id="project-title-${project.id}">${title}<span aria-hidden="true">↗</span></h3>
                        <p class="project-description">${summary}</p>
                    </div>
                </a>
            </article>
        `;
    }).join('');
    track.querySelectorAll('.project-card-link').forEach(link => {
        link.addEventListener('click', event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigateToProject(Number(link.dataset.projectId));
        });
    });
}

function renderExperience() {
    const timeline = document.getElementById('timeline');
    if (!timeline || !experienceData) return;
    const sorted = [...experienceData].sort((a, b) => b.sort - a.sort);
    const groups = [
        { id: 'workExperienceHeading', label: 'Work & research', items: sorted.filter(item => item.type !== 'education') },
        { id: 'educationHeading', label: 'Education', items: sorted.filter(item => item.type === 'education') }
    ];
    timeline.innerHTML = `<div class="experience-groups">${groups.map(group => `
        <section class="experience-group" aria-labelledby="${group.id}">
            <h3 class="experience-group-label" id="${group.id}">${group.label}</h3>
            <div class="exp-list">${group.items.map(item => `
                <div class="exp-row">
                    <div class="exp-row-main"><h4 class="exp-row-title">${item.title}</h4><span class="exp-row-org">${item.organization}</span></div>
                    <span class="exp-row-period">${item.period}</span>
                </div>
            `).join('')}</div>
        </section>
    `).join('')}</div>`;
}

function renderContact() {
    const contactContent = document.getElementById('contactContent');
    if (!contactContent || !contactData) return;

    const socialLinksHTML = Object.entries(contactData.socialLinks)
        .filter(([key, value]) => value) // Only show if link exists
        .map(([platform, url]) => {
            const label = platform === 'github' ? 'GitHub' : platform.charAt(0).toUpperCase() + platform.slice(1);
            return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="${label}">
                ${label}
            </a>`;
        }).join('');

    const phoneHTML = contactData.phone ? `<div class="contact-detail"><span class="contact-detail-label">Phone</span><span>${contactData.phone}</span></div>` : '';

    contactContent.innerHTML = `
        <div class="contact-info">
            <div class="contact-details-card">
                <div class="contact-primary">
                    <span class="contact-detail-label">Primary email</span>
                    <button type="button" class="contact-copy-email" data-copy-email="${contactData.email}" aria-label="Copy ${contactData.email}">${contactData.email}</button>
                    <span class="contact-copy-status" role="status" aria-live="polite"></span>
                </div>
                <div class="contact-details-secondary">
                    ${contactData.alternateEmail ? `<div class="contact-detail"><span class="contact-detail-label">University email</span><button type="button" class="contact-copy-email" data-copy-email="${contactData.alternateEmail}" aria-label="Copy ${contactData.alternateEmail}">${contactData.alternateEmail}</button><span class="contact-copy-status" role="status" aria-live="polite"></span></div>` : ''}
                    ${contactData.location ? `<div class="contact-detail"><span class="contact-detail-label">Based in</span><span>${contactData.location}</span></div>` : ''}
                    ${phoneHTML}
                </div>
            </div>
            <p class="contact-copy-hint">Click an email address to copy it.</p>
            <div class="social-links">${socialLinksHTML}</div>
        </div>
        <form class="contact-form" id="contactForm" aria-label="Prepare an email">
            <div class="contact-form-row">
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" name="name" autocomplete="name" placeholder="Your name" required>
                </div>
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" autocomplete="email" placeholder="you@example.com" required>
                </div>
            </div>
            <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" name="message" rows="3" placeholder="Tell me what you have in mind." required></textarea>
            </div>
            <div class="contact-form-footer">
                <button type="submit" class="submit-btn" aria-haspopup="dialog" aria-controls="emailOptions">Compose email <span aria-hidden="true">→</span></button>
                <p class="form-note">Choose an email app to finish sending.</p>
            </div>
        </form>
        <dialog id="emailOptions" class="email-options" aria-labelledby="emailTitle">
            <div class="email-options-header">
                <h2 id="emailTitle">Email Birkan</h2>
                <button type="button" aria-label="Close email options" class="email-close">×</button>
            </div>
            <div class="email-recipient">
                <span>${contactData.email}</span>
                <button type="button" class="contact-copy-email" data-copy-email="${contactData.email}" aria-label="Copy email address">Copy</button>
                <span class="contact-copy-status" role="status"></span>
            </div>
            <a data-mail-app>Open email app <span aria-hidden="true">↗</span></a>
            <a data-gmail target="_blank" rel="noopener noreferrer">Open Gmail <span aria-hidden="true">↗</span></a>
        </dialog>
    `;

    contactContent.querySelectorAll('.contact-copy-email').forEach(copyEmailLink => {
        const copyEmailStatus = copyEmailLink.closest('.contact-primary, .contact-detail, .email-recipient')?.querySelector('.contact-copy-status');
        copyEmailLink.addEventListener('click', async (event) => {
            event.preventDefault();
            const email = copyEmailLink.dataset.copyEmail;
            let copied = false;
            try {
                if (navigator.clipboard?.writeText) {
                    await navigator.clipboard.writeText(email);
                    copied = true;
                }
            } catch (_) {}
            if (!copied) {
                const field = document.createElement('textarea');
                field.value = email;
                field.setAttribute('readonly', '');
                field.style.position = 'fixed';
                field.style.opacity = '0';
                document.body.appendChild(field);
                field.select();
                try { copied = document.execCommand('copy'); } catch (_) {}
                field.remove();
                copyEmailLink.focus({ preventScroll: true });
            }
            if (copyEmailStatus) copyEmailStatus.textContent = copied ? 'Email copied to clipboard.' : 'Copy failed. Select the address to copy it.';
        });
    });

    // Initialize form after it's rendered
    initContactForm();
}

// ============================================
// PROJECT FILTERING
// ============================================
function initProjectFiltering() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('#projectsGrid .project-card');
    const status = document.getElementById('projectFilterStatus');
    function filterProjects(button) {
        buttons.forEach(item => {
            item.classList.toggle('active', item === button);
            item.setAttribute('aria-pressed', String(item === button));
        });
        const filter = button.dataset.filter;
        let count = 0;
        cards.forEach(card => {
            card.hidden = filter !== 'all' && !card.dataset.dimensions.split(',').includes(filter);
            card.classList.toggle('featured', !card.hidden && count < 2);
            if (!card.hidden) count++;
        });
        status.textContent = `${count} ${count === 1 ? 'project' : 'projects'} in ${button.textContent.trim()}.`;
    }
    buttons.forEach(button => button.addEventListener('click', () => filterProjects(button)));
    filterProjects(document.querySelector('.filter-btn.active'));
}

function initScrollSpy() {
    const links = [...document.querySelectorAll('.nav-link')];
    const sections = links.map(link => document.querySelector(link.hash));
    const navbar = document.getElementById('navbar');
    const page = document.getElementById('pageContainer');
    let active;
    const update = () => {
        let current;
        if (!page.classList.contains('hidden')) {
            current = page.querySelector('.dimension-page') ? 'dimensions' : 'projects';
        } else {
            const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            const threshold = navbar.offsetHeight + 48;
            current = bottom ? 'contact' : sections.findLast(section => section.getBoundingClientRect().top <= threshold)?.id;
        }
        if (active === current) return;
        active = current;
        links.forEach((link, i) => {
            const selected = sections[i].id === current;
            link.classList.toggle('active', selected);
            if (selected) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    new ResizeObserver(update).observe(document.body);
    update();
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    if (form.dataset.initialized === 'true') return;
    form.dataset.initialized = 'true';

    const dialog = document.getElementById('emailOptions');
    const mailApp = dialog.querySelector('[data-mail-app]');
    const gmail = dialog.querySelector('[data-gmail]');
    function showOptions(body = '') {
        const recipient = contactData.email;
        const subject = encodeURIComponent('Contact from portfolio');
        const message = encodeURIComponent(body);
        mailApp.href = `mailto:${recipient}` + (body ? `?subject=${subject}&body=${message}` : '');
        gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}`
            + (body ? `&su=${subject}&body=${message}` : '');
        dialog.querySelector('.contact-copy-status').textContent = '';
        dialog.showModal();
    }

    document.getElementById('emailMe').addEventListener('click', () => showOptions());
    dialog.querySelector('.email-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
        mailApp.removeAttribute('href');
        gmail.removeAttribute('href');
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        showOptions(`Name: ${name}\r\nEmail: ${email}\r\n\r\n${message}`);
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function setCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

function estimateReadingTime(text) {
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.round(words / 230));
    return minutes;
}

function getProjectFullText(project) {
    const parts = [
        project.cardSummary || project.description,
        project.details?.overview,
        project.details?.problem,
        project.details?.solution,
        ...(project.details?.methodology || []),
        ...(project.details?.results || [])
    ];
    return parts.filter(Boolean).join(' ');
}

// ============================================
// ROUTING SYSTEM
// ============================================
let homeReturnFocus = null;
let homeReturnY = 0;

function rememberHomePosition() {
    if (!document.getElementById('pageContainer')?.classList.contains('hidden')) return;
    homeReturnY = window.scrollY;
    homeReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    window.history.replaceState({ type: 'home' }, '', window.location.href);
}

function focusDetailPage() {
    const back = document.getElementById('backButton');
    const inArticle = document.querySelector('.subpage-detail-page');
    back.querySelector('span').textContent = inArticle ? 'Back to project' : 'Back to portfolio';
    const heading = document.querySelector('#pageContent h1');
    if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
        document.title = `${heading.textContent} | Birkan Celik`;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
}

function initRouting() {
    document.getElementById('backButton')?.addEventListener('click', () => {
        const state = window.history.state;
        if (state?.type === 'subpage') navigateToProject(state.projectId);
        else navigateToHome();
    });
    window.addEventListener('popstate', event => {
        const state = event.state;
        if (state?.type === 'dimension') navigateToDimension(state.id, false);
        else if (state?.type === 'project') navigateToProject(state.id, false);
        else if (state?.type === 'subpage') navigateToSubpage(state.projectId, state.subpageId, false);
        else navigateToHome(false, state?.sectionId || null);
    });
    handleInitialRoute();
}

function handleInitialRoute() {
    const parts = window.location.hash.slice(1).split('/');
    if (parts[0] === 'dimension' && dimensionsData[parts[1]]) {
        window.history.replaceState({ type: 'dimension', id: parts[1] }, '', window.location.href);
        navigateToDimension(parts[1], false);
    } else if (parts[0] === 'project' && projectsData.some(project => project.id === Number(parts[1]))) {
        const projectId = Number(parts[1]);
        const project = projectsData.find(item => item.id === projectId);
        const subpage = project.details?.subpages?.find(item => item.id === parts[2]);
        if (subpage) {
            window.history.replaceState({ type: 'subpage', projectId, subpageId: subpage.id }, '', window.location.href);
            navigateToSubpage(projectId, subpage.id, false);
        } else {
            window.history.replaceState({ type: 'project', id: projectId }, '', window.location.href);
            navigateToProject(projectId, false);
        }
    } else {
        const section = document.getElementById(parts[0]);
        const sectionId = section?.classList.contains('section') ? section.id : 'about';
        window.history.replaceState({ type: 'home', sectionId }, '', `#${sectionId}`);
        if (sectionId !== 'about') navigateToHome(false, sectionId);
    }
}

function navigateToHome(updateHistory = true, sectionId = null) {
    const page = document.getElementById('pageContainer');
    const wasDetail = page && !page.classList.contains('hidden');
    page?.classList.add('hidden');
    document.querySelectorAll('.section, .footer').forEach(section => { section.style.display = ''; });
    document.title = 'Birkan Celik — Engineering, Research & AI';
    if (updateHistory) {
        const state = { type: 'home', ...(sectionId ? { sectionId } : {}) };
        const hash = sectionId ? `#${sectionId}` : '#projects';
        if (wasDetail) window.history.pushState(state, '', hash);
        else window.history.replaceState(state, '', hash);
    }
    if (sectionId) {
        const section = document.getElementById(sectionId);
        if (!section) return;
        const heading = section.querySelector('h1, h2');
        heading?.setAttribute('tabindex', '-1');
        heading?.focus({ preventScroll: true });
        scrollToHomeSection(section);
    } else if (homeReturnFocus?.isConnected && homeReturnFocus !== document.body) {
        window.scrollTo({ top: homeReturnY, behavior: 'auto' });
        homeReturnFocus.focus({ preventScroll: true });
    } else {
        const projects = document.getElementById('projects');
        const heading = document.getElementById('projectsHeading');
        heading?.setAttribute('tabindex', '-1');
        heading?.focus({ preventScroll: true });
        if (projects) scrollToHomeSection(projects, 'auto');
    }
}

function navigateToDimension(dimensionId, updateHistory = true) {
    const dimension = dimensionsData[dimensionId];
    if (!dimension) return;

    const pageContainer = document.getElementById('pageContainer');
    const pageContent = document.getElementById('pageContent');
    const mainSections = document.querySelectorAll('.section, .footer');

    if (!pageContainer || !pageContent) return;
    if (updateHistory) rememberHomePosition();

    // Hide main sections
    mainSections.forEach(section => {
        section.style.display = 'none';
    });

    // Show page container
    pageContainer.classList.remove('hidden');

    // Get projects for this dimension
    const dimensionProjects = projectsData.filter(p => p.dimensions.includes(dimensionId));

    // Render dimension page - projects listed one after another
    const projectsHTML = dimensionProjects.map(project => {
        const hasDetails = project.details ? 'has-details' : 'no-details';
        return `
        <a href="#project/${project.id}" class="dimension-project-card ${hasDetails}" data-project-id="${project.id}">
            <div class="dimension-project-image">
                <img src="${project.image}" alt="${project.title}" loading="lazy" decoding="async" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%230F0E0D%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23FAFAF9%22 font-family=%22Arial%22 font-size=%2218%22%3EProject Image%3C/text%3E%3C/svg%3E'">
            </div>
            <div class="dimension-project-content">
                <div class="dimension-project-header">
                    <h3 class="dimension-project-title">${project.cardTitle || project.title}</h3>
                    ${project.details ? '<span class="project-details-badge">View project ↗</span>' : ''}
                </div>
                <p class="dimension-project-description">${project.cardSummary || project.description}</p>
                <div class="dimension-project-footer">
                    <div class="dimension-project-tech">
                        ${project.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                    <div class="dimension-project-date">${project.date}</div>
                </div>
            </div>
        </a>
    `;
    }).join('');

    pageContent.innerHTML = `
        <div class="dimension-page">
            <div class="dimension-breadcrumb">
                <a href="#projects" class="breadcrumb-link" data-action="home">Portfolio</a>
                <span class="breadcrumb-separator">/</span>
                <span class="breadcrumb-current">${dimension.title}</span>
            </div>
            <div class="dimension-page-header">
                <div class="dimension-page-title-section">
                    <h1 class="dimension-page-title">${dimension.subtitle}</h1>
                    <p class="dimension-page-subtitle">${dimension.pageContent.overview}</p>
                </div>
            </div>
            <div class="dimension-projects-section-top">
                <h2 class="dimension-projects-title">Selected projects</h2>
                <div class="dimension-projects-list">
                    ${projectsHTML}
                </div>
            </div>
            <div class="dimension-page-content">
                <div class="dimension-research-areas">
                    <h2>Topics</h2>
                    <div class="research-areas-grid">
                        ${dimension.pageContent.researchAreas.map(area => `<span class="research-area-tag">${area}</span>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;

    document.querySelectorAll('.dimension-project-card').forEach(card => {
        card.addEventListener('click', function(event) {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            const projectId = parseInt(this.dataset.projectId);
            const project = projectsData.find(p => p.id === projectId);
            if (project && project.details) {
                navigateToProject(projectId);
            }
        });
    });

    const breadcrumbLink = document.querySelector('.dimension-breadcrumb .breadcrumb-link');
    if (breadcrumbLink) {
        breadcrumbLink.addEventListener('click', function(e) {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            navigateToHome();
        });
    }

    if (updateHistory) {
        window.history.pushState({ type: 'dimension', id: dimensionId }, '', `#dimension/${dimensionId}`);
    }

    focusDetailPage();
}

function navigateToProject(projectId, updateHistory = true) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project || !project.details) {
        // If no details, navigate to dimension instead
        if (project && project.dimensions.length > 0) {
            navigateToDimension(project.dimensions[0]);
        }
        return;
    }

    const pageContainer = document.getElementById('pageContainer');
    const pageContent = document.getElementById('pageContent');
    const mainSections = document.querySelectorAll('.section, .footer');

    if (!pageContainer || !pageContent) return;
    if (updateHistory) rememberHomePosition();

    // Hide main sections
    mainSections.forEach(section => {
        section.style.display = 'none';
    });

    // Show page container
    pageContainer.classList.remove('hidden');

    const subpagesHTML = project.details.subpages && project.details.subpages.length > 0 ? `
        <div class="project-subpages">
            <h2>Explore the project</h2>
            <div class="subpages-grid">
                ${project.details.subpages.map((subpage, index) => `
                    <a href="#project/${project.id}/${subpage.id}" class="subpage-card" data-subpage-id="${subpage.id}">
                        <div class="subpage-card-header">
                            <span class="subpage-card-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
                            <h3>${subpage.title}</h3><span aria-hidden="true">→</span>
                        </div>
                    </a>
                `).join('')}
            </div>
        </div>
    ` : '';

    const linksHTML = Object.values(project.links || {}).some(Boolean) ? `
        <div class="project-detail-links">
            ${project.links.live ? `<a href="${project.links.live}" target="_blank" rel="noopener noreferrer" class="project-detail-link">${project.links.liveLabel || 'Open demo'} ↗</a>` : ''}
            ${project.links.github ? `<a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="project-detail-link">${project.links.github === contactData.socialLinks.github ? 'GitHub profile' : 'Source code'} ↗</a>` : ''}
            ${project.links.pdf ? `<a href="${project.links.pdf}" target="_blank" rel="noopener noreferrer" class="project-detail-link">${project.links.pdfLabel || 'View PDF'}</a>` : ''}
        </div>
    ` : '';

    const galleryHTML = project.details.gallery && project.details.gallery.length > 0 ? `
        <section class="project-gallery">
            <div class="project-gallery-header">
                <h2>Walkthrough</h2>
                <div class="project-gallery-counter" aria-live="polite">
                    <span class="current-index">1</span>
                    <span class="separator">/</span>
                    <span class="total-count">${project.details.gallery.length}</span>
                </div>
            </div>
            <div class="project-feature-slider" data-total="${project.details.gallery.length}">
                <button class="feature-slider-btn prev" data-direction="prev" aria-label="Previous feature">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M15 18l-6-6 6-6"/>
                    </svg>
                </button>
                <div class="project-feature-track">
                    ${project.details.gallery.map((item, index) => `
                        <article class="project-feature-card" data-index="${index}">
                            <div class="feature-card-media">
                                <img src="${item.src}" alt="${item.caption || `${project.title} feature ${index + 1}`}" loading="lazy" decoding="async" onerror="this.style.display='none'">
                            </div>
                            <div class="feature-card-body">
                                ${item.caption ? `<p>${item.caption}</p>` : ''}
                            </div>
                        </article>
                    `).join('')}
                </div>
                <button class="feature-slider-btn next" data-direction="next" aria-label="Next feature">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 6l6 6-6 6"/>
                    </svg>
                </button>
            </div>
            <div class="feature-slider-dots" aria-label="Feature slides"></div>
        </section>
    ` : '';

    const primaryDimension = dimensionsData[project.dimensions[0]];
    const readingMinutes = estimateReadingTime(getProjectFullText(project));

    // Build TOC entries from sections
    const tocSections = [
        { id: 'section-overview', label: 'Overview' },
        { id: 'section-problem', label: 'Problem' },
        { id: 'section-solution', label: 'Solution' },
        { id: 'section-methodology', label: 'Methodology' },
        { id: 'section-results', label: 'Results' }
    ];
    if (project.details.collaborators && project.details.collaborators.length > 0) {
        tocSections.push({ id: 'section-collaborators', label: 'Collaborators' });
    }
    if (project.details.subpages && project.details.subpages.length > 0) {
        tocSections.push({ id: 'section-explore', label: 'Explore' });
    }

    const tocHTML = `
        <nav class="project-toc" id="projectToc" aria-label="Table of contents">
            <div class="toc-label">Contents</div>
            <ul class="toc-list">
                ${tocSections.map(s => `<li><a href="#${s.id}" class="toc-link" data-section="${s.id}">${s.label}</a></li>`).join('')}
            </ul>
        </nav>
    `;

    pageContent.innerHTML = `
        <div class="reading-progress">
            <div class="reading-progress-bar" id="readingProgressBar"></div>
        </div>
        <div class="project-detail-page">
            <div class="project-breadcrumb">
                <a href="#projects" class="breadcrumb-link" data-action="home">Portfolio</a>
                <span class="breadcrumb-separator">/</span>
                <a href="#dimension/${project.dimensions[0]}" class="breadcrumb-link" data-dimension="${project.dimensions[0]}">${primaryDimension?.title || project.dimensions[0]}</a>
                <span class="breadcrumb-separator">/</span>
                <span class="breadcrumb-current">${project.cardTitle || project.title}</span>
            </div>
            
            <div class="project-detail-hero">
                <div class="project-detail-header">
                    <div class="project-detail-title-section">
                        <h1 class="project-detail-title">${project.cardTitle || project.title}</h1>
                        <p class="project-detail-description">${project.cardSummary || project.description}</p>
                        <div class="project-detail-meta">
                            <span class="project-detail-date">${project.date}</span>
                            <span class="project-reading-time">${readingMinutes} min read</span>
                            <div class="project-detail-tech">
                                ${project.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                            </div>
                            ${linksHTML}
                        </div>
                    </div>
                </div>
                <a class="project-detail-image" href="${project.image}" target="_blank" rel="noopener noreferrer" aria-label="View full-size image of ${project.cardTitle || project.title}">
                    <img src="${project.image}" alt="${project.title}" loading="lazy" decoding="async" onerror="this.parentElement.style.display='none'">
                </a>
            </div>
            
            ${galleryHTML}
            <div class="project-detail-content-wrapper">
                ${tocHTML}
                <div class="project-detail-content">
                    <div class="project-detail-section" id="section-overview">
                        <h2>Overview</h2>
                        <p>${project.details.overview}</p>
                        ${project.details.teamPhoto ? `
                            <div class="project-team-photo">
                                <img src="${project.details.teamPhoto}" alt="${project.title} Team" loading="lazy" decoding="async" onerror="this.style.display='none'">
                                <p>${project.details.team || `${project.cardTitle || project.title} team`}</p>
                                ${project.details.advisors ? `<p>Advisors · ${project.details.advisors}</p>` : ''}
                            </div>
                        ` : ''}
                    </div>
                    <div class="project-detail-section" id="section-problem">
                        <h2>The problem</h2>
                        <p>${project.details.problem}</p>
                    </div>
                    <div class="project-detail-section" id="section-solution">
                        <h2>The solution</h2>
                        <p>${project.details.solution}</p>
                    </div>
                    <div class="project-detail-section" id="section-methodology">
                        <h2>Methodology</h2>
                        <div class="methodology-steps">
                            ${project.details.methodology.map((item, idx) => `
                                <div class="methodology-step">
                                    <div class="step-indicator">
                                        <div class="step-number">${String(idx + 1).padStart(2, '0')}</div>
                                        ${idx < project.details.methodology.length - 1 ? '<div class="step-line"></div>' : ''}
                                    </div>
                                    <div class="step-content">
                                        <p>${item}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="project-detail-section" id="section-results">
                        <h2>Results</h2>
                        <div class="results-grid">
                            ${project.details.results.map(item => {
                                const colonIdx = item.indexOf(':');
                                const hasLabel = colonIdx > 0 && colonIdx < 60;
                                const label = hasLabel ? item.substring(0, colonIdx) : null;
                                const text = hasLabel ? item.substring(colonIdx + 1).trim() : item;
                                return `
                                    <div class="result-card">
                                        ${label ? `<div class="result-card-label">${label}</div>` : ''}
                                        <div class="result-card-text">${text}</div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                    ${project.details.collaborators && project.details.collaborators.length > 0 ? `
                    <div class="project-detail-section" id="section-collaborators">
                        <h2>Collaborators</h2>
                        <ul class="collaborators-list">
                            ${project.details.collaborators.map(c => `
                            <li class="collaborator-item">
                                <span class="collaborator-name">${c.name}</span>
                                <span class="collaborator-role">${c.role}</span>
                                ${c.linkedin ? `<a href="${c.linkedin}" target="_blank" rel="noopener noreferrer" class="collaborator-linkedin">LinkedIn</a>` : ''}
                            </li>`).join('')}
                        </ul>
                    </div>` : ''}
                    ${subpagesHTML ? `<div id="section-explore" class="project-detail-section">${subpagesHTML}</div>` : ''}
                </div>
            </div>
        </div>
    `;

    initFeatureSliders();
    
    // Initialize reading progress indicator
    initReadingProgress();

    // Initialize TOC scroll-spy and click handlers
    initTocScrollSpy();

    if (project.details.subpages && project.details.subpages.length > 0) {
        document.querySelectorAll('.subpage-card').forEach(card => {
            card.addEventListener('click', function(event) {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                const subpageId = this.dataset.subpageId;
                navigateToSubpage(projectId, subpageId);
            });
        });
    }

    document.querySelectorAll('.project-breadcrumb .breadcrumb-link').forEach(link => {
        link.addEventListener('click', function(e) {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            const action = this.dataset.action;
            const dimensionId = this.dataset.dimension;
            if (action === 'home') {
                navigateToHome();
            } else if (dimensionId) {
                navigateToDimension(dimensionId);
            }
        });
    });

    if (updateHistory) {
        window.history.pushState({ type: 'project', id: projectId }, '', `#project/${projectId}`);
    }

    focusDetailPage();
}

function navigateToSubpage(projectId, subpageId, updateHistory = true) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project || !project.details) return;

    const subpage = project.details.subpages?.find(sp => sp.id === subpageId);
    if (!subpage) return;

    const pageContainer = document.getElementById('pageContainer');
    const pageContent = document.getElementById('pageContent');
    const mainSections = document.querySelectorAll('.section, .footer');

    if (!pageContainer || !pageContent) return;
    if (updateHistory) rememberHomePosition();

    // Hide main sections
    mainSections.forEach(section => {
        section.style.display = 'none';
    });

    // Show page container
    pageContainer.classList.remove('hidden');

    const dimension = dimensionsData[project.dimensions[0]];
    const primaryDimension = dimension;

    const contentParagraphs = subpage.content.split('\n\n').filter(p => p.trim());
    const leadParagraph = contentParagraphs[0] || '';
    const bodyParagraphs = contentParagraphs.slice(1);

    const featuredImageSrc = subpage.image;
    const featuredImageHTML = featuredImageSrc ? `
        <div class="subpage-featured-image">
            <img src="${featuredImageSrc}" alt="${subpage.title}" loading="lazy" decoding="async" onerror="this.parentElement.style.display='none'">
        </div>
    ` : '';

    const leadHTML = leadParagraph ? `
        <div class="subpage-lead">
            <p>${leadParagraph}</p>
        </div>
    ` : '';

    const externalQuoteHTML = subpage.quote ? `
        <blockquote class="subpage-external-quote">
            <p class="subpage-external-quote-text">${subpage.quote}</p>
            ${subpage.quoteAttribution ? `<cite class="subpage-external-quote-attribution">- ${subpage.quoteAttribution}</cite>` : ''}
        </blockquote>
    ` : '';

    const sectionsHTML = bodyParagraphs.length > 0 ? `
        <div class="subpage-sections">
            ${bodyParagraphs.map((para, idx) => {
                // Add dividers between sections
                const divider = idx > 0 && idx % 3 === 0 ? '<div class="subpage-divider"></div>' : '';
                return `
                    ${divider}
                    <div class="subpage-section">
                        <div class="subpage-text">
                            <p>${para.trim()}</p>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    ` : '';
    
    // Demo videos if available
    const videosHTML = subpage.videos && subpage.videos.length > 0 ? (() => {
        const getYouTubeId = url => {
            const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([A-Za-z0-9_-]{11})/);
            return m ? m[1] : null;
        };
        return `
        <div class="subpage-videos">
            <h3 class="subpage-videos-title">Feature Demo${subpage.videos.length > 1 ? 's' : ''}</h3>
            <div class="subpage-videos-grid">
                ${subpage.videos.map(video => {
                    const videoId = getYouTubeId(video.url);
                    const thumb = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : '';
                    return `
                    <a class="subpage-video-item" href="${video.url}" target="_blank" rel="noopener noreferrer">
                        <div class="subpage-video-label">${video.title}</div>
                        <div class="subpage-video-thumb">
                            ${thumb ? `<img src="${thumb}" alt="${video.title}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='https://img.youtube.com/vi/${videoId}/hqdefault.jpg'">` : ''}
                            <div class="subpage-video-play">
                                <svg viewBox="0 0 68 48" width="68" height="48" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="#f00"/>
                                    <path d="M45 24 27 14v20" fill="#fff"/>
                                </svg>
                            </div>
                            <div class="subpage-video-overlay">Watch on YouTube</div>
                        </div>
                    </a>
                    `;
                }).join('')}
            </div>
        </div>
        `;
    })() : '';

    const articles = project.details.subpages || [];
    const articleIndex = articles.findIndex(item => item.id === subpageId);
    const articleLink = (item, direction) => item ? `
        <a href="#project/${projectId}/${item.id}" class="article-step article-step-${direction}" data-subpage-id="${item.id}">
            <span class="article-step-label">${direction === 'previous' ? '← Previous article' : 'Next article →'}</span>
            <span class="article-step-title">${item.title}</span>
        </a>
    ` : '';
    const articleNavigationHTML = articles.length > 1 ? `
        <nav class="article-pagination" aria-label="Project articles">
            ${articleLink(articles[articleIndex - 1], 'previous')}
            ${articleLink(articles[articleIndex + 1], 'next')}
        </nav>
    ` : '';

    const ctaHTML = `
        <div class="subpage-cta">
            <a href="#project/${projectId}" class="subpage-cta-button" data-project-id="${projectId}"><span aria-hidden="true">←</span> Back to ${project.cardTitle || project.title}</a>
        </div>
    `;
    
    pageContent.innerHTML = `
        <div class="reading-progress">
            <div class="reading-progress-bar" id="readingProgressBar"></div>
        </div>
        <div class="subpage-detail-page">
            <div class="subpage-breadcrumb">
                <a href="#projects" class="breadcrumb-link" data-action="home">Portfolio</a>
                <span class="breadcrumb-separator">/</span>
                <a href="#dimension/${project.dimensions[0]}" class="breadcrumb-link" data-dimension="${project.dimensions[0]}">${primaryDimension?.title || project.dimensions[0]}</a>
                <span class="breadcrumb-separator">/</span>
                <a href="#project/${projectId}" class="breadcrumb-link" data-project-id="${projectId}">${project.cardTitle || project.title}</a>
                <span class="breadcrumb-separator">/</span>
                <span class="breadcrumb-current">${subpage.title}</span>
            </div>
            
            <div class="subpage-hero">
                <div class="subpage-header">
                    <h1 class="subpage-title">${subpage.title}</h1>
                    <div class="subpage-meta-row">
                        <span class="subpage-reading-time">${estimateReadingTime(subpage.content)} min read</span>
                    </div>
                </div>
                ${featuredImageHTML}
            </div>
            
            <div class="subpage-content">
                ${leadHTML}
                ${externalQuoteHTML}
                ${sectionsHTML}
                ${videosHTML}
                ${articleNavigationHTML}
                ${ctaHTML}
            </div>
        </div>
    `;

    setupSubpageBreadcrumbs(projectId);
    pageContent.querySelectorAll('.article-step').forEach(link => {
        link.addEventListener('click', event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigateToSubpage(projectId, link.dataset.subpageId);
        });
    });

    const ctaButton = document.querySelector('.subpage-cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            navigateToProject(projectId);
        });
    }
    
    // Setup reading progress indicator
    initReadingProgress();

    if (updateHistory) {
        window.history.pushState({ type: 'subpage', projectId: projectId, subpageId: subpageId }, '', `#project/${projectId}/${subpageId}`);
    }

    focusDetailPage();
}

// Initialize reading progress indicator
let _readingProgressHandler = null;

function initReadingProgress() {
    const progressBar = document.getElementById('readingProgressBar');
    if (!progressBar) return;

    if (_readingProgressHandler) {
        window.removeEventListener('scroll', _readingProgressHandler);
    }

    _readingProgressHandler = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${Math.min(scrollPercent, 100)}%`;
    };

    window.addEventListener('scroll', _readingProgressHandler);
    _readingProgressHandler();
}

// ============================================
// TOC SCROLL-SPY
// ============================================
let _tocScrollHandler = null;

function initTocScrollSpy() {
    const tocLinks = document.querySelectorAll('.toc-link');
    if (tocLinks.length === 0) return;

    // Smooth-scroll on click
    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            const targetId = this.dataset.section;
            const target = document.getElementById(targetId);
            if (target) {
                const offset = target.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top: offset, behavior: motionBehavior() });
            }
        });
    });

    if (_tocScrollHandler) {
        window.removeEventListener('scroll', _tocScrollHandler);
    }

    _tocScrollHandler = () => {
        const sections = document.querySelectorAll('.project-detail-section[id]');
        let currentId = '';
        sections.forEach(section => {
            const top = section.getBoundingClientRect().top;
            if (top < 160) {
                currentId = section.id;
            }
        });
        tocLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === currentId);
        });
    };

    window.addEventListener('scroll', _tocScrollHandler);
    _tocScrollHandler();
}

function setupSubpageBreadcrumbs(projectId) {
    document.querySelectorAll('.subpage-breadcrumb .breadcrumb-link').forEach(link => {
        link.addEventListener('click', function(e) {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            const action = this.dataset.action;
            const dimensionId = this.dataset.dimension;
            const projectIdAttr = this.dataset.projectId;
            if (action === 'home') {
                navigateToHome();
            } else if (dimensionId) {
                navigateToDimension(dimensionId);
            } else if (projectIdAttr) {
                navigateToProject(parseInt(projectIdAttr));
            }
        });
    });
}

// ============================================
// PROJECT FEATURE SLIDERS
// ============================================
function initFeatureSliders() {
    const sliders = document.querySelectorAll('.project-feature-slider');
    sliders.forEach(slider => {
        const track = slider.querySelector('.project-feature-track');
        const cards = slider.querySelectorAll('.project-feature-card');
        const prevBtn = slider.querySelector('[data-direction="prev"]');
        const nextBtn = slider.querySelector('[data-direction="next"]');
        const dotsContainer = slider.nextElementSibling;
        const headerCounter = slider.previousElementSibling?.querySelector('.project-gallery-counter');
        if (!track || cards.length === 0 || !prevBtn || !nextBtn || !dotsContainer) return;

        let currentIndex = 0;

        const update = () => {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            cards.forEach((card, index) => { card.inert = index !== currentIndex; });
            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex === cards.length - 1;

            const dots = dotsContainer.querySelectorAll('.feature-slider-dot');
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
                if (idx === currentIndex) {
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.removeAttribute('aria-current');
                }
            });

            if (headerCounter) {
                const current = headerCounter.querySelector('.current-index');
                if (current) current.textContent = String(currentIndex + 1);
            }
        };

        // Create dots only once
        if (!dotsContainer.hasChildNodes()) {
            cards.forEach((_, idx) => {
                const dot = document.createElement('button');
                dot.className = 'feature-slider-dot';
                dot.type = 'button';
                dot.setAttribute('aria-label', `Go to feature ${idx + 1}`);
                dot.addEventListener('click', () => {
                    currentIndex = idx;
                    update();
                });
                dotsContainer.appendChild(dot);
            });
        }

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                update();
            }
        });

        nextBtn.addEventListener('click', () => {
            if (currentIndex < cards.length - 1) {
                currentIndex++;
                update();
            }
        });

        // Keyboard support
        slider.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextBtn.click();
            }
        });

        // Initialize
        update();
    });
}
