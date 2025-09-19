# 🎰 Pump Lotto

<div align="center">
  <img src="demo/demo.png" alt="Pump Lotto Platform Demo" width="800"/>
  
  <p><strong>A real-time multiplayer Solana-based lottery platform powering meme coin games</strong></p>
  
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Solana](https://img.shields.io/badge/Solana-9945FF?style=for-the-badge&logo=solana&logoColor=white)](https://solana.com/)
</div>

## 🎪 Overview

Pump Lotto is an interactive, real-time lottery platform built on the Solana blockchain that powers meme coin lottery games. The platform enables meme coin communities to run engaging lottery experiences where players participate by sending SOL to enter rounds, and winners are selected through a fun spinning wheel interface.

### 🍌 Featured: Banana Flip

The platform currently powers **Banana Flip**, a meme coin lottery game with a vibrant circus theme. Banana Flip was launched on [pump.fun](https://pump.fun/coin/FjFt9FyxcKJE9wgMWwbJBLrEqXobnFB4zqLh3sprsD1d) and showcases the full capabilities of the Pump Lotto platform with live updates, animated confetti celebrations, and comprehensive winners tracking.

### ✨ Key Features

- **🎰 Multi-Game Lottery Platform**: Supports multiple meme coin lottery games
- **🎡 Interactive Spinning Wheel**: Animated wheel selection with smooth transitions
- **🏆 Prize Pool Tracking**: Dynamic prize pool and volume calculations
- **⏰ Countdown Timer**: Visual countdown to game rounds
- **🎊 Celebration Effects**: Confetti animations for winners
- **📊 Winners History**: Comprehensive tracking of recent winners
- **💰 Solana Integration**: Native SOL transactions and wallet connectivity
- **🔗 Pump.fun Integration**: Seamless integration with pump.fun launched tokens
- **📱 Responsive Design**: Optimized for desktop and mobile devices
- **🎨 Customizable Themes**: Each meme coin can have its unique visual theme

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ (recommended: use [nvm](https://github.com/nvm-sh/nvm))
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd pump-lotto
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Create environment file
   cp .env.example .env
   
   # Configure your backend URL
   echo "VITE_BACKEND_URL=http://localhost:3000" > .env
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:8080`

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with full IntelliSense
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework for rapid styling

### UI Components
- **shadcn/ui** - Beautiful, accessible component library
- **Radix UI** - Low-level UI primitives for complex components
- **Lucide React** - Feature-rich icon library

### Real-time Features
- **Socket.IO Client** - Real-time bidirectional communication
- **TanStack Query** - Powerful data synchronization

### Animation & Effects
- **CSS Animations** - Custom animations for wheel spinning
- **Confetti Effects** - Celebration animations for winners
- **Responsive Transitions** - Smooth hover and interaction effects

### Blockchain Integration
- **Solana Web3** - Solana blockchain integration
- **Supabase** - Backend database and real-time subscriptions

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── BananaSpinningWheel.tsx    # Main game wheel
│   ├── ParticipantList.tsx        # Live participant tracking
│   ├── WinnersTable.tsx           # Winners history
│   ├── CountdownTimer.tsx         # Game timer
│   └── BananaConfetti.tsx         # Celebration effects
├── pages/              # Application pages
│   ├── BananaFlip.tsx  # Main game page
│   ├── Index.tsx       # Landing page
│   └── NotFound.tsx    # 404 page
├── hooks/              # Custom React hooks
├── integrations/       # External service integrations
│   └── supabase/       # Database integration
├── lib/                # Utility functions
└── assets/             # Static assets (images, fonts)
```

## 🎮 Game Mechanics

### How It Works

1. **Game Rounds**: Timed rounds where players can participate
2. **Entry System**: Players send SOL to participate
3. **Prize Pool**: Accumulates from participant entries (0.1% fee)
4. **Winner Selection**: Random selection from participants
5. **Wheel Animation**: Visual representation of winner selection
6. **Prize Distribution**: Automatic SOL distribution to winners

### Game States

- **🟢 Active**: Players can join the current round
- **🟡 Drawing**: Winner selection in progress
- **🔴 Concluded**: Round ended, preparing for next round

## 🔧 Configuration

### Environment Variables

```bash
# Backend API URL
VITE_BACKEND_URL=http://localhost:3000

# Supabase Configuration (if used)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Build Configuration

The project uses Vite with the following key configurations:

- **Port**: 8080 (development)
- **TypeScript**: Strict mode enabled
- **Path Aliases**: `@/` maps to `src/`
- **Hot Reload**: Enabled for development

## 📜 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run build:dev    # Build for development environment
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler checks
```

## 🎨 Styling & Theming

### Design System

- **Color Palette**: Vibrant circus-themed colors
- **Typography**: Custom font stack with fallbacks
- **Spacing**: Consistent 8px grid system
- **Animations**: Smooth transitions and micro-interactions

### Customization

Modify the theme in `tailwind.config.ts`:

```typescript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: "hsl(var(--primary))",
        secondary: "hsl(var(--secondary))",
        // Add custom colors
      },
      fontFamily: {
        'luckiest': ['Luckiest Guy', 'cursive'],
        'inter': ['Inter', 'sans-serif'],
      }
    }
  }
}
```

## 🚀 Deployment

### Production Build

```bash
npm run build
```

### Deployment Options

1. **Lovable Platform** (Recommended)
   - Visit your [Lovable Project](https://lovable.dev/projects/efc60588-f576-4a8c-a1c6-ad9cad338728)
   - Click Share → Publish

2. **Vercel**
   ```bash
   npm install -g vercel
   vercel --prod
   ```

3. **Netlify**
   ```bash
   npm run build
   # Deploy dist/ folder to Netlify
   ```

4. **Custom Server**
   ```bash
   npm run build
   # Serve dist/ folder with any static file server
   ```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow TypeScript best practices
- Write meaningful component names and comments
- Test your changes thoroughly
- Ensure responsive design compatibility
- Follow the existing code style

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Report bugs via GitHub Issues
- **Development**: Use [Lovable](https://lovable.dev) for rapid iteration

## 🎯 Roadmap

- [ ] Support for additional meme coin integrations
- [ ] Mobile app development
- [ ] Advanced game modes and mechanics
- [ ] Social features and community leaderboards
- [ ] NFT integration for special rewards
- [ ] Multi-chain support beyond Solana
- [ ] SDK for easy meme coin lottery integration

## 🔗 Links & References

- **Banana Flip on Pump.fun**: [FjFt9FyxcKJE9wgMWwbJBLrEqXobnFB4zqLh3sprsD1d](https://pump.fun/coin/FjFt9FyxcKJE9wgMWwbJBLrEqXobnFB4zqLh3sprsD1d)
- **Platform**: Built with Pump Lotto technology
- **Blockchain**: Solana Network

---

<div align="center">
  <p>Made with ❤️ for the meme coin community</p>
  <p><strong>Powered by Pump Lotto • Happy Gaming!</strong></p>
</div>
