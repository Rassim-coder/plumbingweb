# ProPlumb - Modern Plumbing Service Website

A professional, modern plumbing service website built with React, featuring smooth scroll animations, interactive elements, and a fully responsive design.

![React](https://img.shields.io/badge/React-18.3-blue)
![Vite](https://img.shields.io/badge/Vite-7.3-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.15-pink)

## ✨ Features

- 🎨 **Modern Design** - Professional color scheme with blues and oranges
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ✨ **Smooth Animations** - Scroll-triggered animations with Framer Motion
- 🎯 **Interactive Elements** - Hover effects, transitions, and micro-animations
- 📧 **Contact Form** - EmailJS integration with validation
- 💬 **WhatsApp Integration** - Floating button with pre-filled message
- 🚀 **Fast Performance** - Built with Vite for optimal speed
- 🎭 **Glassmorphism** - Modern glass effects and gradients

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd plumbing
   ```

2. **Install dependencies** (already done)
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update with your EmailJS credentials and WhatsApp number

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173/`

## 🔧 Configuration

### EmailJS Setup

1. Create a free account at [emailjs.com](https://www.emailjs.com/)
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{phone}}`
   - `{{message}}`
4. Get your credentials:
   - Service ID
   - Template ID
   - Public Key
5. Update `.env` file:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

### WhatsApp Configuration

Update your phone number in `.env`:
```env
VITE_WHATSAPP_NUMBER=+1234567890
```
Format: Country code + number (no spaces or special characters)

## 📦 Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🔍 SEO

Search and social metadata is configured in `index.html`:

- Canonical URL and `index, follow` robots directives
- Open Graph and Twitter/X card tags with an absolute share image
- `Plumber`, `WebSite` and `WebPage` JSON-LD structured data
- Preloaded hero image for a faster Largest Contentful Paint
- `robots.txt`, `sitemap.xml` and `site.webmanifest` in `public/`
- A `<noscript>` fallback describing the business and services

**Before launch**, replace the placeholder domain `https://proplumb.example` with the real domain in:

- `index.html` (canonical, Open Graph, Twitter and JSON-LD URLs)
- `public/robots.txt` (sitemap URL)
- `public/sitemap.xml` (`<loc>`)

The page content is rendered by React on the client. Search engines that run JavaScript will index it, but for the most reliable indexing add prerendering (for example `vite-plugin-prerender` or `react-snap`) so the section markup ships in the initial HTML.

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Your blue shades
  },
  accent: {
    // Your orange shades
  },
}
```

### Update Content

Edit `src/App.jsx`:
- Company name: Search for "ProPlumb"
- Services: Modify the `services` array
- Testimonials: Modify the `testimonials` array
- Contact info: Update the Contact component

### Add Custom Animations

Use Framer Motion variants:
```javascript
const customAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};
```

## 🧩 Components

- **Navbar** - Sticky navigation with scroll effect
- **Hero** - Parallax background with animated CTA
- **Services** - Grid of animated service cards
- **About** - Why choose us section with features
- **Testimonials** - Customer reviews
- **Contact** - Form with EmailJS integration
- **Footer** - Company info and links
- **WhatsApp Button** - Floating action button

## 🎯 Tech Stack

- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Scroll** - Smooth navigation
- **Lucide React** - Icons
- **EmailJS** - Email service

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎬 Animations

- Fade up on scroll
- Slide in from left/right
- Scale animations
- Stagger effects
- Parallax scrolling
- Hover effects
- Smooth transitions

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For questions or support, please contact us through the website contact form.

---

**Built with ❤️ using React and Tailwind CSS**
