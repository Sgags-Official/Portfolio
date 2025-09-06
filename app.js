// Data seeds
const projectsData = [
    {
        id: 1,
        title: "Autonomous Robot Navigation",
        description: "Advanced pathfinding algorithm implementation for warehouse robots using A* and RRT algorithms.",
        tags: ["Python", "ROS", "Computer Vision", "AI"],
        category: "robotics",
        image: "/api/placeholder/300/200",
        links: {
            github: "https://github.com/user/robot-nav",
            demo: "https://demo.com/robot",
            paper: "https://arxiv.org/paper123"
        },
        details: {
            overview: "This project implements sophisticated navigation algorithms for autonomous robots in dynamic warehouse environments.",
            stack: ["Python", "ROS", "OpenCV", "PyTorch", "Gazebo"],
            features: [
                "Real-time obstacle detection and avoidance",
                "Multi-robot coordination and path planning",
                "Machine learning-based prediction of dynamic obstacles",
                "Integration with warehouse management systems"
            ]
        }
    },
    {
        id: 2,
        title: "Interactive Data Dashboard",
        description: "Real-time analytics dashboard with WebSocket connections and D3.js visualizations.",
        tags: ["React", "D3.js", "WebSocket", "Node.js"],
        category: "web",
        image: "/api/placeholder/300/200",
        links: {
            github: "https://github.com/user/dashboard",
            demo: "https://dashboard-demo.com"
        },
        details: {
            overview: "A comprehensive analytics platform for monitoring industrial IoT sensors and equipment performance.",
            stack: ["React", "D3.js", "Node.js", "MongoDB", "Socket.io"],
            features: [
                "Real-time data streaming and visualization",
                "Customizable dashboard widgets",
                "Alert system for anomaly detection",
                "Historical data analysis and reporting"
            ]
        }
    },
    {
        id: 3,
        title: "Neural Network Optimizer",
        description: "Custom optimization algorithms for training deep neural networks with improved convergence.",
        tags: ["Python", "TensorFlow", "NumPy", "CUDA"],
        category: "ai",
        image: "/api/placeholder/300/200",
        links: {
            github: "https://github.com/user/nn-optimizer",
            paper: "https://arxiv.org/paper456"
        },
        details: {
            overview: "Novel optimization techniques that improve training speed and accuracy for deep learning models.",
            stack: ["Python", "TensorFlow", "NumPy", "CUDA", "Matplotlib"],
            features: [
                "Adaptive learning rate scheduling",
                "Memory-efficient gradient computation",
                "Support for distributed training",
                "Comprehensive benchmarking suite"
            ]
        }
    },
    {
        id: 4,
        title: "Robotic Arm Simulator",
        description: "Physics-based simulation environment for testing robotic arm control algorithms.",
        tags: ["C++", "OpenGL", "Physics", "Control Systems"],
        category: "robotics",
        image: "/api/placeholder/300/200",
        links: {
            github: "https://github.com/user/arm-sim",
            demo: "https://arm-simulator.com"
        },
        details: {
            overview: "High-fidelity simulation platform for developing and testing robotic arm control strategies.",
            stack: ["C++", "OpenGL", "Bullet Physics", "Qt", "Eigen"],
            features: [
                "Real-time physics simulation",
                "Multiple robot arm models",
                "Control algorithm testing framework",
                "VR integration for immersive control"
            ]
        }
    },
    {
        id: 5,
        title: "Smart Home Hub",
        description: "IoT platform for connecting and controlling smart home devices with voice commands.",
        tags: ["JavaScript", "IoT", "Voice Recognition", "AWS"],
        category: "web",
        image: "/api/placeholder/300/200",
        links: {
            github: "https://github.com/user/smart-home",
            demo: "https://smarthome-demo.com"
        },
        details: {
            overview: "Unified platform for managing smart home devices with natural language processing.",
            stack: ["Node.js", "React Native", "AWS IoT", "Alexa SDK", "MQTT"],
            features: [
                "Voice command processing",
                "Device automation and scheduling",
                "Energy consumption monitoring",
                "Mobile app for remote control"
            ]
        }
    },
    {
        id: 6,
        title: "Computer Vision Pipeline",
        description: "End-to-end image processing pipeline for quality control in manufacturing.",
        tags: ["Python", "OpenCV", "Machine Learning", "Edge Computing"],
        category: "ai",
        image: "/api/placeholder/300/200",
        links: {
            github: "https://github.com/user/cv-pipeline",
            demo: "https://cv-demo.com"
        },
        details: {
            overview: "Automated quality inspection system using advanced computer vision techniques.",
            stack: ["Python", "OpenCV", "TensorFlow", "Raspberry Pi", "Docker"],
            features: [
               "Real-time defect detection",
               "Edge deployment optimization", 
               "Statistical quality reporting",
               "Integration with manufacturing systems"
           ]
       }
   }
];

