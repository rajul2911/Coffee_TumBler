# ☕ Coders Coffee - Premium Coffee Tumbler Shop

![Coders Coffee](./src/assets/website/hero.png)

A modern, responsive e-commerce website for premium coffee tumblers built with React, Vite, and Tailwind CSS. Featuring smooth animations, an intuitive user interface, and a seamless shopping experience.

## 🌟 Features

- ✨ **Smooth Animations** - Beautiful motion effects using Framer Motion
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- 🎨 **Modern UI/UX** - Clean and intuitive design with dark theme
- 🛒 **E-commerce Ready** - Product showcase and order management
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and production builds
- 🌐 **Professional Footer** - Complete with links, contact info, and payment methods
- 📍 **Location Based** - Multi-location support (Noida Uttar Pradesh)

## 📸 Website Sections

- **Navbar** - Responsive navigation with hamburger menu
- **Hero Section** - Eye-catching banner with featured product
- **Services** - Coffee type showcase (Black, Hot, Cold Coffee)
- **Products** - "Buy our Products from anywhere" with order form
- **App Downloads** - Links to App Store and Google Play
- **Footer** - Quick links, contact info, payment methods, and social media

## 🛠️ Tech Stack

- **Frontend Framework**: React 18+
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Linting**: ESLint
- **Package Manager**: npm

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14.0 or higher)
- npm (v6.0 or higher)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git https://github.com/rajul2911/Coffee_TumBler.git
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
The application will open at `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

### 6. Lint Code
```bash
npm run lint
```

## 📁 Project Structure

```
Coffee_TumBler/
├── public/                 # Static files
├── src/
│   ├── components/        # React components
│   │   ├── Banner/        # Banner component
│   │   ├── Buy/           # Buy/Order section
│   │   ├── Footer/        # Footer component
│   │   ├── Hero/          # Hero section
│   │   ├── Navbar/        # Navigation bar
│   │   └── Services/      # Services/Products showcase
│   ├── assets/            # Images and media
│   │   ├── coffee/        # Coffee product images
│   │   └── website/       # Website related images
│   ├── App.jsx            # Main App component
│   ├── App.css            # App styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── eslint.config.js       # ESLint configuration
└── README.md             # Project documentation
```

## 🎯 Key Components

### Navbar Component
- Animated logo with gradient color
- Responsive hamburger menu
- Sticky positioning for easy navigation

### Hero Section
- Full-screen banner with featured product
- Smooth animations on load
- Product highlights and descriptions

### Services Section
- Showcase of different coffee types
- Product descriptions
- Visual product cards

### Buy Section
- Order form (Name, Email)
- World map visualization
- Call-to-action for purchases

### Footer
- Company information
- Quick links
- Contact details
- Payment method icons
- Social media links
- Copyright information

## 🎨 Styling

The project uses **Tailwind CSS** for styling with custom color schemes:
- **Primary Color**: Orange (#F59E0B)
- **Background**: Dark theme with dark gray/black
- **Text**: White and light gray for contrast

## 🔧 Configuration

### Vite Config
- React plugin with Babel compiler support
- Fast HMR (Hot Module Replacement)
- Optimized build output

### ESLint Config
- React-specific linting rules
- Modern JavaScript standards
- Code quality enforcement

## 📦 Dependencies

### Main Dependencies
- **react**: UI library
- **react-dom**: React DOM rendering
- **motion/react**: Animation library (Framer Motion)
- **react-icons**: Icon library

### Dev Dependencies
- **@vitejs/plugin-react**: Vite React plugin
- **eslint**: Code linting
- **tailwindcss**: Utility-first CSS framework
- **postcss**: CSS processing

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 💡 Getting Started Tips

1. **Modify Components**: Update components in `src/components/` folder
2. **Add Images**: Place images in `src/assets/` folder
3. **Change Colors**: Edit Tailwind classes or customize theme in `tailwind.config.js`
4. **Add Animations**: Use Framer Motion with the motion package
5. **Responsive Design**: Use Tailwind's responsive prefixes (sm:, md:, lg:, etc.)

## 📝 Environment Variables

Create a `.env.local` file if needed for API endpoints:
```
VITE_API_URL=your_api_url_here
```


## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request


## 🙏 Acknowledgments

- React community for amazing tools
- Tailwind CSS for styling utilities
- Framer Motion for smooth animations
- React Icons for beautiful icons

---
