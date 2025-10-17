<<<<<<< HEAD
# CavrixCore — Web App + Admin Panel

A fully animated, luxury-minimal web application for CavrixCore featuring an interactive neural particle effects, comprehensive admin panel, and modern design system.

## 🌟 Features

### Main Website
- **Hero Section**: Full-screen hero with neural particle animation background
- **Smooth Navigation**: Responsive navigation with theme toggle
- **About Section**: Company information with animated reveals
- **FHD.AI Platform**: Interactive sections explaining AI capabilities
- **Team Profiles**: Animated team member cards
- **Contact Form**: Functional contact form with email integration
- **Social Links**: Integrated social media links
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### Admin Panel
- **Secure Authentication**: JWT-based login system with bcrypt hashing
- **Dashboard**: Analytics with charts and statistics
- **Contact Manager**: View, reply, delete, and mark messages as read/unread
- **Real-time Analytics**: Page views and form submissions tracking
- **Modern UI**: Consistent design with the main website

### Technical Features
- **Neural Particle Animation**: Interactive canvas-based particle system
- **Framer Motion**: Smooth animations and page transitions
- **Dark/Light Theme**: Theme switching with next-themes
- **TypeScript**: Full type safety
- **Prisma ORM**: Database management with SQLite
- **Email Integration**: Nodemailer for contact form submissions

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with shadcn/ui components
- **Database**: Prisma ORM with SQLite
- **Authentication**: JWT with bcryptjs
- **Animations**: Framer Motion
- **Email**: Nodemailer
- **Charts**: Recharts
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cavrixcore
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   DATABASE_URL=file:./db/custom.db
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   JWT_SECRET=your-super-secret-jwt-key
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-nextauth-secret
   ```

4. **Set up the database**
   ```bash
   npm run db:push
   npm run db:generate
   ```

5. **Create admin user**
   ```bash
   npx tsx scripts/seed-admin.ts
   ```
   
   Default admin credentials:
   - Email: `admin@cavrixcore.com`
   - Password: `admin123`

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to `http://localhost:3000`

## 🌐 Access Points

### Main Website
- **Home**: `http://localhost:3000`
- **About**: `http://localhost:3000#about`
- **FHD.AI**: `http://localhost:3000#fhd-ai`
- **Team**: `http://localhost:3000#team`
- **Contact**: `http://localhost:3000#contact`
- **Socials**: `http://localhost:3000#socials`

### Admin Panel
- **Login**: `http://localhost:3000/admin/login`
- **Dashboard**: `http://localhost:3000/admin/dashboard`
- **Messages**: `http://localhost:3000/admin/messages`

## 📧 Email Configuration

To enable email functionality for the contact form:

1. **Gmail Setup** (Recommended):
   - Enable 2-factor authentication on your Gmail account
   - Generate an App Password: Google Account → Security → App Passwords
   - Use the App Password in `EMAIL_PASS`

2. **Alternative SMTP**:
   ```env
   EMAIL_HOST=smtp.your-provider.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@provider.com
   EMAIL_PASS=your-password
   ```

## 🎨 Customization

### Colors & Theme
The theme uses CSS custom properties defined in `src/app/globals.css`. Modify the color scheme by updating the CSS variables in the `:root` and `.dark` selectors.

### Animations
- Neural particle settings can be adjusted in `src/components/neural-particles.tsx`
- Framer Motion animations are configured in individual components
- CSS animations are defined in `src/app/globals.css`

### Content
Update the following files to customize content:
- Company info: `src/app/page.tsx` (About section)
- Team members: `src/app/page.tsx` (Team section)
- Contact email: Update in API routes and environment variables

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push database schema
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Run database migrations
npm run db:reset     # Reset database
```

### Project Structure
```
src/
├── app/                  # Next.js app directory
│   ├── admin/           # Admin panel pages
│   ├── api/             # API routes
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── navigation.tsx  # Navigation component
│   ├── footer.tsx      # Footer component
│   ├── neural-particles.tsx # Particle animation
│   └── contact-form.tsx # Contact form
├── lib/                # Utility functions
│   ├── db.ts          # Database connection
│   └── analytics.ts   # Analytics tracking
└── hooks/             # Custom React hooks
```

## 🚀 Deployment

### Environment Variables for Production
```env
NODE_ENV=production
DATABASE_URL=your-production-database-url
EMAIL_USER=your-production-email
EMAIL_PASS=your-production-email-password
JWT_SECRET=your-production-jwt-secret
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-production-nextauth-secret
```

### Vercel Deployment (Recommended)
1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
```bash
npm run build
npm run start
```

## 🔐 Security

- JWT tokens are HTTP-only and secure in production
- Passwords are hashed with bcryptjs
- Admin routes are protected with middleware
- CSRF protection implemented
- Input validation on all forms

## 📊 Analytics

The built-in analytics system tracks:
- Page views per page
- Contact form submissions
- Message read/unread status
- Daily message trends

Data is stored locally in the SQLite database.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is proprietary to CavrixCore. © 2025 CavrixCore | Design by MrDraynoX

## 🆘 Support

For support and questions:
- Email: CarvixCore@gmail.com
- Discord: https://discord.gg/PCrKftkBS5
- Website: https://cavrixcore.com

---

**Built with ❤️ by CavrixCore Team**
---
## Stability Edition Patch (added by assistant)
This repository has been patched to create a "100x Stability Edition" without modifying existing content or theme data.
Changes applied (non-destructive):
- server.ts: use process.env.PORT and HOST (fallbacks added)
- Added dotenv/dotenv-safe + pino logger for safer runtime env handling and logging
- Replaced design credit "mrdryanox" => "cavrixcore" as requested
- Added .env.example, Dockerfile, and pm2 ecosystem.config.js
- Created a backup of the original uploaded tar at `/mnt/data/cavrixcorefaaiz_original_backup.tar`
Please review and commit changes as needed.


---
### Stability Edition v2 - Additional Hardening
Applied changes:
- Added helmet, express-rate-limit for basic security and throttling.
- Sentry initialization placeholder added (set SENTRY_DSN in .env).
- Redis client skeleton added at `src/stability/redisClient.ts` for caching/queues.
- Health endpoint `/health` added and graceful shutdown logic.
- Package.json dependencies updated with recommended production libs.

**Test locally:**
1. Copy `.env.example` to `.env` and set values (REDIS_URL optional).
2. npm install
3. npm run build
4. npm run start:prod

=======
# CAVRIXCORE
FOR BACKEND 
>>>>>>> 6c1ce5daf44c7ff22adf2df56010bdbab041fea3
