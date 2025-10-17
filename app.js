// Portfolio Website - Full Stack Application
// Simulates backend functionality with in-memory storage

// ===============================
// DATA STORAGE & STATE MANAGEMENT
// ===============================

// In-memory database simulation (since localStorage is not available)
let portfolioData = {
    developer: {
        name: "Shreyash",
        title: "Full-Stack Developer & Tech Entrepreneur",
        email: "iitianshreyash01@gmail.com",
        instagram: "16_hreyash",
        instagram_url: "https://instagram.com/16_hreyash",
        github: "shreyash",
        github_url: "https://github.com/shreyash",
        linkedin_url: "https://linkedin.com/in/shreyash",
        location: "India",
        bio: "Ambitious first-year college student and tech entrepreneur focused on building scalable applications that reach millions of users. Specialized in gaming platforms, AI systems, and innovative web solutions.",
        experience_years: 2,
        projects_completed: 15,
        users_reached: "50k+",
        skills: [
            { name: "Python", level: 92, years: 2, category: "Backend" },
            { name: "JavaScript", level: 88, years: 2, category: "Frontend" },
            { name: "React/Node.js", level: 85, years: 1.5, category: "Full-Stack" },
            { name: "Game Development", level: 87, years: 1.5, category: "Gaming" },
            { name: "AI/Machine Learning", level: 78, years: 1, category: "AI" },
            { name: "Mobile Development", level: 80, years: 1, category: "Mobile" }
        ]
    },
    projects: [
        {
            id: 1,
            name: "PXL Syndicate Gaming Platform",
            title: "PXL Syndicate Gaming Platform",
            category: "Gaming",
            description: "Revolutionary cloud gaming platform enabling high-end gaming on low-spec devices. Features real-time streaming, multiplayer support, and game library management.",
            tech_stack: ["WebRTC", "Node.js", "Socket.io", "Docker", "Redis", "MongoDB"],
            status: "Live",
            users: "10,000+",
            launch_date: "2025-08",
            completion: 90,
            github: "https://github.com/shreyash/pxl-syndicate",
            demo: "https://pxl-syndicate.vercel.app",
            highlights: ["10k+ active users", "99.9% uptime", "Cross-platform support"],
            images: ["gaming-platform-1.jpg", "gaming-platform-2.jpg", "gaming-platform-3.jpg"],
            featured: true,
            tags: ["cloud gaming", "multiplayer", "web platform"]
        },
        {
            id: 2,
            name: "Jarvis AI Assistant",
            title: "Jarvis AI Assistant",
            category: "Artificial Intelligence",
            description: "Advanced personal AI assistant with voice control, desktop automation, and social media integration. Inspired by Iron Man's Jarvis.",
            tech_stack: ["Python", "OpenAI GPT-4", "Speech Recognition", "TensorFlow", "FastAPI"],
            status: "Beta Testing",
            users: "500+",
            launch_date: "2025-09",
            completion: 75,
            github: "https://github.com/shreyash/jarvis-ai",
            highlights: ["Voice command accuracy 95%", "50+ automation tasks", "Multi-platform support"],
            images: ["jarvis-ai-1.jpg", "jarvis-ai-2.jpg", "jarvis-ai-3.jpg"],
            featured: true,
            tags: ["AI", "automation", "voice control"]
        },
        {
            id: 3,
            name: "CrushCode Dating Platform",
            title: "CrushCode Dating Platform",
            category: "Mobile Application",
            description: "Next-generation dating app with AI-powered matching, real-time messaging, and advanced profile systems.",
            tech_stack: ["React Native", "Firebase", "TensorFlow", "Node.js", "MongoDB"],
            status: "Production",
            users: "5,000+",
            launch_date: "2025-07",
            completion: 85,
            github: "https://github.com/shreyash/crushcode",
            highlights: ["85% match accuracy", "Real-time messaging", "AI personality matching"],
            images: ["crushcode-1.jpg", "crushcode-2.jpg", "crushcode-3.jpg"],
            featured: true,
            tags: ["dating", "mobile app", "AI matching"]
        },
        {
            id: 4,
            name: "Horror Entertainment Hub",
            title: "Horror Entertainment Hub",
            category: "Web Development",
            description: "Comprehensive horror movie and series platform with advanced search, ratings, and community features.",
            tech_stack: ["React", "Express.js", "PostgreSQL", "Redis", "Docker"],
            status: "Live",
            users: "2,000+",
            launch_date: "2025-06",
            completion: 95,
            demo: "https://horror-hub.vercel.app",
            highlights: ["10k+ movie database", "User reviews system", "Personalized recommendations"],
            images: ["horror-site-1.jpg", "horror-site-2.jpg"],
            featured: false,
            tags: ["entertainment", "search", "ratings"]
        }
    ],
    futureProjects: [
        {
            name: "Quantum Gaming Engine",
            description: "Revolutionary 3D game engine leveraging quantum computing principles for ultra-realistic physics simulation",
            timeline: "Q1 2026",
            tech_stack: ["C++", "Vulkan API", "Quantum Computing", "AI Physics"],
            target_market: "Game Developers",
            estimated_users: "100k+"
        },
        {
            name: "MetaVerse Social Platform",
            description: "Virtual reality social networking platform with blockchain integration, NFT marketplace, and virtual economies",
            timeline: "Q2 2026",
            tech_stack: ["Unity", "Blockchain", "WebXR", "Smart Contracts", "VR/AR"],
            target_market: "VR Enthusiasts",
            estimated_users: "1M+"
        },
        {
            name: "AI Business Automation Suite",
            description: "Complete business process automation platform powered by advanced AI for workflow optimization",
            timeline: "Q3 2026",
            tech_stack: ["Python", "Machine Learning", "Microservices", "Docker", "Kubernetes"],
            target_market: "Enterprises",
            estimated_users: "10k+ businesses"
        },
        {
            name: "Neural Network Development Framework",
            description: "User-friendly framework for building and deploying neural networks without extensive ML knowledge",
            timeline: "Q4 2026",
            tech_stack: ["Python", "TensorFlow", "PyTorch", "React", "Docker"],
            target_market: "Developers",
            estimated_users: "50k+"
        },
        {
            name: "Blockchain Trading Automation",
            description: "Intelligent cryptocurrency trading bot with advanced algorithms and risk management",
            timeline: "Q1 2027",
            tech_stack: ["Python", "Blockchain APIs", "Machine Learning", "WebSocket"],
            target_market: "Crypto Traders",
            estimated_users: "25k+"
        }
    ],
    achievements: [
        {
            title: "Reached 50k+ Total Users",
            description: "Combined user base across all platforms exceeded 50,000 active users",
            date: "October 2025",
            icon: "users"
        },
        {
            title: "Gaming Platform Success",
            description: "PXL Syndicate became top cloud gaming platform with 10k+ daily active users",
            date: "September 2025",
            icon: "gaming"
        },
        {
            title: "AI Innovation Recognition",
            description: "Featured in tech publications for innovative AI assistant development",
            date: "August 2025",
            icon: "ai"
        }
    ],
    terminalResponses: {
        help: "Available commands: help, about, contact, projects, future, skills, social, resume, clear, whoami, stats, theme, github",
        about: "I'm Shreyash, a passionate full-stack developer and tech entrepreneur. Currently a first-year college student with 2+ years of development experience. I specialize in creating scalable applications with the goal of reaching millions of users.",
        contact: "📧 Email: iitianshreyash01@gmail.com\n📱 Instagram: @16_hreyash\n🌍 Location: India\n💼 LinkedIn: linkedin.com/in/shreyash",
        whoami: "Shreyash - Full-Stack Developer & Tech Entrepreneur\n→ Building scalable apps since 2023\n→ Specialized in Gaming, AI, and Web Development\n→ 50k+ users across all platforms\n→ Currently working on revolutionary gaming and AI projects",
        stats: "📊 Portfolio Statistics:\n→ Projects Completed: 15+\n→ Total Users Reached: 50,000+\n→ Years of Experience: 2+\n→ Technologies Mastered: 10+\n→ Current Active Projects: 4",
        social: "🔗 Social Media Links:\n→ Instagram: @16_hreyash\n→ GitHub: github.com/shreyash\n→ LinkedIn: linkedin.com/in/shreyash\n→ Email: iitianshreyash01@gmail.com",
        resume: "📄 Resume/CV:\n→ Full-Stack Developer & Entrepreneur\n→ 2+ years experience\n→ Python, JavaScript, React, AI/ML\n→ 50k+ users across platforms\n→ Available for opportunities"
    },
    categories: [
        {
            name: "Gaming",
            description: "Cloud gaming and multiplayer game development projects",
            color: "#8b5cf6"
        },
        {
            name: "Artificial Intelligence",
            description: "Artificial intelligence and automation projects",
            color: "#06b6d4"
        },
        {
            name: "Web Development",
            description: "Full-stack web applications and websites",
            color: "#10b981"
        },
        {
            name: "Mobile Application",
            description: "iOS and Android application development",
            color: "#f59e0b"
        }
    ],
    social_media: {
        instagram: {
            username: "16_hreyash",
            url: "https://instagram.com/16_hreyash",
            followers: "500+"
        },
        github: {
            username: "shreyash",
            url: "https://github.com/shreyash",
            repositories: "25+"
        },
        linkedin: {
            url: "https://linkedin.com/in/shreyash",
            connections: "200+"
        },
        email: {
            address: "iitianshreyash01@gmail.com",
            verified: true
        }
    },
    contacts: [],
    user: {
        username: 'admin',
        password: 'admin123'
    },
    isLoggedIn: false
};

