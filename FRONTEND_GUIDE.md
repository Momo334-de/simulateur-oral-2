# Frontend Experience Scaffold - Taalim Learning Platform

## Overview

This is a complete React 19 + TypeScript learning management platform built with Vite, featuring:

- **React Router** for SPA navigation
- **Zustand** for centralized state management
- **Axios** for API communication
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Lucide React** for icons

## Architecture

### Folder Structure

```
src/
├── components/        # Shared UI components
│   ├── Navbar.tsx
│   ├── NotificationTray.tsx
│   ├── ProgressBar.tsx
│   ├── LearningCard.tsx
│   ├── QuestionEditor.tsx
│   └── LoadingSkeleton.tsx
├── pages/            # Route components
│   ├── Landing.tsx
│   ├── Auth.tsx
│   ├── Dashboard.tsx
│   ├── Modules.tsx
│   ├── LessonDetail.tsx
│   ├── Practice.tsx
│   ├── Results.tsx
│   └── Admin.tsx
├── hooks/            # Custom data hooks
│   ├── useModules.ts
│   ├── useLesson.ts
│   └── useAnalytics.ts
├── lib/              # Utilities
│   ├── apiClient.ts
│   └── mockData.ts
├── store/            # Zustand store
│   └── index.ts
├── types/            # TypeScript definitions
│   └── index.ts
├── App.tsx           # Main app with routing
└── index.tsx         # Entry point
```

## Features

### 🏠 Landing Page
- Hero section with CTA
- Features showcase
- Benefits list
- Call-to-action sections
- Fully responsive

### 🔐 Authentication
- Login/Register toggle
- Mock authentication (demo mode)
- Form validation
- Password visibility toggle
- Redirects to dashboard on success

### 📊 Learner Dashboard
- Welcome message with user stats
- Study time, completed modules, average score, current streak
- Circular proficiency indicator
- Recent activity feed
- Enrolled modules grid
- Weekly goal progress

### 📚 Modules Catalog
- Grid layout with module cards
- Search functionality
- Filter by difficulty (beginner/intermediate/advanced)
- Filter by enrollment status
- Responsive cards with cover images
- Progress indicators for enrolled modules

### 📖 Lesson Detail
- Markdown-rendered theory content
- Duration and resource count
- Resources list (videos, PDFs, links)
- Mark as completed button
- Navigate to practice/test

### ✍️ Practice/Test Page
- Question-by-question interface
- Timer tracking
- Progress bar
- Question navigator (numbered grid)
- MCQ with radio buttons
- Text area for short-answer/essay
- Submit with score calculation
- Results summary page

### 📈 Results & Analytics
- Overall statistics cards
- Score evolution chart (LineChart)
- Module progress bars (BarChart)
- Circular average score indicator
- Weak areas identification
- Recent test history table

### 👑 Admin Console
- Tabs: Modules, Questions, Users
- Module CRUD operations
- Question bank with integrated QuestionEditor
- User management table
- Statistics overview

## Components Deep Dive

### Navbar
- Sticky header
- User avatar/menu dropdown
- Notifications bell with badge
- Mobile hamburger menu
- Logout functionality

### NotificationTray
- Slide-in from right
- Animated list
- Mark as read
- Mark all as read
- Type-based icons (achievement, success, info, warning)

### ProgressBar
- Linear and circular variants
- Animated fill
- Customizable colors (ministry, nature, gray)
- Sizes: sm, md, lg
- Optional percentage display

### LearningCard
- Module cover image
- Difficulty badge
- Meta info (lessons count, duration)
- Tags
- Progress bar (if enrolled)
- CTA button (Discover or Continue)

### QuestionEditor
- Type selector (MCQ, short-answer, essay)
- Question text input
- Points assignment
- MCQ: Add/remove options, select correct answer
- Sample answer for open questions
- Explanation field
- Drag handles for option reordering

## State Management

### Zustand Store (`src/store/index.ts`)

