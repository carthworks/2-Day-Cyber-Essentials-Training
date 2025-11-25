# 2-Day Cyber Essentials Training Website

A professional Next.js website for the **2-Day Cyber Essentials | AI-Assisted Cybersecurity Workshop**. This website features a stunning landing page and detailed course program page built with Next.js 16, Tailwind CSS v4, and TypeScript.

## 🌟 Features

- **Modern, Premium Design**: Glass morphism effects, gradient backgrounds, smooth animations
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **SEO Optimized**: Proper meta tags, semantic HTML, and structured content
- **Two Main Pages**:
  - **Landing Page** (`/`): Hero section, pricing card, gallery, syllabus overview, video preview, contact form
  - **Program Details** (`/program`): Complete 16-hour schedule with detailed session breakdowns

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the website directory:
```bash
cd website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```
(If port 3000 is in use, it will automatically use the next available port like 3001)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
website/
├── app/
│   ├── page.tsx              # Landing page
│   ├── program/
│   │   └── page.tsx          # Course details page
│   ├── layout.tsx            # Root layout with metadata
│   └── globals.css           # Global styles & Tailwind config
├── public/                   # Static assets
├── tailwind.config.ts        # Tailwind configuration
├── postcss.config.mjs        # PostCSS configuration
├── next.config.ts            # Next.js configuration
└── package.json              # Dependencies
```

## 🎨 Design Features

### Dual Theme System
The website features two professional, distinct color themes that can be toggled by the user:

1.  **🌊 Cyber Blue (Default/Light)**
    - **Primary**: Sky Blue (#0ea5e9)
    - **Secondary**: Electric Purple (#8b5cf6)
    - **Accent**: Neon Cyan (#06b6d4)
    - **Background**: Clean White/Slate

2.  **🌅 Sunset Orange (Dark)**
    - **Primary**: Vibrant Orange (#f97316)
    - **Secondary**: Deep Magenta (#d946ef)
    - **Accent**: Golden Yellow (#fbbf24)
    - **Background**: Deep Navy/Black

### Custom Utilities
- `gradient-text`: Theme-aware gradient text effect
- `glass-card`: Glass morphism card with backdrop blur (adapts to theme)
- `hover-lift`: Smooth lift animation on hover
- `pulse-glow`: Pulsing glow effect for CTAs (adapts to theme color)
- `animate-float`: Floating animation

## 🚀 Deployment

### Vercel (Recommended)
This project is optimized for Vercel deployment with a `vercel.json` configuration file included.

1.  Push your code to GitHub.
2.  Import the project in Vercel.
3.  Set the root directory to `website`.
4.  The build settings will be automatically detected (Next.js).
5.  Deploy!

### Build Commands
- **Development**: `npm run dev`
- **Production Build**: `npm run build`
- **Start Production**: `npm start`

## 🛠️ Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v3 (Stable for Vercel)
- **Language**: TypeScript
- **Fonts**: Google Fonts (Inter, Space Grotesk)
- **Icons**: Heroicons (via inline SVG)


## 📝 Customization

### Update Content
- **Landing Page**: Edit `app/page.tsx`
- **Program Details**: Edit `app/program/page.tsx`
- **Metadata**: Edit `app/layout.tsx`

### Update Styles
- **Global Styles**: Edit `app/globals.css`
- **Tailwind Config**: Edit `tailwind.config.ts`

### Update Contact Email
Replace `hello@cyberworkshop.example` with your actual email in:
- `app/page.tsx` (line ~243)

### Update Video
Replace the YouTube embed URL in `app/page.tsx` (line ~198):
```tsx
src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
```

## 🎯 Key Sections to Customize

1. **Pricing**: Update the price in the pricing card (currently ₹1,999)
2. **Gallery Images**: Replace Unsplash placeholder images with actual workshop photos
3. **Contact Form**: Integrate with your backend API or form service (Formspree, Netlify Forms, etc.)
4. **Batch Dates**: Update "Next batch: Every weekend" with actual dates
5. **Deliverables**: Customize the student resources list

## 🔧 Configuration Files

### `tailwind.config.ts`
Defines content paths and theme extensions for Tailwind CSS.

### `postcss.config.mjs`
Configures PostCSS with Tailwind CSS v4 and Autoprefixer.

### `next.config.ts`
Next.js configuration (currently using defaults).

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ⚡ Performance

- Server-side rendering with Next.js App Router
- Optimized images (use Next.js Image component for production)
- CSS optimization with Tailwind CSS
- Minimal JavaScript bundle

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is in use, the dev server will automatically use the next available port (e.g., 3001).

### Tailwind Classes Not Working
Make sure you've run `npm install` and the dev server is running. Tailwind CSS v4 requires the `@tailwindcss/postcss` plugin.

### Build Errors
Run `npm run build` to check for any TypeScript or build errors before deploying.

## 📦 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the project in Vercel
3. Set the root directory to `website`
4. Deploy!

### Other Platforms
The website can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 📄 License

This project is designed for the 2-Day Cyber Essentials workshop by Karthikeyan.

## 🤝 Support

For questions or support, contact: hello@cyberworkshop.example

---

**Built with ❤️ using Next.js and Tailwind CSS**
