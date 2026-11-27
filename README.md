# Saif Ullah Habib Awan — Portfolio

Personal portfolio for a Senior SEO & GEO Specialist, built with **Next.js** and **React** and hosted free on **GitHub Pages**.

## Design

The site is styled like an analyst's report: white paper, black ink, one green accent (`--accent` in `app/globals.css`) used only for results and interactive states, IBM Plex Sans for text and IBM Plex Mono for numbers. Sections are separated by thin rules rather than boxes, with no gradients, glows or rounded cards. Keep to these rules when adding things so the page stays consistent.

## Edit the content

All text lives in **`content.js`**: profile, results, case studies, experience, expertise and certifications. Change it there and the site updates.

To replace the resume download, put your new PDF in the `public` folder with the same file name:
`Saif-Ullah-Habib-Awan-Senior-SEO-GEO-Specialist-Resume.pdf`

## Update the career section

The "career built on search growth" section updates itself from `content.js`:

- **Big numbers:** edit `career.stats`. Each has a `value`, an optional `suffix` (like `"+"`) and a `label`. Add or remove one and the row adjusts.
  - A stat can show small `chips` under its label (like the platforms list).
  - The tools stat opens a popover from `toolGroups` at the top of the career section. Its number is counted from that list, so adding a tool updates it automatically.
- **Career trajectory chart:** drawn from `experience`. When you start a new job, add it to the top of that list with a `highlight`, for example `highlight: { figure: "+40%", text: "organic revenue in year one" }`. It appears as a new point on the chart. Jobs without a `highlight` still show in the Experience timeline but are left off the chart.
- **Tags:** edit `career.industries` and `career.surfaces`.

## Add your photo

1. Add a square photo (at least 800 x 800 px) to the `public` folder, for example `photo.jpg`.
2. In `content.js`, set `photo: "photo.jpg"`.

Until then, the hero shows your initials.

## Proof screenshots

Dashboard screenshots live in `public/proof`, with client URLs, account names and product names blurred. Their titles and captions are in the `proof` list in `content.js`.

## Project structure

```
app/
  layout.js        Page shell, fonts, SEO title and Person schema
  page.js          All page sections
  globals.css      Design: colours, type and layout
  icon.svg         Browser tab icon
  og-image.png/    Builds the social preview image (LinkedIn, X, Slack)
  robots.js        Builds robots.txt
  sitemap.js       Builds sitemap.xml
components/
  Charts.js        The career trajectory chart
  ProofGallery.js  Screenshot gallery with full-size view
  ThemeToggle.js   Light (default) and dark mode switch
  ToolsPopover.js  The tools popover in the career stats
content.js         All the text on the site
public/            Resume PDF and other files
.github/workflows/deploy.yml   Publishes to GitHub Pages on every push
```

## Run it on your computer (optional)

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000

## SEO

The page title, description, canonical URL, social preview (Open Graph and X cards), Person schema, `robots.txt` and `sitemap.xml` are all built from `content.js`. If you move to a custom domain, change `siteUrl` in `content.js`.

## Publish

Every push to the `main` branch rebuilds and publishes the site automatically through GitHub Actions. The site address is:

- `https://YOUR-USERNAME.github.io/REPO-NAME/`, or
- `https://YOUR-USERNAME.github.io/` if the repository is named `YOUR-USERNAME.github.io`
