# AI Navigator 🤖

A curated collection of the best artificial intelligence tools and resources.

## 📋 Description

AI Navigator is a modern, responsive static website that helps users discover, explore, and learn about the latest AI tools and applications. Whether you're interested in writing assistants, image generation, coding tools, or productivity solutions, AI Navigator has you covered.

## ✨ Features

- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **🔍 Search Functionality** - Find AI tools by name, description, or tags
- **🏷️ Category Filtering** - Browse tools by category:
  - Writing
  - Image Generation
  - Code
  - Productivity
- **🎨 Modern UI** - Clean, professional interface with gradient styling
- **⚡ Fast Performance** - Lightweight static site with instant loading
- **🔗 Direct Links** - Quick access to each tool's official website

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- (Optional) Git for cloning the repository

### Installation

1. Clone the repository:
```bash
git clone https://github.com/UseAIStudio/ai-nav-site.git
cd ai-nav-site
```

2. Open `index.html` in your web browser
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# Or simply double-click the file
```

### Alternative: Deploy to GitHub Pages

1. Enable GitHub Pages in repository settings
2. Select `main` branch as the source
3. Your site will be available at: `https://UseAIStudio.github.io/ai-nav-site`

## 📁 Project Structure

```
ai-nav-site/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styling and responsive design
├── js/
│   └── script.js       # Interactive functionality
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## 🛠️ How to Use

### Searching for Tools
1. Use the search box at the top of the hero section
2. Type keywords to filter tools by name, description, or tags

### Filtering by Category
1. Click category buttons to filter tools
2. Select "All" to see all tools
3. Available categories: Writing, Image Generation, Code, Productivity

### Visiting a Tool
1. Click "Learn More" on any tool card
2. The tool's official website will open in a new tab

## 📝 Adding New Tools

To add new AI tools to the site:

1. Open `js/script.js`
2. Find the `aiTools` array
3. Add a new object with the following structure:

```javascript
{
    id: [unique-number],
    icon: '[emoji]',
    name: '[Tool Name]',
    category: '[writing/image/code/productivity]',
    description: '[Brief description]',
    tags: ['[Tag1]', '[Tag2]'],
    link: '[Official URL]'
}
```

4. Save and refresh your browser

## 🎨 Customization

### Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --secondary-color: #ec4899;    /* Accent color */
    --dark-bg: #0f172a;            /* Dark background */
    --light-bg: #f8fafc;           /* Light background */
    /* ... more variables */
}
```

### Typography
Modify font sizes and families in `css/style.css` for a personalized look.

## 🌐 Deployment Options

- **GitHub Pages** - Free hosting with your GitHub repository
- **Netlify** - Drag and drop deployment
- **Vercel** - Optimized for static sites
- **Any web server** - Simple FTP or file upload

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💡 Future Features

- [ ] User ratings and reviews for tools
- [ ] Tool comparison feature
- [ ] Dark mode toggle
- [ ] Advanced filtering options
- [ ] Community submissions
- [ ] Tool categories expansion
- [ ] Newsletter subscription
- [ ] Social sharing features

## 📧 Contact & Support

For questions or suggestions, please open an issue on GitHub.

## 🙏 Acknowledgments

- Thanks to all the amazing AI tool creators
- Icons from emoji standards
- Inspired by the growing AI ecosystem

---

**Last Updated:** July 2026

**Happy Exploring! 🚀**