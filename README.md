# 🎓 LearnHub - Mini E-Learning Platform

A beautiful, functional e-learning platform prototype built with HTML, CSS, and JavaScript. This project demonstrates modern web development practices and responsive design principles.

## 📋 Assignment Requirements Checklist

✅ **View a list of courses (at least 3)** - Includes 6 diverse courses
✅ **See course details when clicked** - Full course detail page with lessons
✅ **Mark a course as "completed"** - Complete button with status tracking
✅ **User login/sign-up functionality** - Full authentication system included
✅ **Clean, functional prototype** - Modern UI with smooth animations
✅ **Hover effects for buttons** - All interactive elements have hover states

## ✨ Features

### Core Features
- **6 Diverse Courses**: Web Development, Python, UI/UX Design, Mobile Apps, Digital Marketing, and Machine Learning
- **Course Details**: Each course includes description, duration, and detailed lesson breakdown
- **Progress Tracking**: Visual progress bars showing course completion status
- **Status Management**: Courses marked as "Not Started", "In Progress", or "Completed"
- **Persistent Storage**: All progress saved using localStorage

### User Authentication
- **Login System**: Secure login with email/password validation
- **Sign Up**: New user registration with data persistence
- **Session Management**: User state maintained across page refreshes
- **Logout Functionality**: Clean session termination

### UI/UX Excellence
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Fade-in effects, hover states, and transitions
- **Modern Color Scheme**: Professional gradient colors and clean typography
- **Intuitive Navigation**: Easy-to-use interface with clear visual hierarchy
- **Accessibility**: Semantic HTML and keyboard-friendly interactions

## 🚀 Getting Started

### Quick Start
1. Download all files (index.html, styles.css, script.js)
2. Place them in the same directory
3. Open `index.html` in your web browser
4. Start exploring courses!

### File Structure
```
mini-elearning-platform/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
└── README.md           # Documentation (this file)
```

## 💻 Technology Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox, grid, and animations
- **JavaScript (ES6+)**: Interactive functionality and state management
- **LocalStorage API**: Data persistence without a backend

## 🎯 How It Works

### Course Data Structure
Courses are stored as JavaScript objects with the following properties:
```javascript
{
    id: 1,
    title: "Course Title",
    description: "Course description",
    duration: "8 weeks",
    icon: "💻",
    status: "not-started", // or "in-progress", "completed"
    lessons: [...]
}
```

### Key Functions

1. **renderCourses()**: Displays all courses in a responsive grid
2. **showCourseDetail(courseId)**: Shows detailed view of selected course
3. **markCourseComplete(courseId)**: Updates course status to completed
4. **handleLogin()/handleSignup()**: Manages user authentication
5. **saveCourses()**: Persists data to localStorage

### Data Persistence
- Course progress is automatically saved to browser's localStorage
- User accounts are stored locally (in production, use server-side database)
- Progress persists across browser sessions

## 🎨 Design Highlights

### Color Palette
- Primary: `#6366f1` (Indigo)
- Secondary: `#8b5cf6` (Purple)
- Success: `#10b981` (Green)
- Text: `#1f2937` (Dark Gray)

### Typography
- Font Family: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Responsive font sizes
- Proper line heights for readability

### Animations
- Smooth hover effects on all interactive elements
- Fade-in animations for page transitions
- Progress bar fill animation
- Modal slide-up effect

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

## 🔧 Customization

### Adding New Courses
Add new course objects to the `coursesData` array in `script.js`:

```javascript
{
    id: 7,
    title: "Your Course Title",
    description: "Course description",
    duration: "X weeks",
    icon: "🎯",
    status: "not-started",
    lessons: [
        { number: 1, title: "Lesson 1", duration: "60 min" },
        // Add more lessons
    ]
}
```

### Changing Colors
Update CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* Modify other colors */
}
```

## 🌟 Future Enhancements

Potential features for production version:
- Backend API integration
- Video lesson playback
- Quiz and assessment system
- Certificate generation
- User profile management
- Course recommendations
- Search and filter functionality
- Payment integration
- Course ratings and reviews
- Discussion forums

## 📝 Assignment Notes

This project fulfills all requirements of the VibeCoding AI Introduction Assignment:

1. ✅ Built with HTML, CSS, and JavaScript
2. ✅ Shows list of courses (6 courses included)
3. ✅ Course detail view with lessons
4. ✅ Mark course as completed functionality
5. ✅ User login/signup system
6. ✅ Clean, visually appealing design
7. ✅ Hover effects on all interactive elements
8. ✅ Data stored in JavaScript arrays
9. ✅ Fully functional prototype

## 🎓 Learning Outcomes

By building this project, you'll learn:
- Modern HTML5 semantic structure
- CSS Grid and Flexbox layouts
- CSS animations and transitions
- JavaScript DOM manipulation
- Event handling and delegation
- LocalStorage API usage
- Form validation
- Modal implementation
- Responsive web design
- State management patterns

## 🤝 Credits

Built as part of the Week 1 VibeCoding session assignment.
Demonstrates AI-assisted coding principles and modern web development practices.

## 📄 License

This project is created for educational purposes as part of a coding bootcamp assignment.

---

**Enjoy your learning journey with LearnHub! 🚀**