let currentSection = 'home';
let currentProject = null;
let editingProject = null;
let terminalHistory = [];
let historyIndex = -1;

// ===============================
// TERMINAL SYSTEM
// ===============================

function initTerminal() {
    const input = document.getElementById('terminal-input');
    if (!input) return;
    
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = input.value.trim();
            if (command) {
                executeCommand(command);
                terminalHistory.unshift(command);
                if (terminalHistory.length > 50) terminalHistory.pop();
                historyIndex = -1;
            }
            input.value = '';
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < terminalHistory.length - 1) {
                historyIndex++;
                input.value = terminalHistory[historyIndex] || '';
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                input.value = terminalHistory[historyIndex] || '';
            } else if (historyIndex === 0) {
                historyIndex = -1;
                input.value = '';
            }
        }
    });
}

function executeCommand(command) {
    const content = document.getElementById('terminal-content');
    
    // Add command to terminal with proper escaping
    addTerminalLine(`shreyash@portfolio:~$ ${command}`, 'terminal-command');
    
    const args = command.toLowerCase().trim().split(' ');
    const mainCommand = args[0];
    const subCommand = args.slice(1).join(' ');
    
    try {
        switch (mainCommand) {
            case 'help':
            case 'h':
                showHelp();
                break;
            case 'about':
            case 'info':
                showAbout();
                break;
            case 'contact':
            case 'email':
                showContact();
                break;
            case 'projects':
            case 'work':
                showProjects();
                break;
            case 'future':
            case 'upcoming':
                showFutureProjects();
                break;
            case 'skills':
            case 'tech':
                showSkills();
                break;
            case 'experience':
            case 'achievements':
                showExperience();
                break;
            case 'social':
            case 'links':
                showSocial();
                break;
            case 'resume':
            case 'cv':
                showResume();
                break;
            case 'github':
            case 'git':
                openGithub();
                break;
            case 'whoami':
            case 'me':
                showWhoami();
                break;
            case 'stats':
            case 'statistics':
                showStats();
                break;
            case 'clear':
            case 'cls':
                clearTerminal();
                break;
            case 'theme':
            case 'mode':
                toggleTheme();
                break;
            case 'exit':
            case 'quit':
                addTerminalLine('Thanks for visiting! Use navigation to explore more.', 'terminal-success');
                trackEvent('terminal_exit');
                setTimeout(() => {
                    showSection('home');
                }, 1500);
                break;
            case '':
                // Empty command, do nothing
                break;
            case 'version':
            case 'v':
                addTerminalLine('Shreyash Portfolio Terminal v1.0.0', 'terminal-success');
                addTerminalLine('Built with vanilla JavaScript, HTML5, and CSS3', 'terminal-text');
                addTerminalLine('Last updated: October 2025', 'terminal-text');
                break;
            default:
                addTerminalLine(`❌ Command not found: '${escapeHtml(command)}'`, 'terminal-error');
                addTerminalLine("💡 Type 'help' to see available commands", 'terminal-text');
                
                // Suggest similar commands
                const suggestions = getCommandSuggestions(command.substring(0, 3));
                if (suggestions.length > 0) {
                    addTerminalLine(`🔍 Did you mean: ${suggestions.slice(0, 3).join(', ')}?`, 'terminal-text');
                }
                
                trackEvent('terminal_command_not_found', { command });
                break;
        }
    } catch (error) {
        console.error('Terminal command error:', error);
        addTerminalLine('❌ An error occurred while executing the command.', 'terminal-error');
        addTerminalLine("💡 Type 'help' to see available commands", 'terminal-text');
        trackEvent('terminal_error', { command, error: error.message });
    }
    
    // Track command usage
    trackEvent('terminal_command', { command: mainCommand, full_command: command });
    
    scrollTerminalToBottom();
}

