# GitHub Pages Deployment Guide

Follow these steps to deploy your portfolio website to GitHub Pages.

## Prerequisites
- A GitHub account
- Git installed on your computer (download from [git-scm.com](https://git-scm.com/))

## Step-by-Step Instructions

### Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **+** icon in the top right corner
3. Select **New repository**
4. Name your repository (e.g., `portfolio`, `my-portfolio`, or `abrar-ahmed-portfolio`)
5. Choose **Public** (required for free GitHub Pages)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **Create repository**

### Step 2: Initialize Git and Push Your Files

Open your terminal/command prompt in the portfolio folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Portfolio website"

# Add your GitHub repository as remote (replace YOUR_USERNAME and REPOSITORY_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPOSITORY_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Important**: Replace `YOUR_USERNAME` with your GitHub username and `REPOSITORY_NAME` with your repository name.

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** (top menu)
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
5. Click **Save**

### Step 4: Wait for Deployment

- GitHub Pages will build your site (usually takes 1-2 minutes)
- You'll see a green checkmark when it's ready
- Your site will be available at: `https://YOUR_USERNAME.github.io/REPOSITORY_NAME`

### Step 5: Access Your Live Site

- Go to the **Pages** section in Settings again
- You'll see your site URL at the top
- Click the link to view your live portfolio!

## Quick Commands Reference

```bash
# If you need to update your site later:
git add .
git commit -m "Update portfolio content"
git push origin main
```

## Troubleshooting

### Site not loading?
- Wait 2-3 minutes after enabling Pages
- Check that all files are pushed (especially `index.html`)
- Make sure the repository is **Public**

### Files not showing?
- Ensure `index.html` is in the root folder
- Check that JSON files (`projects.json`, `experience.json`, `skills.json`) are included
- Verify all file names match exactly (case-sensitive)

### Custom Domain (Optional)
If you have a custom domain:
1. Add a file named `CNAME` (no extension) in your repository root
2. Put your domain name in it (e.g., `www.yourdomain.com`)
3. Update your DNS settings as GitHub instructs

## Your Site URL Format

- **Repository named `portfolio`**: `https://YOUR_USERNAME.github.io/portfolio`
- **Repository named `my-portfolio`**: `https://YOUR_USERNAME.github.io/my-portfolio`

## Updating Your Site

Whenever you make changes:
1. Edit your files locally
2. Run:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push origin main
   ```
3. Changes will appear on your live site in 1-2 minutes

---

**Need help?** Check the [GitHub Pages documentation](https://docs.github.com/en/pages)

