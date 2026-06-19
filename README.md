# Vikas Saini - Portfolio

A modern, interactive developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Floating animated tabs with smooth transitions
- **Dark/Light Mode**: Toggle between themes with persistent storage
- **Responsive**: Fully responsive design for all devices
- **Interactive**: Keyboard navigation, hover effects, and animations
- **SPA Behavior**: No page reloads when switching sections
- **SEO Optimized**: Proper meta tags and structure

## 📱 Sections

1. **Home**: Animated welcome with profile image and tech stack
2. **About**: Timeline view, fun facts, and dev tools
3. **Projects**: Filterable project cards with GitHub links
4. **Skills**: Animated progress bars with categories
5. **Blog**: Markdown-based blog posts with pagination
6. **Contact**: Contact form with validation and social links

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel/Netlify ready

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add your profile image**
   - Replace `/public/profile-image.jpg` with your actual profile photo
   - Recommended size: 400x400px or larger (square aspect ratio)
   - The image will automatically fallback to initials if it fails to load

4. **Customize content**
   - Update personal information in each section component
   - Modify projects, skills, and blog posts
   - Update contact information and social links

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Profile Image
- Place your profile photo at `/public/profile-image.jpg`
- The image will appear in both the Home and About sections
- If the image fails to load, it will show "VS" initials as a fallback

### Personal Information
- **Name**: Update "Vikas Saini" throughout the components
- **Contact**: Update email, phone, and location in `ContactSection.tsx`
- **Social Links**: Update GitHub, LinkedIn, and Twitter URLs
- **Projects**: Add your real projects in `ProjectsSection.tsx`
- **Skills**: Modify skill levels and categories in `SkillsSection.tsx`
- **Blog**: Add your blog posts in `BlogSection.tsx`

### Styling
- Colors: Modify the gradient colors in the components
- Fonts: Change fonts in `layout.tsx`
- Animations: Adjust animation parameters in Framer Motion components

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify

## 📱 Keyboard Navigation

- **Arrow Keys**: Navigate between tabs
- **Tab**: Navigate through form elements
- **Enter**: Submit forms and activate buttons

## 🎨 Design Features

- **Floating Navigation**: Animated tab bar with backdrop blur
- **Particle Background**: Animated particles on the home page
- **Mouse Follower**: Interactive cursor effect
- **Smooth Transitions**: Framer Motion animations throughout
- **Dark Mode**: Toggle between light and dark themes

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

Built with ❤️ by Vikas Saini