function addTerminalLine(text, className = 'terminal-text') {
    const content = document.getElementById('terminal-content');
    if (!content) return;
    
    const line = document.createElement('div');
    line.className = 'terminal-line';
    line.setAttribute('role', 'log');
    
    // Handle multi-line text
    const lines = text.split('\n');
    if (lines.length > 1) {
        line.innerHTML = lines.map(l => `<span class="${className}">${escapeHtml(l)}</span>`).join('<br>');
    } else {
        line.innerHTML = `<span class="${className}">${escapeHtml(text)}</span>`;
    }
    
    content.appendChild(line);
    
    // Limit terminal history for performance
    const maxLines = 500;
    const allLines = content.querySelectorAll('.terminal-line');
    if (allLines.length > maxLines) {
        for (let i = 0; i < allLines.length - maxLines; i++) {
            allLines[i].remove();
        }
    }
}

function scrollTerminalToBottom() {
    const body = document.querySelector('.terminal-body');
    body.scrollTop = body.scrollHeight;
}

function clearTerminal() {
    const content = document.getElementById('terminal-content');
    content.innerHTML = `
        <div class="terminal-line">
            <span class="terminal-prompt">shreyash@portfolio:~$ </span>
            <span class="terminal-text">Welcome to Shreyash's Interactive Portfolio Terminal</span>
        </div>
        <div class="terminal-line">
            <span class="terminal-text">Terminal cleared successfully! Type 'help' to see available commands</span>
        </div>
    `;
}

// ===============================
// TERMINAL COMMANDS
// ===============================

function showHelp() {
    const response = portfolioData.terminalResponses.help;
    addTerminalLine('=== AVAILABLE COMMANDS ===', 'terminal-success');
    addTerminalLine('');
    addTerminalLine(response, 'terminal-output');
    addTerminalLine('');
    
    const commandDescriptions = [
        'help           - Show this help message',
        'about          - Display developer information',
        'contact        - Show email and social media',
        'projects       - List all current projects', 
        'future         - Show upcoming projects timeline',
        'skills         - Display technical skills with percentages',
        'social         - Display all social media links',
        'resume         - View resume information',
        'github         - Open GitHub profile',
        'whoami         - Personal introduction',
        'stats          - Show portfolio statistics',
        'clear          - Clear terminal screen',
        'theme          - Toggle dark/light theme'
    ];
    
    commandDescriptions.forEach(cmd => addTerminalLine(cmd, 'terminal-text'));
    addTerminalLine('');
    addTerminalLine('💡 Pro tip: Use arrow keys ↑↓ for command history!', 'terminal-success');
}

function showAbout() {
    const response = portfolioData.terminalResponses.about;
    addTerminalLine('=== ABOUT SHREYASH ===', 'terminal-success');
    addTerminalLine('');
    addTerminalLine(response, 'terminal-output');
}

function showContact() {
    const response = portfolioData.terminalResponses.contact;
    addTerminalLine('=== CONTACT INFORMATION ===', 'terminal-success');
    addTerminalLine('');
    const lines = response.split('\n');
    lines.forEach(line => addTerminalLine(line, 'terminal-output'));
    addTerminalLine('');
    addTerminalLine('Feel free to reach out for collaborations!', 'terminal-text');
}

function showProjects() {
    addTerminalLine('=== CURRENT PROJECTS ===', 'terminal-success');
    addTerminalLine('');
    
    portfolioData.projects.forEach((project, index) => {
        addTerminalLine(`${index + 1}. ${project.title || project.name}`, 'terminal-output');
        addTerminalLine(`   Category: ${project.category}`, 'terminal-text');
        if (project.status) {
            addTerminalLine(`   Status: ${project.status}`, 'terminal-text');
        }
        if (project.users) {
            addTerminalLine(`   Users: ${project.users}`, 'terminal-text');
        }
        if (project.completion) {
            addTerminalLine(`   Progress: ${project.completion}%`, 'terminal-text');
        }
        addTerminalLine(`   Tech: ${project.tech_stack.join(', ')}`, 'terminal-text');
        if (project.demo || project.live_demo) {
            addTerminalLine(`   Demo: ${project.demo || project.live_demo}`, 'terminal-text');
        }
        if (project.highlights && project.highlights.length > 0) {
            addTerminalLine(`   Highlights: ${project.highlights.join(', ')}`, 'terminal-text');
        }
        addTerminalLine('');
    });
}

function showFutureProjects() {
    addTerminalLine('=== FUTURE PROJECTS ===', 'terminal-success');
    addTerminalLine('');
    
    portfolioData.futureProjects.forEach((project, index) => {
        addTerminalLine(`${index + 1}. ${project.name || project.title}`, 'terminal-output');
        addTerminalLine(`   Timeline: ${project.timeline}`, 'terminal-text');
        addTerminalLine(`   Target Market: ${project.target_market}`, 'terminal-text');
        addTerminalLine(`   Est. Users: ${project.estimated_users}`, 'terminal-text');
        addTerminalLine(`   Description: ${project.description}`, 'terminal-text');
        addTerminalLine(`   Tech Stack: ${project.tech_stack.join(', ')}`, 'terminal-text');
        addTerminalLine('');
    });
}

function showSkills() {
    addTerminalLine('=== TECHNICAL SKILLS ===', 'terminal-success');
    addTerminalLine('');
    
    const skillsByCategory = {};
    portfolioData.developer.skills.forEach(skill => {
        if (!skillsByCategory[skill.category]) {
            skillsByCategory[skill.category] = [];
        }
        skillsByCategory[skill.category].push(skill);
    });
    
    Object.keys(skillsByCategory).forEach(category => {
        addTerminalLine(`${category}:`, 'terminal-output');
        skillsByCategory[category].forEach(skill => {
            const bar = '█'.repeat(Math.floor(skill.level / 10)) + '░'.repeat(10 - Math.floor(skill.level / 10));
            addTerminalLine(`  ${skill.name.padEnd(20)} ${bar} ${skill.level}%`, 'terminal-text');
        });
        addTerminalLine('');
    });
}

function showExperience() {
    addTerminalLine('=== ACHIEVEMENTS & EXPERIENCE ===', 'terminal-success');
    addTerminalLine('');
    
    portfolioData.achievements.forEach((achievement, index) => {
        addTerminalLine(`${index + 1}. ${achievement.title} (${achievement.date})`, 'terminal-output');
        addTerminalLine(`   ${achievement.description}`, 'terminal-text');
        addTerminalLine('');
    });
}

