# Prince Dr. K. Vasudevan College of Engineering Website

A premium, visually stunning, multi-page college website designed with a futuristic educational theme and built using core web technologies (HTML5, Javascript, and Vanilla CSS).

---

## 🚀 Critical Requirement Compliance: Zero Copyrighted Media

To ensure complete compliance with the college's directives, this website **does not use any real photographs, videos, logos, campus images, student/faculty photos, or copyrighted media**. 

Instead, the premium aesthetic is achieved through:
- **Custom Inline SVG Illustrations**: Clean, scalable vector illustrations representing computers, circuits, neural networks, gears, graduation caps, book designs, and architectural outlines.
- **Glassmorphic Elements**: Floating card designs with custom backdrops, blur effects (`backdrop-filter`), and thin border borders for a modern, high-tech interface.
- **Micro-Animations & Smooth Transitions**: Interactive hover effects, pulse animations, floating node graphics, and dynamic timeline transitions.
- **Harmonious Color Palettes**: Tailored primary dark navy, secondary deep slate, and warm yellow accent colors supporting both **Dark Mode** and **Light Mode** seamlessly.

---

## 📂 Project Structure

```
Prince-Dr-K-Vasudevan-College/
├── assets/
│   ├── css/
│   │   ├── main.css         # Global design system, resets, variables, and common styles
│   │   ├── components.css   # Navigation, Footer, Cards, Forms, and FAQ styles
│   │   └── pages.css        # Page-specific grids, timeline, and tab panels
│   └── js/
│       ├── components.js    # Shared navigation and footer injector
│       └── main.js          # Interactive features (animations, validation, theme control)
├── index.html               # Home Page
├── about.html               # About Page (Timeline, Values, Principal's Message)
├── departments.html         # Departments Page (Tabbed panels for 7 Engineering branches)
├── admissions.html          # Admissions Page (Process, Documents, Fee Table, Application Form)
├── placements.html          # Placements Page (Dashboard, Recruiters marquee, success stories)
├── campus-life.html         # Campus Life Page (Clubs, coding communities, sports, development)
└── contact.html             # Contact Page (Office details, Map placeholder, Enquiry form)
```

---

## ✨ Features & Functionality

1. **Light & Dark Theme Toggle**: Easily toggle between theme modes with preference persistence in `localStorage`.
2. **Dynamic Header Injector**: Unified navigation mega-menu and responsive mobile drawer injected dynamically across all pages via `components.js`.
3. **Smooth Tab Anchoring**: Direct department links from other pages automatically load and activate the correct department panel on the Departments page using URL hash tracking.
4. **Interactive Statistics & Counters**: Numeric metrics animate dynamically on scroll using the `IntersectionObserver` API.
5. **Interactive Particles Background**: A custom HTML5 canvas particles system on the home hero section representing technical nodes and data links.
6. **Robust Client-Side Validation**:
   - Comprehensive format checks for phone numbers, email structure, and numeric score ranges.
   - Immediate feedback upon field blur and error border highlights with detailed instruction messages.
7. **Marquee Recruiters Loop**: Seamless scrolling loop showing top recruiter logos with hover-to-pause support.
8. **Toast Alerts**: Floating notifications for success or failure feedback during form submissions.
9. **Back to Top Button**: Floating toggle appearing on scroll for quick, smooth return-to-top navigation.

---

## 🛠️ How to Run Locally

Since the website is built with clean Vanilla HTML/JS/CSS, it can be viewed directly in any modern web browser.

1. **Double-click** `index.html` to open it in a browser, or
2. **Use a local development server** (highly recommended for proper font rendering and navigation):
   - Using VS Code: Right-click `index.html` and select **"Open with Live Server"**.
   - Using Python: Run `python -m http.server 8000` in the directory and go to `http://localhost:8000`.
   - Using Node.js: Run `npx serve .` and open the local URL.
