# Code Examples - Taalim Learning Platform

## Using the Zustand Store

### Accessing State
```tsx
import { useAppStore, selectUser, selectModules } from './store';

function MyComponent() {
  // Direct access
  const user = useAppStore((state) => state.user);
  
  // Using selectors
  const user2 = useAppStore(selectUser);
  const modules = useAppStore(selectModules);
  
  // Multiple values
  const { isAuthenticated, notifications } = useAppStore((state) => ({
    isAuthenticated: state.isAuthenticated,
    notifications: state.notifications,
  }));
}
```

### Calling Actions
```tsx
function LoginButton() {
  const login = useAppStore((state) => state.login);
  
  const handleLogin = async () => {
    try {
      await login('user@example.com', 'password');
      // Redirects automatically on success
    } catch (error) {
      console.error('Login failed:', error);
    }
  };
  
  return <button onClick={handleLogin}>Login</button>;
}
```

## Using Data Hooks

### Loading Modules
```tsx
import { useModules } from '../hooks/useModules';
import { LearningCardGrid } from '../components/LearningCard';

function ModulesPage() {
  const { modules, isLoading, error, refetch } = useModules();
  
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  if (error) {
    return <div>Error: {error.message}</div>;
  }
  
  return <LearningCardGrid modules={modules} />;
}
```

### Loading a Single Lesson
```tsx
import { useLesson } from '../hooks/useLesson';

function LessonPage() {
  const { moduleId, lessonId } = useParams();
  const { lesson, isLoading, error } = useLesson(moduleId!, lessonId!);
  
  if (!lesson) return <div>Lesson not found</div>;
  
  return (
    <div>
      <h1>{lesson.title}</h1>
      <p>{lesson.description}</p>
    </div>
  );
}
```

## Using the QuestionEditor

### Basic Usage
```tsx
import { QuestionEditor } from '../components/QuestionEditor';
import type { Question } from '../types';

function QuestionCreator() {
  const [showEditor, setShowEditor] = useState(false);
  
  const handleSave = (question: Omit<Question, 'id'>) => {
    // Generate ID and save
    const newQuestion = {
      ...question,
      id: `q-${Date.now()}`,
    };
    console.log('New question:', newQuestion);
    setShowEditor(false);
  };
  
  return (
    <>
      <button onClick={() => setShowEditor(true)}>
        Create Question
      </button>
      
      {showEditor && (
        <QuestionEditor
          onSave={handleSave}
          onCancel={() => setShowEditor(false)}
        />
      )}
    </>
  );
}
```

### Editing an Existing Question
```tsx
const existingQuestion: Question = {
  id: 'q1',
  type: 'mcq',
  question: 'What is the powerhouse of the cell?',
  points: 2,
  options: [
    { id: 'a', text: 'Nucleus' },
    { id: 'b', text: 'Mitochondria' },
    { id: 'c', text: 'Ribosome' },
  ],
  correctAnswer: 'b',
  explanation: 'Mitochondria produce ATP.',
};

<QuestionEditor
  question={existingQuestion}
  onSave={(updated) => {
    // Update in backend
    apiClient.updateQuestion(existingQuestion.id, updated);
  }}
  onCancel={() => setEditMode(false)}
/>
```

## Creating Custom Components

### Using ProgressBar
```tsx
import { ProgressBar, CircularProgress } from '../components/ProgressBar';

function ProfilePage() {
  return (
    <>
      {/* Linear progress */}
      <ProgressBar
        value={75}
        label="Course completion"
        showPercentage={true}
        color="ministry"
        size="md"
      />
      
      {/* Circular progress */}
      <CircularProgress
        value={85}
        size={150}
        strokeWidth={10}
        color="#3b82f6"
        label="Proficiency"
      />
    </>
  );
}
```

### Using LearningCard
```tsx
import { LearningCard } from '../components/LearningCard';
import type { Module } from '../types';

function FeaturedModule() {
  const module: Module = {
    id: 'm1',
    title: 'Introduction to Biology',
    description: 'Learn the basics of biology',
    coverImage: 'https://example.com/image.jpg',
    difficulty: 'beginner',
    estimatedDuration: 240,
    lessonsCount: 10,
    completionRate: 0,
    enrolled: false,
    tags: ['Biology', 'Science'],
  };
  
  return (
    <LearningCard
      module={module}
      onClick={() => navigate(`/modules/${module.id}`)}
    />
  );
}
```

## API Client Usage

