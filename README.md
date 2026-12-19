# Rishu Raj: Portfolio

Personal AI & Backend Engineering Portfolio. A responsive single-page site with light and dark themes, three project detail pages and a downloadable resume.

It is plain HTML, CSS and JavaScript, so there is no framework and no build step.

## Sections

- **Hero:** introduction, portrait and quick links
- **About**
- **Selected work:** LangGraph SDLC workflow, PetOrbit (veterinary management app with an AI chatbot) and the RAG document assistant
- **Project detail pages:** `#project-sdlc`, `#project-vet` (with screenshots) and `#project-rag`
- **Experience**, **Skills**, **Education and certifications**
- **Contact**, including the resume download

## Project structure

```
rishu-raj-portfolio/
├── index.html                 # page markup (all sections and project pages)
├── css/
│   └── styles.css             # all styling, light and dark theme tokens
├── js/
│   └── main.js                # theme toggle and hash-based page routing
├── assets/
│   ├── favicon.svg
│   ├── Rishu_Raj_Resume.pdf   # target of the "Download resume" buttons
│   └── images/
│       ├── rishu-raj-portrait.jpg
│       ├── petorbit-ai-assistant.jpg
│       ├── petorbit-dashboard.jpg
│       ├── petorbit-users.jpg
│       └── petorbit-login.jpg
├── package.json               # optional: local dev server only
├── package-lock.json
├── .gitignore
├── .nojekyll
├── .editorconfig
└── README.md
```

## Run locally

Pick any one of these.

**1. Open the file.** Double-click `index.html`. Everything works, including the project pages, because they use URL hashes.

**2. Node.js dev server** (needs Node 18 or newer):

```bash
npm install
npm start
```

Then open http://localhost:3000.

**3. Python:**

```bash
python3 -m http.server 3000
```

Then open http://localhost:3000.

The site loads two Google Fonts (Bricolage Grotesque and IBM Plex Sans), so you need an internet connection to see the exact typefaces. Offline, it falls back to system fonts.

## Customize

Six links are still placeholders (`href="#"`). Search `index.html` for `href="#"` and replace each with your real URL:

| Where | Link |
| --- | --- |
| Selected work, SDLC card | GitHub button |
| SDLC project page | View on GitHub |
| Selected work, RAG card | GitHub link |
| RAG project page | View on GitHub |
| Contact section | GitHub button |
| Contact section | LinkedIn button |

Other things you may want to change:

- **Photo:** replace `assets/images/rishu-raj-portrait.jpg`, keeping a portrait (4:5) crop.
- **Resume:** replace `assets/Rishu_Raj_Resume.pdf` with the same file name.
- **Colors and fonts:** edit the CSS variables at the top of `css/styles.css`.

## Publish on GitHub

Create the repository and push (needs the [GitHub CLI](https://cli.github.com/)):

```bash
git init
git add .
git commit -m "feat: add initial responsive portfolio website"
git branch -M main
gh repo create rishu-raj-portfolio --public \
  --description "Personal AI & Backend Engineering Portfolio" \
  --source=. --remote=origin --push
```

Without the CLI, create an empty public repository on github.com, then:

```bash
git remote add origin https://github.com/<your-username>/rishu-raj-portfolio.git
git push -u origin main
```

### Host it with GitHub Pages

1. Open the repository's **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.

After a minute or two the site is live at `https://<your-username>.github.io/rishu-raj-portfolio/`.