const blogData = [
   {
       id: 1,
       title: "The Future of Robotics in Manufacturing",
       excerpt: "Exploring how AI-powered robots are revolutionizing production lines and what it means for the industry.",
       content: "Full blog post content would go here...",
       tags: ["Robotics", "AI", "Manufacturing"],
       date: "2025-01-15",
       readTime: "8 min read",
       image: "/api/placeholder/400/250"
   },
   {
       id: 2,
       title: "Building Responsive Web Apps with Modern CSS",
       excerpt: "A deep dive into CSS Grid, Flexbox, and container queries for creating adaptive user interfaces.",
       content: "Full blog post content would go here...",
       tags: ["CSS", "Web Development", "Frontend"],
       date: "2025-01-10",
       readTime: "6 min read",
       image: "/api/placeholder/400/250"
   },
   {
       id: 3,
       title: "Machine Learning for Predictive Maintenance",
       excerpt: "How to implement ML models that can predict equipment failures before they happen.",
       content: "Full blog post content would go here...",
       tags: ["Machine Learning", "IoT", "Industry 4.0"],
       date: "2025-01-05",
       readTime: "10 min read",
       image: "/api/placeholder/400/250"
   },
   {
       id: 4,
       title: "Getting Started with ROS2",
       excerpt: "A beginner's guide to Robot Operating System 2 and building your first robotic application.",
       content: "Full blog post content would go here...",
       tags: ["ROS", "Robotics", "Tutorial"],
       date: "2024-12-28",
       readTime: "12 min read",
       image: "/api/placeholder/400/250"
   },
   {
       id: 5,
       title: "Optimizing Neural Networks for Edge Devices",
       excerpt: "Techniques for deploying machine learning models on resource-constrained hardware.",
       content: "Full blog post content would go here...",
       tags: ["Deep Learning", "Edge Computing", "Optimization"],
       date: "2024-12-20",
       readTime: "7 min read",
       image: "/api/placeholder/400/250"
   }
];

const hobbiesData = [
   {
       id: 1,
       title: "3D Printing",
       description: "Creating custom parts and prototypes",
       emoji: "🖨️",
       height: 220
   },
   {
       id: 2,
       title: "Photography",
       description: "Capturing moments in nature and urban landscapes",
       emoji: "📸",
       height: 280
   },
   {
       id: 3,
       title: "Rock Climbing",
       description: "Indoor and outdoor climbing adventures",
       emoji: "🧗‍♂️",
       height: 200
   },
   {
       id: 4,
       title: "Electronics",
       description: "Building circuits and IoT devices",
       emoji: "⚡",
       height: 240
   },
   {
       id: 5,
       title: "Cooking",
       description: "Experimenting with fusion cuisines",
       emoji: "👨‍🍳",
       height: 260
   },
   {
       id: 6,
       title: "Music Production",
       description: "Creating electronic music and soundscapes",
       emoji: "🎵",
       height: 300
   },
   {
       id: 7,
       title: "Gaming",
       description: "Strategy games and puzzle solving",
       emoji: "🎮",
       height: 180
   },
   {
       id: 8,
       title: "Reading",
       description: "Sci-fi novels and technical books",
       emoji: "📚",
       height: 250
   }
];

const timelineData = [
   {
       id: 1,
       date: "2024",
       title: "Senior Robotics Engineer",
       description: "Led development of autonomous navigation systems for warehouse robots. Implemented machine learning algorithms for predictive maintenance."
   },
   {
       id: 2,
       date: "2023",
       title: "Best Paper Award",
       description: "Received recognition for research on optimization algorithms in neural network training at the International Conference on Machine Learning."
   },
   {
       id: 3,
       date: "2022",
       title: "Open Source Contributor",
       description: "Major contributions to ROS2 navigation stack. Over 500 GitHub stars across various robotics projects."
   },
   {
       id: 4,
       date: "2021",
       title: "M.S. Mechanical Engineering",
       description: "Graduated with honors from Stanford University. Thesis on 'Adaptive Control Systems for Multi-Robot Coordination'."
   },
   {
       id: 5,
       date: "2020",
       title: "Robotics Internship",
       description: "Summer internship at Boston Dynamics, working on locomotion algorithms for quadrupedal robots."
   },
   {
       id: 6,
       date: "2019",
       title: "B.S. Mechanical Engineering",
       description: "Graduated summa cum laude from MIT. Senior project on autonomous drone swarm coordination."
   }
];

const skillsData = [
   "Python", "C++", "JavaScript", "ROS", "TensorFlow", "PyTorch", 
   "OpenCV", "React", "Node.js", "Docker", "Kubernetes", "AWS",
   "MATLAB", "Solidworks", "Arduino", "Raspberry Pi", "Linux", "Git"
];

// Global variables
let currentTheme = localStorage.getItem('theme') || 'light';
let isStickmanActive = false;
let isCursorAuraActive = false;
let mouseX = 0;
let mouseY = 0;
let particles = [];
let animationId;

