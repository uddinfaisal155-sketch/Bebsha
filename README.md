# BEBSHA - Enterprise SaaS Platform for Shopify Owners

<div align="center">
  <h3>🚀 Phase 1 of 25: Core Dashboard Foundation</h3>
  <p>A premium, scalable, glassmorphic dark-mode SaaS platform built with React, Vite, Tailwind CSS, and Framer Motion</p>
</div>

---

## 🎨 Design System

### **Fonts**
- **Anton**: Headings & Neon Text
- **Poppins**: Body Text
- **Roboto**: Numbers & Data
- **Open Sans**: Supporting Text
- **Google Sans**: UI Elements

### **Style Philosophy**
- **Dark Mode Glassmorphism**: 12px backdrop blur, transparent borders, soft glows
- **Primary Color**: `#6366f1` (Indigo-500)
- **Accent Color**: `#f43f5e` (Rose-500)

---

## 📦 Installation & Setup

### **Prerequisites**
- Node.js >= 18.0.0
- npm >= 9.0.0

### **Quick Start**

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

The application will be available at `http://localhost:3000`

---

## 🏗️ Project Structure

```
bebsha/
├── src/
│   ├── components/
│   │   ├── navigation/
│   │   │   ├── Sidebar.jsx          # Glassmorphic sidebar with tooltips
│   │   │   └── Navbar.jsx           # Top navigation with search & profile
│   │   └── ui/
│   │       └── GlassCard.jsx        # Reusable glass card component
│   ├── context/
│   │   └── GlobalContext.jsx        # Central state management
│   ├── constants/
│   │   └── navigation.js            # Navigation config for all 25 phases
│   ├── layouts/
│   │   └── RootLayout.jsx           # Main layout wrapper
│   ├── pages/
│   │   └── dashboard/
│   │       └── DashboardHome.jsx    # Dashboard overview page
│   ├── routes/
│   │   └── index.jsx                # Centralized routing
│   ├── styles/
│   │   ├── glass.css                # Glassmorphism utilities
│   │   └── index.css                # Tailwind imports
│   ├── App.jsx                      # App entry point
│   └── main.jsx                     # React DOM render
├── tailwind.config.js               # Tailwind configuration
├── vite.config.js                   # Vite configuration
└── package.json                     # Dependencies
```

---

## ✨ Features Implemented (Phase 1)

### **Core Architecture**
- ✅ Scalable folder structure for 25 phases
- ✅ Global state management with Context API
- ✅ Centralized routing with React Router
- ✅ Custom Tailwind configuration with design tokens

### **UI Components**
- ✅ Glassmorphic Sidebar with active state & tooltips
- ✅ Top Navbar with search, notifications & owner profile
- ✅ Reusable GlassCard component system
- ✅ Framer Motion page transitions

### **Dashboard Features**
- ✅ Stats cards (Revenue, Orders, Customers, Products)
- ✅ Recent orders list
- ✅ Top products showcase
- ✅ Activity feed
- ✅ Owner identity system (profile picture with status ring)

### **Design System**
- ✅ Custom fonts (Anton, Poppins, Roboto, Open Sans, Google Sans)
- ✅ Glassmorphism effects with 12px blur
- ✅ Neon text and border effects
- ✅ Custom scrollbars
- ✅ Gradient backgrounds
- ✅ Glow and shimmer animations
- ✅ Status ring animations

---

## 🎯 Navigation System

The navigation system is designed for all 25 phases:

### **Phase 1** (Current)
- Dashboard ✅

### **Upcoming Phases** (2-25)
- Inventory Management (Phase 2)
- Suppliers (Phase 3)
- Orders & Sales (Phase 4-6)
- Marketing & Growth (Phase 7-10)
- Analytics & Reports (Phase 11-13)
- Financial Management (Phase 14-16)
- Automation & AI (Phase 17-19)
- Integrations (Phase 20-22)
- Configuration (Phase 23-25)

All navigation is configured in `src/constants/navigation.js` for easy expansion.

---

## 🎨 Glassmorphism Classes

### **Core Glass Components**
```css
.glass-panel       /* Primary glass container */
.glass-card        /* Card-style glass component */
.glass-sidebar     /* Sidebar specific glass */
.glass-navbar      /* Navbar specific glass */
.glass-input       /* Input field glass */
.frosted-glass     /* Extra frosted effect */
```

### **Effects**
```css
.neon-text         /* Primary neon glow text */
.neon-text-accent  /* Accent neon glow text */
.neon-border       /* Neon border effect */
.glow-pulse        /* Pulsing glow animation */
.shimmer           /* Shimmer animation */
```

### **Gradients**
```css
.gradient-primary  /* Indigo gradient */
.gradient-accent   /* Rose gradient */
.gradient-dark     /* Dark gradient */
```

---

## 🔧 Configuration

### **Tailwind Config**
Custom colors, fonts, animations, and utilities are configured in `tailwind.config.js`

### **Vite Config**
Path aliases configured for clean imports:
```javascript
'@components' → './src/components'
'@pages' → './src/pages'
'@context' → './src/context'
// ... etc
```

---

## 🚀 Development Workflow

### **Adding New Features**
1. Update `src/constants/navigation.js` with new routes
2. Create new page component in `src/pages/[feature]/`
3. Add route in `src/routes/index.jsx`
4. Use `GlassCard` components for consistent UI
5. Update Global Context if new state is needed

### **Best Practices**
- Use the GlobalContext for shared state
- Leverage GlassCard for all card-based UI
- Follow the established design tokens
- Maintain glassmorphism aesthetic
- Use Framer Motion for animations

---

## 📊 Global State Structure

```javascript
{
  owner: {
    name, email, avatar, role, status
  },
  shop: {
    name, domain, plan, metrics
  },
  appConfig: {
    theme, sidebarCollapsed, notifications
  },
  uiState: {
    sidebarOpen, activeSection, loading
  },
  notifications: [...],
  recentActivity: [...]
}
```

---

## 🎭 Owner Profile System

The owner profile appears in:
- **Navbar**: 120px rounded profile with status ring
- **Profile Dropdown**: Full profile card with shop info
- **Status Indicator**: Real-time online/offline status

Status colors:
- 🟢 Online: Green
- 🟡 Away: Yellow
- 🔴 Busy: Red
- ⚫ Offline: Gray

---

## 🔮 Future Phases Preview

Each phase will integrate seamlessly with this core foundation:

- **Phase 2**: Product & Inventory Engine
- **Phase 3**: Supplier Management
- **Phase 4-6**: Order Processing & Customer Management
- **Phase 7-10**: Marketing Automation
- **Phase 11-13**: Advanced Analytics
- **Phase 14-16**: Financial Tools
- **Phase 17-19**: AI & Automation
- **Phase 20-22**: Integrations & APIs
- **Phase 23-25**: Settings & Administration

---

## 📝 License

MIT License - See LICENSE file for details

---

## 🙏 Acknowledgments

Built with modern web technologies:
- React 18.3
- Vite 5.4
- Tailwind CSS 3.4
- Framer Motion 11.3
- Lucide React (Icons)
- React Router DOM 6.26

---

<div align="center">
  <p><strong>BEBSHA Phase 1 Complete ✅</strong></p>
  <p>Ready for Phase 2: Inventory & Product Engine 🚀</p>
</div>