### Making API Calls
```tsx
import { apiClient } from '../lib/apiClient';

// Auth
const { user, token } = await apiClient.login('email@example.com', 'password');
localStorage.setItem('authToken', token);

// Modules
const modules = await apiClient.getModules();
const module = await apiClient.getModule('m1');
const enrollment = await apiClient.enrollModule('m1');

// Lessons
const lesson = await apiClient.getLesson('m1', 'l1');
await apiClient.markLessonComplete('m1', 'l1');

// Tests
const attempt = await apiClient.startTest('m1', 'l1');
const result = await apiClient.submitTest(attempt.id, { q1: 'a', q2: 'b' });

// Notifications
const notifications = await apiClient.getNotifications();
await apiClient.markNotificationRead('n1');
await apiClient.markAllNotificationsRead();

// Admin
const newModule = await apiClient.createModule({
  title: 'New Module',
  description: 'Description',
  difficulty: 'beginner',
  estimatedDuration: 300,
  lessonsCount: 8,
  tags: ['Biology'],
});
```

## Animation Examples

### Page Transitions
```tsx
import { motion } from 'framer-motion';

function AnimatedPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h1>Page Content</h1>
    </motion.div>
  );
}
```

### Hover Effects
```tsx
import { motion } from 'framer-motion';

function Card() {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white p-6 rounded-xl shadow"
    >
      <h3>Card Title</h3>
    </motion.div>
  );
}
```

### Staggered List
```tsx
import { motion } from 'framer-motion';

function List({ items }) {
  return (
    <div>
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          {item.title}
        </motion.div>
      ))}
    </div>
  );
}
```

## Protected Routes

### Creating a Protected Route
```tsx
import { Navigate } from 'react-router-dom';
import { useAppStore } from './store';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);
  
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }
  
  return <>{children}</>;
}

// Usage in App.tsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

## Form Handling

### Search with Debounce
```tsx
import { useState, useEffect } from 'react';

function SearchBar() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [query]);
  
  useEffect(() => {
    if (debouncedQuery) {
      // Perform search
      console.log('Searching for:', debouncedQuery);
    }
  }, [debouncedQuery]);
  
  return (
    <input
      type="search"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

## Recharts Examples

### Line Chart
```tsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function ScoreChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis domain={[0, 100]} />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="score"
          stroke="#3b82f6"
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
```

### Bar Chart
```tsx
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function ProgressChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="module" />
        <YAxis domain={[0, 100]} />
        <Tooltip />
        <Bar dataKey="progress" fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
```

## Notification System

### Triggering Notifications
```tsx
import { useAppStore } from './store';

function SomeAction() {
  const fetchNotifications = useAppStore((state) => state.fetchNotifications);
  
  const handleAction = async () => {
    // Perform action
    await apiClient.someAction();
    
    // Refresh notifications
    await fetchNotifications();
    
    // Or manually add a notification
    useAppStore.setState((state) => ({
      notifications: [
        ...state.notifications,
        {
          id: Date.now().toString(),
          type: 'success',
          title: 'Success!',
          message: 'Action completed',
          timestamp: new Date().toISOString(),
          read: false,
        },
      ],
      unreadCount: state.unreadCount + 1,
    }));
  };
  
  return <button onClick={handleAction}>Do Something</button>;
}
```

## TypeScript Tips

### Type-safe Props
```tsx
import type { Module } from '../types';

interface ModuleCardProps {
  module: Module;
  onEnroll?: (moduleId: string) => void;
  className?: string;
}

const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  onEnroll,
  className = '',
}) => {
  return (
    <div className={className}>
      <h3>{module.title}</h3>
      {onEnroll && (
        <button onClick={() => onEnroll(module.id)}>
          Enroll
        </button>
      )}
    </div>
  );
};
```

### Generic Hook
```tsx
function useAsync<T>(asyncFn: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  useEffect(() => {
    asyncFn()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);
  
  return { data, loading, error };
}

// Usage
const { data: modules, loading, error } = useAsync(() => apiClient.getModules());
```

## Testing Examples

### Component Test (Example)
```tsx
// Note: Testing setup not included in scaffold, but here's an example
import { render, screen } from '@testing-library/react';
import { LearningCard } from './LearningCard';

test('renders module title', () => {
  const module = {
    id: 'm1',
    title: 'Test Module',
    // ... other required fields
  };
  
  render(<LearningCard module={module} />);
  expect(screen.getByText('Test Module')).toBeInTheDocument();
});
```
