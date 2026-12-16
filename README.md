# PORTFOLIO
# Aaina Grace - Personal Portfolio Website

A responsive portfolio for a first-year BCA student, built only with HTML5, CSS3, and vanilla JavaScript.

## Files

```text
portfolio/
├── index.html          # Website structure and content
├── style.css           # Design and responsive layout
├── script.js           # Interactions and validation
├── profile-photo.jpeg  # Hero profile photo
└── README.md           # Project guide
```

## Run the website

1. Keep all files in the same folder.
2. Ensure the image is named `profile-photo.jpeg`.
3. Open `index.html` in any modern browser.

No installation, package manager, or server is required.

## Features

- Black and vibrant-violet responsive theme
- Mobile navigation menu and smooth scrolling
- Typing and scroll-reveal animations
- Light/dark appearance toggle
- Achievement category filters
- Certificate placeholder preview
- Browser-only contact form validation
- Back-to-top button

## Customise it

Edit `index.html` to change personal details, email, education, skills, achievements, certificates, projects, and social links. Only replace placeholders with genuine achievements and certificates.

To replace the photo, overwrite `profile-photo.jpeg`, or update this image path in `index.html`:

```html
<img src="profile-photo.jpeg" alt="Portrait of Aaina Grace">
```

## Theme colours

The black-and-violet colours are at the end of `style.css`:

```css
:root {
  --navy: #09090b;
  --navy-2: #18131f;
  --orange: #8b5cf6;
  --orange-soft: #c084fc;
}
```

## Important note

The contact form validates fields in the browser only. To send messages, connect it to a backend or form service.
##bye