function showSocial() {
    const response = portfolioData.terminalResponses.social;
    addTerminalLine('=== SOCIAL MEDIA LINKS ===', 'terminal-success');
    addTerminalLine('');
    const lines = response.split('\n');
    lines.forEach(line => addTerminalLine(line, 'terminal-output'));
}

function showResume() {
    const response = portfolioData.terminalResponses.resume;
    addTerminalLine('=== RESUME/CV ===', 'terminal-success');
    addTerminalLine('');
    const lines = response.split('\n');
    lines.forEach(line => addTerminalLine(line, 'terminal-output'));
    addTerminalLine('');
    addTerminalLine('For detailed CV, contact me directly!', 'terminal-text');
}

function openGithub() {
    addTerminalLine('Opening GitHub profile...', 'terminal-success');
    window.open(portfolioData.developer.github_url || 'https://github.com/shreyash', '_blank');
}

function showWhoami() {
    const response = portfolioData.terminalResponses.whoami;
    addTerminalLine('=== WHO AM I? ===', 'terminal-success');
    addTerminalLine('');
    const lines = response.split('\n');
    lines.forEach(line => addTerminalLine(line, 'terminal-output'));
}

function showStats() {
    const response = portfolioData.terminalResponses.stats;
    addTerminalLine('=== PORTFOLIO STATISTICS ===', 'terminal-success');
    addTerminalLine('');
    const lines = response.split('\n');
    lines.forEach(line => addTerminalLine(line, 'terminal-output'));
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-color-scheme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-color-scheme', newTheme);
    addTerminalLine(`Theme switched to ${newTheme} mode`, 'terminal-success');
}

// ===============================
// UTILITY FUNCTIONS
// ===============================

function generateId() {
    return Date.now() + Math.random();
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    toast.style.display = 'block';
    
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===============================
// NAVIGATION SYSTEM
// ===============================

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
        currentSection = sectionId;
    }
    
    // Update navigation active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[href="#${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Load section-specific data
    switch (sectionId) {
        case 'home':
            loadFeaturedProjects();
            break;
        case 'terminal':
            initTerminal();
            focusTerminal();
            break;
        case 'portfolio':
            loadPortfolio();
            break;
        case 'about':
            loadAboutSection();
            break;
        case 'future':
            loadFutureProjectsTimeline();
            break;
        case 'admin':
            loadAdminSection();
            break;
    }
}

// ===============================
// THEME MANAGEMENT
// ===============================

function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme based on system preference
    if (prefersDark) {
        document.documentElement.setAttribute('data-color-scheme', 'dark');
    }
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-color-scheme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-color-scheme', newTheme);
    });
}

// ===============================
// PROJECT MANAGEMENT
// ===============================

function loadFeaturedProjects() {
    const grid = document.getElementById('featured-projects-grid');
    const featuredProjects = portfolioData.projects.filter(p => p.featured);
    
    grid.innerHTML = featuredProjects.map(project => createProjectCard(project)).join('');
    addProjectCardListeners();
}

function loadPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    const categoryFilters = document.querySelector('.filter-categories');
    
    // Render category filters
    const allButton = categoryFilters.querySelector('[data-category="all"]');
    const categoryButtons = portfolioData.categories.map(category => 
        `<button class="filter-btn" data-category="${escapeHtml(category.name)}">${escapeHtml(category.name)}</button>`
    ).join('');
    
    categoryFilters.innerHTML = `
        <button class="filter-btn active" data-category="all">All Projects</button>
        ${categoryButtons}
    `;
    
    // Render all projects
    renderProjects(portfolioData.projects);
    
    // Add filter listeners
    addFilterListeners();
}

function renderProjects(projects) {
    const grid = document.getElementById('portfolio-grid');
    grid.innerHTML = projects.map(project => createProjectCard(project)).join('');
    addProjectCardListeners();
}

function createProjectCard(project) {
    const techTags = project.tech_stack.map(tech => 
        `<span class="tech-tag">${escapeHtml(tech)}</span>`
    ).join('');
    
    const links = [];
    
    // Check for demo or live_demo
    const demoUrl = project.demo || project.live_demo;
    if (demoUrl) {
        links.push(`
            <a href="${escapeHtml(demoUrl)}" target="_blank" class="project-link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15,3 21,3 21,9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
                Live Demo
            </a>
        `);
    }
    
    if (project.github) {
        links.push(`
            <a href="${escapeHtml(project.github)}" target="_blank" class="project-link">
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
            </a>
        `);
    }
    
    // Status indicator
    let statusBadge = '';
    if (project.status) {
        const statusClass = project.status.toLowerCase() === 'live' || project.status.toLowerCase() === 'production' ? 'status--success' : 'status--info';
        statusBadge = `<span class="status ${statusClass}">${escapeHtml(project.status)}</span>`;
    }
    
    // Users count
    let usersInfo = '';
    if (project.users) {
        usersInfo = `<span class="project-users">👥 ${escapeHtml(project.users)} users</span>`;
    }
    
    const projectTitle = project.title || project.name || 'Untitled Project';
    
    return `
        <div class="project-card" data-project-id="${project.id}">
            <div class="project-card-image">
                <div class="project-image-placeholder">
                    💻 ${escapeHtml(project.category)}
                </div>
                ${project.featured ? '<div class="featured-badge">⭐ Featured</div>' : ''}
            </div>
            <div class="project-card-content">
                <div class="project-card-header">
                    <h3 class="project-card-title">${escapeHtml(projectTitle)}</h3>
                    <div class="project-card-badges">
                        ${statusBadge}
                        ${usersInfo}
                    </div>
                </div>
                <span class="project-card-category">${escapeHtml(project.category)}</span>
                <p class="project-card-description">${escapeHtml(project.description)}</p>
                <div class="project-card-tech">
                    ${techTags}
                </div>
                <div class="project-card-links">
                    ${links.join('')}
                </div>
            </div>
        </div>
    `;
}

function addProjectCardListeners() {
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't navigate if clicking on links
            if (e.target.closest('a')) return;
            
            const projectId = parseInt(card.dataset.projectId);
            showProjectDetail(projectId);
        });
    });
}

