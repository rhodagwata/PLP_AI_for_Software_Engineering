// Course Data - Can be stored in a database in production
const coursesData = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        description: "Master HTML, CSS, and JavaScript to build modern websites from scratch.",
        duration: "8 weeks",
        icon: "💻",
        status: "not-started",
        lessons: [
            { number: 1, title: "Introduction to HTML", duration: "45 min" },
            { number: 2, title: "CSS Styling Basics", duration: "60 min" },
            { number: 3, title: "JavaScript Fundamentals", duration: "90 min" },
            { number: 4, title: "Responsive Design", duration: "75 min" },
            { number: 5, title: "DOM Manipulation", duration: "80 min" },
            { number: 6, title: "Building Your First Website", duration: "120 min" }
        ]
    },
    {
        id: 2,
        title: "Python for Data Science",
        description: "Learn Python programming and data analysis with pandas, NumPy, and visualization libraries.",
        duration: "10 weeks",
        icon: "🐍",
        status: "not-started",
        lessons: [
            { number: 1, title: "Python Basics", duration: "60 min" },
            { number: 2, title: "Data Structures", duration: "75 min" },
            { number: 3, title: "Introduction to NumPy", duration: "90 min" },
            { number: 4, title: "Data Analysis with Pandas", duration: "100 min" },
            { number: 5, title: "Data Visualization", duration: "85 min" },
            { number: 6, title: "Real-World Projects", duration: "150 min" }
        ]
    },
    {
        id: 3,
        title: "UI/UX Design Principles",
        description: "Create beautiful and user-friendly interfaces with modern design principles and tools.",
        duration: "6 weeks",
        icon: "🎨",
        status: "not-started",
        lessons: [
            { number: 1, title: "Design Thinking Basics", duration: "50 min" },
            { number: 2, title: "User Research Methods", duration: "65 min" },
            { number: 3, title: "Wireframing & Prototyping", duration: "80 min" },
            { number: 4, title: "Color Theory", duration: "55 min" },
            { number: 5, title: "Typography Essentials", duration: "60 min" },
            { number: 6, title: "Design Systems", duration: "90 min" }
        ]
    },
    {
        id: 4,
        title: "Mobile App Development",
        description: "Build cross-platform mobile applications using React Native and modern development practices.",
        duration: "12 weeks",
        icon: "📱",
        status: "not-started",
        lessons: [
            { number: 1, title: "React Native Setup", duration: "40 min" },
            { number: 2, title: "Components & Props", duration: "70 min" },
            { number: 3, title: "Navigation & Routing", duration: "85 min" },
            { number: 4, title: "State Management", duration: "95 min" },
            { number: 5, title: "API Integration", duration: "100 min" },
            { number: 6, title: "Publishing Your App", duration: "120 min" }
        ]
    },
    {
        id: 5,
        title: "Digital Marketing Mastery",
        description: "Learn SEO, social media marketing, content strategy, and analytics to grow your online presence.",
        duration: "7 weeks",
        icon: "📊",
        status: "not-started",
        lessons: [
            { number: 1, title: "Digital Marketing Overview", duration: "45 min" },
            { number: 2, title: "SEO Fundamentals", duration: "80 min" },
            { number: 3, title: "Social Media Strategy", duration: "70 min" },
            { number: 4, title: "Content Marketing", duration: "75 min" },
            { number: 5, title: "Email Marketing", duration: "65 min" },
            { number: 6, title: "Analytics & Reporting", duration: "90 min" }
        ]
    },
    {
        id: 6,
        title: "Machine Learning Basics",
        description: "Understand machine learning algorithms and build your first predictive models with Python.",
        duration: "14 weeks",
        icon: "🤖",
        status: "not-started",
        lessons: [
            { number: 1, title: "Introduction to ML", duration: "60 min" },
            { number: 2, title: "Supervised Learning", duration: "90 min" },
            { number: 3, title: "Unsupervised Learning", duration: "85 min" },
            { number: 4, title: "Neural Networks", duration: "110 min" },
            { number: 5, title: "Model Evaluation", duration: "75 min" },
            { number: 6, title: "Building ML Projects", duration: "150 min" }
        ]
    }
];

// Load courses from localStorage or use default data
let courses = JSON.parse(localStorage.getItem('courses')) || coursesData;

// State management
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    renderCourses();
    setupEventListeners();
    updateUserInterface();
});

// Render course cards
function renderCourses() {
    const courseGrid = document.getElementById('courseListView');
    courseGrid.innerHTML = '';

    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        courseGrid.appendChild(courseCard);
    });
}

