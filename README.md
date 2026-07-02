# Advisory Website — Project Questionnaire

A multi-step questionnaire survey to gather all requirements for building a financial advisory company website.

**Code by Oracule**

## What This Is

This is a simple, clean survey tool that walks your client through every question needed to build their financial advisory website. It covers:

1. **Business Basics** — Company name, registration, FCA status, contact info
2. **Services** — What they actually do, pricing model, differentiators
3. **Target Clients** — Who they serve, industries, deal sizes, examples
4. **Team & Credentials** — Team members, qualifications, founder story
5. **Content & Social Proof** — Existing assets, testimonials, inspiration sites
6. **AI Examiner** — The lead qualification tool requirements
7. **Technical** — CRM, analytics, integrations, features needed
8. **Legal & Compliance** — FCA, GDPR, disclaimers, approvals
9. **Timeline & Budget** — Deadlines, budget, sign-off process

## How to Use

1. Open `index.html` in a browser
2. Fill out each step
3. At the end, download the JSON summary or copy it to clipboard
4. Use the summary as the project requirements document

## Tech Stack

- Pure HTML/CSS/JS — no dependencies, no build step
- Dark theme, responsive design
- Local state only (no server needed)
- Export as JSON

## Files

```
├── index.html          # Main survey page
├── styles.css          # Dark theme styling
├── script.js           # Survey logic, validation, export
├── assets/
│   ├── logo.png        # Company logo (add yours)
│   └── logo.svg        # Placeholder logo
└── README.md           # This file
```

## Adding Your Logo

Replace `assets/logo.png` with your actual logo file. The survey will fall back to `assets/logo.svg` if the PNG is missing.

## Deployment

This is a static site. Deploy anywhere:

- **GitHub Pages**: Push to repo → Settings → Pages → Deploy
- **Netlify**: Drag and drop the folder
- **Vercel**: `npx vercel` in the directory
- **Any web server**: Just upload the files

## License

Built by Oracule. Use however you like.