function showProjectDetail(projectId) {
    const project = portfolioData.projects.find(p => p.id === projectId);
    if (!project) {
        console.error('Project not found:', projectId);
        return;
    }
    
    currentProject = project;
    
    const content = document.getElementById('project-detail-content');
    const techTags = project.tech_stack.map(tech => 
        `<span class="tech-tag">${escapeHtml(tech)}</span>`
    ).join('');
    
    const images = (project.images || []).map((img, index) => 
        `<div class="project-image" data-image="${escapeHtml(img)}">📸 ${escapeHtml(img)} (Click to view)</div>`
    ).join('');
    
    const links = [];
    const demoUrl = project.demo || project.live_demo;
    if (demoUrl) {
        links.push(`<a href="${escapeHtml(demoUrl)}" target="_blank" class="btn btn--primary">View Live Demo</a>`);
    }
    if (project.github) {
        links.push(`<a href="${escapeHtml(project.github)}" target="_blank" class="btn btn--outline">View on GitHub</a>`);
    }
    
    const projectTitle = project.title || project.name || 'Untitled Project';
    
    // Project stats section
    const stats = [];
    if (project.status) stats.push(`Status: ${project.status}`);
    if (project.users) stats.push(`Users: ${project.users}`);
    if (project.launch_date) stats.push(`Launch: ${project.launch_date}`);
    if (project.completion) stats.push(`Progress: ${project.completion}%`);
    
    content.innerHTML = `
        <div class="project-detail-header">
            <h1 class="project-detail-title">${escapeHtml(projectTitle)}</h1>
            <div class="project-detail-meta">
                <span class="project-card-category">${escapeHtml(project.category)}</span>
                ${project.featured ? '<span class="status status--success">⭐ Featured</span>' : ''}
                ${project.status ? `<span class="status status--info">${escapeHtml(project.status)}</span>` : ''}
            </div>
        </div>
        
        ${stats.length > 0 ? `
            <div class="project-stats">
                <h3>Project Statistics</h3>
                <div class="stats-grid">
                    ${stats.map(stat => `<div class="stat-item">${escapeHtml(stat)}</div>`).join('')}
                </div>
            </div>
        ` : ''}
        
        ${images.length > 0 ? `
            <div class="project-detail-images">
                <h3>Project Gallery</h3>
                <div class="images-grid">
                    ${images}
                </div>
            </div>
        ` : ''}
        
        <div class="project-detail-content">
            <div class="project-detail-info">
                <h3>About This Project</h3>
                <p>${escapeHtml(project.description)}</p>
                
                ${project.highlights && project.highlights.length > 0 ? `
                    <h4>Key Highlights</h4>
                    <ul class="highlights-list">
                        ${project.highlights.map(highlight => `<li>${escapeHtml(highlight)}</li>`).join('')}
                    </ul>
                ` : ''}
                
                ${project.tags && project.tags.length > 0 ? `
                    <h4>Tags</h4>
                    <div class="project-card-tech">
                        ${project.tags.map(tag => `<span class="tech-tag">${escapeHtml(tag)}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            
            <div class="project-detail-sidebar">
                <h4>Technology Stack</h4>
                <div class="project-detail-tech">
                    ${techTags}
                </div>
                
                ${links.length > 0 ? `
                    <h4>Project Links</h4>
                    <div class="project-detail-links">
                        ${links.join('')}
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    // Add image click listeners for lightbox
    content.querySelectorAll('.project-image').forEach(img => {
        img.addEventListener('click', () => {
            const imageName = img.dataset.image;
            showLightbox(imageName, projectTitle);
        });
    });
    
    showSection('project-detail');
}

// ===============================
// FILTERING & SEARCH
// ===============================

function addFilterListeners() {
    const searchInput = document.getElementById('search-input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    searchInput.addEventListener('input', handleSearch);
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Filter projects
            const category = e.target.dataset.category;
            handleCategoryFilter(category);
        });
    });
}

function handleSearch() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
    
    let filteredProjects = portfolioData.projects;
    
    // Apply category filter
    if (activeCategory !== 'all') {
        filteredProjects = filteredProjects.filter(p => p.category === activeCategory);
    }
    
    // Apply search filter
    if (query) {
        filteredProjects = filteredProjects.filter(project => {
            return project.title.toLowerCase().includes(query) ||
                   project.description.toLowerCase().includes(query) ||
                   project.tech_stack.some(tech => tech.toLowerCase().includes(query)) ||
                   (project.tags && project.tags.some(tag => tag.toLowerCase().includes(query)));
        });
    }
    
    renderProjects(filteredProjects);
}

function handleCategoryFilter(category) {
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.toLowerCase();
    
    let filteredProjects = portfolioData.projects;
    
    // Apply category filter
    if (category !== 'all') {
        filteredProjects = filteredProjects.filter(p => p.category === category);
    }
    
    // Apply search filter
    if (query) {
        filteredProjects = filteredProjects.filter(project => {
            return project.title.toLowerCase().includes(query) ||
                   project.description.toLowerCase().includes(query) ||
                   project.tech_stack.some(tech => tech.toLowerCase().includes(query)) ||
                   (project.tags && project.tags.some(tag => tag.toLowerCase().includes(query)));
        });
    }
    
    renderProjects(filteredProjects);
}

// ===============================
// CONTACT FORM
// ===============================

function handleContactForm() {
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const contact = {
            id: generateId(),
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            timestamp: new Date().toISOString()
        };
        
        // Store contact inquiry
        portfolioData.contacts.push(contact);
        
        // Show success message
        showToast('Message sent successfully! I\'ll get back to you within 24 hours.');
        
        // Reset form
        form.reset();
    });
}

// ===============================
// ADMIN AUTHENTICATION
// ===============================

function loadAdminSection() {
    const loginSection = document.getElementById('admin-login');
    const dashboardSection = document.getElementById('admin-dashboard');
    
    if (portfolioData.isLoggedIn) {
        loginSection.style.display = 'none';
        dashboardSection.style.display = 'block';
        loadDashboard();
    } else {
        loginSection.style.display = 'block';
        dashboardSection.style.display = 'none';
    }
}

function handleAdminLogin() {
    const form = document.getElementById('login-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const username = formData.get('username');
        const password = formData.get('password');
        
        if (username === portfolioData.user.username && password === portfolioData.user.password) {
            portfolioData.isLoggedIn = true;
            showToast('Login successful!');
            loadAdminSection();
        } else {
            showToast('Invalid credentials. Use admin / admin123', 'error');
        }
    });
}

function handleLogout() {
    portfolioData.isLoggedIn = false;
    showToast('Logged out successfully!');
    loadAdminSection();
}

// ===============================
// ADMIN DASHBOARD
// ===============================

function loadDashboard() {
    updateDashboardStats();
    loadAdminProjects();
}

function updateDashboardStats() {
    const totalProjects = document.getElementById('total-projects');
    const featuredCount = document.getElementById('featured-count');
    const categoriesCount = document.getElementById('categories-count');
    
    totalProjects.textContent = portfolioData.projects.length;
    featuredCount.textContent = portfolioData.projects.filter(p => p.featured).length;
    categoriesCount.textContent = portfolioData.categories.length;
}

