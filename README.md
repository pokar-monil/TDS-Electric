# TDS Electric | Virtual Electrical Store Bangalore

A modern, mobile-first single-page website for TDS Electric, showcasing electrical products, brands, and store information.

## Features

### 🎨 **Visual Experience**
- **Hero Section**: Video background with dynamic image slideshow
- **Brand Showcase**: Grid layout displaying top electrical brands
- **Product Categories**: Interactive cards for Sockets, Wires, and Lights
- **Store Showcase**: Beautiful background image with call-to-action
- **3D Tilt Effects**: Smooth hover interactions on all cards

### 📱 **Mobile-First Design**
- Fully responsive across all screen sizes
- Touch-friendly navigation with horizontal scrolling
- Optimized touch targets (44px minimum)
- Battery-efficient video playback on mobile
- Prevents unwanted zoom on form inputs

### 🛒 **Product Catalogue**
- **Live Inventory**: Reads directly from `inventory.xlsx` file
- **Smart Filtering**: Search by product name, category, or brand
- **Interactive Table**: Mobile-friendly card layout on small screens
- **Quick Actions**: One-click enquiry buttons

### 💬 **Customer Engagement**
- **WhatsApp Integration**: Direct messaging for product enquiries
- **Contact Information**: Phone, WhatsApp, and store location
- **Google Maps**: Direct link to store location
- **Professional Contact Cards**: Easy access to all communication channels

## Technologies Used

- **HTML5** - Semantic structure and accessibility
- **CSS3** - Modern styling with Flexbox, Grid, and animations
- **JavaScript (ES6+)** - Interactive features and Excel parsing
- **XLSX.js** - Excel file processing for inventory
- **Google Fonts** - Professional typography (Sora & Outfit)

## File Structure

```
TDS Electric/
├── index.html              # Main HTML structure
├── styles.css              # Complete CSS styling
├── app.js                  # JavaScript functionality
├── inventory.xlsx          # Product inventory data
├── README.md               # This file
└── Media Assets/           # Images, videos, and brand logos
    ├── Brand Logo's/       # Brand logos
    ├── Product Categories/ # Product category images
    └── Videos/            # Background videos
```

## Quick Start

### Local Development
```bash
# Navigate to project directory
cd "/Users/monilpokar/Desktop/Code Base/TDS Electric"

# Start local server (Python 3)
python3 -m http.server 8080

# Or use Node.js (if available)
npx http-server -p 8080

# Open in browser
open http://localhost:8080
```

### Production Deployment
The site is ready for deployment on any static hosting service:
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Any web server

## Configuration

### WhatsApp Integration
Update the WhatsApp number in `app.js`:
```javascript
const WHATSAPP_NUMBER = "919113044636"; // Update this number
```

### Store Information
Update contact details in `index.html`:
- Phone number
- WhatsApp link
- Google Maps location
- Store address

### Brand Logos
Add or update brand logos in `/Media Assets/Brand Logo's/` folder.

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Chrome Android, Samsung Internet
- **Minimum Support**: IE11+ (with polyfills if needed)

## Performance Features

- **Lazy Loading**: Images load as needed
- **Optimized Assets**: Compressed images and videos
- **Mobile Optimization**: Battery-efficient video playback
- **Fast Loading**: Minimal JavaScript and CSS
- **Accessibility**: Semantic HTML and ARIA labels

## Mobile Optimizations

- **Touch Scrolling**: Smooth navigation with momentum
- **Prevent Zoom**: Form inputs don't trigger zoom
- **Battery Saving**: Video pauses when not visible
- **Touch Targets**: All buttons meet accessibility standards
- **Responsive Typography**: Text scales appropriately

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on multiple devices
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues or questions:
1. Check the [Issues](../../issues) section
2. Create a new issue with details
3. Include browser and device information

## Changelog

### v1.0.0 (Current)
- ✅ Complete mobile-first responsive design
- ✅ Professional brand showcase
- ✅ Interactive product catalogue
- ✅ WhatsApp integration
- ✅ Store location and contact information
- ✅ Performance optimizations
- ✅ Accessibility improvements

---

**TDS Electric** - Your trusted electrical store in Bangalore