# Jupilit Admin Panel

A React-based admin panel for managing the Jupilit children's reading application.

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Material-UI (MUI)** for UI components
- **TailwindCSS** for utility styling
- **Redux Toolkit** for state management
- **React Query** for API data fetching
- **React Hook Form** with Yup validation
- **React Router v6** for routing

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication components
│   └── layout/         # Layout components
├── pages/              # Page components
│   ├── auth/
│   ├── dashboard/
│   ├── stories/
│   ├── announcements/
│   └── users/
├── hooks/              # Custom React hooks
├── services/           # API service functions
├── redux/              # Redux store and slices
├── routes/             # Routing configuration
├── types/              # TypeScript type definitions
├── config/             # Configuration files
├── theme/              # MUI theme configuration
└── utils/              # Utility functions
```

## Environment Setup

The project uses environment-specific configuration:

- `.env` - Development environment
- `.env.staging` - Staging environment
- `.env.production` - Production environment

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Key Features

- **Authentication system** with JWT tokens
- **Responsive dashboard** with statistics
- **Story management** for the reading library
- **Announcement system** for app notifications
- **User management** for admin access control
- **Professional theming** with MUI customization
- **Type-safe development** with TypeScript

## Installation

```bash
cd jupilit-admin
npm install
npm run dev
```

The admin panel will be available at `http://localhost:5173`