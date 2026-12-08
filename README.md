# Andrea Perna – Portfolio

Personal portfolio of Andrea Perna, automation engineer and Ph.D. student in the Rainbow Team (IRISA/CNRS, Rennes).

**Live site:** https://gradiek.com

Built with **React 18**, **Vite 6** and **Tailwind CSS 4**.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build locally
npm run lint
```

## Deployment

The site is hosted on **Netlify** (project `gradiek`) and deploys automatically on every push to `main`.

- Build command: `npm run build`, publish directory: `dist`
- Domains: `gradiek.com` (primary), `www.gradiek.com`, `gradiek.it`, `www.gradiek.it`
- DNS is managed in Squarespace Domains: `A @ → 75.2.60.5` and `CNAME www → gradiek.netlify.app`
- `public/_redirects` sends the `.it` domains to `https://gradiek.com`

## Structure

```
public/
├── _redirects              # Netlify redirect rules
├── Andrea_Perna_CV.pdf     # the "Download CV" file
├── og-image.jpg            # link preview image (1200×630)
└── favicon.svg
src/
├── assets/                 # gallery photos
├── components/
│   ├── navLinks.js         # section anchors shared by the menus
│   ├── Navbar.jsx          # top bar; locks scrolling and closes the mobile menu when needed
│   ├── MobileMenu.jsx
│   ├── LoadingScreen.jsx
│   ├── RevealOnScroll.jsx  # fade-in as content scrolls into view
│   ├── Section.jsx         # standard section spacing and width
│   ├── SectionTitle.jsx    # gradient section title
│   ├── GitHubIcon.jsx
│   ├── Footer.jsx
│   └── sections/           # Home, About, Projects, Gallery, Contact (+ Skills, hidden)
├── constants.js            # CV link
├── theme.js                # shared Tailwind classes: card, date label, gradient text
├── App.jsx
├── index.css               # Tailwind import, global styles, animations
└── main.jsx
```

## Where to edit the content

| What | File |
|---|---|
| Intro text and buttons | `src/components/sections/Home.jsx` |
| Education, languages, experience, certifications | `src/components/sections/About.jsx` |
| Skills (hidden; how to show it again is at the top of the file) | `src/components/sections/Skills.jsx` |
| Projects | `src/components/sections/Projects.jsx` |
| Gallery photos and captions | `src/components/sections/Gallery.jsx` (photos in `src/assets/`) |
| Contact details | `src/components/sections/Contact.jsx` |
| Menu links | `src/components/navLinks.js` |
| CV (Download CV button) | replace `public/Andrea_Perna_CV.pdf`, keeping the same name |
| Page title and link preview | `index.html`, preview image `public/og-image.jpg` |

Most content is a plain list at the top of each file, so editing the text there is enough.
