# NASA Space Biology Explorer - React Migration

This is a React + Vite + Tailwind CSS migration of the original NASA Space Biology Explorer website.

## 🚀 Features

- **React 19** with functional components and hooks
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for utility-first styling
- **React Router** for client-side routing
- **Three.js** for 3D Earth visualization
- **Chart.js** for data visualizations
- **Pixel-perfect** migration maintaining original design

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/
│   └── layouts/
│       ├── Header.jsx          # Navigation header
│       ├── Footer.jsx          # Site footer
│       ├── SpaceBackground.jsx # Animated space background
│       └── ScrollToTop.jsx     # Scroll to top button
├── pages/
│   ├── Home.jsx                # Homepage
│   ├── About.jsx               # About page
│   ├── Chat.jsx                # Chat interface
│   ├── Publications.jsx        # Publications explorer
│   └── Resources.jsx           # Resources page
├── hooks/                      # Custom React hooks (if needed)
├── utils/                      # Utility functions
├── assets/                     # Static assets
├── App.jsx                     # Main app component
├── main.jsx                    # App entry point
└── index.css                   # Global styles with Tailwind

public/
└── img/                        # Team member images
```

## 🎨 Design Fidelity

This migration maintains:
- ✅ Identical layout and spacing
- ✅ Same color scheme and gradients
- ✅ All animations and transitions
- ✅ Responsive behavior
- ✅ Interactive elements
- ✅ 3D Earth visualization
- ✅ Chart visualizations

## 🛠️ Technologies Used

- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling framework
- **React Router DOM** - Routing
- **Three.js** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for Three.js
- **Chart.js** - Data visualization
- **react-chartjs-2** - Chart.js React wrapper

## 📝 Key Components

### Header
- Responsive navigation with mobile menu
- Active route highlighting
- Smooth transitions

### SpaceBackground
- Animated stars and asteroids
- Shooting stars effect
- Dynamic comet animation

### Earth3D
- Interactive 3D Earth model
- Mouse interaction
- Smooth rotation animation

### Chat
- Real-time message interface
- Bot response simulation
- Question suggestions
- Session persistence

### Publications
- Interactive data charts
- Filterable publications list
- Research area visualization

## 🎯 Performance

- Fast refresh in development
- Optimized production builds
- Code splitting
- Lazy loading where appropriate

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is for educational purposes.

## 👥 Team

- Mohamed Moustafa - AI Developer
- Ahmed Atef - Front End Developer
- Ahmed Zedan - Team Leader
- Mai Mohamed - Researcher & Designer
- Beshoy George - Full Stack Developer

## 🔗 Credits

- NASA Open APIs and Research Data
- HuggingFace AI Models
- NASA Space Biology Data Repository
- PubMed Research Database
- ADS (Astrophysics Data System)
