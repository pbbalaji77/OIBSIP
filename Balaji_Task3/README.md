# Temperature Converter

A clean, responsive, and accessible static web app that converts temperatures between **Celsius (°C)**, **Fahrenheit (°F)**, and **Kelvin (K)** instantly—displaying all three scales at once with beginner-friendly code and thorough input validation.

## Features

- Converts any valid input into **°C**, **°F**, and **K** simultaneously, rounded to 2 decimal places.
- Supports **click** and **Enter key** submission via a semantic HTML form.
- Uses a text input to catch and explain invalid entries (empty input, spaces, `"12abc"`, `Infinity`, `NaN`, or values too large to calculate).
- Accepts **negative numbers**, **decimals**, and leading/trailing spaces (automatically trimmed).
- Enforces **absolute zero limits**: `−273.15 °C`, `−459.67 °F`, and `0 K` (values exactly at absolute zero are accepted).
- Clears old results on error and clears errors on valid input.
- Accessible for keyboard and screen-reader users with clear labels, hover/focus-visible styles, and `aria-live` announcements.
- Responsive single-card layout that adapts cleanly down to **320px** width with no overlapping elements.
- Semi-transparent hill background photo paired with a pure CSS atmospheric scene featuring a glowing **sun**, crescent **moon**, drifting **clouds**, layered **fog** rolling through the hill ridge, and glistening **dew** droplets (with `prefers-reduced-motion` support).
- Zero frameworks, zero backend, and zero build step—works locally and on GitHub Pages using relative paths.

## Tech Stack

- **HTML5** — semantic structure and accessibility (`aria-live`, form labels)
- **CSS3** — custom properties (variables), flexbox layout, responsive media queries, `box-sizing: border-box`
- **Vanilla JavaScript (ES6+)** — input validation, temperature conversion logic, and safe DOM updates

## Folder Structure

```text
temperature-converter/
├── index.html          # Page structure and accessible form markup
├── style.css           # Colour variables, hill background, animations & layout
├── script.js           # Validation, conversion formulas, and DOM updates
├── background-hill.jpg # Semi-transparent hill background photograph
└── README.md           # Project documentation
```

## Conversion Formulas

| Conversion | Formula |
| --- | --- |
| Celsius → Fahrenheit | `F = C × 9/5 + 32` |
| Fahrenheit → Celsius | `C = (F − 32) × 5/9` |
| Celsius → Kelvin | `K = C + 273.15` |
| Kelvin → Celsius | `C = K − 273.15` |

## How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. Open `index.html` directly in any modern web browser (double-click the file or drag it into a browser tab).

No installation, server, or build step is required.

## GitHub Pages Deployment

1. Push all four files (`index.html`, `style.css`, `script.js`, `README.md`) to the root of your GitHub repository.
2. Open the repository on GitHub and navigate to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose your default branch (for example, `main`) and the `/ (root)` folder, then click **Save**.
5. Wait a minute for GitHub Pages to publish your site. Your live URL will appear at the top of the Pages settings page:
   ```text
   https://<your-username>.github.io/<your-repo-name>/
   ```

## Screenshot

![Temperature Converter Screenshot](screenshot-placeholder.png)

> *Replace `screenshot-placeholder.png` with an actual screenshot of your running app.*

## Live Demo

- **Live URL:** [https://\<your-username\>.github.io/\<your-repo-name\>/](https://your-username.github.io/your-repo-name/)

> *Replace the placeholder link above with your deployed GitHub Pages URL.*

## Author

- **Name:** Your Name
- **GitHub:** [@your-username](https://github.com/your-username)
