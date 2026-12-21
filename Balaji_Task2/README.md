# P B Balaji — Developer Portfolio

A clean, fully static, single-page developer portfolio built with pure HTML5 and CSS3. It features a high-contrast dual-tone **Dark & Light** UI design (deep slate/navy surfaces paired with crisp light content sections) plus a **pure-CSS theme toggle** that flips the content sections into full dark mode with zero JavaScript.

## Features

- **Pure HTML5 & CSS3**: Zero JavaScript, frameworks, backend services, or build steps required.
- **Dual-Tone Dark & Light UI + CSS Theme Toggle**: Deep navy (`#070C18`) header, hero, project code-headers, contact section, and footer paired with soft light content sections — plus a CSS-only checkbox toggle in the header to switch the content sections into full dark mode.
- **Glossy Glassmorphic Styling**: Frosted translucent glass cards (`backdrop-filter: blur`), crisp specular top-edge highlights, diagonal gloss sheen sweeps on buttons on hover, and a glass-lens reflection on the circular hero avatar.
- **Ambient Fire Drops & Water Droplets**: Pure-CSS animated background particles with translucent blue water droplets falling gently downward and glowing amber-orange fire drops rising upward behind page content (respecting `prefers-reduced-motion`).
- **Sticky Navigation Bar**: Smooth-scrolling links to **About**, **Skills**, **Projects**, and **Contact** with `scroll-margin-top` so headings are never obscured.
- **Developer Hero Section**: Asymmetric two-column layout with an availability indicator, name, role, summary, primary/secondary buttons, and a circular initials avatar made purely with CSS.
- **About Me & Profile Snapshot**: Concise introduction paired with a structured key-value summary card (Role, Education, Location, Deployments).
- **Responsive Technical Skills Grid**: Six numbered skill cards covering Programming & Backend, Databases, Frontend, AI/ML & NLP, Computer Vision, and Tools & Deployment.
- **Featured Projects**: Two project cards with dark code-window header bars (`resume_matcher.py` and `person_tracker.py`), descriptions, and GitHub links.
- **Accessible Contact Section**: Name, clickable `mailto:` email button, and inline SVG icons for GitHub and LinkedIn with accessible labels.
- **Responsive & Accessible**: Mobile breakpoint at `768px` (and tuned for `320px` screens with zero horizontal scrolling), semantic HTML5 tags, keyboard `:focus-visible` outlines, a skip-to-content link, and `prefers-reduced-motion` support.

## Tech Stack

- HTML5 (semantic markup and inline SVGs)
- CSS3 (Custom Properties, Flexbox, CSS Grid, Media Queries, pure-CSS checkbox theme toggle)
- Google Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Inter](https://fonts.google.com/specimen/Inter) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)

## Folder Structure

```text
.
├── images/         # Folder reserved for future images or project screenshots
│   └── .gitkeep
├── index.html      # Main single-page portfolio markup
├── style.css       # Stylesheet with dark/light CSS variables and responsive rules
└── README.md       # Project documentation
```

## Screenshot

![Portfolio Screenshot Placeholder](images/screenshot.png)

> Replace this placeholder by adding your screenshot file as `images/screenshot.png`.

## Live Demo

- **Live Demo:** `[Add your GitHub Pages URL here, e.g. https://pbbalaji77.github.io/portfolio/]`

## How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/pbbalaji77/<repository-name>.git
   ```
2. Open the project folder.
3. Double-click `index.html` to open it directly in any modern web browser.

## How to Deploy on GitHub Pages

1. Create a new public repository on GitHub (for example, `portfolio`).
2. Push `index.html`, `style.css`, `README.md`, and the `images/` folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Developer portfolio with dark and light UI"
   git branch -M main
   git remote add origin https://github.com/pbbalaji77/<repository-name>.git
   git push -u origin main
   ```
3. In your repository on GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait about a minute and open the published URL shown in GitHub Pages settings.

## How to Customise

- **Personal Details**: Edit the name, role, summary, About Me paragraph, Profile Snapshot items, and footer text in `index.html`.
- **Avatar**: Replace the `.avatar-circle` content in `index.html` with an `<img>` stored inside `images/` if you want a photo.
- **Colours & Theme Mode**: Edit the CSS custom properties inside `:root` and `#theme-toggle:checked ~ main` at the top of `style.css`.
- **Skills**: Add, edit, or reorder `<article class="skill-card">` blocks and `<li class="chip">` items in `#skills`.
- **Projects**: Replace each card's GitHub `href` with the exact repository URL, or duplicate an `<article class="project-card">` block to add more projects.
- **Contact Links**: Update the `mailto:` address, GitHub URL, and LinkedIn URL inside `#contact`.

## Author Contact

- **Name:** P B Balaji
- **Email:** [pbbalaji777@gmail.com](mailto:pbbalaji777@gmail.com)
- **GitHub:** [github.com/pbbalaji77](https://github.com/pbbalaji77)
- **LinkedIn:** [linkedin.com/in/pbalaji-ai](https://www.linkedin.com/in/pbalaji-ai)
