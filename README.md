# 🚀 DevOps Portfolio Website

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.0-0055FF?style=for-the-badge&logo=framer)

**A professional, dark-themed portfolio website for DevOps Engineers**

*Built with modern web technologies and best practices*

[🚀 Live Demo](#) • [📖 Documentation](#) • [🐛 Report Bug](#) • [💡 Request Feature](#)

</div>

---

## ✨ Features

### 🎨 **Design & UI**
- 🌑 **Dark Theme** - Professional dark interface inspired by Vercel, GitHub, HashiCorp
- 🎯 **Minimal & Premium** - Clean, structured layout with subtle animations
- 🎨 **Mint-Green Accents** - Modern tech aesthetic with carefully placed neon accents
- 📱 **Fully Responsive** - Optimized for all devices and screen sizes
- ♿ **Accessibility First** - WCAG 2.1 AA compliant with keyboard navigation

### ⚡ **Performance**
- 🚀 **Optimized** - Lighthouse score ≥ 90 across all metrics
- 🖼️ **Image Optimization** - Next.js Image component with WebP support
- 📦 **Code Splitting** - Automatic code splitting for optimal load times
- 🔄 **Server Components** - Leveraging Next.js 14 App Router for performance

### 🛠️ **Functionality**
- 📝 **Contact Form** - Functional contact form with API route
- 📚 **Blog System** - Ready-to-use blog structure with MDX support
- 💼 **Portfolio Showcase** - Dynamic case study pages
- 🔍 **SEO Optimized** - Meta tags, sitemap, robots.txt, structured data
- 🎭 **Animations** - Smooth, professional animations with Framer Motion

### 🔧 **Developer Experience**
- 📘 **TypeScript** - Full type safety throughout
- 🎨 **Tailwind CSS** - Utility-first styling with custom design system
- 🔄 **Hot Reload** - Fast refresh for instant development feedback
- 📋 **ESLint** - Code quality and consistency

---

## 🛠️ Tech Stack

### **Core Framework**
- **[Next.js 14](https://nextjs.org/)** - React framework with App Router
- **[React 18](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript

### **Styling & UI**
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[React Intersection Observer](https://github.com/thebuilder/react-intersection-observer)** - Scroll animations

### **Deployment & Infrastructure**
- **[Vercel](https://vercel.com/)** - Hosting and deployment platform
- **GitHub Actions** - CI/CD (optional)

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.0 or higher
- **npm** 9.0+ or **yarn** 1.22+ or **pnpm** 8.0+
- **Git** for version control

---

## 🚀 Getting Started

### **1. Clone the Repository**

```bash
git clone https://github.com/Piyushbajpai11/devops-portfolio.git
cd devops-portfolio
```

### **2. Install Dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

### **3. Run Development Server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### **4. Build for Production**

```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
devops-portfolio/
├── 📂 app/                      # Next.js App Router
│   ├── 📂 about/               # About page
│   ├── 📂 blog/                # Blog listing and posts
│   ├── 📂 contact/             # Contact page with form
│   ├── 📂 portfolio/           # Portfolio listing
│   ├── 📂 projects/           # Dynamic case study pages
│   ├── 📂 services/            # Services page
│   ├── 📂 api/                 # API routes
│   ├── 📄 layout.tsx           # Root layout
│   ├── 📄 page.tsx             # Homepage
│   └── 📄 globals.css          # Global styles
│
├── 📂 components/               # React components
│   ├── 📂 layout/              # Header, Footer, Container
│   ├── 📂 ui/                  # Reusable UI components
│   ├── 📂 sections/            # Page sections
│   └── 📂 common/              # Shared components
│
├── 📂 public/                   # Static assets
│   └── 📂 assets/              # Images, PDFs, etc.
│
├── 📄 package.json              # Dependencies
├── 📄 tsconfig.json             # TypeScript config
├── 📄 tailwind.config.js        # Tailwind config
├── 📄 next.config.js            # Next.js config
└── 📄 README.md                 # This file
```

---

## 🎨 Design System

### **Color Palette**

```css
Background:    #0A0A0A  (Rich black-grey)
Surface:       #141414  (Panel surfaces)
Panel:         #0F172A  (Elevated panels)
Text Primary:  #E5E5E5  (Main text)
Text Secondary:#9CA3AF  (Muted text)
Accent:        #6EE7B7  (Mint-green primary)
Accent Alt:    #22C55E  (Green variation)
```

### **Typography**

- **Font Family**: Inter (weights: 400, 500, 600, 700)
- **Heading Scale**: 48-64px (H1), 32-40px (H2), 24-28px (H3)
- **Body**: 16-18px with 1.6 line height

### **Spacing**

- Section padding: 80-140px vertical
- Container max-width: 1280px
- Consistent grid system

---

## 🔧 Configuration

### **Environment Variables**

Create a `.env.local` file in the root directory:

```env
# Contact Form (Optional - configure email service)
EMAIL_SERVICE_API_KEY=your_api_key_here
EMAIL_FROM=noreply@yourdomain.com
EMAIL_TO=bajpaipiyush791@gmail.com

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

### **Customization**

1. **Update Personal Information**
   - Edit `components/layout/Footer.tsx` for social links
   - Update `app/contact/page.tsx` for contact email
   - Modify `app/about/page.tsx` with your bio

2. **Customize Colors**
   - Edit `tailwind.config.js` for color scheme
   - Update CSS variables in `app/globals.css`

3. **Add Content**
   - Update project case studies in `app/projects/[slug]/page.tsx`
   - Add blog posts in `app/blog/`
   - Customize homepage sections

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on `localhost:3000` |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint for code quality |

---

## 🚢 Deployment

### **Deploy to Vercel** (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Configure environment variables
4. Deploy! 🎉

Vercel will automatically:
- ✅ Build your Next.js application
- ✅ Optimize for production
- ✅ Provide HTTPS
- ✅ Set up CDN
- ✅ Enable preview deployments for PRs

### **Other Deployment Options**

- **Netlify**: Similar to Vercel, great for Next.js
- **AWS Amplify**: For AWS infrastructure
- **Docker**: Containerize and deploy anywhere

---

## 🎯 Performance Metrics

This portfolio is optimized for:

- ⚡ **Lighthouse Performance**: ≥ 90
- ♿ **Accessibility**: ≥ 95
- 🔍 **SEO**: ≥ 90
- ✅ **Best Practices**: ≥ 90

**Core Web Vitals:**
- LCP: < 2.5s
- CLS: < 0.1
- FID: < 100ms

---

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit

# Build test
npm run build
```

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](#).

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👨‍💻 Author

**Piyush Bajpai**

- 💼 LinkedIn: [Piyush Bajpai](https://www.linkedin.com/in/piyush-bajpai-9b1a981bb/)
- 🐙 GitHub: [@Piyushbajpai11](https://github.com/Piyushbajpai11)
- 📧 Email: bajpaipiyush791@gmail.com

---

## 🙏 Acknowledgments

- Design inspiration from [Vercel](https://vercel.com), [GitHub](https://github.com), [HashiCorp](https://www.hashicorp.com), and [Stripe](https://stripe.com)
- Built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/)
- Icons and badges from [Shields.io](https://shields.io/)

---

## 📊 Project Status

![GitHub last commit](https://img.shields.io/github/last-commit/Piyushbajpai11/devops-portfolio?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/Piyushbajpai11/devops-portfolio?style=flat-square)
![GitHub stars](https://img.shields.io/github/stars/Piyushbajpai11/devops-portfolio?style=flat-square)
![GitHub forks](https://img.shields.io/github/forks/Piyushbajpai11/devops-portfolio?style=flat-square)

---

<div align="center">

**⭐ If you find this project helpful, please give it a star! ⭐**

Made with ❤️ by Piyush Bajpai

</div>
