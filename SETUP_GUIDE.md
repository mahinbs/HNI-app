# EliteSphere - Quick Setup Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Install Dependencies
```bash
cd /Users/mdsahil/Downloads/hni-app
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

### Step 3: Run on Your Device

**Option A: Physical Device**
1. Install "Expo Go" app from App Store (iOS) or Play Store (Android)
2. Scan the QR code shown in terminal
3. App will load on your device

**Option B: Simulator/Emulator**
```bash
# For iOS (Mac only)
npm run ios

# For Android
npm run android

# For Web
npm run web
```

---

## 📱 Testing the App Flow

### 1. Authentication Flow
1. **Welcome Screen**: View the premium landing page
2. **Sign In**: Click "Sign In" → Use any test credentials
3. **2FA**: Enter any 6-digit code (123456)
4. **Dashboard**: You're now in the main app!

Or

1. **Request Invitation**: Click "Request Invitation"
2. **Fill Form**: Enter business details
3. **Submit**: Application submitted for review

### 2. Explore Features

#### Dashboard
- View membership card with stats
- Check quick action cards
- Browse active deals summary
- See upcoming meetings
- Review monthly insights

#### Deal Room
- Browse available deals
- Use search and filters
- Click "+" to post a new deal
- Tap any deal to view details
- Express interest or request introduction

#### Board Meetings
- View upcoming sessions
- Check meeting types info
- Register for a meeting
- View agenda and attendees

#### Profile
- View your profile and stats
- Check membership benefits
- Access AI Business Audit
- Connect with experts
- Adjust settings

---

## 🎨 Customization Guide

### Change Brand Colors
Edit `constants/theme.ts`:
```typescript
export const COLORS = {
  primary: '#000000',        // Change to your primary color
  accent: '#D4AF37',         // Change to your accent color
  // ... other colors
};
```

### Modify Membership Tiers
Edit `constants/data.ts`:
```typescript
export const MEMBERSHIP_TIERS = {
  PREMIUM: {
    price: '₹1.5L',          // Change pricing
    features: [/* ... */],    // Modify features
  },
  // ... other tiers
};
```

### Update App Name & Branding
1. Edit `app/auth/welcome.tsx` - Change "EliteSphere" text
2. Edit `app.json` - Update app name and slug
3. Replace logo icons in `assets/images/`

---

## 🔧 Common Tasks

### Add a New Screen
1. Create file in `app/` folder: `app/my-screen.tsx`
2. Use this template:
```typescript
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES } from '../constants/theme';
import { Header } from '../components/Header';
import { useRouter } from 'expo-router';

export default function MyScreen() {
  const router = useRouter();
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.background, COLORS.secondary, COLORS.background]}
        style={styles.gradient}
      >
        <Header
          title="My Screen"
          showBack
          onBackPress={() => router.back()}
        />
        <ScrollView contentContainerStyle={styles.content}>
          {/* Your content here */}
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  gradient: { flex: 1 },
  content: { padding: SIZES.padding },
});
```

### Add to Navigation
In `app/_layout.tsx` or `app/(tabs)/_layout.tsx`, add:
```typescript
<Stack.Screen name="my-screen" />
```

### Navigate to New Screen
```typescript
import { useRouter } from 'expo-router';

const router = useRouter();
router.push('/my-screen');
```

---

## 🎯 Screen Navigation Map

### From Any Screen:
```typescript
// Go to screen
router.push('/screen-name')

// Go back
router.back()

// Replace screen (no back option)
router.replace('/screen-name')

// Pass parameters
router.push('/deals/123')  // [id].tsx receives '123'
```

### Main Navigation Paths:
```
/auth/welcome          → Welcome screen
/auth/login            → Login screen
/auth/register         → Registration
/auth/twofa            → 2FA verification
/(tabs)                → Main app (Dashboard)
/(tabs)/deals          → Deal Room
/(tabs)/meetings       → Board Meetings
/(tabs)/profile        → Profile
/deals/create          → Post new deal
/deals/[id]            → Deal details
/meetings/[id]         → Meeting details
/ai-audit              → AI Business Audit
/experts               → Expert Access
```

---

## 🧩 Component Usage Examples

### GlassButton
```typescript
<GlassButton
  title="Sign In"
  onPress={() => handleLogin()}
  variant="primary"          // 'primary' | 'secondary' | 'outline'
  size="large"              // 'small' | 'medium' | 'large'
  loading={isLoading}
  icon="log-in"