function loadAdminProjects() {
    const list = document.getElementById('admin-projects-list');
    
    list.innerHTML = portfolioData.projects.map(project => `
        <div class="admin-project-item">
            <div class="admin-project-info">
                <h4>${escapeHtml(project.title)}</h4>
                <p>${escapeHtml(project.category)} • ${project.featured ? 'Featured' : 'Regular'}</p>
            </div>
            <div class="admin-project-actions">
                <button class="btn btn--sm btn--secondary" onclick="editProject(${project.id})">Edit</button>
                <button class="btn btn--sm btn--outline" onclick="deleteProject(${project.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// ===============================
// PROJECT CRUD OPERATIONS
// ===============================

function showAddProjectModal() {
    editingProject = null;
    const modal = document.getElementById('project-modal');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('project-form');
    
    title.textContent = 'Add New Project';
    form.reset();
    modal.style.display = 'flex';
}

function editProject(projectId) {
    const project = portfolioData.projects.find(p => p.id === projectId);
    if (!project) return;
    
    editingProject = project;
    const modal = document.getElementById('project-modal');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('project-form');
    
    title.textContent = 'Edit Project';
    
    // Populate form with project data
    document.getElementById('project-title').value = project.title;
    document.getElementById('project-category').value = project.category;
    document.getElementById('project-description').value = project.description;
    document.getElementById('project-tech').value = project.tech_stack.join(', ');
    document.getElementById('project-tags').value = project.tags ? project.tags.join(', ') : '';
    document.getElementById('project-live').value = project.live_demo || '';
    document.getElementById('project-github').value = project.github || '';
    document.getElementById('project-featured').checked = project.featured;
    
    modal.style.display = 'flex';
}

function deleteProject(projectId) {
    if (!confirm('Are you sure you want to delete this project?')) return;
    
    portfolioData.projects = portfolioData.projects.filter(p => p.id !== projectId);
    showToast('Project deleted successfully!');
    loadDashboard();
    
    // Refresh portfolio if currently viewing
    if (currentSection === 'portfolio') {
        loadPortfolio();
    }
    if (currentSection === 'home') {
        loadFeaturedProjects();
    }
}

function handleProjectForm() {
    const form = document.getElementById('project-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const projectData = {
            title: formData.get('title'),
            category: formData.get('category'),
            description: formData.get('description'),
            tech_stack: formData.get('tech_stack').split(',').map(s => s.trim()).filter(s => s),
            tags: formData.get('tags').split(',').map(s => s.trim()).filter(s => s),
            live_demo: formData.get('live_demo') || null,
            github: formData.get('github') || null,
            featured: formData.has('featured'),
            images: ['placeholder-image.jpg'] // Default placeholder
        };
        
        if (editingProject) {
            // Update existing project
            Object.assign(editingProject, projectData);
            showToast('Project updated successfully!');
        } else {
            // Add new project
            projectData.id = generateId();
            portfolioData.projects.push(projectData);
            showToast('Project added successfully!');
        }
        
        // Close modal and refresh
        closeModal();
        loadDashboard();
        
        // Refresh portfolio if currently viewing
        if (currentSection === 'portfolio') {
            loadPortfolio();
        }
        if (currentSection === 'home') {
            loadFeaturedProjects();
        }
    });
}

// ===============================
// ABOUT SECTION LOADING
// ===============================

function loadAboutSection() {
    loadSkillsGrid();
    loadAchievementsGrid();
    loadSocialLinks();
}

function loadSkillsGrid() {
    const skillsGrid = document.getElementById('skills-grid');
    if (!skillsGrid) return;
    
    const skillsByCategory = {};
    portfolioData.developer.skills.forEach(skill => {
        if (!skillsByCategory[skill.category]) {
            skillsByCategory[skill.category] = [];
        }
        skillsByCategory[skill.category].push(skill);
    });
    
    let skillsHTML = '';
    Object.keys(skillsByCategory).forEach(category => {
        skillsByCategory[category].forEach(skill => {
            skillsHTML += `
                <div class="skill-item" data-level="${skill.level}">
                    <span class="skill-name">${escapeHtml(skill.name)}</span>
                    <span class="skill-level">${skill.level}%</span>
                </div>
            `;
        });
    });
    
    skillsGrid.innerHTML = skillsHTML;
}

function loadAchievementsGrid() {
    const achievementsGrid = document.getElementById('achievements-grid');
    if (!achievementsGrid) return;
    
    const achievementsHTML = portfolioData.achievements.map(achievement => `
        <div class="achievement-item">
            <h4>${escapeHtml(achievement.title)}</h4>
            <p>${escapeHtml(achievement.description)}</p>
            <span class="achievement-date">${escapeHtml(achievement.date)}</span>
        </div>
    `).join('');
    
    achievementsGrid.innerHTML = achievementsHTML;
}

function loadSocialLinks() {
    const socialLinksContainer = document.getElementById('about-social-links');
    if (!socialLinksContainer) return;
    
    const social = portfolioData.social_media;
    const dev = portfolioData.developer;
    
    socialLinksContainer.innerHTML = `
        <a href="${escapeHtml(social.github.url)}" target="_blank" class="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub (${social.github.repositories})
        </a>
        <a href="${escapeHtml(social.linkedin.url)}" target="_blank" class="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn (${social.linkedin.connections})
        </a>
        <a href="${escapeHtml(social.instagram.url)}" target="_blank" class="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            Instagram (@${social.instagram.username})
        </a>
        <a href="mailto:${escapeHtml(social.email.address)}" class="social-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            Email ✓
        </a>
    `;
}

// ===============================
// TERMINAL FOCUS MANAGEMENT
// ===============================

function focusTerminal() {
    setTimeout(() => {
        const input = document.getElementById('terminal-input');
        if (input) {
            input.focus();
        }
    }, 100);
}

function closeModal() {
    const modal = document.getElementById('project-modal');
    modal.style.display = 'none';
    editingProject = null;
}

// ===============================
// LIGHTBOX FUNCTIONALITY
// ===============================

function showLightbox(imageName, caption) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');
    
    // Since we don't have real images, show a placeholder message
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIFBsYWNlaG9sZGVyPC90ZXh0Pgo8L3N2Zz4=';
    img.alt = imageName;
    captionEl.textContent = `${caption} - ${imageName}`;
    
    lightbox.style.display = 'flex';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
}

// ===============================
// MOBILE MENU
// ===============================

function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.querySelector('.nav-menu');
    
    toggle.addEventListener('click', () => {
        menu.classList.toggle('mobile-open');
    });
}

// ===============================
// EVENT LISTENERS
// ===============================

function initEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = link.getAttribute('href').replace('#', '');
            showSection(targetSection);
        });
    });
    
    // Back to portfolio button
    document.getElementById('back-to-portfolio').addEventListener('click', () => {
        showSection('portfolio');
    });
    
    // Admin buttons
    document.getElementById('add-project-btn').addEventListener('click', showAddProjectModal);
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    
    // Modal controls
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('cancel-project').addEventListener('click', closeModal);
    
    // Lightbox controls
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeLightbox();
    });
    
    // Modal backdrop click
    document.getElementById('project-modal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetSection = href.replace('#', '');
                showSection(targetSection);
            }
        });
    });
}

// ===============================
// INITIALIZATION
// ===============================

function init() {
    // Initialize theme
    initTheme();
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize forms
    handleContactForm();
    handleAdminLogin();
    handleProjectForm();
    
    // Load initial content
    showSection('home');
    
    console.log('Portfolio website initialized successfully!');
    console.log('Demo admin credentials: admin / admin123');
}

// Add terminal command suggestions/autocomplete
function getCommandSuggestions(input) {
    const commands = ['help', 'about', 'contact', 'projects', 'future', 'skills', 'social', 'resume', 'github', 'whoami', 'stats', 'clear', 'theme'];
    return commands.filter(cmd => cmd.startsWith(input.toLowerCase()));
}

// Enhanced terminal input with autocomplete
function enhanceTerminalInput() {
    const input = document.getElementById('terminal-input');
    if (!input) return;
    
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const value = input.value.toLowerCase().trim();
            if (!value) {
                addTerminalLine('Available commands: ' + Object.keys(portfolioData.terminalResponses).join(', '), 'terminal-text');
                scrollTerminalToBottom();
                return;
            }
            
            const suggestions = getCommandSuggestions(value);
            
            if (suggestions.length === 1) {
                input.value = suggestions[0];
            } else if (suggestions.length > 1) {
                addTerminalLine(`💡 Suggestions: ${suggestions.join(', ')}`, 'terminal-text');
                scrollTerminalToBottom();
            } else {
                addTerminalLine('❌ No matching commands found. Type "help" for available commands.', 'terminal-text');
                scrollTerminalToBottom();
            }
        }
    });
    
    // Add input validation and sanitization
    input.addEventListener('input', (e) => {
        // Limit input length for performance
        if (e.target.value.length > 100) {
            e.target.value = e.target.value.substring(0, 100);
            addTerminalLine('⚠️ Command too long. Please keep commands under 100 characters.', 'terminal-error');
        }
    });
}

// Error boundary for the entire application
function setupErrorHandling() {
    window.addEventListener('error', (event) => {
        console.error('Application error:', event.error);
        showErrorBoundary('JavaScript Error', event.error?.message || 'An unexpected error occurred');
    });
    
    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled promise rejection:', event.reason);
        showToast('A network error occurred. Please check your connection.', 'error');
        event.preventDefault(); // Prevent default browser error handling
    });
}

// Error Boundary UI
function showErrorBoundary(title, message) {
    const errorBoundary = document.getElementById('error-boundary');
    const errorMessage = document.getElementById('error-message');
    
    if (errorBoundary && errorMessage) {
        errorMessage.textContent = message;
        errorBoundary.style.display = 'flex';
    } else {
        // Fallback if error boundary elements don't exist
        document.body.innerHTML = `
            <div style="text-align: center; padding: 50px; font-family: Arial, sans-serif;">
                <h1>⚠️ ${title}</h1>
                <p>${message}</p>
                <button onclick="location.reload()" style="padding: 10px 20px; font-size: 16px; cursor: pointer;">Refresh Page</button>
            </div>
        `;
    }
}

function hideErrorBoundary() {
    const errorBoundary = document.getElementById('error-boundary');
    if (errorBoundary) {
        errorBoundary.style.display = 'none';
    }
}

// Performance monitoring
function logPerformanceMetrics() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.timing;
                const loadTime = perfData.loadEventEnd - perfData.navigationStart;
                console.log(`Portfolio loaded in ${loadTime}ms`);
                
                // Log to terminal if open
                if (currentSection === 'terminal') {
                    addTerminalLine(`⚡ Page loaded in ${loadTime}ms`, 'terminal-success');
                }
            }, 0);
        });
    }
}

// Enhanced navigation with smooth transitions
function smoothNavigate(sectionId) {
    const currentEl = document.querySelector('.section:not([style*="display: none"])');
    if (currentEl) {
        currentEl.style.opacity = '0';
        currentEl.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            showSection(sectionId);
            const newEl = document.getElementById(sectionId);
            if (newEl) {
                newEl.style.opacity = '0';
                newEl.style.transform = 'translateY(20px)';
                requestAnimationFrame(() => {
                    newEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                    newEl.style.opacity = '1';
                    newEl.style.transform = 'translateY(0)';
                });
            }
        }, 150);
    } else {
        showSection(sectionId);
    }
}

// Analytics tracking (privacy-friendly)
function trackEvent(eventName, properties = {}) {
    // Simple console-based analytics for demo
    console.log('📊 Event:', eventName, properties);
    
    // In a real application, you would send this to your analytics service
    // Example: analytics.track(eventName, properties);
}

// Global functions for inline onclick handlers
window.editProject = editProject;
window.deleteProject = deleteProject;
window.executeCommand = executeCommand;
window.showSection = showSection;
window.smoothNavigate = smoothNavigate;

// Future Projects Timeline
function loadFutureProjectsTimeline() {
    const container = document.getElementById('future-projects-timeline');
    if (!container) return;
    
    const timelineHTML = portfolioData.futureProjects.map((project, index) => {
        return `
            <div class="timeline-item">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <span class="timeline-date">${escapeHtml(project.timeline)}</span>
                    <h3 class="timeline-title">${escapeHtml(project.name)}</h3>
                    <p class="timeline-description">${escapeHtml(project.description)}</p>
                    <div class="timeline-details">
                        <div class="timeline-detail"><strong>Target Market:</strong> ${escapeHtml(project.target_market)}</div>
                        <div class="timeline-detail"><strong>Estimated Users:</strong> ${escapeHtml(project.estimated_users)}</div>
                    </div>
                    <div class="timeline-tech">
                        ${project.tech_stack.map(tech => `<span class="timeline-tech-tag">${escapeHtml(tech)}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    container.innerHTML = timelineHTML;
}

// Enhanced Toast System
function showToast(message, type = 'success', duration = 4000) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');
    const toastClose = document.getElementById('toast-close');
    
    // Set icon based on type
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    toastIcon.textContent = icons[type] || icons.info;
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    toast.style.display = 'block';
    
    // Auto hide
    const hideTimeout = setTimeout(() => {
        hideToast();
    }, duration);
    
    // Manual close
    toastClose.onclick = () => {
        clearTimeout(hideTimeout);
        hideToast();
    };
}

function hideToast() {
    const toast = document.getElementById('toast');
    toast.style.animation = 'slideOut 0.3s ease-in';
    setTimeout(() => {
        toast.style.display = 'none';
        toast.style.animation = '';
    }, 300);
}

// Loading Overlay
function showLoading(message = 'Loading...') {
    const overlay = document.getElementById('loading-overlay');
    const loadingText = overlay.querySelector('p');
    if (loadingText) loadingText.textContent = message;
    overlay.style.display = 'flex';
}

function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    overlay.style.display = 'none';
}

// Enhanced Contact Form
function handleContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('contact-submit-btn');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        try {
            const formData = new FormData(form);
            const contact = {
                id: generateId(),
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message'),
                timestamp: new Date().toISOString(),
                status: 'unread'
            };
            
            // Validate email
            if (!isValidEmail(contact.email)) {
                throw new Error('Please enter a valid email address.');
            }
            
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Store contact inquiry
            portfolioData.contacts.push(contact);
            
            // Show success message
            showToast('Message sent successfully! I\'ll get back to you within 24 hours.', 'success');
            
            // Reset form
            form.reset();
            
        } catch (error) {
            console.error('Contact form error:', error);
            showToast(error.message || 'Failed to send message. Please try again.', 'error');
        } finally {
            // Hide loading state
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Backup and Restore functionality
function initBackupRestore() {
    const backupBtn = document.getElementById('backup-btn');
    const restoreInput = document.getElementById('restore-input');
    
    if (backupBtn) {
        backupBtn.addEventListener('click', createBackup);
    }
    
    if (restoreInput) {
        restoreInput.addEventListener('change', handleRestore);
    }
}

function createBackup() {
    try {
        const backupData = {
            ...portfolioData,
            backupDate: new Date().toISOString(),
            version: '1.0.0'
        };
        
        const dataStr = JSON.stringify(backupData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `portfolio-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        showToast('Backup created successfully!', 'success');
        
    } catch (error) {
        console.error('Backup error:', error);
        showToast('Failed to create backup.', 'error');
    }
}

function handleRestore(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const backupData = JSON.parse(event.target.result);
            
            // Validate backup data structure
            if (!backupData.developer || !backupData.projects) {
                throw new Error('Invalid backup file format.');
            }
            
            // Confirm restore
            if (confirm('Are you sure you want to restore from backup? This will replace all current data.')) {
                // Restore data (excluding auth info)
                portfolioData.projects = backupData.projects || [];
                portfolioData.futureProjects = backupData.futureProjects || [];
                portfolioData.achievements = backupData.achievements || [];
                portfolioData.contacts = backupData.contacts || [];
                
                showToast('Data restored successfully!', 'success');
                
                // Refresh dashboard
                if (portfolioData.isLoggedIn) {
                    loadDashboard();
                }
                
                // Refresh current section
                switch (currentSection) {
                    case 'home':
                        loadFeaturedProjects();
                        break;
                    case 'portfolio':
                        loadPortfolio();
                        break;
                    case 'about':
                        loadAboutSection();
                        break;
                    case 'future':
                        loadFutureProjectsTimeline();
                        break;
                }
            }
            
        } catch (error) {
            console.error('Restore error:', error);
            showToast('Failed to restore backup: ' + error.message, 'error');
        }
        
        // Clear file input
        e.target.value = '';
    };
    
    reader.readAsText(file);
}

