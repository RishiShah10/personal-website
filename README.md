# Personal Website - Modern Full-Stack Portfolio

A beautiful, responsive personal website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Features dark/light mode, smooth animations, and a modern design.

## ✨ Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive across all devices
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **SEO Optimized**: Meta tags, Open Graph, and structured data
- **Performance**: Optimized for speed with Next.js 14 features
- **Accessibility**: WCAG compliant with proper semantic HTML
- **Contact Form**: Functional contact form with validation
- **Blog Section**: Ready for content management
- **Projects Showcase**: Display your work with beautiful cards

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, CSS Modules
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
personal-website/
├── app/                    # Next.js 14 App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/             # React components
│   ├── header.tsx         # Navigation header
│   ├── hero.tsx           # Hero section
│   ├── about.tsx          # About section
│   ├── skills.tsx         # Skills section
│   ├── projects.tsx       # Projects showcase
│   ├── blog.tsx           # Blog section
│   ├── contact.tsx        # Contact form
│   ├── footer.tsx         # Footer
│   └── theme-provider.tsx # Theme context
├── lib/                   # Utility functions
│   └── utils.ts           # Helper functions
├── public/                # Static assets
└── package.json           # Dependencies
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd personal-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Personal Information

Update the following files with your information:

- **`app/layout.tsx`**: Update metadata (title, description, etc.)
- **`components/hero.tsx`**: Change name, title, and description
- **`components/about.tsx`**: Update personal info and experience
- **`components/skills.tsx`**: Modify skills and proficiency levels
- **`components/projects.tsx`**: Add your projects
- **`components/blog.tsx`**: Add your blog posts
- **`components/contact.tsx`**: Update contact information
- **`components/header.tsx`**: Update social links

### Colors and Theme

Customize colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        100: '#dbeafe',
        // ... customize your primary colors
      }
    }
  }
}
```

### Styling

- Global styles: `app/globals.css`
- Component styles: Use Tailwind classes or create CSS modules
- Custom components: `@/components/` directory

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: `< 640px`
- Tablet: `640px - 1024px`
- Desktop: `> 1024px`

## 🌙 Dark Mode

Dark mode is automatically detected based on system preferences and can be manually toggled. The theme persists across page reloads.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

- **Netlify**: Use `npm run build` and deploy the `out` directory
- **AWS S3**: Build and upload to S3 bucket
- **Custom Server**: Use `npm run build` and serve the build output

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for best performance
- **Image Optimization**: Next.js Image component for optimal loading
- **Code Splitting**: Automatic code splitting for better performance

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Sections

1. Create a new component in `components/`
2. Import and add to `app/page.tsx`
3. Add navigation link in `components/header.tsx`

### Adding New Pages

1. Create new route in `app/` directory
2. Add navigation links
3. Update metadata and SEO

## 📝 Content Management

### Blog Posts

Add new blog posts in `components/blog.tsx`:

```typescript
{
  title: 'Your Post Title',
  excerpt: 'Brief description...',
  content: 'Full content...',
  publishedAt: '2024-01-01',
  readTime: '5 min read',
  category: 'Category',
  slug: 'post-slug',
  featured: false
}
```

### Projects

Add new projects in `components/projects.tsx`:

```typescript
{
  title: 'Project Name',
  description: 'Project description...',
  technologies: ['React', 'Node.js'],
  category: 'Full-Stack',
  liveUrl: 'https://project.com',
  githubUrl: 'https://github.com/user/project',
  featured: true
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide](https://lucide.dev/) - Beautiful icons
- [next-themes](https://github.com/pacocoursey/next-themes) - Theme management

## 📞 Support

If you have any questions or need help:

- Create an issue in this repository
- Contact me through the website
- Check the documentation

---

**Happy coding! 🚀**
