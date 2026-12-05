# Responsive Internship Board

A beginner-friendly, responsive internship listing website built with semantic HTML, modern CSS, and vanilla JavaScript. Internship listings load from a local JSON file and can be searched and filtered without reloading the page. All companies and opportunities in the sample data are fictional.

## Features

- Responsive internship cards: three columns on desktop, two on tablet, and one on mobile.
- Search by internship title, company name, or required skills.
- Filter by domain and location, with a one-click clear filters action.
- Loading, no-results, and retryable data-load error states.
- Keyboard-friendly controls, visible focus styles, a skip link, semantic landmarks, and live status announcements.
- Fictional seed records covering all six domains and four listed locations.

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript (no frameworks or build tools)
- JSON
- GitHub Pages

## Project folder structure

```text
responsive-internship-board/
├── index.html
├── style.css
├── script.js
├── internships.json
└── README.md
```

## Run locally

The browser's `fetch()` API needs the JSON file to be served over HTTP. Opening `index.html` directly as a `file://` URL may prevent the internship data from loading.

### Using Visual Studio Code and Live Server

1. Open Visual Studio Code.
2. Select **File > Open Folder...** and choose the `responsive-internship-board` folder.
3. In the Extensions view, search for **Live Server** and install the extension by Ritwick Dey.
4. In the Explorer, right-click `index.html` and select **Open with Live Server**. Alternatively, open `index.html` and click **Go Live** in the status bar.
5. The site opens in your browser. Save file changes in VS Code to see them refresh.

### Using Python (alternative)

If Python is installed, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy to GitHub Pages

1. Create a GitHub repository named `responsive-internship-board` (or choose another name).
2. Upload or push all five project files to the repository's root.
3. On GitHub, open the repository's **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then select **Save**.
6. Wait for the Pages deployment to finish. Open the published URL shown in the Pages settings.

The project uses relative paths for its stylesheet, script, and JSON data, so it works from a GitHub Pages project-site URL. GitHub Pages is static hosting; no server or build step is needed.

## Screenshots

Add screenshots after running the project:

- **Desktop:** `![InternHub desktop view](screenshots/desktop.png)`
- **Mobile:** `![InternHub mobile view](screenshots/mobile.png)`

## Project author

Created as a beginner-friendly portfolio project. Replace this section with your name, portfolio, or contact links when you publish your version.