// Create a course card element
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.setAttribute('data-course-id', course.id);
    
    const statusClass = `status-${course.status.replace('_', '-')}`;
    const statusText = course.status === 'not-started' ? 'Not Started' : 
                       course.status === 'in-progress' ? 'In Progress' : 'Completed';
    
    card.innerHTML = `
        <div class="course-card-image">
            ${course.icon}
        </div>
        <div class="course-card-content">
            <h3 class="course-card-title">${course.title}</h3>
            <p class="course-card-description">${course.description}</p>
            <div class="course-card-footer">
                <span class="course-duration">⏱️ ${course.duration}</span>
                <span class="course-status ${statusClass}">${statusText}</span>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => showCourseDetail(course.id));
    
    return card;
}

// Show course detail view
function showCourseDetail(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    // Hide course list and show detail view
    document.getElementById('courseListView').style.display = 'none';
    document.getElementById('courseDetailView').style.display = 'block';

    // Populate course details
    document.getElementById('detailTitle').textContent = course.title;
    document.getElementById('detailDuration').textContent = `⏱️ ${course.duration}`;
    document.getElementById('detailDescription').textContent = course.description;

    // Update progress
    const progress = course.status === 'completed' ? 100 : 
                     course.status === 'in-progress' ? 45 : 0;
    updateProgress(progress);

    // Render lessons
    renderLessons(course.lessons);

    // Update complete button
    const completeBtn = document.getElementById('completeBtn');
    const completeBtnText = document.getElementById('completeBtnText');
    
    if (course.status === 'completed') {
        completeBtn.classList.add('completed');
        completeBtn.disabled = true;
        completeBtnText.textContent = '✓ Completed';
    } else {
        completeBtn.classList.remove('completed');
        completeBtn.disabled = false;
        completeBtnText.textContent = 'Mark as Complete';
    }

    // Store current course ID for completion
    completeBtn.setAttribute('data-course-id', courseId);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update progress bar
function updateProgress(percentage) {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% Complete`;
}

// Render lessons list
function renderLessons(lessons) {
    const lessonsList = document.getElementById('lessonsList');
    lessonsList.innerHTML = '';

    lessons.forEach(lesson => {
        const lessonItem = document.createElement('li');
        lessonItem.className = 'lesson-item';
        lessonItem.innerHTML = `
            <span class="lesson-number">${lesson.number}</span>
            <span class="lesson-title">${lesson.title}</span>
            <span class="lesson-duration">${lesson.duration}</span>
        `;
        lessonsList.appendChild(lessonItem);
    });
}

// Go back to course list
function goBackToCourses() {
    document.getElementById('courseDetailView').style.display = 'none';
    document.getElementById('courseListView').style.display = 'grid';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Mark course as complete
function markCourseComplete(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course || course.status === 'completed') return;

    // Update course status
    course.status = 'completed';
    
    // Save to localStorage
    saveCourses();

    // Update UI
    updateProgress(100);
    const completeBtn = document.getElementById('completeBtn');
    const completeBtnText = document.getElementById('completeBtnText');
    completeBtn.classList.add('completed');
    completeBtn.disabled = true;
    completeBtnText.textContent = '✓ Completed';

    // Show success message
    showNotification('🎉 Congratulations! Course completed!');

    // Update the course list in background
    setTimeout(() => {
        renderCourses();
    }, 500);
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Save courses to localStorage
function saveCourses() {
    localStorage.setItem('courses', JSON.stringify(courses));
}

// Setup event listeners
function setupEventListeners() {
    // Back button
    document.getElementById('backBtn').addEventListener('click', goBackToCourses);

    // Complete button
    document.getElementById('completeBtn').addEventListener('click', (e) => {
        const courseId = parseInt(e.target.getAttribute('data-course-id'));
        markCourseComplete(courseId);
    });

    // Modal controls
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const closeLogin = document.getElementById('closeLogin');
    const closeSignup = document.getElementById('closeSignup');

    loginBtn.addEventListener('click', () => {
        loginModal.style.display = 'block';
    });

    signupBtn.addEventListener('click', () => {
        signupModal.style.display = 'block';
    });

    closeLogin.addEventListener('click', () => {
        loginModal.style.display = 'none';
    });

    closeSignup.addEventListener('click', () => {
        signupModal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === signupModal) {
            signupModal.style.display = 'none';
        }
    });

    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);

    // Signup form
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Simple validation (in production, this would be server-side)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = { name: user.name, email: user.email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        document.getElementById('loginModal').style.display = 'none';
        updateUserInterface();
        showNotification('Welcome back, ' + user.name + '! 👋');
        e.target.reset();
    } else {
        showNotification('Invalid email or password ❌');
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    // Save user (in production, this would be server-side)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showNotification('Email already registered ❌');
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));

    // Auto login
    currentUser = { name, email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    document.getElementById('signupModal').style.display = 'none';
    updateUserInterface();
    showNotification('Welcome to LearnHub, ' + name + '! 🎉');
    e.target.reset();
}

// Update UI based on user status
function updateUserInterface() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');

    if (currentUser) {
        loginBtn.textContent = currentUser.name;
        loginBtn.style.cursor = 'default';
        loginBtn.onclick = null;
        
        signupBtn.textContent = 'Logout';
        signupBtn.onclick = handleLogout;
    }
}

// Handle logout
function handleLogout(e) {
    e.preventDefault();
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    loginBtn.textContent = 'Login';
    loginBtn.style.cursor = 'pointer';
    loginBtn.onclick = () => {
        document.getElementById('loginModal').style.display = 'block';
    };
    
    signupBtn.textContent = 'Sign Up';
    signupBtn.onclick = () => {
        document.getElementById('signupModal').style.display = 'block';
    };
    
    showNotification('Logged out successfully! 👋');
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
