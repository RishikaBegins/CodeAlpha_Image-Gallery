# 🖼️ Luminary — Premium Glassmorphism Image Gallery

> A portfolio-quality, fully responsive image gallery built with pure HTML5, CSS3, and Vanilla JavaScript (ES6). No frameworks, no dependencies.

---

## 🌐 Live Demo

https://luminaryimagegallery.netlify.app

---

## ✨ Features

### Core Gallery

- **Responsive CSS Grid** — 5 cols
- **Glassmorphism design** — frosted-glass cards, navbar, lightbox and overlays
- **Animated gradient background** — five slow-drifting translucent blobs
- **Skeleton loaders** — shimmer placeholders shown before images load
- **Lazy loading** — images load only when in view

### Lightbox

- Large centered image with glassmorphism overlay
- **Previous / Next navigation** (buttons + keyboard arrow keys)
- **Keyboard shortcuts** — `←` Prev, `→` Next, `Esc` Close
- **Zoom** — double-click to toggle 1.9× zoom
- **Fullscreen mode** — browser Fullscreen API
- **Download** — one-click download of the full-resolution image
- **Share** — copies the direct image URL to clipboard
- **Favourite** — heart toggle
- Image counter, title, category, photographer & tags
- Click outside overlay to close

### Filtering & Search

- **7 categories** — Nature, Travel, Technology, Architecture, Food, Animals, Abstract
- **Live search** — debounced, matches title, photographer, category and tags
- Smooth ripple animation on filter buttons
- **Empty state** with reset button when no results match

### UX Extras

- **Recently Viewed** strip (session-only, max 10 thumbnails)
- **Scroll-to-top** button (appears after 300 px scroll)
- **Toast notifications** for favourites, share and download actions
- Sticky glassmorphism navbar with scroll shadow transition
- Responsive hamburger menu on mobile
- Smooth scroll, 60fps animations throughout

---

## 📁 Folder Structure

```
ImageGallery/
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
└── assets/
    ├── icons/
        └── favicon.svg
```

---

## ⚙️ Technologies Used

| Layer   | Technology          |
| ------- | ------------------- |
| Markup  | HTML5               |
| Styles  | CSS3                |
| Scripts | Vanilla JavaScript  |
| Images  | Unsplash Source API |
| Fonts   | Google Fonts        |

---

## 💻 Project Highlights

- **Zero dependencies** — every feature built from scratch in CSS and JS
- **Contract-first data model** — images defined as plain objects; swap in a real API with one function change
- **IntersectionObserver lazy loading** — images outside the viewport never load until needed
- **Debounced search** — fires at most every 240 ms to avoid thrashing the DOM
- **Session persistence** — favourites and recently-viewed survive page refresh but reset on tab close
- **Accessible lightbox** — focus trapped inside, full keyboard control
- **Ripple microinteraction** — pure CSS + minimal JS

---

## 👤 Author

Rishika Kanaujiya
