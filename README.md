# Next.js Boilerplate with Internationalization

A modern Next.js 15 boilerplate with built-in internationalization support using next-intl, featuring TypeScript, Tailwind CSS, and optimized performance.

## ✨ Features

- **Next.js 15** - Latest version with App Router
- **TypeScript** - Full type safety
- **Internationalization** - Multi-language support with next-intl
- **Tailwind CSS** - Utility-first CSS framework
- **Static Generation** - Optimized for performance
- **ESLint** - Code linting and formatting
- **Turbopack** - Fast development builds

## 🚀 Tech Stack

- **Framework:** Next.js 15.5.2
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Internationalization:** next-intl 4.3.5
- **React:** 19.1.0

## 🗂️ Project Structure

```
core-fe/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx    # Locale-specific layout
│   │   │   └── page.tsx      # Home page with translations
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── favicon.ico
│   ├── i18n/
│   │   ├── navigation.ts     # Navigation utilities
│   │   ├── request.ts        # Request configuration
│   │   └── routing.ts        # Routing configuration
│   └── middleware.ts         # Locale middleware
├── messages/
│   ├── en.json              # English translations
│   └── de.json              # German translations
├── public/                  # Static assets
├── next.config.ts           # Next.js configuration
├── package.json
└── tsconfig.json
```

## 🌐 Internationalization Setup

This project uses next-intl for internationalization with the following configuration:

### Supported Locales
- **English (en)** - Default locale
- **German (de)**

### Translation Files
- `messages/en.json` - English translations
- `messages/de.json` - German translations

### URL Structure
- `/` - Redirects to default locale (`/en`)
- `/en` - English version
- `/de` - German version

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/locT-581/Nextjs-Boilerplate.git
cd Nextjs-Boilerplate/core-fe
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint for code linting

## 🔧 Configuration

### Adding New Languages

1. Add the new locale to `src/i18n/routing.ts`:
```typescript
export const routing = defineRouting({
  locales: ['en', 'de', 'fr'], // Add 'fr' for French
  defaultLocale: 'en'
});
```

2. Create a new translation file in `messages/fr.json`:
```json
{
  "Home": {
    "title": "Bienvenue sur la page d'accueil",
    "description": "Ceci est la page d'accueil de l'application."
  }
}
```

3. The new locale will be automatically available at `/fr`

### Using Translations in Components

```typescript
import { useTranslations } from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('Home');

  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </div>
  );
}
```

### Navigation with Locale Support

```typescript
import { Link } from '@/i18n/navigation';

export default function Navigation() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
    </nav>
  );
}
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with zero configuration

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Docker containers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -m 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 📞 Support

For questions or support, please contact the development team.

---

Built with ❤️ using Next.js and next-intl