// DOM elements
const themeToggle = document.querySelector('.theme-toggle');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const cursorAura = document.getElementById('cursor-aura');
const stickmanCursor = document.getElementById('stickman-cursor');
const stickmanToggle = document.getElementById('stickman-toggle');
const cursorAuraToggle = document.getElementById('cursor-aura-toggle');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
   initTheme();
   initNavigation();
   initScrollReveal();
   initParticles();
   initMagneticButtons();
   initCursorEffects();
   initInteractiveControls();
   initModals();
   renderProjects();
   renderBlog();
   renderHobbies();
   renderTimeline();
   renderSkills();
   initFilters();
   initSearch();
   initContactForm();
   
   // Respect reduced motion preference
   if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
       disableAnimations();
   }
});

// Theme management
function initTheme() {
   document.documentElement.setAttribute('data-theme', currentTheme);
   updateThemeIcon();
   
   themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
   currentTheme = currentTheme === 'light' ? 'dark' : 'light';
   document.documentElement.setAttribute('data-theme', currentTheme);
   localStorage.setItem('theme', currentTheme);
   updateThemeIcon();
}

function updateThemeIcon() {
   const icon = themeToggle.querySelector('.theme-icon');
   icon.textContent = currentTheme === 'light' ? '🌙' : '☀️';
}

// Navigation
function initNavigation() {
   // Mobile menu toggle
   navToggle.addEventListener('click', () => {
       navMenu.classList.toggle('active');
       navToggle.classList.toggle('active');
   });
   
   // Close mobile menu when clicking on links
   navLinks.forEach(link => {
       link.addEventListener('click', () => {
           navMenu.classList.remove('active');
           navToggle.classList.remove('active');
       });
   });
   
   // Active navigation highlighting
   const sections = document.querySelectorAll('section[id]');
   const observer = new IntersectionObserver(
       (entries) => {
           entries.forEach(entry => {
               if (entry.isIntersecting) {
                   const id = entry.target.getAttribute('id');
                   updateActiveNavLink(id);
               }
           });
       },
       { threshold: 0.3 }
   );
   
   sections.forEach(section => observer.observe(section));
}

function updateActiveNavLink(activeId) {
   navLinks.forEach(link => {
       link.classList.remove('active');
       if (link.getAttribute('href') === `#${activeId}`) {
           link.classList.add('active');
       }
   });
}

// Scroll reveal animation
function initScrollReveal() {
   const revealElements = document.querySelectorAll('.reveal-up');
   const revealObserver = new IntersectionObserver(
       (entries) => {
           entries.forEach((entry, index) => {
               if (entry.isIntersecting) {
                   setTimeout(() => {
                       entry.target.classList.add('revealed');
                   }, index * 100);
               }
           });
       },
       { threshold: 0.1 }
   );
   
   revealElements.forEach(element => revealObserver.observe(element));
}

// Particle animation
function initParticles() {
   const canvas = document.querySelector('.particle-canvas');
   const ctx = canvas.getContext('2d');
   
   function resizeCanvas() {
       canvas.width = window.innerWidth;
       canvas.height = window.innerHeight;
   }
   
   resizeCanvas();
   window.addEventListener('resize', resizeCanvas);
   
   // Create particles
   for (let i = 0; i < 50; i++) {
       particles.push({
           x: Math.random() * canvas.width,
           y: Math.random() * canvas.height,
           vx: (Math.random() - 0.5) * 0.5,
           vy: (Math.random() - 0.5) * 0.5,
           size: Math.random() * 2 + 1
       });
   }
   
   function animateParticles() {
       ctx.clearRect(0, 0, canvas.width, canvas.height);
       
       particles.forEach(particle => {
           // Update position
           particle.x += particle.vx;
           particle.y += particle.vy;
           
           // Wrap around screen
           if (particle.x < 0) particle.x = canvas.width;
           if (particle.x > canvas.width) particle.x = 0;
           if (particle.y < 0) particle.y = canvas.height;
           if (particle.y > canvas.height) particle.y = 0;
           
           // Draw particle
           ctx.beginPath();
           ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
           ctx.fillStyle = currentTheme === 'dark' 
               ? 'rgba(255, 255, 255, 0.1)' 
               : 'rgba(0, 0, 0, 0.1)';
           ctx.fill();
       });
       
       // Draw connections
       particles.forEach((particle, i) => {
           particles.slice(i + 1).forEach(otherParticle => {
               const dx = particle.x - otherParticle.x;
               const dy = particle.y - otherParticle.y;
               const distance = Math.sqrt(dx * dx + dy * dy);
               
               if (distance < 100) {
                   ctx.beginPath();
                   ctx.moveTo(particle.x, particle.y);
                   ctx.lineTo(otherParticle.x, otherParticle.y);
                   ctx.strokeStyle = currentTheme === 'dark' 
                       ? `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})` 
                       : `rgba(0, 0, 0, ${0.1 * (1 - distance / 100)})`;
                   ctx.stroke();
               }
           });
       });
       
       animationId = requestAnimationFrame(animateParticles);
   }
   
   animateParticles();
}

