# Taha Imran portfolio

Static site. No build step.

## Deploy on Netlify
Option A (fastest): open https://app.netlify.com/drop and drag this whole folder in.
Option B (recommended): push this folder to a GitHub repo, then in Netlify choose
Add new site > Import an existing project > pick the repo. Leave build command empty
and publish directory as ".". Every push redeploys the site.

## How the GitHub feed works
The "Latest from GitHub" section reads your public repos from the GitHub API in the
visitor's browser, so new repos show up with no redeploy. Newest pushes come first.
- Add a description and a Website URL in the repo's About box on GitHub. The
  description fills the card, and the Website becomes a "Live demo" button.
- Hide a repo: add the topic `hide-from-portfolio` to it on GitHub.
- Forks, archived repos, the four featured projects and the profile repo are skipped.
- To skip more repos or change how many show, edit SKIP and MAX near
  "GitHub feed" in index.html. `sunrise-pickle-paradise` is skipped on purpose until you confirm it.
- The four featured project cards use the same data: if their repo has a Website URL,
  the "Live demo (coming soon)" button turns into a working link.

## Edit
Everything is in index.html (CSS and JS inline). Certificate images are in certs/.