```typescript
// State
- user: User | null
- isAuthenticated: boolean
- modules: Module[]
- enrollments: Enrollment[]
- currentLesson: Lesson | null
- activeTestAttempt: TestAttempt | null
- notifications: Notification[]
- unreadCount: number
- aiAssistant: AIAssistant
- analytics: AnalyticsData | null

// Actions
- login/register/logout
- hydrate (fetch initial data)
- fetchModules
- enrollInModule
- fetchLesson
- markLessonComplete
- startTest/submitTest
- fetchNotifications
- markNotificationRead
- fetchAnalytics
- sendAIMessage
```

### Selectors
```typescript
selectUser
selectIsAuthenticated
selectModules
selectEnrollments
selectNotifications
selectUnreadCount
selectAIAssistant
selectAnalytics
```

## API Client

Centralized axios instance with:
- Base URL configuration
- Auth token injection
- 401 auto-redirect
- Error handling
- Endpoints for all resources

## Routing

### Public Routes
- `/` - Landing page
- `/auth` - Login/Register

### Protected Routes
- `/dashboard` - User dashboard
- `/modules` - Module catalog
- `/modules/:moduleId/lessons/:lessonId` - Lesson detail
- `/practice/:moduleId/:lessonId?` - Practice/Test
- `/results` - Analytics

### Admin Routes
- `/admin` - Admin console

## Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Hamburger menu on mobile
- Grid layouts adapt (1 col → 2 cols → 3 cols)
- Touch-friendly buttons
- Readable text sizes

## Animations

### Framer Motion
- Page transitions: `initial={{ opacity: 0, y: 20 }}` → `animate={{ opacity: 1, y: 0 }}`
- Hover effects: `whileHover={{ y: -4 }}`
- Staggered delays: `transition={{ delay: index * 0.1 }}`
- Slide-in panels: NotificationTray
- Progress bar fills

## Data Visualization

### Recharts
- **LineChart**: Score history over time
- **BarChart**: Module progress comparison
- Responsive containers
- Custom tooltips
- Grid lines and axes

## Development

### Running Locally
```bash
npm install
npm run dev
```
Server: http://localhost:3000

### Building for Production
```bash
npm run build
npm run preview
```

### Type Checking
```bash
npx tsc --noEmit
```

## Mock Data

All API calls currently use mock data from `src/lib/mockData.ts`:
- Mock user profile
- 4 sample modules
- Sample lesson with markdown theory
- Notifications
- Analytics data
- Sample questions

To connect to a real backend:
1. Set `VITE_API_URL` in `.env`
2. Update `apiClient.ts` endpoints
3. Remove mock data returns from hooks

## Environment Variables

Create `.env` file:
```
VITE_API_URL=http://localhost:3000/api
GEMINI_API_KEY=your_key_here
```

## Customization

### Colors
Edit Tailwind config in `index.html`:
- `ministry-*`: Primary brand (blue)
- `nature-*`: Secondary (green)

### Typography
- Font: Inter (loaded from Google Fonts)
- Prose styles in `index.css`

### Icons
Uses lucide-react. Browse: https://lucide.dev

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Focus states
- Color contrast compliance

## Performance

- Code splitting via React Router
- Lazy loading images
- Skeleton loaders during fetch
- Debounced search inputs
- Memoized selectors

## Future Enhancements

- [ ] Real backend integration
- [ ] WebSocket for live notifications
- [ ] Dark mode toggle
- [ ] Internationalization (i18n)
- [ ] Offline support (PWA)
- [ ] Video player integration
- [ ] PDF viewer integration
- [ ] AI chatbot interface
- [ ] Gamification (badges, leaderboards)
- [ ] Social features (comments, forums)

## Acceptance Criteria ✅

- ✅ React Router navigation covers all flows
- ✅ Shared UI pieces (navbar, progress bar, cards, notifications, QuestionEditor)
- ✅ Zustand store with user, enrollment, modules, tests, notifications, AI assistant
- ✅ Axios-based apiClient with endpoints
- ✅ Each page consumes data hooks with loading states
- ✅ Skeleton loaders implemented
- ✅ Responsive down to mobile (tested with Tailwind breakpoints)
- ✅ Framer Motion transitions
- ✅ Recharts for stats visualization
- ✅ QuestionEditor supports MCQ and essay inputs
- ✅ Placeholder data from store/mock API
- ✅ Progress and notifications update reactively

## License

MIT
