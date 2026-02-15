# Kodonin - Hospital Management Platform

A modern cloud-based hospital management frontend built with React, TailwindCSS, and React Router.

## Tech Stack

- **React** (JavaScript, JSX)
- **Vite** - Build tool
- **TailwindCSS v4** - Styling
- **React Router v7** - Navigation

## Getting Started

```bash
# Install dependencies (if not already done)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components
│   ├── patient/    # Patient-facing pages
│   └── admin/      # Admin pages
├── layouts/        # Layout wrappers
├── data/           # Mock data
├── utils/          # Helper functions
├── App.jsx
├── main.jsx
└── index.css
```

## Routes

| Path | Page |
|------|------|
| `/` | Landing page |
| `/login` | Login |
| `/signup` | Signup |
| `/patient` | Patient Dashboard |
| `/patient/book` | Book Appointment |
| `/patient/queue` | Queue Status |
| `/patient/profile` | Patient Profile |
| `/admin` | Admin Dashboard |
| `/admin/queue` | Queue Management |
| `/admin/beds` | Bed Management |
| `/admin/analytics` | Analytics |

## Design

- Modern SaaS dashboard style
- Blue & teal color palette
- Soft shadows and rounded cards
- Responsive layout with sidebar navigation
