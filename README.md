# PG Finder - Modern PG Accommodation Search Platform

A beautiful and modern web application for finding PG (Paying Guest) accommodations. Built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Advanced Search**: Search PGs by location, budget, gender preference, and room type
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Detailed PG Listings**: Comprehensive information with images, amenities, and reviews
- **Filter System**: Advanced filtering options for price, amenities, and preferences
- **Mobile Responsive**: Works perfectly on all devices
- **Interactive Components**: Hover effects, animations, and smooth transitions

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: React Router DOM

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pg-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
pg-finder/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx      # Navigation bar
│   │   ├── SearchBar.jsx   # Search functionality
│   │   ├── PGCard.jsx      # PG listing cards
│   │   └── Footer.jsx      # Footer component
│   ├── pages/              # Page components
│   │   ├── Home.jsx        # Home page
│   │   ├── SearchResults.jsx # Search results page
│   │   └── PGDetail.jsx    # PG detail page
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── README.md               # Project documentation
```

## 🎨 Key Features

### Home Page
- Hero section with compelling call-to-action
- Advanced search bar with multiple filters
- Featured PG accommodations
- Why choose us section
- Modern animations and transitions

### Search Results
- Grid and list view options
- Advanced filtering sidebar
- Real-time search results
- Load more functionality
- Responsive design

### PG Detail Page
- Image gallery with thumbnails
- Comprehensive PG information
- Amenities and house rules
- Contact information
- Booking functionality
- Nearby places information

## 🎯 Usage

1. **Search for PGs**: Use the search bar on the home page to find PGs by location, budget, gender, and room type
2. **Browse Results**: View search results with filtering options
3. **View Details**: Click on any PG card to see detailed information
4. **Contact Owners**: Use the contact information to reach out to PG owners
5. **Book Accommodation**: Use the booking form to reserve your preferred PG

## 🔧 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    500: '#3b82f6',
    600: '#2563eb',
    // ... more shades
  },
  secondary: {
    // ... secondary color palette
  }
}
```

### Components
All components are modular and can be easily customized:
- Modify `PGCard.jsx` to change the listing card design
- Update `SearchBar.jsx` to add new search filters
- Customize `Navbar.jsx` for different navigation options

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Unsplash](https://unsplash.com/) for sample images
- [Lucide React](https://lucide.dev/) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) for animations

## 📞 Support

For support and questions:
- Email: support@pgfinder.com
- Phone: +91 98765 43210
- Website: https://pgfinder.com

---

Made with ❤️ for students and professionals looking for perfect PG accommodations.
