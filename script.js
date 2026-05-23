/* ==========================================
   PURRFECT ADOPTION CENTER - MAIN SCRIPT
   Premium Luxury Cat Adoption Platform
   ========================================== */

// ==========================================
// DATA ARRAYS
// ==========================================

const cats = [
  {
    id: 1,
    name: "Luna",
    breed: "Persian",
    age: "2 months",
    rating: 5,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=400&fit=crop",
    price: "$150",
    tag: "New"
  },
  {
    id: 2,
    name: "Milo",
    breed: "Maine Coon",
    age: "3 months",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&h=400&fit=crop",
    price: "$200",
    tag: "Popular"
  },
  {
    id: 3,
    name: "Bella",
    breed: "Siamese",
    age: "4 months",
    rating: 4,
    image: "https://images.unsplash.com/photo-1495360019602-e001922271c6?w=600&h=400&fit=crop",
    price: "$175",
    tag: "Rare"
  },
  {
    id: 4,
    name: "Oliver",
    breed: "Bengal",
    age: "2 months",
    rating: 5,
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=600&h=400&fit=crop",
    price: "$250",
    tag: "New"
  },
  {
    id: 5,
    name: "Cleo",
    breed: "Persian",
    age: "5 months",
    rating: 5,
    image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=600&h=400&fit=crop",
    price: "$180",
    tag: "Popular"
  },
  {
    id: 6,
    name: "Simba",
    breed: "Maine Coon",
    age: "3 months",
    rating: 4,
    image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=600&h=400&fit=crop",
    price: "$220",
    tag: "Featured"
  },
  {
    id: 7,
    name: "Nala",
    breed: "Siamese",
    age: "2 months",
    rating: 5,
    image: "https://images.unsplash.com/photo-1519052537078-e6302a4968ef?w=600&h=400&fit=crop",
    price: "$190",
    tag: "New"
  },
  {
    id: 8,
    name: "Leo",
    breed: "Bengal",
    age: "4 months",
    rating: 5,
    image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?w=600&h=400&fit=crop",
    price: "$275",
    tag: "Popular"
  }
];

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    text: "Adopting Luna was the best decision we ever made. The entire process was seamless, and the team at Purrfect made sure we were perfectly matched. Luna has brought so much joy to our home!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    role: "First-time Adopter"
  },
  {
    id: 2,
    name: "Michael Chen",
    text: "The level of care and professionalism is unmatched. Milo came with a complete health portfolio and the team still checks in on us monthly. Truly a luxury experience from start to finish.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    role: "Cat Enthusiast"
  },
  {
    id: 3,
    name: "Emma Williams",
    text: "We were looking for a companion for our daughter and found Bella. The compatibility assessment was spot-on. Bella adapted to our home within days. Thank you, Purrfect!",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
    role: "Family Adopter"
  },
  {
    id: 4,
    name: "David Park",
    text: "As someone who travels often, I appreciated the lifetime support guarantee. Knowing I have access to expert advice whenever I need it gives me incredible peace of mind.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    rating: 4,
    role: "Business Traveler"
  },
  {
    id: 5,
    name: "Lisa Anderson",
    text: "The facility itself is stunning — more like a five-star hotel than an adoption center. You can tell every cat is loved and cared for. Oliver has been a dream!",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    rating: 5,
    role: "Interior Designer"
  }
];

const colors = ["#00e5ff", "#8b5cf6", "#ff4fd8", "#00ffb3"];

// ==========================================
// DOM ELEMENTS
// ==========================================

const loadingScreen = document.getElementById('loading-screen');
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const header = document.querySelector('header');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const searchToggle = document.getElementById('search-toggle');
const searchOverlay = document.getElementById('search-overlay');
const searchClose = document.getElementById('search-close');
const searchInput = document.getElementById('search-input');
const kittenGrid = document.getElementById('kitten-grid');
const favCount = document.getElementById('fav-count');
const testimonialsTrack = document.getElementById('testimonials-track');
const carouselDots = document.getElementById('carousel-dots');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const contactForm = document.getElementById('contact-form');
const newsletterForm = document.getElementById('newsletter-form');
const cursorGlow = document.getElementById('cursor-glow');
const typingElement = document.getElementById('typing-text');

