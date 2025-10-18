# Frontend Development Setup

## Quick Start
```bash
cd client
npm install
npm start
```

## Development Guidelines

### File Structure
- `src/pages/` - Page components (HomePage, ProductsPage, etc.)
- `src/components/` - Reusable UI components
- `src/store/` - Redux state management
- `src/styles/` - Custom CSS files

### Available Scripts
- `npm start` - Development server (http://localhost:3000)
- `npm run build` - Production build
- `npm test` - Run tests

### Key Technologies
- **React 18** - Frontend framework
- **Redux Toolkit** - State management
- **Tailwind CSS** - Styling
- **React Router** - Navigation

### Branch Naming
- `feature/component-name` - New features
- `fix/issue-description` - Bug fixes
- `style/page-name` - UI/styling updates

### Before Committing
1. Test your changes: `npm start`
2. Check for errors in console
3. Ensure responsive design works
4. Follow existing code style

## Common Tasks

### Adding New Page
1. Create component in `src/pages/`
2. Add route in `src/App.js`
3. Update navigation in `src/components/layout/Header.jsx`

### Styling Changes
- Use Tailwind classes
- Custom styles in component files
- Global styles in `src/index.css`

### State Management
- Actions in `src/store/slices/`
- Use `useSelector` and `useDispatch` hooks