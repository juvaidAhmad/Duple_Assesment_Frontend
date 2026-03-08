# Frontend Documentation

## Architecture

The frontend is built with React and follows a feature-based architecture:

```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Page components
│   ├── store/           # Redux store and slices
│   ├── services/        # API service layer
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
```

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Configure environment (optional):
```bash
# Create .env file if needed
VITE_API_URL=http://localhost:5000
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Tech Stack

- React 18 - UI library
- Redux Toolkit - State management
- React Router - Routing
- Axios - HTTP client
- React Beautiful DnD - Drag and drop
- Tailwind CSS - Styling
- Lucide React - Icons
- React Hot Toast - Notifications
- Date-fns - Date formatting
- Vite - Build tool

## Features

### Authentication
- User registration and login
- JWT token management
- Automatic token refresh
- Protected routes
- Persistent authentication

### Project Management
- Create, view, update, delete projects
- Project color customization
- Member management
- Project status tracking

### Board Management
- Multiple boards per project
- Customizable columns
- Board navigation

### Task Management
- Create, view, update, delete tasks
- Drag and drop between columns
- Task priority levels
- Due date tracking
- Task assignment
- Task filtering and search
- Activity history

### UI/UX Features
- Responsive design
- Modern, clean interface
- Loading states
- Error handling
- Toast notifications
- Modal dialogs
- Smooth animations

## State Management

Redux Toolkit slices:
- `authSlice` - Authentication state
- `projectSlice` - Projects data
- `boardSlice` - Boards data
- `taskSlice` - Tasks data

## API Integration

The `api.js` service handles:
- Request/response interceptors
- Automatic token attachment
- Token refresh on 401 errors
- Error handling

## Styling

Tailwind CSS with custom configuration:
- Custom color palette
- Utility classes
- Component classes
- Responsive breakpoints

## Component Structure

### Pages
- `Login` - User login
- `Register` - User registration
- `Dashboard` - Projects overview
- `ProjectDetail` - Project boards
- `BoardView` - Kanban board

### Components
- `Layout` - App layout with navigation
- `PrivateRoute` - Protected route wrapper
- `ProjectCard` - Project display card
- `TaskCard` - Task display card
- `CreateProjectModal` - Project creation
- `CreateTaskModal` - Task creation
- `TaskDetailModal` - Task details/edit

## Deployment

1. Build the application:
```bash
npm run build
```

2. Deploy the `dist` folder to:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Any static hosting service

3. Configure environment variables on hosting platform

4. Set up API proxy or CORS

## Performance Optimizations

- Code splitting with React.lazy
- Memoization with useMemo/useCallback
- Optimized re-renders
- Image optimization
- Bundle size optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Guidelines

1. Use functional components with hooks
2. Follow component composition patterns
3. Keep components small and focused
4. Use Redux for global state only
5. Use local state for component-specific data
6. Write semantic HTML
7. Follow accessibility best practices
8. Use TypeScript for type safety (optional)