// ==========================================
// LOADING SCREEN
// ==========================================

window.addEventListener('load', () => {
  setTimeout(() => {
    loadingScreen.classList.add('hidden');
  }, 1800);
});

// ==========================================
// DARK / LIGHT MODE TOGGLE
// ==========================================

function initTheme() {
  const savedTheme = localStorage.getItem('purrfect-theme');
  if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const isLight = body.classList.contains('light-mode');
  localStorage.setItem('purrfect-theme', isLight ? 'light' : 'dark');
  themeToggle.innerHTML = isLight ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
});

// ==========================================
// NAVBAR SCROLL EFFECT (Glassmorphism)
// ==========================================

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ==========================================
// MOBILE MENU
// ==========================================

mobileMenuBtn.addEventListener('click', () => {
  const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
  mobileMenuBtn.classList.toggle('active');
  mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// ==========================================
// SEARCH OVERLAY
// ==========================================

searchToggle.addEventListener('click', () => {
  searchOverlay.classList.add('active');
  searchInput.focus();
});

searchClose.addEventListener('click', () => {
  searchOverlay.classList.remove('active');
});

// Close search on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    searchOverlay.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
  }
});

// ==========================================
// PARTICLE SYSTEM (Canvas)
// ==========================================

const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 0.8;
    this.speedY = (Math.random() - 0.5) * 0.8;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.opacity = Math.random() * 0.5 + 0.2;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function initParticles() {
  particles = [];
  const particleCount = window.innerWidth < 768 ? 25 : 50;
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Update and draw particles
  particles.forEach(particle => {
    particle.update();
    particle.draw();
  });

  // Connect nearby particles
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.15 * (1 - distance / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateParticles);
}

// ==========================================
// TYPING ANIMATION
// ==========================================

const typingText = "Find Your Perfect Companion";
let typingIndex = 0;

function typeWriter() {
  if (typingIndex < typingText.length) {
    typingElement.textContent += typingText.charAt(typingIndex);
    typingIndex++;
    setTimeout(typeWriter, 80);
  }
}

// ==========================================
// CUSTOM CURSOR GLOW
// ==========================================

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// Hide on touch devices
if ('ontouchstart' in window) {
  cursorGlow.style.display = 'none';
}

// ==========================================
// SCROLL REVEAL (Intersection Observer)
// ==========================================

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ==========================================
// KITTEN CARDS GENERATION
// ==========================================

let favorites = JSON.parse(localStorage.getItem('purrfect-favorites') || '[]');
let currentFilter = 'all';

function updateFavCount() {
  favCount.textContent = favorites.length;
  favCount.style.display = favorites.length > 0 ? 'flex' : 'none';
}

function generateStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<i class="fas fa-star"></i>';
    } else {
      stars += '<i class="far fa-star"></i>';
    }
  }
  return stars;
}

