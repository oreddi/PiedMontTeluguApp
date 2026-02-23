# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Piedmont Area Telugu Association (PATA) Website

This is a recreation of the PATA (Piedmont Area Telugu Association) website based on https://piedmonttelugu.org/index.html.

## 📁 Project Structure

```
pata-website/
├── index.html          # Main HTML file
├── style.css           # Stylesheet with all styling
├── script.js           # JavaScript for interactivity
├── README.md           # This file
└── images/            # Image assets directory
    ├── pata-logo.png
    ├── pata-logo-circle.png
    ├── pata-logo-small.png
    ├── fall-picnic-2025.jpg
    ├── sponsors/
    │   ├── oakridge-natural-farms.png
    │   ├── insurance-advisor.png
    │   ├── kalyan-salani-realtor.png
    │   └── [additional sponsor logos]
    ├── events/
    │   ├── tennis-tournament-2018.jpg
    │   └── sankranthi-sambaralu-2019.jpg
    ├── gallery/
    │   ├── photo1.jpg
    │   ├── photo2.jpg
    │   ├── photo3.jpg
    │   └── photo4.jpg
    └── videos/
        ├── sankranthi-2024-thumb.jpg
        ├── promo-thumb.jpg
        ├── video3-thumb.jpg
        └── video4-thumb.jpg
```

## 🎨 Features

### ✅ Implemented Features

1. **Responsive Design**
   - Mobile-friendly layout
   - Adapts to different screen sizes
   - Touch-friendly navigation

2. **Header Section**
   - PATA logo display
   - Bilingual title (English and Telugu)
   - Clean, professional design

3. **Hero Section**
   - Welcome message
   - Call-to-action buttons (Become a Member, Donate Now)
   - Eye-catching gradient background

4. **President's Message**
   - Telugu language content
   - Signature section
   - Gold gradient background

5. **Sponsors Section**
   - Carousel with navigation buttons
   - Hover effects
   - Grid layout for sponsor logos

6. **Events Sections**
   - Upcoming events placeholder
   - Past events grid with cards
   - Event details with dates

7. **Photo & Video Galleries**
   - Side-by-side gallery sections
   - YouTube video integration ready
   - Hover effects and animations

8. **Footer**
   - Quick links navigation
   - Contact information
   - Social media links (Facebook, Twitter, YouTube, LinkedIn, Instagram)
   - Newsletter subscription form
   - Facebook page like widget

9. **Interactive Elements**
   - Scroll-to-top button
   - Smooth scrolling
   - Animations on scroll
   - Newsletter form validation

## 🖼️ Required Images

To fully display the website, you need to add the following images to the `images/` directory:

### Main Images
- `pata-logo.png` - Main PATA logo (120x120px recommended)
- `pata-logo-circle.png` - Circular logo for President's message
- `pata-logo-small.png` - Small logo for footer (50x50px)
- `fall-picnic-2025.jpg` - Fall Picnic 2025 banner

### Sponsor Logos (`images/sponsors/`)
- `oakridge-natural-farms.png`
- `insurance-advisor.png`
- `kalyan-salani-realtor.png`
- Additional sponsor logos as needed

### Event Photos (`images/events/`)
- `tennis-tournament-2018.jpg`
- `sankranthi-sambaralu-2019.jpg`

### Photo Gallery (`images/gallery/`)
- `photo1.jpg` through `photo4.jpg`

### Video Thumbnails (`images/videos/`)
- `sankranthi-2024-thumb.jpg`
- `promo-thumb.jpg`
- `video3-thumb.jpg`
- `video4-thumb.jpg`

## 🚀 How to Use

### Option 1: Direct File Opening
1. Simply open `index.html` in any modern web browser
2. No server required for basic viewing

### Option 2: Local Development Server

Using Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Using Node.js (with http-server):
```bash
npx http-server -p 8000
```

Using PHP:
```bash
php -S localhost:8000
```

Then visit: `http://localhost:8000`

### Option 3: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 🎨 Color Scheme

- **Primary Orange**: `#ff6600`
- **Secondary Orange**: `#ff8833`
- **Green**: `#28a745`
- **Purple**: `#6c5ce7`
- **Gold**: `#ffd700`
- **Dark Brown**: `#8b4513`
- **Red**: `#c30000`

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `style.css` or find and replace color codes:
- Orange theme: Search for `#ff6600`
- Green theme: Search for `#28a745`
- Gold theme: Search for `#ffd700`

### Adding Content
1. **Events**: Edit the events sections in `index.html`
2. **Sponsors**: Add more sponsor items in the sponsors grid
3. **Gallery**: Add more images to the gallery grids

### Fonts
The website uses:
- **Oswald** - For headings (Google Fonts)
- **Open Sans** - For body text (Google Fonts)

To change fonts, update the `<link>` tags in the HTML head and CSS font-family declarations.

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🌐 Deployment Options

### GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select branch and root folder

### Netlify
1. Drag and drop folder to Netlify
2. Or connect GitHub repository
3. Automatic deployment on changes

### Vercel
```bash
npm i -g vercel
vercel
```

### Traditional Web Hosting
Upload all files to your web host via FTP/SFTP maintaining the directory structure.

## 📝 Notes

- This is a static HTML website (no backend required)
- All images are referenced but not included in the source code
- You'll need to obtain or create the required images
- Social media links need to be updated with actual URLs
- YouTube video IDs need to be replaced with actual video IDs
- Newsletter form currently shows an alert; integrate with backend/service for real functionality

## 🔗 Links to Update

Before going live, update these placeholder links:

1. **Social Media Links** (in footer)
   - Facebook URL
   - Twitter URL
   - YouTube URL
   - LinkedIn URL
   - Instagram URL

2. **Call-to-Action Buttons**
   - Become a Member link
   - Donate Now link

3. **Video Links**
   - Replace `VIDEO_ID` with actual YouTube video IDs

4. **Email Address**
   - Verify `pata@piedmonttelugu.org` is correct

## 📄 License

This website recreation is for the Piedmont Area Telugu Association (PATA).

---

**Original Website**: https://piedmonttelugu.org/index.html  
**Created**: January 2026  
**Design Credit**: arjunteam (for original site)

For questions or support, contact: pata@piedmonttelugu.org
