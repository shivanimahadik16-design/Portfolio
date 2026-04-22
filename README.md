# Shivani Mahadik – Portfolio Website

A responsive single-page portfolio website built with HTML, CSS, Bootstrap, JavaScript, jQuery, and AJAX.

## Project Structure

```
portfolio/
├── index.html              ← Main HTML file
├── css/
│   └── style.css           ← Custom styles
├── js/
│   └── script.js           ← jQuery + AJAX logic
├── data/
│   ├── profile.json        ← Name, skills, projects data
│   └── certificates.json   ← Certifications data
├── images/
│   └── profile.jpg         ← Add your photo here (optional)
└── README.md
```

## How to Add Your Photo

1. Add your photo as `images/profile.jpg`
2. Open `index.html` and find this section near the top of the HERO:
   ```html
   <div class="profile-placeholder mx-auto mb-4">👩‍💻</div>
   ```
3. Replace it with:
   ```html
   <img src="images/profile.jpg" class="profile-img mx-auto d-block mb-4" alt="Shivani Mahadik" />
   ```

## How to Run Locally

> ⚠️ AJAX ($.getJSON) requires a local server to work correctly. Simply opening index.html directly in a browser may block the JSON files.

### Option 1: VS Code Live Server (Recommended)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

### Option 2: Python HTTP Server
```bash
cd portfolio
python -m http.server 8000
```
Then open: http://localhost:8000

### Option 3: Node.js
```bash
npx serve .
```

## How to Deploy (Free Hosting)

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```
Then: Settings → Pages → Select branch: main → Save  
Live at: `https://YOUR_USERNAME.github.io/portfolio`

### Netlify (Drag & Drop)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the entire `portfolio/` folder
3. Done! Your site is live instantly.

### Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Click Deploy

## Technologies Used
- HTML5, CSS3
- Bootstrap 5.3
- JavaScript (ES6+)
- jQuery 3.6
- AJAX ($.getJSON)
- Google Fonts (Playfair Display + DM Sans)

## Customization
- Edit `data/profile.json` to update your name, skills, and projects
- Edit `data/certificates.json` to update certifications
- Edit `css/style.css` to change colors (update CSS variables at the top)
