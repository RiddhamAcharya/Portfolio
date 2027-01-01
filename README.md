# Riddham Acharya: temporary portfolio

Plain HTML, CSS and JavaScript. No build step.

## Before publishing
In `index.html`:
- Replace `[YOUR_EMAIL]` (2 places).
- Replace `[YOUR_LINKEDIN]` (2 places) with your full `https://...` URL.
- When CampusFeed or RELAY has a repository, add a link inside its `<article>`.

## Run locally
Double-click `index.html`.

## Deploy to GitHub Pages
1. Create a public repository named `RiddhamAcharya.github.io`.
2. Upload the contents of this folder, so `index.html` is at the top level.
   With Git:

       git init
       git add .
       git commit -m "Add portfolio"
       git branch -M main
       git remote add origin https://github.com/RiddhamAcharya/RiddhamAcharya.github.io.git
       git push -u origin main

3. Open Settings > Pages. Choose "Deploy from a branch", then `main` and `/ (root)`.
4. After a few minutes the site is at https://riddhamacharya.github.io/

## Editing
Colors and fonts are the variables at the top of `css/style.css`.
