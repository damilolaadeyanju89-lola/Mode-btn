# Dark & Light Mode Button with Glass Morphism

A beautiful React component featuring a dark/light mode toggle button with stunning glass morphism (frosted glass) styling.

## Features

✨ **Glass Morphism Design** - Modern frosted glass effect with backdrop blur
🌓 **Dark & Light Mode** - Smooth transitions between themes
🎯 **Responsive** - Works perfectly on all device sizes
♿ **Accessible** - Proper ARIA labels and keyboard support
🎨 **Smooth Animations** - Icon rotation and hover effects
💫 **Modern Styling** - Gradient backgrounds and polished UI

## Project Structure

```
├── public/
│   └── index.html          # Main HTML file
├── App.js                  # Main React component
├── App.css                 # Styling with glass morphism
├── index.js                # React entry point
└── package.json            # Dependencies
```

## Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd "Mode btn"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The app will open in your browser at `http://localhost:3000`

## How to Build

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Glass Morphism Features

The button uses the following glass morphism properties:

- **Backdrop Filter**: `blur(10px)` - Creates the frosted glass effect
- **Background**: Semi-transparent white (`rgba(255, 255, 255, 0.25)`)
- **Border**: Subtle glass border (`rgba(255, 255, 255, 0.18)`)
- **Shadow**: Soft shadow effect with depth
- **Smooth Transitions**: 0.3s ease transitions for all property changes

## Dark Mode Styling

- **Light Mode**: Purple gradient background with light text
- **Dark Mode**: Dark gradient background with white text
- **Smart Color Adaptation**: Button colors adjust based on the active theme

## Component Props & Customization

The `App.js` component uses React hooks for state management:

```javascript
const [isDarkMode, setIsDarkMode] = useState(false);
```

You can customize:
- Button text in the `<span className="label">` element
- Colors in `App.css`
- Icon emojis (sun/moon)
- Gradient backgrounds
- Blur amount and transparency levels

## Browser Support

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ⚠️ IE 11 (Limited glass morphism support)

## Keyboard Accessibility

- Press `Tab` to focus the button
- Press `Enter` or `Space` to toggle the mode

## License

Free to use and modify for your projects!

---

**Ready to use!** Install dependencies and run `npm start` to see the component in action.