/>
```

### GlassCard
```typescript
<GlassCard variant="heavy" shadow>
  <Text style={{ color: COLORS.text }}>Card content</Text>
</GlassCard>
```

### GlassInput
```typescript
<GlassInput
  label="Email"
  placeholder="your@email.com"
  value={email}
  onChangeText={setEmail}
  icon="mail"
  keyboardType="email-address"
/>
```

### Badge
```typescript
<Badge type="elite" size="medium" />
// Types: 'verified' | 'elite' | 'chairman'
```

### Header
```typescript
<Header
  title="Dashboard"
  subtitle="Welcome back"
  showBack
  onBackPress={() => router.back()}
  rightIcon="settings"
  onRightPress={() => router.push('/settings')}
/>
```

---

## 📦 Project Structure Overview

```
hni-app/
├── app/                    # Screens (file-based routing)
│   ├── _layout.tsx        # Root navigator
│   ├── index.tsx          # Entry point
│   ├── auth/              # Auth screens
│   ├── (tabs)/            # Tab navigator
│   ├── deals/             # Deal screens
│   └── meetings/          # Meeting screens
│
├── components/            # Reusable components
│   ├── GlassButton.tsx
│   ├── GlassCard.tsx
│   ├── GlassInput.tsx
│   ├── Badge.tsx
│   ├── Header.tsx
│   ├── DealCard.tsx
│   └── MeetingCard.tsx
│
├── constants/             # Theme & data
│   ├── theme.ts          # Colors, fonts, sizes
│   └── data.ts           # Static data
│
└── assets/               # Images & fonts
```

---

## 🐛 Troubleshooting

### App won't start
```bash
# Clear cache and restart
rm -rf node_modules
npm install
npm start -- --clear
```

### iOS simulator issues
```bash
# Reset iOS simulator
xcrun simctl erase all
npm run ios
```

### Android emulator issues
```bash
# Check ADB connection
adb devices

# Start emulator manually
emulator -avd YOUR_AVD_NAME
```

### Module not found errors
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Expo Go connection issues
- Ensure phone and computer are on same WiFi
- Try using tunnel mode: `npm start -- --tunnel`
- Check firewall settings

---

## 📚 Helpful Commands

```bash
# Start with specific options
npm start -- --clear        # Clear cache
npm start -- --tunnel       # Use tunnel connection
npm start -- --localhost    # Use localhost

# Check for issues
npx expo-doctor             # Diagnose problems

# Update dependencies
npx expo install --fix      # Fix dependency versions
npm update                  # Update packages

# Build for production
eas build --platform ios    # iOS build (needs EAS)
eas build --platform android # Android build
```

---

## 🎓 Learn More

### Documentation
- [React Native Docs](https://reactnative.dev/)
- [Expo Router Docs](https://docs.expo.dev/router/introduction/)
- [Expo Docs](https://docs.expo.dev/)

### Key Libraries Used
- `expo-router` - File-based navigation
- `expo-linear-gradient` - Gradient backgrounds
- `@expo/vector-icons` - Icons (Ionicons)
- `react-native-safe-area-context` - Safe area handling
- `react-native-reanimated` - Animations

---

## ✨ Next Steps

1. **Test the App**: Run through all screens and features
2. **Customize Branding**: Update colors, logo, and text
3. **Add Backend**: Connect to your API endpoints
4. **Implement Auth**: Add real authentication logic
5. **Test on Devices**: Try on real iOS and Android devices
6. **Add Features**: Implement additional screens as needed
7. **Deploy**: Build and publish to App Store / Play Store

---

## 💡 Tips for Development

1. **Hot Reload**: Changes auto-reload in Expo Go
2. **Debug Menu**: Shake device to open debug menu
3. **Console Logs**: View in terminal or browser console
4. **Style Inspector**: Use React DevTools
5. **Performance**: Use `React.memo()` for expensive components

---

## 🤝 Need Help?

- Check `README.md` for feature details
- See `APP_STRUCTURE.md` for architecture
- Read inline code comments
- Expo community forum
- React Native Discord

---

**You're all set! Start building your premium networking app! 🚀**

