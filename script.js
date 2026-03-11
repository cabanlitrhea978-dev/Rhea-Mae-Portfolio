// ============ DATA ============
const techSkills = [
  { name: 'Figma', level: 95 },
  { name: 'Adobe XD', level: 88 },
  { name: 'Sketch', level: 82 },
  { name: 'Photoshop', level: 75 },
  { name: 'Illustrator', level: 70 },
  { name: 'HTML/CSS', level: 85 }
];

const softSkills = [
  'Communication',
  'Problem Solving',
  'Team Collaboration',
  'Time Management',
  'Critical Thinking',
  'Creativity',
  'Adaptability',
  'Attention to Detail'
];

const education = [
  { level: 'College', title: "Bachelor's Degree", field: 'Information Technology', year: '2019 - 2023' },
  { level: 'Senior High', title: 'TVL - ICT', field: 'Technical Vocational Track', year: '2017 - 2019' },
  { level: 'High School', title: 'Secondary Education', field: 'Completed with Honors', year: '2013 - 2017' },
  { level: 'Elementary', title: 'Primary Education', field: 'Completed with Honors', year: '2005 - 2013' }
];

const projects = [
  { title: 'E-Commerce Redesign', category: 'UI/UX Design', desc: 'Complete platform overhaul' },
  { title: 'Banking App', category: 'Mobile Design', desc: 'Modern financial interface' },
  { title: 'Health Dashboard', category: 'Dashboard', desc: 'Patient monitoring system' },
  { title: 'Travel Platform', category: 'Web Design', desc: 'Booking platform redesign' },
  { title: 'Fitness App', category: 'Mobile Design', desc: 'Health tracking application' },
  { title: 'Portfolio Site', category: 'Development', desc: 'Personal showcase website' }
];

const certificates = [
  'UI/UX Design Fundamentals',
  'Google UX Design Certificate',
  'Adobe Certified Professional',
  'Human-Computer Interaction'
];

const willingItems = [
  { num: '01', title: 'Willing to Learn', desc: 'Eager for new knowledge' },
  { num: '02', title: 'Willing to Adapt', desc: 'Flexible with technologies' },
  { num: '03', title: 'ChatGPT Proficient', desc: 'AI tools expertise' },
  { num: '04', title: 'Learning Python', desc: 'Expanding coding skills' },
  { num: '05', title: 'Minimal Design', desc: 'Clean interface expert' }
];

// ============ RENDER FUNCTIONS ============

// Tech Skills with Progress Rings
function renderTechSkills() {
  const container = document.getElementById('techSkillsGrid');
  if (!container) return;
  
  techSkills.forEach((skill, i) => {
    const circumference = 2 * Math.PI * 54;
    const offset = circumference - (skill.level / 100) * circumference;
    
    const card = document.createElement('div');
    card.className = 'glass-card p-6 text-center tilt-card';
    card.innerHTML = `
      <div class="progress-ring mx-auto mb-4">
        <svg width="120" height="120">
          <circle class="bg-circle" cx="60" cy="60" r="54"></circle>
          <circle class="progress-circle" cx="60" cy="60" r="54" 
                  style="stroke-dasharray: ${circumference}; stroke-dashoffset: ${circumference};"
                  data-offset="${offset}"></circle>
        </svg>
        <span class="percentage">${skill.level}%</span>
      </div>
      <p class="font-medium">${skill.name}</p>
    `;
    container.appendChild(card);
  });
}

// Soft Skills
function renderSoftSkills() {
  const container = document.getElementById('softSkillsGrid');
  if (!container) return;
  
  softSkills.forEach((skill, i) => {
    const card = document.createElement('div');
    card.className = 'glass-card p-5 text-center';
    card.innerHTML = `<span class="text-sm">${skill}</span>`;
    container.appendChild(card);
  });
}

