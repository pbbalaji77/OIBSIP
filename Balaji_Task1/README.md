<<<<<<< HEAD
# OIBSIP
A modern, responsive SaaS landing page built with HTML5 and CSS3, featuring a sleek dark UI, gradient effects, smart automation sections, and mobile-friendly design.
=======
# Petal & Crumb — Artisan Bakery Landing Page

A polished, responsive, single-page static website for **Petal & Crumb**, a small artisan bakery offering cakes, cookies, and morning pastries.

Built strictly with **HTML5 and CSS3** — no JavaScript, no frameworks, no backend, and no build step required.

---

## Features

- **Pure HTML5 & CSS3:** Lightweight, semantic tags (`header`, `nav`, `main`, `section`, `article`, `footer`) with beginner-friendly comments.
- **Responsive Design:** Mobile-first layout using Flexbox for the sticky navigation bar and CSS Grid for product cards, about section, reviews, and footer. Stacks cleanly below `768px` with zero horizontal scrolling down to `320px`.
- **Smooth Navigation:** Sticky header with neatly wrapping mobile links, smooth scrolling (`prefers-reduced-motion` aware), and `scroll-margin-top` offsets so section headings are never covered.
- **Custom CSS Illustrations:** Tiered hero cake, mini menu pastry icons, and an arched bakery window vignette built completely with CSS shapes.
- **Accessible Polish:** High-contrast dark plum text on pastel backgrounds, skip-to-content link, and clear `:focus-visible` keyboard outlines.
- **Serverless / Static-Ready:** Uses relative paths only (`style.css`) and `mailto:` / `tel:` contact links instead of a backend form. Works directly from your computer, GitHub Pages, or Netlify.

---

## Folder Structure

```text
Balaji_Task1/
├── index.html   # Page structure and content
├── style.css    # Theme variables, layout, CSS illustrations, and responsive rules
├── README.md    # Project documentation and deployment guide
└── images/      # Optional folder for real photos (use relative paths like images/cake.jpg)
```

---

## Colour Palette & Typography

All colours are defined as CSS variables at the top of `style.css`:

| Role | Colour | Hex |
| --- | --- | --- |
| Background | Cream | `#FFF9F3` |
| Accent / Section | Blush Pink | `#F9D5DC` |
| Accent / Section | Lavender | `#D9CCF1` |
| Accent / Section | Mint | `#CDEBDD` |
| Buttons | Peach | `#FFCBA4` |
| All Text | Dark Plum | `#3D3350` |

- **Headings:** `Playfair Display` (Google Fonts, serif fallback) scaled with `clamp()`
- **Body:** `Nunito` (Google Fonts, sans-serif fallback) at `1rem` with `line-height: 1.6`

---

## Page Sections

1. **Sticky Navigation Bar:** Brand logo on the left and links to **Menu**, **About**, **Reviews**, and **Contact** on the right.
2. **Hero:** Headline, subheadline, **Explore our menu** button, and a decorative CSS cake illustration.
3. **Menu:** Three signature product cards priced in INR (`₹`):
   - Raspberry Rose Layer Cake — ₹1,450 `/ 6-inch whole cake`
   - Brown Butter Sea Salt Cookies — ₹480 `/ box of 6`
   - Lavender Honey Morning Buns — ₹320 `/ pair`
4. **About:** Two-column story layout with a CSS bakery window illustration and three bakery highlights.
5. **Reviews:** Three clearly labelled fictional customer testimonials.
6. **Footer (Contact):** Placeholder email (`mailto:`), phone (`tel:`), address, and social links.

---

## Preview Locally

1. Open the project folder in File Explorer.
2. Double-click `index.html` to open it in any web browser (no local server required).
3. To test mobile sizes, press `F12` in your browser, enable the **Device Toolbar** (`Ctrl+Shift+M`), and check `320px` and `768px` widths.

*(Optional)* If you use VS Code, you can also open the page with the **Live Server** extension for automatic refreshes while editing.

---

## Deploy to GitHub Pages

1. Sign in to [GitHub](https://github.com) and click **New repository** (e.g., `petal-and-crumb`).
2. Keep the repository **Public** and click **Create repository**.
3. Click **uploading an existing file**, drag in `index.html`, `style.css`, and `README.md` (plus `images/` if you add photos later), and click **Commit changes**.
4. Open **Settings** → **Pages**.
5. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then click **Save**.
7. Wait 1–2 minutes and refresh the page — your live URL will appear at:
   `https://<your-username>.github.io/petal-and-crumb/`

### Deploy to Netlify (Alternative)

Drag and drop the entire project folder into [Netlify Drop](https://app.netlify.com/drop) for an instant live URL with zero configuration.

---

## Customizing for Your Bakery

- **Prices & Menu Items:** Edit the `.menu-card` blocks inside `#menu` in `index.html`.
- **Contact Details:** Replace the placeholder email, phone number, address, and social URLs inside `<footer id="contact">`.
- **Reviews:** Replace the fictional sample testimonials inside `#reviews` with real customer quotes.
- **Photos:** Place image files inside an `images/` folder and reference them with relative paths such as `<img src="images/cake.jpg" alt="Raspberry Rose Layer Cake">`.
>>>>>>> 0dd66e1 (Add professional README and update project documentation)
