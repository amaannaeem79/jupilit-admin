# Jupilit Admin Panel

A modern React-based admin panel for managing the Jupilit children's reading application, built on top of the Material Kit React framework.

## 🚀 Features

### Content Management
- **Stories Management**: Upload, edit, and manage 10,000+ children's stories
- **Announcements**: Create and push notifications to app users
- **User Management**: View and manage app users, subscriptions, and activity

### Dashboard Features
- Responsive Material-UI design
- Dark/Light theme support
- Advanced data tables with sorting, filtering, and pagination
- Real-time analytics and statistics
- Form validation and error handling

## 📋 Prerequisites

- Node.js >= 20.0.0
- npm or yarn
- Git

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd jupilit-admin
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

Note: Use `--legacy-peer-deps` flag due to React 19 peer dependency requirements.

## 🏃 Running the Application

### Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:3039`

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run start
```

## 📁 Project Structure

```
jupilit-admin/
├── public/                # Static assets
│   ├── favicon.ico
│   └── assets/
├── src/
│   ├── _mock/            # Mock data for development
│   ├── components/        # Reusable components
│   │   ├── chart/
│   │   ├── iconify/
│   │   ├── label/
│   │   ├── logo/
│   │   └── scrollbar/
│   ├── config/           # Application configuration
│   ├── hooks/            # Custom React hooks
│   ├── layouts/          # Layout components
│   │   ├── auth/
│   │   ├── dashboard/
│   │   └── core/
│   ├── pages/            # Page components
│   │   ├── announcements/
│   │   ├── stories/
│   │   ├── users/
│   │   ├── dashboard.tsx
│   │   └── sign-in.tsx
│   ├── redux/            # Redux store & slices
│   ├── routes/           # Routing configuration
│   ├── sections/         # Page-specific components
│   ├── services/         # API services
│   ├── theme/            # MUI theme configuration
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   ├── app.tsx
│   ├── main.tsx
│   └── global.css
├── .env                  # Environment variables
├── .env.production       # Production environment variables
├── .env.staging          # Staging environment variables
├── eslint.config.mjs     # ESLint configuration
├── prettier.config.mjs   # Prettier configuration
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── package.json
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_NAME=Jupilit Admin
```

### API Configuration

Update `src/config/app.config.ts` with your API endpoints:

```typescript
export const appConfig = {
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
    timeout: 30000,
  },
};
```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Preview production build |
| `npm run lint` | Check for linting errors |
| `npm run lint:fix` | Fix linting errors automatically |
| `npm run fm:check` | Check code formatting |
| `npm run fm:fix` | Fix code formatting |
| `npm run fix:all` | Fix all linting and formatting issues |

## 🧩 Tech Stack

### Core
- **React 19.1.0** - UI library
- **TypeScript 5.8.2** - Type safety
- **Vite 6.2.5** - Build tool and dev server

### UI & Styling
- **Material-UI 7.0.1** - Component library
- **@iconify/react** - Icon system
- **@fontsource** - Web fonts

### State Management
- **Redux Toolkit 2.5.0** - Global state management
- **React Query 5.62.8** - Server state management

### Forms & Validation
- **React Hook Form 7.54.2** - Form handling
- **Yup 1.6.1** - Schema validation

### Data Visualization
- **ApexCharts 4.5.0** - Charts and graphs
- **React ApexCharts 1.7.0** - React wrapper

### Utilities
- **Axios 1.7.9** - HTTP client
- **Day.js 1.11.13** - Date manipulation
- **es-toolkit 1.34.1** - Utility functions

## 🎨 Theme Customization

The theme is configured in `src/theme/`:
- `theme-config.ts` - Base theme configuration
- `create-theme.ts` - Theme creation logic
- `core/palette.ts` - Color palette
- `core/typography.ts` - Typography settings
- `core/components.tsx` - Component overrides

## 🔐 Authentication

Authentication is managed through:
- **Redux Store**: `src/redux/slices/auth-slice.ts`
- **Auth Service**: `src/services/auth.service.ts`
- **Auth Hook**: `src/hooks/use-auth.ts`

### Login Flow
1. User enters credentials in sign-in page
2. Credentials sent to API via `authService.login()`
3. Token stored in localStorage and Redux store
4. User redirected to dashboard

## 📊 Pages

### Dashboard (`/`)
- Overview statistics
- Recent activity
- Quick actions

### Stories Management (`/stories`)
- List all stories
- Add/Edit stories
- Upload illustrations
- Manage categories
- Publish/unpublish

### Announcements (`/announcements`)
- Create announcements
- Push notifications
- Target specific users
- Schedule releases

### Users Management (`/users`)
- View all users
- User details
- Subscription status
- Activity logs

## 🐛 Troubleshooting

### Installation Issues

**Error: Peer dependency conflicts**
```bash
# Use legacy peer deps flag
npm install --legacy-peer-deps
```

### Module Resolution

All imports should use the `src/` prefix:
```typescript
// ✅ Correct
import { Component } from 'src/components/component';

// ❌ Incorrect
import { Component } from '@components/component';
```

### TypeScript Errors

Some TypeScript warnings related to MUI theme types are expected and don't affect functionality.

### Port Already in Use

If port 3039 is in use, update `vite.config.ts`:
```typescript
const PORT = 3040; // Change to available port
```

## 📝 Code Style

This project uses:
- **ESLint** for code linting
- **Prettier** for code formatting
- **Perfectionist** for import sorting

Run `npm run fix:all` before committing to ensure code quality.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built on [Material Kit React](https://github.com/minimal-ui-kit/material-kit-react) by Minimal UI
- UI Components from [Material-UI](https://mui.com/)
- Icons from [Iconify](https://iconify.design/)

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Contact: support@jupilit.com

---

**Version:** 1.0.0  
**Last Updated:** October 2, 2025  
**Status:** ✅ Ready for Development

For detailed implementation notes, see [IMPLEMENTATION.md](./IMPLEMENTATION.md)
