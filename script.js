// Navigation functionality
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', scrollActive);

// Smooth scroll for anchor links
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

// Animated counter for stats
function animateCounter(element, target, duration = 2000) {
    const isDecimal = target % 1 !== 0;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = isDecimal ? target.toFixed(1) : target;
            clearInterval(timer);
        } else {
            element.textContent = isDecimal ? start.toFixed(1) : Math.floor(start);
        }
    }, 16);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Animate counters when stats section is visible
            if (entry.target.classList.contains('stat-number')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                if (!entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    animateCounter(entry.target, target);
                }
            }
        }
    });
}, observerOptions);

// Observe all reveal elements
document.querySelectorAll('.reveal, .stat-number').forEach(el => {
    observer.observe(el);
});

// Fallback Projects Data (used when JSON file can't be loaded)
const fallbackProjectsData = [
    {
        "title": "DGIPR-Electronic Media Monitoring System",
        "description": [
            "Fine-tuned a CRNN model for Urdu text recognition using PyTorch, achieving a WER of 0.06",
            "Deployed in real-time to extract text from live news streams including YouTube and DVR broadcasts",
            "Integrated LLMs for summarizing, classifying, and performing QA on extracted news content using RAG"
        ],
        "tech": ["PyTorch", "FastAPI", "PostgreSQL", "Docker", "OpenCV", "Kafka", "Qdrant", "S3", "RAG", "LLMs"],
        "github": "https://github.com/abrarAhmed-Real",
        "demo": "https://ieeexplore.ieee.org/document/10445262"
    },
    {
        "title": "Forecastly.AI",
        "description": [
            "Sales forecasting system utilizing Databricks with ML models including Random Forest, XGBoost, Prophet, ARIMA, SARIMA, and a hybrid model",
            "Achieved a low Mean Squared Error (MSE) of 0.2, demonstrating high model accuracy"
        ],
        "tech": ["Python", "Databricks", "XGBoost", "Prophet", "ARIMA", "Pandas", "ML"],
        "github": "https://github.com/abrarAhmed-Real",
        "demo": ""
    },
    {
        "title": "AI-Powered Conversational Agents",
        "description": [
            "Built AI-powered conversational agents using OpenAI GPT APIs",
            "Developed a scam detection system and a supplier bot for dynamic product negotiation",
            "Implemented fraud detection automation"
        ],
        "tech": ["OpenAI GPT", "FastAPI", "PostgreSQL", "AWS EC2", "LLMs"],
        "github": "https://github.com/abrarAhmed-Real",
        "demo": ""
    },
    {
        "title": "ML Model Deployment Pipeline",
        "description": [
            "Deployed ML models via FastAPI (speech-to-text, text-to-speech, image editing)",
            "Dockerized models on GPU containers",
            "Automated deployment with a Jenkins CI/CD pipeline"
        ],
        "tech": ["FastAPI", "Docker", "Jenkins", "GPU", "MLOps", "CI/CD"],
        "github": "https://github.com/abrarAhmed-Real",
        "demo": ""
    },
    {
        "title": "Agentic Workflow with RAG",
        "description": [
            "Created an agentic workflow with sub-agents using Gemini 2.0 Flash for document retrieval, RAG calls and QA",
            "Automated agent evaluation using DeepEval and Google Vertex AI Evaluation"
        ],
        "tech": ["PydanticAI", "Gemini 2.0", "RAG", "DeepEval", "Vertex AI", "DSPy"],
        "github": "https://github.com/abrarAhmed-Real",
        "demo": ""
    },
    {
        "title": "Urdu Abusive Language Detection",
        "description": [
            "Research project on abusive language detection in Urdu text using deep learning and attention mechanisms",
            "Published in IEEE Access journal"
        ],
        "tech": ["PyTorch", "NLP", "BERT", "LSTM", "Deep Learning", "Research"],
        "github": "https://github.com/abrarAhmed-Real",
        "demo": "https://ieeexplore.ieee.org/document/10445262"
    }
];

