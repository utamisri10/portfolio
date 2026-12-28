# Sri Utami - Portfolio

A dark, dashboard-style portfolio for a **Quality Assurance | Product Operations** professional with 12 years of experience in banking, multifinance, and insurance.

**Live site:** https://utamisri10.github.io/portfolio/

Built with plain HTML, CSS, and JavaScript, and hosted on GitHub Pages. No build step and no frameworks. It was built together with Claude as a way to explore practical uses of AI.

## What's inside

- **CV Overview:** executive summary, core capabilities, and career highlights.
- **Experience Timeline:** PT Moladin, PT AXA Financial Indonesia, PT Docotel Teknologi, and PT Anabatic Technologies, with company logos, a role filter (Quality Assurance / Business Analyst), and tags that collapse to the top three with a "+N more" button.
- **Project Showcase:** category filters (Test Automation, Incident Analysis, Freelance, Personal, Writing & Publications), company names, one highlight line per project, and direct links for published writing.
- **Project detail pages**, each with a different chart layout:
  - STAR lanes (Situation, Task & Action, Result)
  - Spreadsheet style
  - Pipeline with a before/after comparison
  - Swimlane flowchart for a production incident analysis, with the failing step highlighted
- **Sidebar:** profile, key metrics, contact, LinkedIn and GitHub links, and a **Download CV (PDF)** button.
- **Responsive:** works on phones, wide flowcharts scroll sideways, and the list position and active filter are restored when going back from a project.

## Project structure

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── data/
│   ├── profile.json       # name, summary, metrics, capabilities, contact, CV button
│   ├── experience.json    # work history
│   └── projects.json      # projects, writing, and incident analysis
└── assets/
    ├── cv.pdf             # file behind the Download CV button
    ├── photo.jpg          # optional profile photo (initials are shown if missing)
    └── logo-*.png         # company logos (optional)
```

## Updating the content (no code changes needed)

All content lives in the `data/` folder. Edit a JSON file directly on GitHub (pencil icon), then commit. The site updates in a minute or two.

### Add or change a project (`data/projects.json`)

```json
{
  "id": "my-project",
  "category": "Test Automation",
  "type": "QA Automation",
  "title": "Project title",
  "company": "Company name",
  "spot": { "value": "97 APIs", "label": "run end to end in 3 minutes" },
  "tags": ["Postman", "Mocha", "Chai", "Allure"]
}
```

- `category` creates the filter buttons automatically.
- Add `"visible": false` to hide a project without deleting it.
- Published writing uses `"writing": true` and a `links` list. One link makes the whole card open it directly, and no links leaves the card plain.
- A detail page is built from either a `flow` object (layouts: lanes by default, `"sheet"`, or `"pipeline"`) or an `incident` object (swimlane flowchart).

### Add or change experience (`data/experience.json`)

Each entry has `type` (`qa` or `ba`), `company`, `logo`, `title`, `period`, `highlight`, `bullets`, optional `projects`, and `tags`. The first three tags are shown and the rest are collapsed.

### Change the Download CV file

Upload a new PDF named `cv.pdf` to the `assets` folder to replace the old one. To use a different path or name, edit `contact.cv` in `data/profile.json`. If a browser keeps showing the old file, add a version to the URL, for example `assets/cv.pdf?v=2`.

### Logos and photo

- Company logos: `assets/logo-moladin.png`, `assets/logo-axa.png`, `assets/logo-docotel.png`, `assets/logo-anabatic.png`. Missing files are simply hidden.
- Profile photo: `assets/photo.jpg`.

## Run locally

The site loads its data with `fetch`, so opening `index.html` by double-clicking will not work. Start a small local server instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deployment

Hosted with **GitHub Pages** from the `main` branch (root folder). Every commit to `main` redeploys the site automatically.

## Notes

- Company names and logos belong to their respective owners and are used only to describe work experience.
- Diagrams describe the approach and flow of the work. Internal system details are kept general.

## Contact

- Email: sriutami.ibrahim@gmail.com
- LinkedIn: https://www.linkedin.com/in/sri-utami-a3210b109/
- GitHub: https://github.com/utamisri10