// Magnetic buttons effect
function initMagneticButtons() {
   const magneticElements = document.querySelectorAll('.magnetic-btn');
   
   magneticElements.forEach(element => {
       element.addEventListener('mousemove', (e) => {
           const rect = element.getBoundingClientRect();
           const x = e.clientX - rect.left - rect.width / 2;
           const y = e.clientY - rect.top - rect.height / 2;
           
           element.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
       });
       
       element.addEventListener('mouseleave', () => {
           element.style.transform = 'translate(0px, 0px)';
       });
   });
}

// Cursor effects
function initCursorEffects() {
   document.addEventListener('mousemove', (e) => {
       mouseX = e.clientX;
       mouseY = e.clientY;
       
       if (isCursorAuraActive) {
           cursorAura.style.left = mouseX + 'px';
           cursorAura.style.top = mouseY + 'px';
       }
       
       if (isStickmanActive) {
           stickmanCursor.style.left = (mouseX - 20) + 'px';
           stickmanCursor.style.top = (mouseY - 30) + 'px';
       }
   });
}

// Interactive controls
function initInteractiveControls() {
   stickmanToggle.addEventListener('change', (e) => {
       isStickmanActive = e.target.checked;
       stickmanCursor.classList.toggle('active', isStickmanActive);
       if (isStickmanActive) {
           document.body.style.cursor = 'none';
       } else {
           document.body.style.cursor = 'auto';
       }
   });
   
   cursorAuraToggle.addEventListener('change', (e) => {
       isCursorAuraActive = e.target.checked;
       cursorAura.classList.toggle('active', isCursorAuraActive);
   });
   
   // Interactive toys
   const toyCards = document.querySelectorAll('.toy-card');
   toyCards.forEach(card => {
       card.addEventListener('click', () => {
           const toyType = card.getAttribute('data-toy');
           openToyModal(toyType);
       });
   });
}

// Modal system
function initModals() {
   const modals = document.querySelectorAll('.modal-overlay');
   const closeButtons = document.querySelectorAll('.modal-close');
   
   closeButtons.forEach(button => {
       button.addEventListener('click', closeModal);
   });
   
   modals.forEach(modal => {
       modal.addEventListener('click', (e) => {
           if (e.target === modal) {
               closeModal();
           }
       });
   });
   
   document.addEventListener('keydown', (e) => {
       if (e.key === 'Escape') {
           closeModal();
       }
   });
}

function openModal(modalId, content) {
   const modal = document.getElementById(modalId);
   const modalBody = modal.querySelector('.modal-body');
   modalBody.innerHTML = content;
   modal.classList.add('active');
   document.body.style.overflow = 'hidden';
}

function closeModal() {
   const activeModal = document.querySelector('.modal-overlay.active');
   if (activeModal) {
       activeModal.classList.remove('active');
       document.body.style.overflow = 'auto';
   }
}

// Render functions
function renderProjects() {
   const container = document.getElementById('projects-container');
   container.innerHTML = projectsData.map(project => `
       <div class="project-card reveal-up" data-category="${project.category}" data-project-id="${project.id}">
           <h3>${project.title}</h3>
           <p>${project.description}</p>
           <div class="project-tags">
               ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
           </div>
           <div class="project-links">
               ${project.links.github ? `<a href="${project.links.github}" class="project-link" target="_blank" rel="noopener">GitHub</a>` : ''}
               ${project.links.demo ? `<a href="${project.links.demo}" class="project-link" target="_blank" rel="noopener">Live Demo</a>` : ''}
               ${project.links.paper ? `<a href="${project.links.paper}" class="project-link" target="_blank" rel="noopener">Paper</a>` : ''}
           </div>
       </div>
   `).join('');
   
   // Add click handlers for project modals
   const projectCards = container.querySelectorAll('.project-card');
   projectCards.forEach(card => {
       card.addEventListener('click', (e) => {
           if (!e.target.closest('.project-link')) {
               const projectId = parseInt(card.getAttribute('data-project-id'));
               openProjectModal(projectId);
           }
       });
   });
}

function renderBlog() {
   const container = document.getElementById('blog-container');
   container.innerHTML = blogData.map(post => `
       <div class="blog-card reveal-up" data-post-id="${post.id}">
           <div class="blog-card-header">
               <h3>${post.title}</h3>
               <div class="blog-card-meta">
                   <span>${post.date}</span>
                   <span>${post.readTime}</span>
               </div>
           </div>
           <div class="blog-card-body">
               <p class="blog-card-excerpt">${post.excerpt}</p>
               <div class="blog-card-tags">
                   ${post.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('')}
               </div>
           </div>
       </div>
   `).join('');
   
   // Add click handlers for blog modals
   const blogCards = container.querySelectorAll('.blog-card');
   blogCards.forEach(card => {
       card.addEventListener('click', () => {
           const postId = parseInt(card.getAttribute('data-post-id'));
           openBlogModal(postId);
       });
   });
}

function renderHobbies() {
   const container = document.getElementById('hobbies-container');
   container.innerHTML = hobbiesData.map(hobby => `
       <div class="hobby-item reveal-up" style="height: ${hobby.height}px;">
           <div class="hobby-image">${hobby.emoji}</div>
           <div class="hobby-caption">
               <h3>${hobby.title}</h3>
               <p>${hobby.description}</p>
           </div>
       </div>
   `).join('');
}

