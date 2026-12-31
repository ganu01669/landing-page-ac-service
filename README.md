# SejukPro — AC Service & Home Maintenance Landing Page

A clean, modern, and fully responsive landing page built for **SejukPro**, an Indonesian SME (*UMKM*) specializing in residential and commercial air conditioning (AC) service and home maintenance. Designed as a production-ready frontend portfolio project using semantic HTML5, Bootstrap 5.3, custom CSS3 design tokens, and dependency-free Vanilla JavaScript.

---

## Project Overview

Home service businesses in Indonesia rely heavily on fast mobile browsing, clear upfront pricing, strong trust signals, and frictionless WhatsApp booking. **SejukPro** addresses these user needs with persuasive, natural Indonesian copywriting (no placeholder *Lorem Ipsum*), a full **Bahasa Indonesia / English (`ID | EN`) live language switcher**, and an interactive **Quick Booking Form** that validates user inputs before generating a pre-formatted WhatsApp order message.

---

## Key Features

- **Sticky Responsive Navbar**: Brand wordmark logo, smooth-scrolling section links (`Layanan`, `Harga`, `Testimoni`, `FAQ`), bilingual toggle button, and primary `"Pesan Sekarang"` CTA with auto-collapsing mobile menu.
- **Conversion-Focused Hero Section**: Strong value proposition, direct WhatsApp & pricing CTAs, quick trust checkmarks, and a custom inline SVG AC illustration (zero external image dependencies or broken image risks).
- **Trust Bar**: 4 key credibility metrics (*4,800+ Happy Customers*, *25+ Certified Technicians*, *30-Day Service Warranty*, *< 60-Min Fast Response*).
- **Services Showcase**: 4 responsive service cards (*Deep AC Cleaning*, *Freon Top-Up/Refill*, *Uninstall & Installation*, *Repair & Maintenance*) with Bootstrap Icons and subtle hover elevation.
- **Transparent Pricing Packages**: 3 structured pricing tiers featuring a highlighted center card (`"Paling Laris"` / `"Most Popular"` badge and accent border) plus one-click service pre-selection into the booking form.
- **Customer Testimonials**: 3 authentic 5-star customer reviews complete with initials avatars, names, and Greater Jakarta domicile areas.
- **Interactive FAQ Accordion**: Powered by Bootstrap 5.3 Accordion covering same-day scheduling, 30-day warranty terms, transparent PSI freon checks, supported AC brands, and payment methods.
- **WhatsApp Quick Booking Form**: Client-side validation for Full Name, Active WhatsApp Number, Service Selection, and Visit Address. Automatically builds a structured order summary and opens `https://wa.me/6281234567890?text=...` in a new tab.
- **Complete Business Footer & Floating WhatsApp CTA**: Includes short company profile, daily operating hours, office address, navigation links, and an always-accessible floating WhatsApp button at the bottom-right corner.
- **Instant Bilingual Switcher (`ID` / `EN`)**: Defaults to Bahasa Indonesia (`id`) and dynamically translates 100% of page copy, form placeholders, validation messages, accessibility attributes, and WhatsApp templates into English (`en`).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Markup** | Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) |
| **CSS Framework** | [Bootstrap 5.3.3](https://getbootstrap.com/) (via jsDelivr CDN) |
| **Iconography** | [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) (via jsDelivr CDN) + Custom Inline SVG |
| **Typography** | [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Google Fonts) |
| **Custom Styling** | CSS3 Custom Properties, Flexbox, Grid, Mobile-First Media Queries |
| **Interactivity** | Vanilla JavaScript (ES6+) |

### Color Palette

- **Primary Navy / Blue**: `#0F4C81`
- **Accent Teal / Cyan**: `#00A896`
- **Light Background**: `#F8FAFC`
- **Dark Slate Text**: `#1E293B`

---

## Folder Structure

```text
landing-page-ac-service/
├── index.html              # Semantic HTML5 markup & 10 core landing page sections
├── assets/
│   ├── css/
│   │   └── style.css       # Custom design tokens, components, hover effects & responsive rules
│   └── js/
│       └── main.js         # Bilingual ID/EN dictionary, navbar UX & WhatsApp form validation
└── README.md               # Project documentation & deployment guide
```

---

## Getting Started (Run Locally)

Because this project uses standard static web technologies and CDN-hosted assets, no build tools or package installations (`npm` / `node_modules`) are required.

### Option 1: Open Directly in Browser
1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/landing-page-ac-service.git
   ```
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).

### Option 2: Run via XAMPP / Local Web Server
1. Place the project folder inside `htdocs` (e.g., `C:\xampp\htdocs\landing-page-ac-service`).
2. Start **Apache** from the XAMPP Control Panel.
3. Visit `http://localhost/landing-page-ac-service/` in your browser.

### Option 3: Run via VS Code Live Server
1. Open the project folder in **Visual Studio Code**.
2. Right-click `index.html` and select **Open with Live Server**.

---

## Deploying to GitHub Pages

1. Create a new public repository on GitHub (e.g., `landing-page-ac-service`).
2. Initialize Git locally, commit your files, and push to the `main` branch:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "feat: complete SejukPro responsive AC service landing page"
   git remote add origin https://github.com/<your-username>/landing-page-ac-service.git
   git push -u origin main
   ```
3. On GitHub, open your repository and navigate to **Settings** → **Pages** (under *Code and automation*).
4. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes for GitHub Actions to finish deploying. Your live site will be available at:
   ```text
   https://<your-username>.github.io/landing-page-ac-service/
   ```

---

## Check on my GitHub Pages

https://ganu01669.github.io/landing-page-ac-service/

---

## License

Created for portfolio and educational demonstration purposes. Feel free to customize the WhatsApp phone number (`WHATSAPP_NUMBER` in `assets/js/main.js`) and pricing packages for real SME deployments.
