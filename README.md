# Kishan Rathore · Portfolio

Personal portfolio of **Kishan Rathore**, Full Stack Developer.

**Live site:** https://kishanrathoreportfolio.netlify.app/

Built with React (Create React App) and Sass. All of the site's text, links and
sections are configured in [`src/portfolio.js`](src/portfolio.js); colours live in
[`src/_globalColor.scss`](src/_globalColor.scss).

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm start          # development server on http://localhost:3000
npm run build      # production build in ./build
npm test           # run the test suite
npm run format     # format the code with Prettier
```

## Optional: GitHub, Medium and analytics settings

The "Open Source" projects and GitHub profile card use data fetched at build time
by [`fetch.js`](fetch.js). Without it, the site simply shows the regular contact
section. To enable it, copy `env.example` to `.env` (never commit `.env`) and set:

| Variable                 | Purpose                                               |
| ------------------------ | ----------------------------------------------------- |
| `GITHUB_USERNAME`        | GitHub user whose pinned repositories are shown       |
| `REACT_APP_GITHUB_TOKEN` | A GitHub token with read-only access                  |
| `USE_GITHUB_DATA`        | `"true"` to fetch GitHub data                         |
| `MEDIUM_USERNAME`        | Optional, to fetch Medium posts for the Blogs section |

On Netlify, set the same values under **Site configuration → Environment variables**.

## Deployment

The site is hosted on Netlify. The expected settings are build command
`npm run build` and publish directory `build`.

## Credits and license

This portfolio is based on the open-source
[developerFolio](https://github.com/saadpasta/developerFolio) template by
Saad Pasta and contributors, and is distributed under the same
[GNU General Public License v3.0](LICENSE).