function renderTimeline() {
   const container = document.getElementById('timeline-container');
   container.innerHTML = timelineData.map(item => `
       <div class="timeline-item reveal-up">
           <div class="timeline-node"></div>
           <div class="timeline-content">
               <div class="timeline-date">${item.date}</div>
               <h3>${item.title}</h3>
               <p>${item.description}</p>
           </div>
       </div>
   `).join('');
}

function renderSkills() {
   const container = document.getElementById('skills-container');
   container.innerHTML = skillsData.map(skill => 
       `<span class="skill-chip">${skill}</span>`
   ).join('');
}

// Modal content generators
function openProjectModal(projectId) {
   const project = projectsData.find(p => p.id === projectId);
   if (!project) return;
   
   const content = `
       <h2>${project.title}</h2>
       <p>${project.details.overview}</p>
       <h3>Technology Stack</h3>
       <div class="project-tags">
           ${project.details.stack.map(tech => `<span class="project-tag">${tech}</span>`).join('')}
       </div>
       <h3>Key Features</h3>
       <ul>
           ${project.details.features.map(feature => `<li>${feature}</li>`).join('')}
       </ul>
       <div class="project-links" style="margin-top: 2rem;">
           ${project.links.github ? `<a href="${project.links.github}" class="cta-btn primary" target="_blank" rel="noopener">View on GitHub</a>` : ''}
           ${project.links.demo ? `<a href="${project.links.demo}" class="cta-btn secondary" target="_blank" rel="noopener">Live Demo</a>` : ''}
       </div>
   `;
   
   openModal('project-modal', content);
}

function openBlogModal(postId) {
   const post = blogData.find(p => p.id === postId);
   if (!post) return;
   
   const content = `
       <h2>${post.title}</h2>
       <div class="blog-card-meta" style="margin-bottom: 1.5rem;">
           <span>${post.date}</span>
           <span>${post.readTime}</span>
       </div>
       <div class="blog-card-tags" style="margin-bottom: 1.5rem;">
           ${post.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('')}
       </div>
       <p>${post.content}</p>
   `;
   
   openModal('blog-modal', content);
}

function openToyModal(toyType) {
   let content = '';
   
   switch(toyType) {
       case 'bouncing-balls':
           content = `
               <h2>Bouncing Balls Physics</h2>
               <canvas id="balls-canvas" width="600" height="400" style="border: 1px solid var(--border); border-radius: 8px;"></canvas>
               <div style="margin-top: 1rem;">
                   <button id="add-ball" class="cta-btn primary">Add Ball</button>
                   <button id="reset-balls" class="cta-btn secondary">Reset</button>
               </div>
           `;
           break;
       case 'typing-test':
           content = `
               <h2>Typing Test</h2>
               <div id="typing-test-container">
                   <p id="test-text">The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet at least once.</p>
                   <textarea id="typing-input" placeholder="Start typing here..." rows="4" cols="50"></textarea>
                   <div id="typing-stats">
                       <div>WPM: <span id="wpm">0</span></div>
                       <div>Accuracy: <span id="accuracy">100%</span></div>
                       <div>Time: <span id="timer">0</span>s</div>
                   </div>
                   <button id="restart-test" class="cta-btn primary">Restart</button>
               </div>
           `;
           break;
       case 'simon-game':
           content = `
               <h2>Simon Says</h2>
               <div id="simon-game">
                   <div id="simon-board">
                       <div class="simon-button" data-color="red"></div>
                       <div class="simon-button" data-color="blue"></div>
                       <div class="simon-button" data-color="yellow"></div>
                       <div class="simon-button" data-color="green"></div>
                   </div>
                   <div id="simon-info">
                       <div>Score: <span id="simon-score">0</span></div>
                       <button id="simon-start" class="cta-btn primary">Start Game</button>
                   </div>
               </div>
           `;
           break;
   }
   
   openModal('toy-modal', content);
   
   // Initialize toy after modal opens
   setTimeout(() => {
       initToy(toyType);
   }, 100);
}

function initToy(toyType) {
   switch(toyType) {
       case 'bouncing-balls':
           initBouncingBalls();
           break;
       case 'typing-test':
           initTypingTest();
           break;
       case 'simon-game':
           initSimonGame();
           break;
   }
}