// Enhanced initialization
function init() {
    try {
        // Setup error handling first
        setupErrorHandling();
        
        // Initialize theme
        initTheme();
        
        // Initialize event listeners
        initEventListeners();
        
        // Initialize mobile menu
        initMobileMenu();
        
        // Initialize forms with validation
        handleContactForm();
        handleAdminLogin();
        handleProjectForm();
        
        // Initialize backup/restore
        initBackupRestore();
        
        // Enhance terminal functionality
        enhanceTerminalInput();
        
        // Setup performance monitoring
        logPerformanceMetrics();
        
        // Load initial content
        showSection('home');
        
        // Add welcome message to console
        console.log('%c🚀 Shreyash\'s Portfolio Loaded Successfully!', 'color: #20B2AA; font-size: 16px; font-weight: bold;');
        console.log('%cDemo admin credentials: admin / admin123', 'color: #666; font-size: 12px;');
        console.log('%cTerminal available at the terminal section', 'color: #666; font-size: 12px;');
        console.log('%c💡 Try terminal commands: help, about, contact, projects, future, skills', 'color: #666; font-size: 12px;');
        
    } catch (error) {
        console.error('Initialization error:', error);
        showErrorBoundary('Failed to initialize portfolio', error.message);
        trackEvent('initialization_error', { error: error.message });
    }
}

