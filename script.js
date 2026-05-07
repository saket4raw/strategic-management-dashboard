// ============================================
// STRATEGIC MANAGEMENT DASHBOARD - JAVASCRIPT
// ============================================

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    initializeParticles();
    setupEventListeners();
    startLoadingScreen();
    initMCQTimer();
});

// ============================================
// LOADING SCREEN
// ============================================

function startLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }, 2500);
}

// ============================================
// PARTICLE BACKGROUND
// ============================================

function initializeParticles() {
    const container = document.getElementById('particleContainer');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        createParticle(container);
    }

    // Create new particles periodically
    setInterval(() => {
        if (container.children.length < particleCount) {
            createParticle(container);
        }
    }, 2000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 3 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    const x = Math.random() * window.innerWidth;
    particle.style.left = x + 'px';
    particle.style.top = window.innerHeight + 'px';
    
    const duration = Math.random() * 15 + 10;
    particle.style.animationDuration = duration + 's';
    
    const xOffset = (Math.random() - 0.5) * 200;
    particle.style.setProperty('--x-offset', xOffset + 'px');
    
    container.appendChild(particle);
    
    setTimeout(() => particle.remove(), duration * 1000);
}

// ============================================
// TAB NAVIGATION
// ============================================

function setupEventListeners() {
    // Tab buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    // Global search
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            handleGlobalSearch(e.target.value);
        });
    }

    // Dark mode toggle
    const darkModeBtn = document.getElementById('darkModeToggle');
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', toggleDarkMode);
    }
}

