# Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. This portfolio is designed to be deployed on GitHub Pages and showcases your skills, projects, and experience.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Smooth animations and transitions
- 🎯 Interactive navigation with active section highlighting
- 📊 Animated statistics counter
- 💼 Dynamic projects and experience sections (loaded from JSON files)
- 📧 Contact form (ready for integration with email services)
- 🌙 Smooth scroll behavior
- ♿ Accessible design

## Sections

1. **Hero Section** - Introduction with call-to-action buttons
2. **About** - Personal information and statistics
3. **Skills** - Technical skills organized by category
4. **Projects** - Showcase of featured projects
5. **Experience** - Timeline of work experience
6. **Contact** - Contact form and information

## Customization

### Personal Information

1. **Update Hero Section** (`index.html`):
   - Change name, title, and description
   - Update social media links
   - Replace avatar placeholder with your photo

2. **Update About Section** (`index.html`):
   - Modify the about text
   - Update statistics numbers in `script.js` (data-target values)

3. **Update Skills** (`skills.json`):
   - Edit the `skills.json` file to add, remove, or modify skills
   - Skills are organized by categories
   - Each skill should have: `name` and `icon` (Font Awesome class)
   - Example:
     ```json
     {
         "title": "Category Name",
         "skills": [
             {
                 "name": "Skill Name",
                 "icon": "fab fa-python"
             }
         ]
     }
     ```

4. **Update Projects** (`projects.json`):
   - Edit the `projects.json` file to add, remove, or modify projects
   - Each project should have: `title`, `description`, `tech` (array), `github`, and `demo` (optional)
   - Leave `demo` as empty string `""` if no demo link is available
   - Example:
     ```json
     {
         "title": "My Project",
         "description": "Project description here",
         "tech": ["Python", "FastAPI", "PostgreSQL"],
         "github": "https://github.com/username/project",
         "demo": "https://demo-link.com"
     }
     ```

5. **Update Experience** (`experience.json`):
   - Edit the `experience.json` file to add, remove, or modify work experience
   - Each experience should have: `date`, `title`, `company`, and `description`
   - Example:
     ```json
     {
         "date": "Jan 2023 - Present",
         "title": "Software Engineer",
         "company": "Company Name | Location",
         "description": "Job description and responsibilities"
     }
     ```

6. **Update Contact Information** (`index.html`):
   - Change email, phone, and location
   - Update social media links in footer

7. **Update Resume**:
   - Replace `Abrar-Ahmed-Resume.pdf` with your resume file
   - Update the filename in `index.html` if different

### Styling

- Colors can be customized in `styles.css` using CSS variables in the `:root` selector
- Fonts can be changed by updating the Google Fonts link in `index.html`

## Contact Form Integration

The contact form is currently set up with a basic handler. To make it functional, you can integrate with:

1. **Formspree** (Recommended for GitHub Pages):
   - Sign up at [formspree.io](https://formspree.io)
   - Add `action="https://formspree.io/f/YOUR_FORM_ID"` and `method="POST"` to the form tag

2. **EmailJS**:
   - Sign up at [emailjs.com](https://www.emailjs.com)
   - Uncomment and configure the EmailJS code in `script.js`

3. **Netlify Forms** (if deploying to Netlify):
   - Add `netlify` attribute to the form tag

## Deployment to GitHub Pages

### Method 1: Using GitHub Web Interface

1. Push all files to a GitHub repository
2. Go to repository Settings
3. Navigate to Pages section
4. Select the branch (usually `main` or `master`)
5. Select the folder (usually `/root`)
6. Click Save
7. Your site will be available at `https://YOUR_USERNAME.github.io/REPOSITORY_NAME`

### Method 2: Using GitHub CLI

```bash
# Initialize git repository (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Portfolio website"

# Add remote (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

# Push to GitHub
git push -u origin main

# Then follow steps 2-7 from Method 1
```

### Method 3: Using gh-pages branch

```bash
# Install gh-pages package
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d ."

# Deploy
npm run deploy
```

## File Structure

```
portfolio/
│
├── index.html          # Main HTML file
├── styles.css          # All styles and responsive design
├── script.js           # JavaScript for interactivity
├── projects.json       # Projects data (easily editable)
├── experience.json     # Experience data (easily editable)
├── skills.json         # Skills data (easily editable)
├── README.md           # This file
└── Abrar-Ahmed-Resume.pdf  # Your resume (replace with yours)
```

## Local Testing

**Important**: When testing locally, you need to use a local web server because browsers block `fetch()` requests when opening HTML files directly (file:// protocol). 

### Quick Local Server Options:

**Python 3:**
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

**Node.js (with http-server):**
```bash
npx http-server
```

**VS Code Live Server:**
- Install the "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

**Note**: When deployed to GitHub Pages, this works automatically without any server setup.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lightweight and fast loading
- Optimized animations
- No external dependencies except Google Fonts and Font Awesome (CDN)

## License

This project is open source and available for personal use.

## Credits

- Fonts: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)
- Icons: [Font Awesome](https://fontawesome.com)

---

**Note**: Remember to update all placeholder content, links, and personal information before deploying your portfolio!

