# EliteSphere - Premium Business Networking App

A premium, invite-only business networking and deal-making platform designed exclusively for verified high-revenue founders, HNIs, and UHNIs.

## 🎯 Overview

EliteSphere is a digital private boardroom that feels like walking into an elite club. It's not a social network - it's a platform for serious business deals, capital raising, partnerships, and board-level discussions among proven operators only.

## ✨ Key Features

### 1. **Authentication Flow**
- Welcome/Splash screen with premium branding
- Secure login with 2FA authentication
- Comprehensive registration with business verification
- NDA acceptance and confidentiality framework

### 2. **Dashboard/Home**
- Membership status and tier badge display
- Quick action cards for common tasks
- Active deals summary
- Upcoming meetings overview
- Monthly insights and analytics
- Profile views and engagement metrics

### 3. **Deal Room**
- Browse exclusive business opportunities
- Filter by deal type (Fundraising, JV, Franchise, etc.)
- Post new deals with moderation
- Detailed deal view with documents
- Express interest and request introductions
- Real-time deal inquiries

### 4. **Board Meetings**
- Three meeting types:
  - **Roundtable** (10 seats) - Intimate discussions
  - **Growth Hotseat** (15 seats) - Problem-solving sessions
  - **Investor Room** (20 seats) - Live pitch sessions
- Calendar-based booking with limited capacity
- Meeting details with agenda and attendees
- Registration and calendar integration

### 5. **AI Business Audit**
- Input business metrics securely
- Get AI-powered Financial Health Score
- Personalized recommendations for:
  - Revenue optimization
  - Cost reduction
  - Team structure
  - Market expansion
- Competitor analysis
- Downloadable full reports

### 6. **Expert Access**
- Connect with verified experts in:
  - Chartered Accountants
  - Legal Advisors
  - VCs & Angels
  - International Trade Advisors
  - Branding Experts
  - Tech Advisors
- View expert profiles and ratings
- Book confidential consultation calls
- Track usage and call history

### 7. **Profile & Settings**
- Membership tier display
- Business verification status
- Network connections
- Document management
- Privacy and security settings
- Account preferences

## 🎨 Design Philosophy

