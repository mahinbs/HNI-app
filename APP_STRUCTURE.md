# EliteSphere - Complete App Structure & Flow

## 📋 Table of Contents
1. [App Architecture](#app-architecture)
2. [Screen Flow](#screen-flow)
3. [Component Hierarchy](#component-hierarchy)
4. [Navigation Structure](#navigation-structure)
5. [Feature Breakdown](#feature-breakdown)

---

## 🏗️ App Architecture

### Technology Stack
- **Framework**: React Native (Expo)
- **Navigation**: Expo Router (File-based routing)
- **Styling**: StyleSheet with theme constants
- **Icons**: @expo/vector-icons (Ionicons)
- **Animations**: React Native Reanimated
- **Gradients**: expo-linear-gradient
- **Blur Effects**: expo-blur

### Design Patterns
- **Component-based architecture**: Reusable, modular components
- **Theme-driven design**: Centralized colors, fonts, and sizes
- **Glassmorphism UI**: Premium frosted glass aesthetic
- **Responsive layout**: Works on all screen sizes

---

## 🔄 Screen Flow

### Authentication Flow
```
index.tsx (Splash)
    ↓
auth/welcome.tsx
    ↓
    ├─→ auth/login.tsx → auth/twofa.tsx → (tabs)/
    │
    └─→ auth/register.tsx → (Verification Process) → auth/login.tsx
```

### Main App Flow
```
(tabs)/_layout.tsx (Tab Navigator)
    ├─→ (tabs)/index.tsx (Dashboard)
    │       ├─→ deals/create.tsx
    │       ├─→ (tabs)/deals.tsx
    │       ├─→ (tabs)/meetings.tsx
    │       ├─→ ai-audit.tsx
    │       └─→ experts.tsx
    │
    ├─→ (tabs)/deals.tsx (Deal Room)
    │       ├─→ deals/create.tsx
    │       └─→ deals/[id].tsx (Deal Details)
    │
    ├─→ (tabs)/meetings.tsx (Board Meetings)
    │       └─→ meetings/[id].tsx (Meeting Details)
    │
    └─→ (tabs)/profile.tsx (Profile)
            ├─→ ai-audit.tsx
            ├─→ experts.tsx
            ├─→ edit-profile.tsx (To be implemented)
            ├─→ network.tsx (To be implemented)
            └─→ settings.tsx (To be implemented)
```

---

## 🧩 Component Hierarchy

### Core Components

#### 1. **GlassButton**
```typescript
Props:
- title: string
- onPress: () => void
- variant: 'primary' | 'secondary' | 'outline'
- size: 'small' | 'medium' | 'large'
- loading?: boolean
- disabled?: boolean
- icon?: IconName

Usage:
<GlassButton 
  title="Sign In" 
  onPress={handleLogin}
  variant="primary"
  size="large"
  icon="log-in"
/>
```

#### 2. **GlassCard**
```typescript
Props:
- children: React.ReactNode
- variant: 'light' | 'medium' | 'heavy'
- style?: ViewStyle
- shadow?: boolean

Usage:
<GlassCard variant="heavy" shadow>
  {/* Card content */}
</GlassCard>
```

#### 3. **GlassInput**
```typescript
Props:
- label?: string
- error?: string
- icon?: IconName
- ...TextInputProps

Usage:
<GlassInput
  label="Email Address"
  placeholder="your@email.com"
  value={email}
  onChangeText={setEmail}
  icon="mail"
/>
```

#### 4. **Badge**
```typescript
Props:
- type: 'verified' | 'elite' | 'chairman'
- size?: 'small' | 'medium' | 'large'
- style?: ViewStyle

Usage:
<Badge type="elite" size="medium" />
```

#### 5. **Header**
```typescript
Props:
- title: string
- subtitle?: string
- showBack?: boolean
- onBackPress?: () => void
- rightIcon?: IconName
- onRightPress?: () => void

Usage:
<Header
  title="Dashboard"
  showBack
  onBackPress={() => router.back()}
  rightIcon="settings"
  onRightPress={() => router.push('/settings')}
/>
```

#### 6. **DealCard**
```typescript
Props:
- deal: Deal object
- onPress: () => void

Deal Object:
{
  id: string
  title: string
  type: string
  description: string
  valueRange: string
  posterName: string
  posterTier: 'verified' | 'elite' | 'chairman'
  postedDate: string
  industry: string
}
```

#### 7. **MeetingCard**
```typescript
Props:
- meeting: Meeting object
- onPress: () => void

Meeting Object:
{
  id: string
  type: string
  title: string
  description: string
  date: string
  time: string
  capacity: number
  registered: number
  host: string
}
```

---

## 🧭 Navigation Structure

### Root Stack Navigator
```
_layout.tsx
  ├─ index (Splash/Loading)
  ├─ auth/welcome
  ├─ auth/login
  ├─ auth/register
  ├─ auth/twofa
  └─ (tabs) [Tab Navigator]
```

### Tab Navigator
```
(tabs)/_layout.tsx
  ├─ index (Dashboard) - Icon: grid
  ├─ deals (Deal Room) - Icon: briefcase
  ├─ meetings (Board Meetings) - Icon: people
  └─ profile (Profile) - Icon: person
```

### Modal/Full Screen Routes
```
├─ deals/create.tsx (Post Deal)
├─ deals/[id].tsx (Deal Details)
├─ meetings/[id].tsx (Meeting Details)
├─ ai-audit.tsx (AI Business Audit)
├─ experts.tsx (Expert Access)
└─ [Future screens...]
```

---

## 🎯 Feature Breakdown

### 1. Authentication Screens

#### **welcome.tsx**
- App branding and value proposition
- Feature highlights with icons
- Stats display (revenue tier, members, verification)
- CTA buttons: Sign In / Request Invitation
- Premium dark theme with gold accents

#### **login.tsx**
- Email and password inputs with icons
- Forgot password link
- Sign in button with loading state
- Security notice card
- Navigation to 2FA on success

#### **register.tsx**
- Comprehensive registration form:
  - Full name
  - Email
  - Phone number
  - Company name
  - Industry
  - Annual revenue
  - Password & confirmation
- "What happens next" info card
- Privacy and confidentiality notice
- Submission triggers verification process

#### **twofa.tsx**
- 6-digit code input with auto-focus
- Resend code functionality
- Verify and continue to main app
- Security explanation card

---

### 2. Dashboard (Home Screen)

#### **index.tsx (Dashboard)**
**Header Section:**
- Personalized greeting
- User name display
- Notification bell with badge

**Membership Card:**
- Current tier display with badge
- Membership validity
- Quick stats: Deals, Meetings, Connections

**Quick Actions Grid:**
- Post Deal
- Book Meeting
- AI Audit
- Expert Call

**Active Deals Summary:**
- List of user's active deals
- Response count and status
- "See All" navigation

**Upcoming Meetings:**
- Next scheduled meetings
- Date, time, and type display
- Registration status

**Insights Card:**
- Monthly performance metrics
- Profile views
- Deal inquiries
- New connections
- Expert calls usage

---

### 3. Deal Room

#### **deals.tsx (Deal Feed)**
**Search & Filters:**
- Search bar with clear button
- Horizontal filter chips:
  - All
  - Fundraising
  - Partnership
  - Franchise
  - Procurement
  - Trade

**Stats Card:**
- Active deals count
- This week's deals
- Total deal value

**Deal List:**
- DealCard components with:
  - Deal type badge
  - Title and description
  - Value range and industry
  - Poster name and tier badge
  - Posted date

**Empty State:**
- Icon and message when no deals found
- Encouragement to adjust filters

#### **deals/create.tsx (Post Deal)**
**Deal Type Selection:**
- Grid of deal type cards with icons
- Visual selection indicator

**Deal Details Form:**
- Title input
- Description (multiline)
- Value range
- Industry
- Location
- Requirements (multiline)

**Moderation Notice:**
- Info about 24-hour review process
- Quality assurance message

**Submit Button:**
- Loading state during submission
- Success navigation

#### **deals/[id].tsx (Deal Details)**
**Header Card:**
- Deal type badge
- Full title
- Value range and location

**Poster Info Card:**
- Avatar
- Name and industry
- Tier badge
- "View Profile" button

**Description Section:**
- Full deal description

**Key Metrics Grid:**
- 4 metric cards displaying:
  - Annual Revenue
  - Active Users
  - Growth Rate
  - Team Size

**Requirements Section:**
- What the poster is looking for

**Documents Section:**
- Downloadable files:
  - Pitch deck
  - Financial projections
  - Business plan

**Action Buttons:**
- Express Interest (Primary)
- Request Introduction (Outline)

**Info Notice:**
- Confidentiality assurance

---

### 4. Board Meetings

#### **meetings.tsx (Meetings List)**
**Tabs:**
- Upcoming
- Past
- My Meetings

**Activity Stats Card:**
- Attended count
- Upcoming count
- Available count

**Meeting Types Info:**
- Roundtable (10 seats)
- Growth Hotseat (15 seats)
- Investor Room (20 seats)

**Meetings List:**
- MeetingCard components with:
  - Type badge
  - Title and description
  - Date and time
  - Spots left indicator
  - Host information
  - Full/Available status

#### **meetings/[id].tsx (Meeting Details)**
**Header Card:**
- Type badge
- Full title
- Info grid:
  - Date
  - Time
  - Duration
  - Spots left

**Host Information:**
- Avatar
- Name and title
- Bio and experience

**About Section:**
- Full meeting description
- Topics to be covered

**Agenda:**
- Timeline of meeting segments
- Time and activity for each

**Attendees List:**
- Names of registered founders
- "+X more" indicator

**Registration:**
- Register button (if spots available)
- Or: Registered confirmation card
  - Success icon
  - Meeting link notice
  - Add to Calendar button

**Info Notice:**
- Confidentiality and NDA reminder

---

### 5. AI Business Audit

#### **ai-audit.tsx**
**Input Phase:**

**Info Card:**
- Feature explanation
- Benefits grid:
  - Financial Health Score
  - Revenue Optimization
  - Team Structure
  - Market Analysis

**Metrics Form:**
- Annual revenue
- Annual expenses
- Employee count
- Monthly growth rate
- Target market size
- Customer acquisition cost

**Privacy Notice:**
- Encryption assurance
- No data sharing

**Results Phase:**

**Health Score Card:**
- Large circular score display (0-100)
- Performance status
- Overall assessment

**Insights Cards:**
- Priority-coded recommendations:
  - Revenue optimization
  - Cost reduction
  - Team structure
  - Market expansion
- Icon, title, description, priority badge

**Competitor Analysis:**
- List of competitors
- Strengths and weaknesses
- Checkmark/X icons

**Action Buttons:**
- Download Full Report
- Schedule Expert Call

---

### 6. Expert Access

#### **experts.tsx**
**Category Filters:**
- Horizontal scroll chips:
  - All
  - Chartered Accountants
  - Legal Advisors
  - VCs & Angels
  - International Trade
  - Branding Experts
  - Tech Advisors

**Usage Stats:**
- Calls used this month
- Total calls made
- Average rating

**Expert List:**
Each ExpertCard shows:
- Avatar
- Name
- Expertise area
- Category
- Experience years
- Rating
- Total consultations
- Availability status (Available/Busy)
- Actions:
  - View Profile
  - Book Call (if available)

**Info Notice:**
- Call duration and confidentiality

---

### 7. Profile

#### **profile.tsx**
**Profile Header:**
- Large avatar with initials
- Full name
- Title and company
- Tier badge
- Stats row:
  - Annual revenue
  - Years in business
  - Industry

**Membership Card:**
- Current tier
- Validity date
- Renew button
- Benefits grid:
  - Unlimited deals
  - All meetings
  - Expert calls
  - Annual dinner

**Quick Actions:**
- AI Business Audit
- Expert Access
- My Network
- My Documents

**Settings & Support:**
- Edit Profile
- Privacy & Security
- Notifications
- Help & Support
- Terms & Policies
- Logout (red color)

**App Version:**
- Footer with version number

---

## 🎨 Visual Design System

### Color Palette
```javascript
Primary: #000000 (Black)
Secondary: #1A1A1A (Dark Gray)
Accent: #D4AF37 (Gold)
Accent Dark: #B8941F

Text: #FFFFFF (White)
Text Secondary: #B0B0B0 (Light Gray)
Text Muted: #707070 (Gray)

Success: #00C853 (Green)
Error: #FF3B30 (Red)
Warning: #FFB800 (Orange)
Info: #0A84FF (Blue)
```

### Typography
```javascript
h1: 32px - Bold - Page titles
h2: 28px - Bold - Section headers
h3: 24px - Bold - Card titles
h4: 20px - Bold - Subsection headers
body: 16px - Medium - Body text
small: 14px - Regular - Secondary text
tiny: 12px - Regular - Labels
```

### Spacing
```javascript
padding: 24px - Main container padding
margin: 16px - Element spacing
radius: 12px - Border radius

Button Height: 56px
Input Height: 56px
Icon Size: 24px
Avatar Size: 48px
```

### Glassmorphism Variants
```javascript
Light:
  backgroundColor: rgba(255, 255, 255, 0.05)
  borderColor: rgba(212, 175, 55, 0.15)

Medium:
  backgroundColor: rgba(255, 255, 255, 0.08)
  borderColor: rgba(212, 175, 55, 0.25)

Heavy:
  backgroundColor: rgba(255, 255, 255, 0.12)
  borderColor: rgba(212, 175, 55, 0.35)
```

---

## 🔐 Security Considerations

1. **Authentication**
   - JWT tokens stored securely
   - 2FA mandatory for all users
   - Session timeout and refresh logic

2. **Data Encryption**
   - All API calls use HTTPS
   - Sensitive data encrypted at rest
   - No plain text passwords

3. **Privacy**
   - NDA acceptance on signup
   - Confidential deal inquiries
   - Private meeting recordings
   - No data sharing with third parties

4. **Verification**
   - CA-led business verification
   - Document authentication
   - Revenue tier validation
   - Identity verification

---

## 📱 Responsive Design

### Breakpoints
- **Small**: < 360px (Older phones)
- **Medium**: 360px - 768px (Most phones)
- **Large**: 768px - 1024px (Tablets)
- **XLarge**: > 1024px (iPad Pro, Desktop)

### Adaptive Layouts
- Grid layouts adjust columns based on screen width
- Font sizes scale proportionally
- Touch targets maintain minimum 44px size
- Cards stack vertically on narrow screens
- Horizontal scrolls for chip filters

---

## 🚀 Performance Optimizations

1. **Component Optimization**
   - Memoized expensive components
   - Lazy loading for large lists
   - Image optimization and caching

2. **Navigation**
   - Native stack navigation
   - Optimized transitions
   - Preloading critical screens

3. **Data Management**
   - Efficient state updates
   - Debounced search inputs
   - Pagination for long lists

---

## 🧪 Testing Strategy

1. **Unit Tests**
   - Component rendering
   - Business logic functions
   - Utility functions

2. **Integration Tests**
   - Navigation flows
   - Form submissions
   - API interactions

3. **E2E Tests**
   - Complete user journeys
   - Authentication flow
   - Deal creation and browsing
   - Meeting registration

---

This comprehensive structure document serves as a complete guide for developers, designers, and stakeholders to understand the EliteSphere app architecture, flow, and implementation details.

