# EliteSphere Web Application

This is the web version of the EliteSphere premium business networking platform, built with React, TypeScript, Vite, and React Router.

## 🚀 Quick Start

### Development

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

The development server will start at `http://localhost:3000`

## 📁 Project Structure

```
web/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Layout.tsx      # Main layout with navigation
│   │   └── sections/       # Page sections/components
│   ├── pages/              # Route pages
│   │   ├── dashboard/     # Dashboard page
│   │   ├── deals/          # Deal pages (list, detail, create)
│   │   ├── meetings/       # Meeting pages (list, detail)
│   │   ├── experts/        # Experts page
│   │   └── ...
│   ├── router/             # React Router configuration
│   ├── i18n/              # Internationalization
│   └── main.tsx           # Application entry point
├── public/                # Static assets
├── index.html            # HTML template
├── vite.config.ts        # Vite configuration
├── vercel.json           # Vercel deployment configuration
└── package.json          # Dependencies and scripts
```

## 🌐 Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Go to [vercel.com](https://vercel.com) and sign in**

3. **Click "New Project"**

4. **Import your repository**

5. **Configure the project:**
   - **Root Directory**: Set to `web`
   - **Framework Preset**: Vite (auto-detected)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `out` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

6. **Add Environment Variables** (if needed):
   - Go to Project Settings → Environment Variables
   - Add any required variables:
     - `BASE_PATH` (optional, defaults to `/`)
     - `IS_PREVIEW` (optional)
     - `PROJECT_ID` (optional)
     - `VERSION_ID` (optional)
     - `READDY_AI_DOMAIN` (optional)

7. **Click "Deploy"**

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Navigate to web directory
cd web

# Deploy
vercel

# For production deployment
vercel --prod
```

### Configuration

The `vercel.json` file includes:
- ✅ Build and output directory configuration
- ✅ SPA routing (all routes redirect to index.html)
- ✅ Asset caching headers for optimal performance
- ✅ Framework detection for Vite

## 🔧 Environment Variables

Create a `.env` file in the `web` directory for local development:

```env
BASE_PATH=/
IS_PREVIEW=false
PROJECT_ID=your_project_id
VERSION_ID=your_version_id
READDY_AI_DOMAIN=your_domain
```

**Note**: Never commit `.env` files to Git. They are already in `.gitignore`.

## 📦 Build Output

- **Development**: Files served from memory via Vite dev server
- **Production**: Built files output to `out/` directory
- **Assets**: Optimized and hashed for cache busting

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router v7** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Remix Icon** - Icon library

## 🎨 Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Client-side routing with React Router
- ✅ Premium dark theme with glassmorphism
- ✅ Full feature parity with native app
- ✅ Optimized production builds
- ✅ SEO-friendly structure

## 🐛 Troubleshooting

### Build fails on Vercel

1. **Check Node.js version**: Ensure Vercel is using Node 18+ (set in Vercel project settings)
2. **Verify root directory**: Make sure it's set to `web` in Vercel settings
3. **Check build logs**: Review the build output in Vercel dashboard

### Routes not working after deployment

- The `vercel.json` includes rewrites for SPA routing
- All routes should redirect to `index.html` automatically
- If issues persist, check the rewrites configuration

### Assets not loading

- Ensure assets are in the `public/` directory
- Check that asset paths are relative (not absolute)
- Verify build output includes all assets

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🔗 Related

- [Main README](../README.md) - Full project documentation
- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev)

---

**Built with ❤️ for EliteSphere**

