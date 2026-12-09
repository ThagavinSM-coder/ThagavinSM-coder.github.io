**Kanish Kumar V (CSA1005 - Software Engineering)**
# Personal Portfolio — Thagavin S M

A lightweight, dependency-free personal portfolio built with semantic HTML5, modern CSS3, and vanilla JavaScript. All editable content is centralized in `js/data.js`.

## Structure

```text
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── main.js
├── assets/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── photography/
│   ├── icons/
│   └── resume/
├── favicon.svg
├── .gitignore
└── README.md
```

## Running Locally

No build tools or package installations are required. Run any static file server from the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. (You can also open `index.html` directly or use the VS Code Live Server extension.)

## Free Hosting Deployment

Because all paths are relative and no build step is needed, you can deploy directly:

- **GitHub Pages:** Push the repository to GitHub, open **Settings → Pages**, select the branch (`main`) and root folder (`/`), and save.
- **Netlify:** Drag and drop the project folder onto Netlify Drop or connect your GitHub repository with an empty build command and publish directory `.`.
- **Vercel:** Import the repository in Vercel with framework preset **Other**, no build command, and output directory `.`.

## Updating Your Information

Edit `js/data.js` to fill in:

1. `profile.profileImage.src` — add your portrait to `assets/images/profile/`.
2. `profile.resume.path` — add your PDF to `assets/resume/`.
3. `contact.email`, `contact.github`, and `contact.linkedin` — unconfigured values remain hidden automatically.
4. `projects[].screenshot.src`, `projects[].githubUrl`, and `projects[].liveUrl`.
5. `beyondCode.gallery` — add real photos to `assets/images/photography/`.
6. `achievements` — add genuine certifications or achievements when ready (section stays hidden while empty).