// Load and Render Projects from JSON
async function loadProjects() {
    try {
        const response = await fetch('projects.json', {
            cache: 'no-cache',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const projectsData = await response.json();
        
        if (!Array.isArray(projectsData)) {
            throw new Error('Invalid JSON format: expected an array');
        }
        
        renderProjects(projectsData);
    } catch (error) {
        console.warn('Could not load projects.json, using fallback data:', error.message);
        // Use fallback data when JSON file can't be loaded (e.g., opening file directly)
        renderProjects(fallbackProjectsData);
    }
}

// Render Projects
function renderProjects(projectsData) {
    const projectsGrid = document.getElementById('projects-grid');
    
    if (!projectsGrid) return;
    
    // Clear existing content
    projectsGrid.innerHTML = '';
    
    projectsData.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        // Handle description as array (bullet points) or string (backward compatibility)
        const descriptionHTML = Array.isArray(project.description)
            ? `<ul class="project-description-list">${project.description.map(item => `<li>${item}</li>`).join('')}</ul>`
            : `<p class="project-description">${project.description}</p>`;
        
        projectCard.innerHTML = `
            <div class="project-image">
                <i class="fas fa-laptop-code"></i>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                ${descriptionHTML}
                <div class="project-tech">
                    ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.github}" target="_blank" class="project-link">
                        <i class="fab fa-github"></i> Code
                    </a>
                    ${project.demo && project.demo.trim() !== '' ? `<a href="${project.demo}" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i> Demo
                    </a>` : ''}
                </div>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

// Fallback Experience Data (used when JSON file can't be loaded)
const fallbackExperienceData = [
    {
        "date": "Feb 2025 - Present",
        "title": "Software Engineer (AI/ML)",
        "company": "Softbuilds | Islamabad, Pakistan",
        "description": [
            "Used PydanticAI to create an agentic workflow with sub-agents using Gemini 2.0 Flash for document retrieval, RAG calls and QA",
            "Automated agent evaluation using DeepEval and Google Vertex AI Evaluation",
            "Built FastAPI endpoints for legal document classification using Gemini model",
            "Performed prompt optimization using DSPy and Google Vertex AI Prompt Optimizer",
            "Set up APScheduler to fetch and index files from GCP buckets for RAG URL mapping"
        ]
    },
    {
        "date": "Feb 2024 - Feb 2025",
        "title": "ML Engineer",
        "company": "K2X Tech | Peshawar, Pakistan",
        "description": [
            "Worked on cutting-edge AI projects, fine-tuning models for tasks like text recognition, object detection, sentiment analysis, image generation, chatbots, virtual assistants, and generative AI using LLMs",
            "Built AI-powered conversational agents using OpenAI GPT APIs",
            "Designed backend systems with FastAPI and PostgreSQL",
            "Deployed ML models via FastAPI, dockerized on GPU containers, and automated with Jenkins CI/CD pipeline"
        ]
    },
    {
        "date": "Aug 2022 - Feb 2024",
        "title": "Research Assistant",
        "company": "DIP LAB ICUP | Peshawar, Pakistan",
        "description": [
            "Collaborated with supervisor for the creation and preprocessing of large-scale datasets for NLP tasks, including dataset for Urdu abusive language detection",
            "Conducted research and experiments with advanced AI algorithms including ANN, RNN, CNN, LSTM, BERT, GPT",
            "Applied NLP techniques such as sentiment analysis, Named Entity Recognition (NER), zero-shot classification, and Part-of-Speech (POS) tagging",
            "Published research article on machine learning techniques",
            "Reviewed academic manuscripts in the NLP field"
        ]
    }
];

// Load and Render Experience from JSON
async function loadExperience() {
    try {
        const response = await fetch('experience.json', {
            cache: 'no-cache',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const experienceData = await response.json();
        
        if (!Array.isArray(experienceData)) {
            throw new Error('Invalid JSON format: expected an array');
        }
        
        renderExperience(experienceData);
    } catch (error) {
        console.warn('Could not load experience.json, using fallback data:', error.message);
        // Use fallback data when JSON file can't be loaded (e.g., opening file directly)
        renderExperience(fallbackExperienceData);
    }
}

// Fallback Skills Data (used when JSON file can't be loaded)
const fallbackSkillsData = {
    "categories": [
        {
            "title": "Programming Languages",
            "skills": [
                {"name": "Python", "icon": "fab fa-python"},
                {"name": "JavaScript", "icon": "fab fa-js"},
                {"name": "Java", "icon": "fab fa-java"},
                {"name": "C++", "icon": "fas fa-code"}
            ]
        },
        {
            "title": "ML/AI Frameworks",
            "skills": [
                {"name": "PyTorch", "icon": "fas fa-brain"},
                {"name": "TensorFlow", "icon": "fas fa-brain"},
                {"name": "Transformers", "icon": "fas fa-brain"},
                {"name": "LangChain", "icon": "fas fa-brain"},
                {"name": "LlamaIndex", "icon": "fas fa-brain"},
                {"name": "PydanticAI", "icon": "fas fa-brain"},
                {"name": "Scikit-Learn", "icon": "fas fa-brain"}
            ]
        },
        {
            "title": "Backend & Databases",
            "skills": [
                {"name": "FastAPI", "icon": "fas fa-server"},
                {"name": "Flask", "icon": "fas fa-server"},
                {"name": "PostgreSQL", "icon": "fas fa-database"},
                {"name": "MongoDB", "icon": "fas fa-database"},
                {"name": "MySQL", "icon": "fas fa-database"},
                {"name": "Qdrant", "icon": "fas fa-database"}
            ]
        },
        {
            "title": "NLP & Computer Vision",
            "skills": [
                {"name": "LLMs", "icon": "fas fa-language"},
                {"name": "BERT", "icon": "fas fa-language"},
                {"name": "GPT", "icon": "fas fa-language"},
                {"name": "OpenCV", "icon": "fas fa-eye"},
                {"name": "Object Detection", "icon": "fas fa-eye"},
                {"name": "Image Classification", "icon": "fas fa-eye"}
            ]
        },
        {
            "title": "Tools & Cloud",
            "skills": [
                {"name": "Docker", "icon": "fab fa-docker"},
                {"name": "AWS", "icon": "fab fa-aws"},
                {"name": "GCP", "icon": "fab fa-google"},
                {"name": "Git", "icon": "fab fa-git-alt"},
                {"name": "Jenkins", "icon": "fas fa-tools"},
                {"name": "MLflow", "icon": "fas fa-tools"}
            ]
        }
    ]
};

// Load and Render Skills from JSON
async function loadSkills() {
    try {
        const response = await fetch('skills.json', {
            cache: 'no-cache',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const skillsData = await response.json();
        
        if (!skillsData.categories || !Array.isArray(skillsData.categories)) {
            throw new Error('Invalid JSON format: expected categories array');
        }
        
        renderSkills(skillsData.categories);
    } catch (error) {
        console.warn('Could not load skills.json, using fallback data:', error.message);
        // Use fallback data when JSON file can't be loaded (e.g., opening file directly)
        renderSkills(fallbackSkillsData.categories);
    }
}

// Render Skills
function renderSkills(categories) {
    const skillsGrid = document.getElementById('skills-grid');
    
    if (!skillsGrid) return;
    
    // Clear existing content
    skillsGrid.innerHTML = '';
    
    categories.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'skill-category';
        
        const categoryTitle = document.createElement('h3');
        categoryTitle.className = 'skill-category-title';
        categoryTitle.textContent = category.title;
        
        const skillItems = document.createElement('div');
        skillItems.className = 'skill-items';
        
        category.skills.forEach(skill => {
            const skillItem = document.createElement('div');
            skillItem.className = 'skill-item';
            
            skillItem.innerHTML = `
                <i class="${skill.icon}"></i>
                <span>${skill.name}</span>
            `;
            
            skillItems.appendChild(skillItem);
        });
        
        categoryDiv.appendChild(categoryTitle);
        categoryDiv.appendChild(skillItems);
        skillsGrid.appendChild(categoryDiv);
    });
}

// Render Experience
function renderExperience(experienceData) {
    const timeline = document.getElementById('timeline');
    
    if (!timeline) return;
    
    // Clear existing content
    timeline.innerHTML = '';
    
    experienceData.forEach((exp, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        // Handle description as array (bullet points) or string (backward compatibility)
        const descriptionHTML = Array.isArray(exp.description)
            ? `<ul class="timeline-description-list">${exp.description.map(item => `<li>${item}</li>`).join('')}</ul>`
            : `<p class="timeline-description">${exp.description}</p>`;
        
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-date">${exp.date}</div>
                <h3 class="timeline-title">${exp.title}</h3>
                <p class="timeline-company">${exp.company}</p>
                ${descriptionHTML}
            </div>
        `;
        
        timeline.appendChild(timelineItem);
    });
}