// Interactive toys implementations
function initBouncingBalls() {
   const canvas = document.getElementById('balls-canvas');
   const ctx = canvas.getContext('2d');
   const balls = [];
   let animating = true;
   
   class Ball {
       constructor(x, y) {
           this.x = x;
           this.y = y;
           this.vx = (Math.random() - 0.5) * 8;
           this.vy = (Math.random() - 0.5) * 8;
           this.radius = Math.random() * 20 + 10;
           this.color = `hsl(${Math.random() * 360}, 50%, 50%)`;
           this.gravity = 0.2;
           this.bounce = 0.8;
       }
       
       update() {
           this.vy += this.gravity;
           this.x += this.vx;
           this.y += this.vy;
           
           if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
               this.vx *= -this.bounce;
               this.x = Math.max(this.radius, Math.min(canvas.width - this.radius, this.x));
           }
           
           if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
               this.vy *= -this.bounce;
               this.y = Math.max(this.radius, Math.min(canvas.height - this.radius, this.y));
           }
       }
       
       draw() {
           ctx.beginPath();
           ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
           ctx.fillStyle = this.color;
           ctx.fill();
       }
   }
   
   function animate() {
       if (!animating) return;
       
       ctx.clearRect(0, 0, canvas.width, canvas.height);
       balls.forEach(ball => {
           ball.update();
           ball.draw();
       });
       requestAnimationFrame(animate);
   }
   
   // Add initial balls
   for (let i = 0; i < 5; i++) {
       balls.push(new Ball(Math.random() * canvas.width, Math.random() * canvas.height));
   }
   
   animate();
   
   document.getElementById('add-ball').addEventListener('click', () => {
       balls.push(new Ball(Math.random() * canvas.width, 50));
   });
   
   document.getElementById('reset-balls').addEventListener('click', () => {
       balls.length = 0;
       for (let i = 0; i < 5; i++) {
           balls.push(new Ball(Math.random() * canvas.width, Math.random() * canvas.height));
       }
   });
}

function initTypingTest() {
   const testText = document.getElementById('test-text').textContent;
   const typingInput = document.getElementById('typing-input');
   const wpmSpan = document.getElementById('wpm');
   const accuracySpan = document.getElementById('accuracy');
   const timerSpan = document.getElementById('timer');
   
   let startTime = null;
   let timerInterval = null;
   
   function startTest() {
       if (!startTime) {
           startTime = Date.now();
           timerInterval = setInterval(updateTimer, 1000);
       }
   }
   
   function updateTimer() {
       const elapsed = Math.floor((Date.now() - startTime) / 1000);
       timerSpan.textContent = elapsed;
       
       const wordsTyped = typingInput.value.trim().split(/\s+/).length;
       const wpm = Math.round((wordsTyped / elapsed) * 60);
       wpmSpan.textContent = wpm || 0;
   }
   
   function calculateAccuracy() {
       const typed = typingInput.value;
       const correct = testText.slice(0, typed.length);
       let correctChars = 0;
       
       for (let i = 0; i < typed.length; i++) {
           if (typed[i] === correct[i]) {
               correctChars++;
           }
       }
       
       const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
       accuracySpan.textContent = accuracy + '%';
   }
   
   typingInput.addEventListener('input', () => {
       startTest();
       calculateAccuracy();
   });
   
   document.getElementById('restart-test').addEventListener('click', () => {
       typingInput.value = '';
       startTime = null;
       clearInterval(timerInterval);
       wpmSpan.textContent = '0';
       accuracySpan.textContent = '100%';
       timerSpan.textContent = '0';
   });
}

function initSimonGame() {
   const buttons = document.querySelectorAll('.simon-button');
   const startBtn = document.getElementById('simon-start');
   const scoreSpan = document.getElementById('simon-score');
   
   let sequence = [];
   let playerSequence = [];
   let level = 0;
   let gameActive = false;
   
   const colors = ['red', 'blue', 'yellow', 'green'];
   
   function playSequence() {
       let i = 0;
       const interval = setInterval(() => {
           flashButton(sequence[i]);
           i++;
           if (i >= sequence.length) {
               clearInterval(interval);
               gameActive = true;
           }
       }, 600);
   }
   
   function flashButton(color) {
       const button = document.querySelector(`[data-color="${color}"]`);
       button.style.opacity = '1';
       button.style.transform = 'scale(0.95)';
       setTimeout(() => {
           button.style.opacity = '0.7';
           button.style.transform = 'scale(1)';
       }, 300);
   }
   
   function nextLevel() {
       level++;
       playerSequence = [];
       const randomColor = colors[Math.floor(Math.random() * 4)];
       sequence.push(randomColor);
       scoreSpan.textContent = level;
       gameActive = false;
       setTimeout(playSequence, 1000);
   }
   
   function gameOver() {
       alert(`Game Over! Final score: ${level}`);
       sequence = [];
       playerSequence = [];
       level = 0;
       gameActive = false;
       scoreSpan.textContent = '0';
   }
   
   buttons.forEach(button => {
       button.addEventListener('click', () => {
           if (!gameActive) return;
           
           const color = button.getAttribute('data-color');
           playerSequence.push(color);
           flashButton(color);
           
           const currentIndex = playerSequence.length - 1;
           if (playerSequence[currentIndex] !== sequence[currentIndex]) {
               gameOver();
               return;
           }
           
           if (playerSequence.length === sequence.length) {
               gameActive = false;
               setTimeout(nextLevel, 1000);
           }
       });
   });
   
   startBtn.addEventListener('click', () => {
       sequence = [];
       playerSequence = [];
       level = 0;
       gameActive = false;
       nextLevel();
   });
   
   // Add styles for Simon game
   const style = document.createElement('style');
   style.textContent = `
       #simon-board {
           display: grid;
           grid-template-columns: 1fr 1fr;
           gap: 10px;
           width: 300px;
           height: 300px;
           margin: 0 auto 2rem;
       }
       
       .simon-button {
           border-radius: 20px;
           cursor: pointer;
           opacity: 0.7;
           transition: all 0.3s ease;
       }
       
       .simon-button[data-color="red"] { background: #ff4444; }
       .simon-button[data-color="blue"] { background: #4444ff; }
       .simon-button[data-color="yellow"] { background: #ffff44; }
       .simon-button[data-color="green"] { background: #44ff44; }
       
       .simon-button:hover {
           opacity: 1;
           transform: scale(1.05);
       }
       
       #simon-info {
           text-align: center;
       }
       
       #simon-score {
           font-size: 1.5rem;
           font-weight: bold;
           color: var(--accent);
       }
       
       #typing-test-container textarea {
           width: 100%;
           margin: 1rem 0;
           padding: 1rem;
           border: 1px solid var(--border);
           border-radius: 8px;
           background: var(--bg-primary);
           color: var(--text-primary);
           font-family: monospace;
           font-size: 1rem;
           resize: vertical;
       }
       
       #typing-stats {
           display: flex;
           gap: 2rem;
           justify-content: center;
           margin: 1rem 0;
           font-size: 1.1rem;
       }
       
       #typing-stats span {
           font-weight: bold;
           color: var(--accent);
       }
       
       #test-text {
           background: var(--bg-secondary);
           padding: 1rem;
           border-radius: 8px;
           margin-bottom: 1rem;
           font-family: monospace;
           line-height: 1.6;
       }
   `;
   document.head.appendChild(style);
}

