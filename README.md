# 🍽️ QR-Based Restaurant Menu Website

A beautiful, mobile-first, QR-accessible digital menu for your restaurant. No backend required, zero hosting cost, and easy to update!

## ✨ Features

- 📱 **Mobile-First Design** - Optimized for smartphones and tablets
- 🌓 **Dark/Light Mode** - Toggle between themes for better readability
- 🎨 **Premium Design** - Modern, vibrant aesthetics with smooth animations
- 📊 **JSON-Driven** - Update your menu by editing a simple JSON file
- 🚀 **Lightning Fast** - Static website loads in under 2 seconds
- 💰 **Zero Cost** - Free hosting on Netlify or GitHub Pages
- 📷 **QR Code Ready** - Perfect for contactless dining

## 📁 Project Structure

```
restaurant-menu/
├── index.html          # Main website file
├── menu.json          # Your menu data (EDIT THIS!)
├── js/
│   └── app.js         # Menu rendering logic
└── README.md          # This file
```

## 🎯 Quick Start

### 1. Customize Your Menu

Edit the `menu.json` file to add your restaurant details and menu items:

```json
{
  "restaurant": {
    "name": "Your Restaurant Name",
    "tagline": "Your Tagline",
    "description": "Brief description"
  },
  "categories": [
    {
      "name": "Category Name",
      "items": [
        {
          "name": "Item Name",
          "price": "₹100",
          "type": "veg"
        }
      ]
    }
  ]
}
```

**Item Types:**
- `"veg"` - Shows green dot (●)
- `"nonveg"` - Shows red triangle (▲)
- `"beverage"` - Shows coffee icon (☕)

### 2. Test Locally

**Option A: Using Python**
```bash
# Open terminal in project folder
python -m http.server 8000

# Open browser and visit:
# http://localhost:8000
```

**Option B: Using Node.js**
```bash
# Install http-server globally (one-time)
npm install -g http-server

# Run server
http-server

# Open the URL shown in terminal
```

**Option C: Using VS Code**
1. Install "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

### 3. Deploy to Netlify (Recommended)

#### Method 1: Drag & Drop (Easiest)

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag your entire project folder
3. Get your live URL instantly!
4. Your URL will look like: `https://random-name.netlify.app`

#### Method 2: GitHub Integration (For Auto-Updates)

1. Create a GitHub account (if you don't have one)
2. Create a new repository
3. Upload your project files to GitHub
4. Go to [Netlify](https://www.netlify.com) and sign in
5. Click "New site from Git"
6. Connect your GitHub repository
7. Deploy!

**Updating your menu:**
- Just upload the new `menu.json` file to GitHub
- Netlify will automatically update your live site

### 4. Deploy to GitHub Pages (Alternative)

1. Create a GitHub repository
2. Upload all project files
3. Go to repository Settings → Pages
4. Select "main" branch
5. Save and get your URL: `https://yourusername.github.io/repository-name`

## 📷 Generate QR Code

After deployment, create a QR code for your menu:

### Free QR Code Generators:

1. **QR Code Generator** - [https://www.qr-code-generator.com](https://www.qr-code-generator.com)
   - Enter your website URL
   - Download as PNG
   - Print or display

2. **QR Code Monkey** - [https://www.qrcode-monkey.com](https://www.qrcode-monkey.com)
   - Customize colors and design
   - Add restaurant logo in center
   - Download high-resolution

3. **GoQR.me** - [https://goqr.me](https://goqr.me)
   - Simple and fast
   - No sign-up required

### QR Code Best Practices:

- Print size: At least 2cm × 2cm (0.8" × 0.8")
- Place on tables, entrance, or counter
- Add text: "Scan for Menu"
- Test scanning before printing

## 🎨 Customization Tips

### Change Colors

Edit the CSS variables in `index.html` (line ~20):

```css
:root {
    --primary: #6366f1;      /* Main brand color */
    --secondary: #f59e0b;    /* Accent color */
    --success: #10b981;      /* Veg indicator */
    --danger: #ef4444;       /* Non-veg indicator */
}
```

### Add Restaurant Logo

1. Add your logo image to project folder: `logo.png`
2. Edit `index.html`, find the header section
3. Add image before the title:
   ```html
   <img src="logo.png" alt="Logo" style="width: 80px; margin-bottom: 1rem;">
   ```

### Change Fonts

Find the Google Fonts link in `index.html` (line ~14) and replace with your preferred fonts.

## 📱 Testing Checklist

Before going live, verify:

- [ ] Restaurant name and tagline are correct
- [ ] All menu items show with correct prices
- [ ] Prices use the correct currency symbol
- [ ] Veg/non-veg indicators display properly
- [ ] Menu looks good on mobile (test on your phone)
- [ ] Dark mode toggle works
- [ ] No spelling errors
- [ ] Page loads quickly

## 🔄 Updating Your Menu

To update menu items:

1. Open `menu.json` in any text editor
2. Add, edit, or remove items
3. Save the file
4. If deployed via Netlify drag-and-drop:
   - Upload the new `menu.json` to the deployment
5. If using GitHub:
   - Commit and push changes
   - Site updates automatically

**No technical knowledge needed!** Just edit the JSON file.

## 🆘 Troubleshooting

### Menu doesn't load
- Check `menu.json` for syntax errors
- Use [JSONLint](https://jsonlint.com) to validate
- Make sure all brackets and commas are correct

### Items not showing
- Verify JSON structure matches the example
- Check browser console (F12) for errors

### QR code doesn't work
- Ensure it points to the correct HTTPS URL
- Test scanning with multiple devices
- Make sure QR is large enough and clear

## 🚀 Future Enhancements

Consider adding later:
- Search functionality
- Filter by veg/non-veg
- Menu item images
- Multiple language support
- Online ordering system
- Customer ratings

## 📄 License

Free to use for your restaurant! Modify as needed.

## 💡 Support

For issues or questions:
- Check the troubleshooting section
- Validate JSON at [JSONLint](https://jsonlint.com)
- Test locally before deploying

---

**Made with ♥ for delightful dining experiences**

Enjoy your digital menu! 🎉