// Contact Form Handler
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Here you would typically send the data to a server
    // For GitHub Pages, you can use a service like Formspree, EmailJS, or Netlify Forms
    console.log('Form submitted:', formData);
    
    // Show success message (you can customize this)
    alert('Thank you for your message! I will get back to you soon.');
    
    // Reset form
    contactForm.reset();
    
    // Example: Using EmailJS (uncomment and configure if needed)
    /*
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message
    })
    .then(() => {
        alert('Message sent successfully!');
        contactForm.reset();
    })
    .catch((error) => {
        console.error('Error:', error);
        alert('Failed to send message. Please try again.');
    });
    */
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    loadExperience();
    loadSkills();
    
    // Set up reveal animations after content is rendered
    setTimeout(() => {
        // Add reveal class to sections for scroll animations
        const sections = document.querySelectorAll('section > *');
        sections.forEach((section, index) => {
            if (!section.classList.contains('reveal')) {
                section.classList.add('reveal');
            }
        });
        
        // Add smooth reveal animations on scroll
        const revealElements = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        revealElements.forEach(element => {
            // Make visible immediately if already in viewport
            const rect = element.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            if (isVisible) {
                element.classList.add('active');
            }
            revealObserver.observe(element);
        });
    }, 100);
});

// Typing effect for hero (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment to enable typing effect on hero title
// const heroTitle = document.querySelector('.hero-title');
// if (heroTitle) {
//     const originalText = heroTitle.textContent;
//     typeWriter(heroTitle, originalText, 100);
// }

