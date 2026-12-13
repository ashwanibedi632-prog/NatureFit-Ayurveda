# Kayakalp — Ayurvedic Wellness Website

कायाकल्प — Rajiv Dixit Ji ke Nuskhe — प्रकृति के साथ, सेहत की ओर  
Natural desi herbal remedies for healthy weight loss and weight gain.

## Project Structure

```
Kayakalp/
├── index.html                  # Home page
├── about.html                  # About us
├── weight-loss.html            # Weight loss remedies
├── weight-gain.html            # Weight gain remedies
├── herbs.html                  # Jadi-buti encyclopedia
├── diet-plans.html             # Diet charts
├── yoga.html                   # Yoga and pranayam
├── blog.html                   # Blog articles
├── faq.html                    # FAQ accordion
├── contact.html                # Contact form (Formspree)
├── disclaimer.html             # Medical disclaimer & privacy
├── sitemap.xml                 # SEO sitemap
├── robots.txt                  # Search engine directives
├── README.md                   # This file
├── css/
│   └── style.css               # All styles
├── js/
│   ├── lang.js                 # Bilingual translations (Hi/EN)
│   └── main.js                 # UI, BMI, quiz, scroll-reveal
└── assets/images/              # (placeholder images use Unsplash URLs)
```

## Tech Stack

- Plain HTML5, CSS3, vanilla JavaScript (no frameworks, no build step)
- Bilingual: Hindi (default) + English via `data-i18n` + `localStorage`
- Fonts: Google Fonts — Poppins + Noto Sans Devanagari
- Relative paths only — works directly on GitHub Pages

## Local Development

Open any HTML file directly in a browser, or serve locally:

```bash
# Using Python
python3 -m http.server 8000
# Then visit http://localhost:8000

# Using Node (http-server)
npx http-server -p 8000
```

## Deploy on GitHub Pages

1. Create a new repository on GitHub (e.g., `kayakalp`).
2. Push all files to the `main` (or `master`) branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Kayakalp website"
   git branch -M main
   git remote add origin https://github.com/YOURUSER/kayakalp.git
   git push -u origin main
   ```
3. Go to repository **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Your site will be live at: `https://YOURUSER.github.io/kayakalp/`

> Note: All internal links use relative paths (e.g., `about.html`), so GitHub Pages subdirectory hosting works automatically.

## Customize

- **WhatsApp number**: Replace `919000000000` in `wa.me` links across HTML files.
- **Contact form**: Replace `YOUR_FORM_ID` in `contact.html` form `action` with your Formspree form ID.
- **Images**: Replace Unsplash placeholder URLs in `assets/images/` or inline `src` attributes with your own photos.
- **Translations**: Edit `js/lang.js` to add or modify Hindi/English strings.

## Content Safety

No miracle claims are made. Language used: "may support healthy weight management" / "स्वस्थ वजन बनाए रखने में सहायक हो सकता है". A medical disclaimer appears in the footer of every page and on the dedicated disclaimer page.

## License

All rights reserved © 2026 Kayakalp.