### Premium Dark Theme
- **Primary Colors**: Black (#000000), Dark Gray (#1A1A1A)
- **Accent**: Gold (#D4AF37)
- **Typography**: Bold, spacious, boardroom aesthetic
- **No social feed clutter, no likes, no vanity metrics**

### Glassmorphism Effects
- Frosted glass cards with subtle transparency
- Gold-tinted borders for premium feel
- Smooth animations and transitions
- Shadow effects for depth

### User Experience
- **Exclusive**: Every screen communicates "You are in a room where everyone is successful"
- **Professional**: Serious, minimal, business-focused
- **Trustworthy**: Security badges, encrypted data, NDA compliance
- **Efficient**: Quick actions, smart navigation, task-focused

## 📱 App Structure

```
hni-app/
├── app/
│   ├── _layout.tsx                 # Root navigation layout
│   ├── index.tsx                   # App entry point
│   ├── auth/
│   │   ├── welcome.tsx            # Welcome/onboarding screen
│   │   ├── login.tsx              # Login with email/password
│   │   ├── register.tsx           # Registration & verification
│   │   └── twofa.tsx              # Two-factor authentication
│   ├── (tabs)/
│   │   ├── _layout.tsx            # Main tab navigation
│   │   ├── index.tsx              # Dashboard/Home
│   │   ├── deals.tsx              # Deal Room feed
│   │   ├── meetings.tsx           # Board Meetings list
│   │   └── profile.tsx            # User profile
│   ├── deals/
│   │   ├── create.tsx             # Post new deal
│   │   └── [id].tsx               # Deal details
│   ├── meetings/
│   │   └── [id].tsx               # Meeting details
│   ├── ai-audit.tsx               # AI Business Audit
│   └── experts.tsx                # Expert Access
├── components/
│   ├── GlassButton.tsx            # Premium button with glassmorphism
│   ├── GlassCard.tsx              # Card component with glass effect
│   ├── GlassInput.tsx             # Input field with glass styling
│   ├── Badge.tsx                  # Membership tier badges
│   ├── Header.tsx                 # Screen header component
│   ├── DealCard.tsx               # Deal listing card
│   └── MeetingCard.tsx            # Meeting listing card
├── constants/
│   ├── theme.ts                   # Colors, fonts, sizes, styles
│   └── data.ts                    # Static data and configurations
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (for mobile development)
- iOS Simulator (Mac) or Android Emulator (for mobile)

### Installation

1. **Install dependencies**
   ```bash
   # Root directory (for mobile app)
   npm install
   
   # Web directory (for web app)
   cd web
   npm install
   ```

2. **Start the development server**
   ```bash
   # Mobile app (from root)
   npm start

   # Web app (from web directory)
   cd web
   npm run dev
   ```

3. **Run on specific platform**
   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web (from root)
   npm run web
   
   # Web dev server (from web directory)
   cd web
   npm run dev
   ```

## 🌐 Web Deployment (Vercel)

The web application is configured for deployment on Vercel.

### Prerequisites
- Vercel account
- Git repository

### Deployment Steps

1. **Install Vercel CLI** (optional, for local deployment)
   ```bash
   npm i -g vercel
   ```

2. **Deploy via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Set the **Root Directory** to `web`
   - Set the **Build Command** to `npm run build`
   - Set the **Output Directory** to `out`
   - Click "Deploy"

3. **Deploy via CLI**
   ```bash
   cd web
   vercel
   ```

4. **Environment Variables** (if needed)
   Add these in Vercel dashboard under Project Settings → Environment Variables:
   - `BASE_PATH` (optional, defaults to `/`)
   - `IS_PREVIEW` (optional, for preview builds)
   - `PROJECT_ID` (optional)
   - `VERSION_ID` (optional)
   - `READDY_AI_DOMAIN` (optional)

### Build Configuration

The `vercel.json` file is already configured with:
- Build command: `npm run build`
- Output directory: `out`
- Framework: `vite`
- SPA routing: All routes redirect to `index.html` for client-side routing
- Asset caching: Static assets cached for 1 year

### Custom Domain

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## 🎯 User Flow

### New User Journey
1. **Welcome Screen** → View app features and value proposition
2. **Registration** → Submit business details for verification
3. **Verification** → CA-led revenue and business verification (24-48 hours)
4. **Approval** → Receive membership tier assignment
5. **2FA Setup** → Secure account with two-factor authentication
6. **Onboarding** → Access dashboard and explore features

### Existing User Journey
1. **Login** → Enter credentials
2. **2FA** → Verify with 6-digit code
3. **Dashboard** → View deals, meetings, and insights
4. **Take Action** → Post deals, book meetings, connect with experts

## 💎 Membership Tiers

### Premium (₹1.5L/year)
- App access and basic features
- Deal Room access
- 4 introductions/month
- 2 expert calls/month
- Board meetings
- Verified badge

### Royal (₹4.5L/year)
- Everything in Premium
- Priority visibility
- Unlimited board meetings
- 8 expert calls/month
- Annual private dinner
- Elite badge

### Chairman's Circle (₹25L-₹1Cr/year)
- Invite-only tier
- Concierge service
- Dedicated relationship manager
- 1-on-1 growth strategy
- Priority deals
- VIP summit access
- Chairman badge

## 🔐 Security Features

- End-to-end encryption for all communications
- Two-factor authentication (2FA)
- NDA acceptance on signup
- CA-led business verification
- Secure document storage
- No data sharing with third parties
- Session management and auto-logout

## 📊 Key Metrics Tracked

- Profile views
- Deal inquiries
- Active connections
- Meeting attendance
- Expert call usage
- Financial health score
- Engagement analytics

## 🎨 Component Library

### Buttons
- **Primary**: Gold gradient with icon support
- **Secondary**: Glass effect with medium transparency
- **Outline**: Gold border with transparent background

### Cards
- **Light**: Subtle glass effect
- **Medium**: Standard glass with visible borders
- **Heavy**: Prominent glass with strong borders

### Inputs
- Floating label design
- Icon support
- Focus state with gold accent
- Error state handling
- Multi-line text support

### Badges
- Verified Member (Blue)
- Elite Member (Gold)
- Chairman's Circle (Bright Gold)

## 🔧 Customization

### Theme Colors
Edit `constants/theme.ts` to customize:
- Primary and accent colors
- Font sizes and families
- Spacing and sizing
- Shadow effects
- Glassmorphism intensity

### Data & Content
Edit `constants/data.ts` to modify:
- Membership tier details
- Deal types and categories
- Meeting types
- Expert categories
- Static content

## 📱 Platform Support

- ✅ iOS (iPhone and iPad)
- ✅ Android (Phone and Tablet)
- ✅ Web (Responsive design)

## 🚧 Future Enhancements

- Real-time chat for deal inquiries
- Video conferencing integration
- Push notifications
- Calendar sync
- Advanced AI recommendations
- International payment gateway
- Multi-language support
- Dark/Light theme toggle

## 📄 License

Proprietary - EliteSphere © 2025

## 👥 Support

For support or questions:
- Email: support@elitesphere.com
- Phone: +91 XXXXX XXXXX
- Website: www.elitesphere.com

---

**Built with React Native & Expo Router**

*This is a premium, invite-only platform. Not everyone gets in. Entry itself is the reward.*