function renderCats(catsToRender) {
  kittenGrid.innerHTML = '';

  if (catsToRender.length === 0) {
    kittenGrid.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
        <i class="fas fa-search" style="font-size: 3rem; color: var(--muted); margin-bottom: 1rem;"></i>
        <h3 style="color: var(--muted);">No kittens found matching your search</h3>
      </div>
    `;
    return;
  }

  catsToRender.forEach((cat, index) => {
    const isFav = favorites.includes(cat.id);
    const card = document.createElement('article');
    card.className = 'kitten-card reveal';
    card.style.animationDelay = `${index * 0.1}s`;
    card.setAttribute('role', 'listitem');

    card.innerHTML = `
      <div class="card-image">
        <img src="${cat.image}" alt="${cat.name}, a beautiful ${cat.breed} kitten, ${cat.age} old" loading="lazy">
        <span class="card-tag">${cat.tag}</span>
        <button class="fav-btn ${isFav ? 'active' : ''}" 
                onclick="toggleFavorite(${cat.id})" 
                data-id="${cat.id}"
                aria-label="${isFav ? 'Remove' : 'Add'} ${cat.name} from favorites"
                aria-pressed="${isFav}">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="card-content">
        <div class="card-header">
          <h3>${cat.name}</h3>
          <span class="price">${cat.price}</span>
        </div>
        <p class="breed">${cat.breed} &bull; ${cat.age}</p>
        <div class="rating" aria-label="Rating: ${cat.rating} out of 5 stars">
          ${generateStars(cat.rating)}
        </div>
        <button class="adopt-btn" onclick="adoptCat('${cat.name.replace(/'/g, "\\'")}')" aria-label="Adopt ${cat.name}">
          <i class="fas fa-paw"></i> Adopt Now
        </button>
      </div>
    `;

    kittenGrid.appendChild(card);
  });

  // Apply this.style hover effects as specifically requested
  document.querySelectorAll('.kitten-card').forEach(card => {
    card.onmouseover = function() {
      this.style.transform = 'translateY(-12px) scale(1.02)';
    };
    card.onmouseout = function() {
      this.style.transform = 'translateY(0) scale(1)';
    };
  });

  // Re-observe new elements for scroll reveal
  document.querySelectorAll('.kitten-card.reveal').forEach(el => {
    revealObserver.observe(el);
  });
}

// Traditional function as requested
function adoptCat(name) {
  alert(`Thank you! ${name} has been added to your adoption list. Our team will contact you within 24 hours to schedule a meet-and-greet.`);
}

// Arrow function as requested
const toggleFavorite = (id) => {
  const index = favorites.indexOf(id);
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(id);
  }
  localStorage.setItem('purrfect-favorites', JSON.stringify(favorites));
  updateFavCount();
  
  // Re-render to update heart icons
  const filtered = currentFilter === 'all' 
    ? cats 
    : cats.filter(cat => cat.breed === currentFilter);
  renderCats(filtered);
};

// Filter function
function filterCats(breed, btn) {
  currentFilter = breed;
  
  // Update active button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  
  const filtered = breed === 'all' ? cats : cats.filter(cat => cat.breed === breed);
  renderCats(filtered);
}

// Search functionality
searchInput.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase().trim();
  if (term === '') {
    const filtered = currentFilter === 'all' ? cats : cats.filter(cat => cat.breed === currentFilter);
    renderCats(filtered);
    return;
  }
  
  const filtered = cats.filter(cat => 
    cat.name.toLowerCase().includes(term) || 
    cat.breed.toLowerCase().includes(term) ||
    cat.age.toLowerCase().includes(term)
  );
  renderCats(filtered);
});

// Event delegation for kitten grid (event.target usage as requested)
kittenGrid.addEventListener('click', (event) => {
  // Handle ripple on adopt buttons
  const adoptBtn = event.target.closest('.adopt-btn');
  if (adoptBtn) {
    createRipple(adoptBtn, event);
  }
});

// ==========================================
// RIPPLE EFFECT
// ==========================================

function createRipple(button, event) {
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = x + 'px';
  ripple.style.top = y + 'px';
  
  button.appendChild(ripple);
  
  setTimeout(() => ripple.remove(), 600);
}

// ==========================================
// STATISTICS COUNTER ANIMATION
// ==========================================

const statNumbers = document.querySelectorAll('.stat-number');
const statsSection = document.getElementById('statistics');

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Animate counters
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        animateCounter(stat, target);
      });
      
      // Animate progress bars
      document.querySelectorAll('.progress-fill').forEach(bar => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 300);
      });
      
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

statsObserver.observe(statsSection);

function animateCounter(element, target) {
  let current = 0;
  const increment = target / 80;
  const duration = 2000;
  const stepTime = duration / 80;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, stepTime);
}

// ==========================================
// TESTIMONIALS CAROUSEL
// ==========================================

let currentTestimonial = 0;

function renderTestimonials() {
  testimonialsTrack.innerHTML = '';
  carouselDots.innerHTML = '';
  
  testimonials.forEach((t, index) => {
    // Create card
    const card = document.createElement('article');
    card.className = 'testimonial-card';
    card.innerHTML = `
      <div class="quote-icon"><i class="fas fa-quote-left"></i></div>
      <p class="quote-text">${t.text}</p>
      <div class="quote-author">
        <img src="${t.avatar}" alt="${t.name}" class="author-avatar" loading="lazy">
        <div>
          <h4>${t.name}</h4>
          <span style="color: var(--muted); font-size: 0.85rem;">${t.role}</span>
          <div class="stars" aria-label="${t.rating} stars">${generateStars(t.rating)}</div>
        </div>
      </div>
    `;
    testimonialsTrack.appendChild(card);
    
    // Create dot
    const dot = document.createElement('button');
    dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
    dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => goToTestimonial(index));
    carouselDots.appendChild(dot);
  });
}

function goToTestimonial(index) {
  currentTestimonial = index;
  const cardWidth = testimonialsTrack.children[0].offsetWidth + 32; // includes gap
  testimonialsTrack.style.transform = `translateX(-${index * cardWidth}px)`;
  
  // Update dots
  document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
    dot.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  goToTestimonial(currentTestimonial);
}

function prevTestimonial() {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  goToTestimonial(currentTestimonial);
}

nextBtn.addEventListener('click', nextTestimonial);
prevBtn.addEventListener('click', prevTestimonial);

// Auto-advance carousel
let carouselInterval = setInterval(nextTestimonial, 6000);

// Pause on hover
testimonialsTrack.addEventListener('mouseenter', () => clearInterval(carouselInterval));
testimonialsTrack.addEventListener('mouseleave', () => {
  carouselInterval = setInterval(nextTestimonial, 6000);
});

// ==========================================
// SMOOTH SCROLLING
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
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

// ==========================================
// PARALLAX EFFECT
// ==========================================

window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  document.querySelectorAll('.parallax').forEach(el => {
    const speed = parseFloat(el.getAttribute('data-speed')) || 0.5;
    el.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ==========================================
// MAGNETIC HOVER EFFECT
// ==========================================

document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.1)`;
  });
  
  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translate(0, 0) scale(1)';
  });
});

