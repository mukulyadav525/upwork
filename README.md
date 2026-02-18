# MRM & Company - Chartered Accountants Website

A modern, responsive website for MRM & Company, a professional chartered accountancy firm.

## Project Description

This is a professional website showcasing MRM & Company's services, expertise, and team. Built with modern web technologies for optimal performance and user experience.

## Technologies Used

This project is built with:

- **Vite** - Fast build tool and development server
- **TypeScript** - Type-safe JavaScript
- **React** - UI component library
- **React Router** - Client-side routing
- **Framer Motion** - Smooth animations
- **shadcn/ui** - High-quality UI components
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```sh
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

2. Install dependencies:
```sh
npm install
```

3. Start the development server:
```sh
npm run dev
```

The application will be available at `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── components/     # React components
├── pages/         # Page components
├── assets/        # Images and static files
├── lib/           # Utility functions
└── App.tsx        # Main application component
```

## Features

- 🏠 **Home Page** - Hero section, services overview, and expertise showcase
- 👥 **Team Page** - Meet the professional team
- ℹ️ **About Page** - Company information and mission
- 📱 **Responsive Design** - Works seamlessly on all devices
- ✨ **Smooth Animations** - Engaging user experience with Framer Motion
- 🎨 **Modern UI** - Clean and professional design

## Pages

- `/` - Home
- `/about` - About Us
- `/team` - Our Team

## Customization

### Colors

The project uses CSS custom properties defined in `src/index.css`. You can customize the color scheme by modifying these variables.

### Content

Page content can be updated in the respective component files in `src/components/` and `src/pages/`.

## Deployment

Build the project for production:

```sh
npm run build
```

The built files will be in the `dist/` directory, ready to be deployed to any static hosting service.

## License

© 2026 MRM & Company. All rights reserved.

