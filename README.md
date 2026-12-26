# Personal Portfolio

Static multi-page portfolio built with HTML, CSS and vanilla JavaScript.

## Open locally
Open `index.html` in a browser, or use VS Code Live Server.

## Pages
- `index.html` — Home
- `about.html` — About
- `projects.html` — CS projects
- `skills.html` — Skills
- `writing.html` — Interactive literary archive
- `education.html` — Education
- `achievements.html` — Certifications and achievements
- `interests.html` — Interests and hobbies
- `contact.html` — Contact

## Customize before publishing
1. Replace profile image placeholders with your photo.
2. Add certificate/achievement images under `assets/images/certificates/` and `assets/images/achievements/`.
3. Update your email, LinkedIn and GitHub links in `contact.html`.
4. Update project repository/demo links and screenshots in `projects.html`.
5. Edit the 11 writing entries in `js/writing.js`. Replace titles, genres, cover colours and summary text with your actual projects.
6. Replace the separate literary portfolio `href="#"` in `writing.html`.
7. Add your preferred name and personal details to the page copy.

## Writing shelf interaction
The writing page uses CSS-created book covers (no external cover images required). Covers sit in a horizontally scrollable shelf with alternating vertical offsets. Use a trackpad, vertical mouse wheel, arrow buttons, or left/right keys after focusing the shelf. Hover reveals the title and lifts/tilts the cover. Clicking opens a two-page book spread with the story synopsis. On mobile the spread becomes a single readable page.

## Hosting
Upload the folder to GitHub Pages or Netlify. No build step or backend is required.

## Note
Google Fonts are loaded from an external CDN. The site falls back to system fonts if unavailable.


## Personal details and easy replacements
- Your display name is currently set to **Anshrah** in the home and about pages and in the profile-image alt text.
- Add your portrait as `assets/images/profile/profile.jpg` (or change the `src` in `index.html` and `about.html` to your chosen filename).
- The home and about pages rotate through professional/creative roles automatically. Edit the `roleNames` array in each page to change the labels.
- On `projects.html`, replace each `YOUR-GITHUB-REPOSITORY-URL` and `YOUR-LIVE-DEMO-URL` with the correct project URLs. Remove a link if a project does not have one yet.
- On `contact.html`, replace `YOUR-EMAIL-ADDRESS`, `YOUR-LINKEDIN-URL`, and `YOUR-GITHUB-PROFILE-URL`.
- On `writing.html`, replace `YOUR-LITERARY-PORTFOLIO-URL` with the address of your separate literary portfolio.