// Filters and search
function initFilters() {
   const filterTags = document.querySelectorAll('.filter-tag');
   
   filterTags.forEach(tag => {
       tag.addEventListener('click', () => {
           // Remove active class from all tags
           filterTags.forEach(t => t.classList.remove('active'));
           // Add active class to clicked tag
           tag.classList.add('active');
           
           const filter = tag.getAttribute('data-filter');
           filterProjects(filter);
       });
   });
}

function filterProjects(category) {
   const projectCards = document.querySelectorAll('.project-card');
   
   projectCards.forEach(card => {
       const cardCategory = card.getAttribute('data-category');
       if (category === 'all' || cardCategory === category) {
           card.style.display = 'block';
           setTimeout(() => {
               card.style.opacity = '1';
               card.style.transform = 'translateY(0)';
           }, 100);
       } else {
           card.style.opacity = '0';
           card.style.transform = 'translateY(20px)';
           setTimeout(() => {
               card.style.display = 'none';
           }, 300);
       }
   });
}

function initSearch() {
   const projectSearch = document.querySelector('#engineering .search-input');
   const blogSearch = document.querySelector('#blog .search-input');
   
   if (projectSearch) {
       projectSearch.addEventListener('input', (e) => {
           searchProjects(e.target.value.toLowerCase());
       });
   }
   
   if (blogSearch) {
       blogSearch.addEventListener('input', (e) => {
           searchBlog(e.target.value.toLowerCase());
       });
   }
}

function searchProjects(query) {
   const projectCards = document.querySelectorAll('.project-card');
   
   projectCards.forEach(card => {
       const title = card.querySelector('h3').textContent.toLowerCase();
       const description = card.querySelector('p').textContent.toLowerCase();
       const tags = Array.from(card.querySelectorAll('.project-tag')).map(tag => tag.textContent.toLowerCase());
       
       const matches = title.includes(query) || 
                      description.includes(query) || 
                      tags.some(tag => tag.includes(query));
       
       if (matches || query === '') {
           card.style.display = 'block';
           setTimeout(() => {
               card.style.opacity = '1';
               card.style.transform = 'translateY(0)';
           }, 100);
       } else {
           card.style.opacity = '0';
           card.style.transform = 'translateY(20px)';
           setTimeout(() => {
               card.style.display = 'none';
           }, 300);
       }
   });
}

function searchBlog(query) {
   const blogCards = document.querySelectorAll('.blog-card');
   
   blogCards.forEach(card => {
       const title = card.querySelector('h3').textContent.toLowerCase();
       const excerpt = card.querySelector('.blog-card-excerpt').textContent.toLowerCase();
       const tags = Array.from(card.querySelectorAll('.blog-tag')).map(tag => tag.textContent.toLowerCase());
       
       const matches = title.includes(query) || 
                      excerpt.includes(query) || 
                      tags.some(tag => tag.includes(query));
       
       if (matches || query === '') {
           card.style.display = 'block';
           setTimeout(() => {
               card.style.opacity = '1';
               card.style.transform = 'translateY(0)';
           }, 100);
       } else {
           card.style.opacity = '0';
           card.style.transform = 'translateY(20px)';
           setTimeout(() => {
               card.style.display = 'none';
           }, 300);
       }
   });
}