// Timeline
function renderTimeline() {
  const container = document.getElementById('timeline');
  if (!container) return;
  
  education.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'timeline-item';
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="mb-1 text-[var(--accent)] text-xs tracking-[0.2em] uppercase">${item.level}</div>
      <h3 class="font-display text-xl mb-1">${item.title}</h3>
      <p class="text-[var(--fg-muted)] text-sm mb-1">${item.field}</p>
      <p class="text-[var(--fg-muted)] text-xs">${item.year}</p>
    `;
    container.appendChild(el);
  });
}

// Projects
function renderProjects() {
  const container = document.getElementById('projectsGrid');
  if (!container) return;
  
  projects.forEach((project, i) => {
    const card = document.createElement('div');
    card.className = 'project-card glass-card reveal';
    card.style.transitionDelay = `${i * 0.1}s`;
    card.innerHTML = `
      <div class="project-bg"></div>
      <div class="project-pattern"></div>
      <span class="project-number">0${i + 1}</span>
      <div class="project-content">
        <p class="text-[var(--accent)] text-xs tracking-[0.2em] uppercase mb-2">${project.category}</p>
        <h3 class="font-display text-2xl mb-2">${project.title}</h3>
        <p class="text-[var(--fg-muted)] text-sm">${project.desc}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// Certificates
function renderCertificates() {
  const container = document.getElementById('certificatesGrid');
  if (!container) return;
  
  certificates.forEach((cert, i) => {
    const card = document.createElement('div');
    card.className = 'glass-card cert-card reveal';
    card.style.transitionDelay = `${i * 0.1}s`;
    card.innerHTML = `
      <div class="cert-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.5">
          <circle cx="12" cy="8" r="7"></circle>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
        </svg>
      </div>
      <p class="text-sm">${cert}</p>
    `;
    container.appendChild(card);
  });
}

// Willing Items
function renderWilling() {
  const container = document.getElementById('willingGrid');
  if (!container) return;
  
  willingItems.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'glass-card willing-card reveal';
    card.style.transitionDelay = `${i * 0.1}s`;
    card.innerHTML = `
      <span class="willing-num">${item.num}</span>
      <div>
        <h3 class="font-display text-lg mb-1">${item.title}</h3>
        <p class="text-[var(--fg-muted)] text-sm">${item.desc}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// ============ INIT ============
function init() {
  renderTechSkills();
  renderSoftSkills();
  renderTimeline();
  renderProjects();
  renderCertificates();
  renderWilling();
}

// Run init when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ============ CUSTOM CURSOR ============
const cursorBall = document.getElementById('cursorBall');
const cursorOutline = document.getElementById('cursorOutline');
let mouseX = 0, mouseY = 0;
let ballX = 0, ballY = 0;
let outlineX = 0, outlineY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  if (cursorBall && cursorOutline) {
    ballX += (mouseX - ballX) * 0.2;
    ballY += (mouseY - ballY) * 0.2;
    outlineX += (mouseX - outlineX) * 0.1;
    outlineY += (mouseY - outlineY) * 0.1;
    
    cursorBall.style.left = ballX + 'px';
    cursorBall.style.top = ballY + 'px';
    cursorOutline.style.left = outlineX + 'px';
    cursorOutline.style.top = outlineY + 'px';
  }
  
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover states
const hoverElements = document.querySelectorAll('a, button, .glass-card, .project-card, .magnetic-btn');
hoverElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursorOutline) {
      cursorOutline.querySelector('.cursor-outline').classList.add('hover');
    }
  });
  el.addEventListener('mouseleave', () => {
    if (cursorOutline) {
      cursorOutline.querySelector('.cursor-outline').classList.remove('hover');
    }
  });
});

// ============ SCROLL EFFECTS ============
// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
});

// Reveal animations
function setupRevealAnimations() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Animate progress circles
        const circles = entry.target.querySelectorAll('.progress-circle');
        circles.forEach(circle => {
          const offset = circle.dataset.offset;
          if (offset) {
            setTimeout(() => {
              circle.style.strokeDashoffset = offset;
            }, 300);
          }
        });
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // Also observe cards that get rendered dynamically
  setTimeout(() => {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
      revealObserver.observe(el);
    });
  }, 100);
}

// Setup after init
setTimeout(setupRevealAnimations, 200);

// ============ COUNTER ANIMATION ============
function setupCounterAnimation() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(el, target) {
  let current = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 30);
}

setTimeout(setupCounterAnimation, 300);

// ============ MOBILE MENU ============
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });
}

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (hamburger && mobileMenu) {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
    }
  });
});

// ============ CONTACT FORM ============
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    if (btn) {
      const originalHTML = btn.innerHTML;
      
      btn.innerHTML = '<span>Message Sent!</span>';
      btn.style.background = 'var(--accent)';
      btn.style.color = 'var(--bg)';
      
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = 'transparent';
        btn.style.color = 'var(--accent)';
        contactForm.reset();
      }, 3000);
    }
  });
}

// ============ 3D TILT EFFECT ============
function setupTiltEffect() {
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
  });
}

setTimeout(setupTiltEffect, 400);

// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

