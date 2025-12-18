# 🚀 RechargeX - Modern Mobile Recharge Platform

A cutting-edge, production-ready React + Vite frontend application inspired by MyJio, optimized for web with a futuristic dark theme and neon aesthetics.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🎨 UI/UX Excellence
- **Dark Mode First**: Sleek dark theme with neon color palette
- **Glassmorphism Design**: Modern glass cards with backdrop blur
- **Smooth Animations**: Powered by Framer Motion
- **Responsive Layout**: Mobile-first, desktop-optimized
- **Neon Aesthetics**: Electric blue, pink, purple, and cyan accents

### 📱 Core Functionality
- **Authentication**: Mobile OTP-based login
- **Dashboard**: Overview of plans, usage, and offers
- **Recharge**: Multiple operators, plan selection
- **Usage Analytics**: Data consumption charts and stats
- **Payment History**: Transaction tracking and invoices
- **Profile Management**: User settings and preferences

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React 18 |
| **Build Tool** | Vite |
| **Language** | JavaScript (ES6+) |
| **Styling** | Tailwind CSS |
| **Routing** | React Router DOM |
| **HTTP Client** | Axios |
| **Charts** | Recharts |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation & Running

1. **Install dependencies** (if not already done)
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

The app will open at `http://localhost:3000`

## 🎯 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## 📱 Screens & Features

### 🔐 Authentication
- **Login**: Mobile number input with elegant UI
- **OTP Verification**: 6-digit OTP with auto-focus and timer

### 🏠 Dashboard
- User greeting with balance display
- Current plan overview with data usage progress
- Quick action buttons (Recharge, Plans, Usage, Bills)
- Promotional offers carousel

### 📞 Recharge
- Mobile number input
- Operator selection (Jio, Airtel, Vi, BSNL)
- Plan categories (Popular, Data, Unlimited, Validity)
- Plan cards with detailed benefits
- Payment confirmation modal

### 📊 Usage Analytics
- Interactive data usage chart (Recharts)
- Call and SMS statistics
- App-wise data breakdown
- Period filters (Week, Month, Year)

### 💳 Payments & History
- Transaction list with filters
- Status indicators (Success/Failed)
- Download invoice buttons
- Summary statistics

### 👤 Profile
- User information display
- Linked mobile numbers
- Settings (Notifications, Dark Mode)
- Security options
- Logout functionality

## 🎨 Color Palette

```css
Neon Blue:   #00d4ff
Neon Pink:   #ff006e
Neon Purple: #8338ec
Neon Cyan:   #06ffa5
Dark BG:     #0a0a0f
Dark Card:   #1a1a2e
```

## 📁 Project Structure

```
mobilerecharge/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable components
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── Modal.jsx
│   │   └── layout/          # Layout components
│   │       ├── Sidebar.jsx
│   │       ├── Topbar.jsx
│   │       └── BottomNav.jsx
│   ├── pages/               # Page components
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── recharge/
│   │   ├── usage/
│   │   ├── payments/
│   │   └── profile/
│   ├── routes/              # Routing configuration
│   ├── services/            # API services
│   ├── hooks/               # Custom hooks
│   └── styles/              # Global styles
```

## 🔌 API Integration

Mock API calls are ready in `src/services/api.js`. Replace with real endpoints:

```javascript
export const sendOtp = async (mobile) => { /* Mock ready */ }
export const verifyOtp = async (mobile, otp) => { /* Mock ready */ }
export const fetchDashboardData = async () => { /* Mock ready */ }
export const fetchPlans = async (operator) => { /* Mock ready */ }
export const fetchUsage = async (period) => { /* Mock ready */ }
export const fetchRechargeHistory = async () => { /* Mock ready */ }
```

## 🎭 Key Components

### Common Components
- **Button**: Primary/Secondary variants with icons and animations
- **Card**: Glassmorphism effect with hover states
- **Modal**: Animated popup with size options
- **Loader**: Spinning loader with fullscreen mode

### Layout Components
- **Sidebar**: Desktop navigation (hidden on mobile)
- **Topbar**: Header with user info and notifications
- **BottomNav**: Mobile bottom navigation bar

## 🌟 Design Highlights

✨ **Glassmorphism** - Frosted glass cards with backdrop blur  
🎨 **Neon Gradients** - Vibrant color transitions  
🖱️ **Smooth Animations** - Framer Motion powered  
📱 **Responsive** - Mobile-first, desktop-optimized  
⚡ **Fast** - Vite for instant HMR  
🎯 **Clean Code** - No inline styles, reusable components  

## 🔐 Quick Test Login

1. Go to `/login`
2. Enter any 10-digit mobile number
3. Click "Send OTP"
4. Enter any 6-digit OTP
5. Click "Verify & Continue"

You'll be redirected to the dashboard!

## 🌐 Navigation

### Desktop
- Left sidebar with navigation menu
- Top bar with notifications and user profile

### Mobile
- Bottom navigation bar
- Hamburger menu for additional options

## 🔮 Future Enhancements

- [ ] Backend API integration
- [ ] Payment gateway integration
- [ ] Push notifications
- [ ] PWA (Progressive Web App)
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Rewards & cashback system

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ using React + Vite + Tailwind CSS** 🚀
