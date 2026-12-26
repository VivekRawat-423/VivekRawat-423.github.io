# Vivek Rawat — Engineering Portfolio

A dark, responsive React + Vite portfolio designed for GitHub Pages.

## 1. Before publishing: personalize the content

Open `src/data.js` and update:

- `profile.email`
- `profile.github`
- `profile.linkedin`
- `profile.resume` (keep `./resume.pdf` if you add the file to `public/`)
- Project descriptions, status, contribution and technical details
- Exact publication titles, author lists, DOI / proceedings URLs

The current project descriptions are based on information available during the initial portfolio build. Review every statement and remove anything that is planned rather than completed.

### Add your CV

Copy your PDF to:

```text
public/resume.pdf
```

Create the `public` folder if it does not exist. The Download CV link will then work.

### Add real project photographs

The project cards currently use original CSS technical illustrations, so the site works without external image assets. To make the portfolio stronger, add your own prototype photographs, CAD renders, PCB images and demo links. You can extend each project object in `src/data.js` with image/video/repository fields and render them in `src/App.jsx`.

## 2. Run locally

Install Node.js (LTS), then from this project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

Check the production build:

```bash
npm run build
npm run preview
```

## 3. Publish to GitHub Pages

### Create the repository

For the main personal site, create a **public** repository named exactly:

```text
YOUR_GITHUB_USERNAME.github.io
```

If you use a different repository name, the site URL will include that name.

### Push the source

Create the repository on GitHub, then run these commands in the project folder (replace the username):

```bash
git init
git add .
git commit -m "Create engineering portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_GITHUB_USERNAME.github.io.git
git push -u origin main
```

### Enable GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. The included workflow at `.github/workflows/deploy.yml` builds and deploys the site whenever you push to `main`.
5. Open the **Actions** tab and wait for the deployment workflow to finish.
6. Visit `https://YOUR_GITHUB_USERNAME.github.io`.

The first deployment can take a few minutes.

## 4. Updating the site

Edit files, then:

```bash
git add .
git commit -m "Update portfolio"
git push
```

GitHub Actions will rebuild and publish the site automatically.

## 5. Suggested improvements before sharing with recruiters

- Replace all placeholder contact links.
- Add a concise, accurate one-page CV as `public/resume.pdf`.
- Add original photos of VECTRA-X, your differential-drive robot, Layika and the gripper.
- Add direct repository links for projects that have public code.
- Add final publication metadata and DOI links from the official proceedings.
- Separate completed features from planned work.
- Check the live site on both mobile and desktop.

## Tech stack

- React 18
- Vite 6
- Lucide React icons
- Plain CSS
- GitHub Pages + GitHub Actions