function switchTab(tabName) {
    // Hide all content
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });

    // Remove active from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected content
    const selectedContent = document.getElementById(tabName);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }

    // Mark button as active
    const selectedBtn = document.querySelector(`[data-tab="${tabName}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('active');
    }

    // Smooth scroll to top
    document.querySelector('.main-content').scrollTop = 0;
}

// ============================================
// GLOBAL SEARCH
// ============================================

function handleGlobalSearch(query) {
    if (query.trim() === '') return;

    query = query.toLowerCase();
    const highlights = [];

    // Search in all text content
    const mainContent = document.querySelector('.main-content');
    const allText = mainContent.innerText.toLowerCase();

    if (allText.includes(query)) {
        highlightMatches(mainContent, query);
    }
}

function highlightMatches(element, query) {
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );

    let node;
    const nodesToReplace = [];

    while (node = walker.nextNode()) {
        if (node.textContent.toLowerCase().includes(query)) {
            nodesToReplace.push(node);
        }
    }

    nodesToReplace.forEach(node => {
        const span = document.createElement('span');
        const regex = new RegExp(`(${query})`, 'gi');
        const html = node.textContent.replace(regex, '<mark style="background: rgba(0, 217, 255, 0.5); color: #00d9ff;">$1</mark>');
        span.innerHTML = html;
        node.parentNode.replaceChild(span, node);
    });
}

// ============================================
// DARK MODE TOGGLE
// ============================================

function toggleDarkMode() {
    document.body.style.filter = document.body.style.filter === 'invert(1)' ? 'invert(0)' : 'invert(1)';
}

// ============================================
// FLASHCARD FLIP
// ============================================

function flipCard(element) {
    element.classList.toggle('flipped');
}

// ============================================
// COPY TO CLIPBOARD
// ============================================

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied: ' + text);
    }).catch(err => {
        console.error('Could not copy text: ', err);
    });
}

// ============================================
// MCQ FUNCTIONALITY
// ============================================

let mcqTimer = null;
let mcqTimeLeft = 120;
let mcqScore = 0;
let mcqStreak = 0;

function initMCQTimer() {
    const timerDisplay = document.getElementById('timer');
    if (!timerDisplay) return;

    mcqTimeLeft = 120;
    updateTimerDisplay();

    if (mcqTimer) clearInterval(mcqTimer);
    
    mcqTimer = setInterval(() => {
        mcqTimeLeft--;
        updateTimerDisplay();

        if (mcqTimeLeft <= 0) {
            clearInterval(mcqTimer);
            alert('Time\'s up! Quiz ended.');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerDisplay = document.getElementById('timer');
    if (timerDisplay) {
        const mins = Math.floor(mcqTimeLeft / 60);
        const secs = mcqTimeLeft % 60;
        timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
}

function selectMCQMode(mode) {
    const buttons = document.querySelectorAll('.mode-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    event.target.closest('.mode-btn').classList.add('active');

    const difficulty = {
        'easy': 10,
        'medium': 15,
        'nightmare': 20
    };

    mcqTimeLeft = difficulty[mode] * 10;
    initMCQTimer();
}

function submitMCQ() {
    const options = document.querySelectorAll('input[type="radio"]');
    let selected = false;

    for (let option of options) {
        if (option.checked) {
            selected = true;
            // Correct answer is 'b'
            if (option.value === 'b') {
                mcqScore++;
                mcqStreak++;
                alert('✓ Correct!');
            } else {
                mcqStreak = 0;
                alert('✗ Wrong! Correct answer is B');
            }
            break;
        }
    }

    if (!selected) {
        alert('Please select an answer!');
        return;
    }

    updateMCQScore();
    loadNextMCQ();
}

function skipMCQ() {
    mcqStreak = 0;
    updateMCQScore();
    loadNextMCQ();
}

function updateMCQScore() {
    const scoreDisplay = document.getElementById('mcqScore');
    const streakDisplay = document.getElementById('streak');
    
    if (scoreDisplay) scoreDisplay.textContent = mcqScore;
    if (streakDisplay) streakDisplay.textContent = mcqStreak;
}

function loadNextMCQ() {
    const mcqQuestions = [
        {
            question: 'Define Strategic Management.',
            options: [
                'Managing daily operations',
                'Formulating, implementing, and evaluating long-term decisions',
                'Marketing only',
                'Financial planning'
            ],
            correct: 'b'
        },
        {
            question: 'SWOT stands for?',
            options: [
                'Strengths, Weaknesses, Opportunities, Threats',
                'Systems, Workers, Operations, Tasks',
                'Strategy, Work, Output, Time',
                'Safety, Work, Operations, Tools'
            ],
            correct: 'a'
        },
        {
            question: 'Which framework analyzes competitive forces?',
            options: [
                'SWOT',
                'McKinsey 7S',
                "Porter's Five Forces",
                'Balanced Scorecard'
            ],
            correct: 'c'
        }
    ];

    const randomQuestion = mcqQuestions[Math.floor(Math.random() * mcqQuestions.length)];
    
    const questionElem = document.querySelector('.mcq-question');
    if (questionElem) {
        questionElem.textContent = randomQuestion.question;
    }

    const optionsContainer = document.querySelector('.mcq-options');
    if (optionsContainer) {
        optionsContainer.innerHTML = randomQuestion.options
            .map((option, index) => `
                <label class="option-label glass-card">
                    <input type="radio" name="mcq" value="${String.fromCharCode(97 + index)}">
                    <span>${String.fromCharCode(97 + index)}) ${option}</span>
                </label>
            `)
            .join('');
    }
}

// ============================================
// MEMORY HACKS FUNCTIONS
// ============================================

function revealMemoryHack(element) {
    const hackContent = element.querySelector('.hack-content');
    hackContent.style.maxHeight = hackContent.scrollHeight + 'px';
}

// ============================================
// ANIMATIONS
// ============================================

// Animate elements on scroll
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInContent 0.5s ease-in-out forwards';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.glass-card').forEach(card => {
        observer.observe(card);
    });
}

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Initialize animations
observeElements();

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for search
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

// Generate random color from palette
function getRandomColor() {
    const colors = ['#0066ff', '#00d9ff', '#9d4edd', '#ff006e', '#ffd700'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Format time
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// ============================================
// ADVANCED FEATURES
// ============================================

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+K for search
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        document.getElementById('globalSearch').focus();
    }

    // Ctrl+1 through Ctrl+9 for tab navigation
    if (e.ctrlKey && e.key >= '1' && e.key <= '9') {
        e.preventDefault();
        const tabNum = parseInt(e.key);
        const tabs = document.querySelectorAll('.tab-btn');
        if (tabs[tabNum - 1]) {
            tabs[tabNum - 1].click();
        }
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============================================
// LOCAL STORAGE FOR USER DATA
// ============================================

function saveUserProgress(data) {
    localStorage.setItem('userProgress', JSON.stringify(data));
}

function loadUserProgress() {
    const data = localStorage.getItem('userProgress');
    return data ? JSON.parse(data) : null;
}

// ============================================
// RESPONSIVE SIDEBAR TOGGLE
// ============================================

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = sidebar.style.display === 'none' ? 'flex' : 'none';
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#0066ff' : type === 'error' ? '#ff006e' : '#00d9ff'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
        z-index: 10000;
        animation: slideIn 0.3s ease-in-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// EXPORT FUNCTIONS
// ============================================

function exportAsJSON() {
    const data = {
        score: mcqScore,
        streak: mcqStreak,
        timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `strategic-mgmt-progress-${Date.now()}.json`;
    link.click();
}

// ============================================
// ANALYTICS TRACKING (SIMPLE)
// ============================================

function trackEvent(eventName, data = {}) {
    const event = {
        name: eventName,
        timestamp: new Date().toISOString(),
        data: data
    };
    
    console.log('Event tracked:', event);
    // Could be sent to backend/analytics service
}

// Track tab switches
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        trackEvent('tab_switch', { tab: tabName });
    });
});

// ============================================
// DOCUMENT READY INITIALIZATION
// ============================================

console.log('Strategic Management Dashboard Initialized');
console.log('Keyboard Shortcuts:');
console.log('- Ctrl+K: Focus search');
console.log('- Ctrl+1-9: Switch tabs');