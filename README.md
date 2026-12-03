# Brightside Dental — Clinic Website

Professional static website for a dental clinic. Built with HTML5, CSS3, Vanilla JavaScript.
Deploy via GitHub + Cloudflare Pages. No build step required.

---

## Project structure

```
dental-clinic/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/        Drop real photos here
├── favicon/
├── .gitignore
└── README.md
```

---

## Key things to change before delivery

| What | Where in index.html |
|---|---|
| Clinic name | `BRIGHTSIDE DENTAL` |
| Tagline | `Expert care. Gentle approach.` |
| Address | `Sector 20C, Chandigarh` |
| Phone | `+44 7700 900 182` |
| WhatsApp number | All `wa.me/447700900182` links |
| Map location | `bbox=` and `marker=` in the iframe src |
| Google Maps link | `maps?q=30.718107,76.778441` |
| Services & prices | Inside `.service-card` blocks |
| Opening hours | Inside `.hours-table` |

---

## WhatsApp format

`https://wa.me/<countrycode><number>` — no spaces, no `+`.

India example: `https://wa.me/919876543210`

---

## Deploy to Cloudflare Pages

1. Push repo to GitHub
2. Cloudflare dashboard → Workers & Pages → Create application
3. Click **"Need to use the legacy Pages workflow? Continue to Pages"**
4. Connect GitHub → select repo
5. Build command: *(blank)* · Output directory: `/`
6. Deploy

URL will be `your-project-name.pages.dev`.
