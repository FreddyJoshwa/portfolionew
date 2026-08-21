document.addEventListener('DOMContentLoaded', () => {
  
  // 1. PRELOADER & INITIAL LOAD
  const preloader = document.getElementById('preloader');
  const revealItems = document.querySelectorAll('.reveal-item');
  const rightVisual = document.querySelector('.hero-right-visual');
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('load', () => {
    // Elegant and very short preloader delay (700ms)
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
      
      // Trigger Hero Staggered Reveal
      if (!isReducedMotion) {
        revealItems.forEach((item, index) => {
          setTimeout(() => {
            item.classList.add('revealed');
          }, index * 120 + 150);
        });
        
        // Right side developer graphic fades in and scales from 0.94 -> 1
        if (rightVisual) {
          setTimeout(() => {
            rightVisual.style.opacity = '1';
            rightVisual.style.transform = 'scale(1)';
          }, 300);
        }
      } else {
        revealItems.forEach(item => item.classList.add('revealed'));
        if (rightVisual) {
          rightVisual.style.opacity = '1';
          rightVisual.style.transform = 'scale(1)';
        }
      }
    }, 700);
  });

  // 2. STICKY NAVBAR SCROLL ACTION
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. MOBILE MENU TOGGLE
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target) && navMenu.classList.contains('active')) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }

  // 4. ACTIVE NAVIGATION LINK SCROLL MONITOR
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 150;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href*=${sectionId}]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  });

  // 5. INTERSECTION OBSERVER FOR SCROLL REVEALS
  const scrollRevealOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger specific animations (like Terminal typing)
        if (entry.target.classList.contains('terminal-section')) {
          startTerminalSequence();
        }
        
        // Unobserve once animation is triggered
        scrollObserver.unobserve(entry.target);
      }
    });
  }, scrollRevealOptions);

  document.querySelectorAll('.scroll-reveal').forEach(el => {
    scrollObserver.observe(el);
  });

  // 6. GLOBAL MOUSE SPOTLIGHT & PARALLAX ORBIT (Desktop Only)
  const isDesktop = window.matchMedia('(pointer: fine)').matches;
  if (isDesktop && !isReducedMotion) {
    document.addEventListener('mousemove', (e) => {
      const x = e.clientX + 'px';
      const y = e.clientY + 'px';
      document.documentElement.style.setProperty('--mouse-x', x);
      document.documentElement.style.setProperty('--mouse-y', y);

      // Hero Right orbital layers mouse parallax
      const orbitalRoot = document.getElementById('orbital-root');
      if (orbitalRoot) {
        const rect = orbitalRoot.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;

        // Animate all layers that have data-speed attributes
        const parallaxLayers = orbitalRoot.querySelectorAll('[data-speed]');
        parallaxLayers.forEach(layer => {
          const speed = parseFloat(layer.getAttribute('data-speed')) || 0.1;
          // Apply a subtle translation shift (max 2-5px)
          const moveX = deltaX * speed * 0.035;
          const moveY = deltaY * speed * 0.035;
          
          layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
      }
    });

    // Project Cards Hover Light & Perspective Tilt
    const projectCards = document.querySelectorAll('.project-card-interactive');
    projectCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', mouseX + 'px');
        card.style.setProperty('--mouse-y', mouseY + 'px');

        const cardWidth = rect.width;
        const cardHeight = rect.height;
        const centerX = cardWidth / 2;
        const centerY = cardHeight / 2;
        
        // Very subtle perspective tilt (max 5 degrees)
        const tiltX = (centerY - mouseY) / 30; 
        const tiltY = (mouseX - centerX) / 30;

        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  // 7. MAGNETIC BUTTONS (Desktop Only)
  if (isDesktop && !isReducedMotion) {
    const magneticButtons = document.querySelectorAll('.magnetic-button');
    magneticButtons.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  // 8. TIMELINE SCROLL PROGRESS
  const timeline = document.querySelector('.timeline-wrapper');
  const progressLine = document.querySelector('.timeline-line-progress');
  const timelineItems = document.querySelectorAll('.timeline-item');

  if (timeline && progressLine && !isReducedMotion) {
    window.addEventListener('scroll', () => {
      const rect = timeline.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const startPoint = windowHeight * 0.75;
      const progress = startPoint - rect.top;
      const maxProgress = rect.height;
      
      let percentage = (progress / maxProgress) * 100;
      percentage = Math.max(0, Math.min(100, percentage));
      
      progressLine.style.height = `${percentage}%`;

      timelineItems.forEach(item => {
        const itemRect = item.getBoundingClientRect();
        if (itemRect.top < windowHeight * 0.7) {
          item.classList.add('active-timeline');
        } else {
          item.classList.remove('active-timeline');
        }
      });
    });
  } else {
    timelineItems.forEach(item => item.classList.add('active-timeline'));
  }

  // 9. DEVELOPER TERMINAL SIMULATOR
  let terminalStarted = false;
  function startTerminalSequence() {
    if (terminalStarted) return;
    terminalStarted = true;

    const cmdWhoami = document.querySelector('[data-cmd="whoami"]');
    const cmdFocus = document.querySelector('[data-cmd="current_focus"]');
    const cmdStatus = document.querySelector('[data-cmd="status"]');

    const outWhoami = document.getElementById('output-whoami');
    const outFocus = document.getElementById('output-focus');
    const outStatus = document.getElementById('output-status');

    // Stagger commands with faster typing speeds (50ms)
    typeText(cmdWhoami, 'whoami', 50, () => {
      cmdWhoami.classList.add('done');
      setTimeout(() => {
        outWhoami.textContent = 'Full Stack Developer · Software Developer';
        
        cmdFocus.parentElement.parentElement.style.display = 'block';
        setTimeout(() => {
          typeText(cmdFocus, 'current_focus', 50, () => {
            cmdFocus.classList.add('done');
            setTimeout(() => {
              outFocus.textContent = 'Building. Learning. Improving.';
              
              cmdStatus.parentElement.parentElement.style.display = 'block';
              setTimeout(() => {
                typeText(cmdStatus, 'status', 50, () => {
                  cmdStatus.classList.add('done');
                  setTimeout(() => {
                    outStatus.textContent = 'Available for opportunities ✓';
                  }, 250);
                });
              }, 300);
            }, 250);
          });
        }, 300);
      }, 250);
    });
  }

  function typeText(element, text, speed, callback) {
    let index = 0;
    element.textContent = '';
    
    function type() {
      if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        setTimeout(type, speed);
      } else if (callback) {
        callback();
      }
    }
    type();
  }
});