// Contact form
function initContactForm() {
   const form = document.querySelector('.form');
   
   form.addEventListener('submit', (e) => {
       e.preventDefault();
       
       // Get form data
       const formData = new FormData(form);
       const name = formData.get('name');
       const email = formData.get('email');
       const message = formData.get('message');
       
       // Basic validation
       if (!name || !email || !message) {
           alert('Please fill in all fields.');
           return;
       }
       
       // Submit to Formspree (in a real implementation, you'd update the action URL)
       fetch(form.action, {
           method: 'POST',
           body: formData,
           headers: {
               'Accept': 'application/json'
           }
       })
       .then(response => {
           if (response.ok) {
               alert('Thank you! Your message has been sent.');
               form.reset();
           } else {
               alert('Oops! There was a problem submitting your form.');
           }
       })
       .catch(error => {
           alert('Oops! There was a problem submitting your form.');
       });
   });
}

// Parallax effects
function initParallax() {
   const parallaxElements = document.querySelectorAll('[data-parallax]');
   
   window.addEventListener('scroll', () => {
       const scrolled = window.pageYOffset;
       
       parallaxElements.forEach(element => {
           const rate = parseFloat(element.getAttribute('data-parallax'));
           const yPos = -(scrolled * rate);
           element.style.transform = `translateY(${yPos}px)`;
       });
   });
}

// Disable animations for reduced motion
function disableAnimations() {
   // Stop particle animation
   if (animationId) {
       cancelAnimationFrame(animationId);
   }
   
   // Hide particle canvas
   const canvas = document.querySelector('.particle-canvas');
   if (canvas) {
       canvas.style.display = 'none';
   }
   
   // Disable reveal animations
   const revealElements = document.querySelectorAll('.reveal-up');
   revealElements.forEach(element => {
       element.classList.add('revealed');
   });
   
   // Disable floating badges animation
   const floatingBadges = document.querySelectorAll('.floating-badge');
   floatingBadges.forEach(badge => {
       badge.style.animation = 'none';
   });
   
   // Disable scroll arrow animation
   const scrollArrow = document.querySelector('.scroll-arrow');
   if (scrollArrow) {
       scrollArrow.style.animation = 'none';
   }
}

// Utility functions
function debounce(func, wait) {
   let timeout;
   return function executedFunction(...args) {
       const later = () => {
           clearTimeout(timeout);
           func(...args);
       };
       clearTimeout(timeout);
       timeout = setTimeout(later, wait);
   };
}

function throttle(func, limit) {
   let lastFunc;
   let lastRan;
   return function() {
       const context = this;
       const args = arguments;
       if (!lastRan) {
           func.apply(context, args);
           lastRan = Date.now();
       } else {
           clearTimeout(lastFunc);
           lastFunc = setTimeout(function() {
               if ((Date.now() - lastRan) >= limit) {
                   func.apply(context, args);
                   lastRan = Date.now();
               }
           }, limit - (Date.now() - lastRan));
       }
   }
}

// Performance optimizations
const debouncedSearch = debounce((query, type) => {
   if (type === 'projects') {
       searchProjects(query);
   } else if (type === 'blog') {
       searchBlog(query);
   }
}, 300);

// Initialize parallax with throttling
window.addEventListener('scroll', throttle(() => {
   if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
       initParallax();
   }
}, 16));

// Lazy loading for images (if any were added)
function initLazyLoading() {
   const images = document.querySelectorAll('img[data-src]');
   
   if ('IntersectionObserver' in window) {
       const imageObserver = new IntersectionObserver((entries) => {
           entries.forEach(entry => {
               if (entry.isIntersecting) {
                   const img = entry.target;
                   img.src = img.dataset.src;
                   img.classList.remove('lazy');
                   imageObserver.unobserve(img);
               }
           });
       });
       
       images.forEach(img => imageObserver.observe(img));
   } else {
       // Fallback for older browsers
       images.forEach(img => {
           img.src = img.dataset.src;
           img.classList.remove('lazy');
       });
   }
}

// Initialize lazy loading if there are any lazy images
document.addEventListener('DOMContentLoaded', initLazyLoading);

// Error handling
window.addEventListener('error', (e) => {
   console.error('An error occurred:', e.error);
});

// Service worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
   window.addEventListener('load', () => {
       navigator.serviceWorker.register('/sw.js')
           .then(registration => {
               console.log('SW registered: ', registration);
           })
           .catch(registrationError => {
               console.log('SW registration failed: ', registrationError);
           });
   });
}

// Analytics (placeholder for Google Analytics or similar)
function trackEvent(action, category, label) {
   // gtag('event', action, {
   //     event_category: category,
   //     event_label: label
   // });
   console.log('Event tracked:', action, category, label);
}

// Track navigation clicks
document.addEventListener('click', (e) => {
   if (e.target.matches('.nav-link')) {
       trackEvent('click', 'navigation', e.target.textContent);
   }
   
   if (e.target.matches('.cta-btn')) {
       trackEvent('click', 'cta', e.target.textContent);
   }
   
   if (e.target.matches('.project-card')) {
       trackEvent('click', 'project', e.target.querySelector('h3').textContent);
   }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
   if (animationId) {
       cancelAnimationFrame(animationId);
   }
});