// ==========================================
// COLOR CYCLING HOVER EFFECT
// ==========================================

let colorIndex = 0;

setInterval(() => {
  colorIndex = (colorIndex + 1) % colors.length;
  document.documentElement.style.setProperty('--glow-color', colors[colorIndex]);
}, 4000);

document.querySelectorAll('.color-cycle').forEach(el => {
  el.addEventListener('mouseenter', function() {
    this.style.borderColor = colors[colorIndex];
    this.style.boxShadow = `0 0 30px ${colors[colorIndex]}33`;
  });
  
  el.addEventListener('mouseleave', function() {
    this.style.borderColor = '';
    this.style.boxShadow = '';
  });
});

// ==========================================
// FORM HANDLING
// ==========================================

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('.submit-btn');
  const originalContent = btn.innerHTML;
  
  btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
  btn.style.background = 'linear-gradient(135deg, var(--success), var(--primary))';
  
  setTimeout(() => {
    btn.innerHTML = originalContent;
    btn.style.background = '';
    contactForm.reset();
  }, 3000);
});

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = newsletterForm.querySelector('button');
  const originalIcon = btn.innerHTML;
  
  btn.innerHTML = '<i class="fas fa-check"></i>';
  btn.style.background = 'var(--success)';
  
  setTimeout(() => {
    btn.innerHTML = originalIcon;
    btn.style.background = '';
    newsletterForm.reset();
  }, 2000);
});

// ==========================================
// FAVORITES TOGGLE BUTTON
// ==========================================

document.getElementById('favorites-toggle').addEventListener('click', () => {
  if (favorites.length === 0) {
    alert('You have no favorites yet! Click the heart icon on any kitten card to add them.');
    return;
  }
  
  const favCats = cats.filter(cat => favorites.includes(cat.id));
  renderCats(favCats);
  
  // Scroll to featured section
  document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
  
  // Update filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
});

// ==========================================
// INITIALIZATION
// ==========================================

function init() {
  resizeCanvas();
  initParticles();
  animateParticles();
  initTheme();
  updateFavCount();
  renderCats(cats);
  renderTestimonials();
  typeWriter();
}

// Handle resize
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
  goToTestimonial(currentTestimonial);
});

// Start everything
init();