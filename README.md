# Hirall Authentication Pages

Beautiful login and signup pages for Hirall, inspired by Adobe Express design.

## Features

- 🎨 Modern, clean design inspired by Adobe Express
- 📱 Fully responsive layout
- ♿ Accessible with proper ARIA labels and keyboard navigation
- 🔒 Form validation and error handling
- 🚀 Smooth animations and transitions
- 🎯 Hirall brand integration with custom logo
- 🔄 Seamless toggle between login and signup
- 🌐 Google OAuth integration (UI ready)

## Design Highlights

- **Clean Typography**: Uses Poppins font family for consistency with Hirall branding
- **Brand Colors**: Features Hirall's signature Cadbury purple (#330072)
- **Glass Morphism**: Modern backdrop blur effects
- **Micro-interactions**: Subtle hover effects and loading states
- **Form UX**: Intuitive form layout with proper validation feedback

## Quick Start

### Option 1: Direct HTML (Recommended for demo)
```bash
# Open index.html directly in your browser
open index.html
```

### Option 2: Local Server
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open http://localhost:3000 in your browser.

## File Structure

```
├── Auth.tsx          # React TypeScript components
├── Auth.css          # Comprehensive styling
├── index.html        # Standalone demo page
├── package.json      # Project configuration
└── README.md         # This file
```

## Components

### Auth.tsx
Contains three main components:
- `HirallLogo`: SVG logo component
- `LoginForm`: Login form with email/password
- `SignupForm`: Registration form with validation
- `Auth`: Main component that toggles between forms

### Auth.css
Comprehensive styling including:
- Responsive design (mobile-first)
- Accessibility features
- Modern visual effects
- Brand-consistent theming

## Customization

### Colors
The main brand color is defined as `#330072` (Cadbury purple). You can customize other colors by modifying the CSS variables or direct color values in `Auth.css`.

### Logo
The logo is embedded as an SVG component and can be easily modified in the `HirallLogo` component.

### Form Fields
Add or remove form fields by modifying the respective form components in `Auth.tsx`.

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Semantic HTML structure
- ARIA labels and descriptions
- Keyboard navigation support
- High contrast mode support
- Screen reader friendly
- Focus management

## Integration

To integrate into an existing React application:

1. Copy `Auth.tsx` and `Auth.css` to your project
2. Import the Auth component: `import Auth from './Auth'`
3. Add routing as needed
4. Connect form submissions to your authentication API

## Demo Features

- Form validation with real-time feedback
- Loading states during submission
- Password confirmation matching
- Terms and conditions checkbox
- Google OAuth button (UI only)
- Responsive design testing

---

Created with ❤️ for Hirall