// Preload critical sections
function preloadCriticalSections() {
    // Preload images and prepare data for better performance
    setTimeout(() => {
        try {
            // Prepare portfolio data
            portfolioData.projects.forEach(project => {
                if (project.images && project.images.length > 0) {
                    // In a real app, you might preload actual images here
                    console.log(`Preparing project: ${project.title || project.name}`);
                }
            });
            
            console.log('🔄 Critical sections preloaded');
        } catch (error) {
            console.warn('Preload failed:', error);
        }
    }, 1000);
}
}

// Add CSS for slideOut animation
if (!document.getElementById('dynamic-styles')) {
    const style = document.createElement('style');
    style.id = 'dynamic-styles';
    style.textContent = `
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(calc(100% + 20px));
                opacity: 0;
            }
        }
        
        .section {
            transition: opacity 0.3s ease, transform 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// Start the application when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Service Worker registration for basic caching (if supported)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Simple inline service worker for basic caching
        const swCode = `
            const CACHE_NAME = 'portfolio-v1';
            const urlsToCache = ['/', '/style.css', '/app.js'];
            
            self.addEventListener('install', (event) => {
                event.waitUntil(
                    caches.open(CACHE_NAME)
                        .then((cache) => cache.addAll(urlsToCache))
                );
            });
            
            self.addEventListener('fetch', (event) => {
                event.respondWith(
                    caches.match(event.request)
                        .then((response) => response || fetch(event.request))
                );
            });
        `;
        
        const blob = new Blob([swCode], { type: 'application/javascript' });
        const swUrl = URL.createObjectURL(blob);
        
        navigator.serviceWorker.register(swUrl)
            .then(() => console.log('🔧 Service Worker registered for basic caching');
                    trackEvent('service_worker_registered');)
            .catch((error) => {
                    console.log('Service Worker registration failed:', error);
                    trackEvent('service_worker_failed', { error: error.message });
        });
}