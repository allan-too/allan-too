# Hirall Authentication Page

A modern, responsive login and signup page built with React, TypeScript, and CSS, inspired by Adobe Express's design aesthetic.

## Features

- ✨ **Modern Design**: Clean, professional interface with glassmorphism effects
- 🔄 **Toggle Between Modes**: Seamlessly switch between Sign In and Sign Up forms
- 📱 **Responsive Layout**: Optimized for all device sizes
- 🎨 **Hirall Branding**: Features the official Hirall logo and color scheme
- 🔐 **Form Validation**: Basic client-side validation for form inputs
- 🌐 **Google OAuth**: Google sign-in button (ready for integration)
- 🎭 **Smooth Animations**: Subtle hover effects and floating background elements

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **CSS3** with modern features (backdrop-filter, CSS Grid, Flexbox)
- **Poppins** font family for typography

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

### Building for Production

Build the project for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── AuthForm.tsx      # Main authentication form component
│   └── HirallLogo.tsx    # Hirall logo SVG component
├── App.tsx               # Main application component
├── App.css               # Main application styles
├── index.css             # Global styles and CSS reset
└── main.tsx              # Application entry point

public/
└── hirall-logo.svg       # Hirall logo SVG file
```

## Customization

### Colors
The primary brand colors used are:
- **Primary Purple**: `#330072` (Cadbury purple)
- **Secondary Purple**: `#4c1d95`
- **Text Colors**: `#1f2937` (dark), `#6b7280` (medium), `#9ca3af` (light)

### Styling
- Modify `src/App.css` for component-specific styles
- Update `src/index.css` for global styles
- The design uses CSS custom properties and modern CSS features

## Form Fields

### Sign In Mode
- Email address
- Password
- Forgot password link
- Google OAuth button

### Sign Up Mode
- First name
- Last name
- Email address
- Password
- Confirm password
- Google OAuth button

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for Hirall and follows the brand guidelines and design principles.

## Support

For any questions or issues, please refer to the project documentation or contact the development team.
