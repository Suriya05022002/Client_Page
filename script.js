const WHATSAPP_NUMBER = '919345420671';

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

menuToggle?.addEventListener('click', () => {
  navbar.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', navbar.classList.contains('active'));
});

// Close menu when clicking on a link
document.querySelectorAll('.navbar-links a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Accordion Functionality
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');

    // Close all accordion items
    document.querySelectorAll('.accordion-item').forEach(el => {
      el.classList.remove('active');
    });

    // Open clicked item if it wasn't active
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Sticky header on scroll
const header = document.querySelector('header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 100) {
    header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
  }

  lastScrollTop = scrollTop;
});

// Form submission handling
const quoteForm = document.querySelector('.quote-form');
quoteForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Get form data
  const formData = new FormData(quoteForm);
  const data = Object.fromEntries(formData);
  
  // Simple validation
  if (data.name && data.email && data.phone) {
    // Send to WhatsApp
    const message = encodeURIComponent(`Hello GR Network,\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCompany: ${data.company || 'N/A'}\n\nI'm interested in your services.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
    quoteForm.reset();
  } else {
    alert('Please fill in all required fields.');
  }
});

function bookNow(plan) {
  const message = encodeURIComponent(`Hello GR Network! I'm interested in the ${plan} plan. Please send me more details and a quote!`);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  window.open(whatsappUrl, '_blank');
}

// Call button functionality
const callButton = document.querySelector('.call-button');
if (callButton) {
  callButton.addEventListener('click', function() {
    window.location.href = 'tel:+919345420671';
  });
}

// Brands carousel duplication for seamless loop
const brandsTrack = document.querySelector('.brands-track');
if (brandsTrack) {
  const brandItems = Array.from(brandsTrack.querySelectorAll('.brand-item'));
  brandItems.forEach(item => {
    const clone = item.cloneNode(true);
    brandsTrack.appendChild(clone);
  });
}

// Reviews carousel duplication for seamless loop
const reviewsTrack = document.querySelector('.reviews-track');
if (reviewsTrack) {
  const reviewItems = Array.from(reviewsTrack.querySelectorAll('.review-card'));
  reviewItems.forEach(item => {
    const clone = item.cloneNode(true);
    reviewsTrack.appendChild(clone);
  });
}

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.testimonial-card, .service-card, .pricing-card, .book-now-card, .stat-card').forEach(el => {
  observer.observe(el);
});

// Add fadeInUp animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);

console.log('GR Network Website Loaded Successfully');
