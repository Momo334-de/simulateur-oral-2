# Quick Start Guide - Taalim Learning Platform

## 🚀 Get Started in 3 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Server will start at: **http://localhost:3000**

### 3. Login to Demo
1. Visit http://localhost:3000
2. Click **"Commencer gratuitement"** or **"Connexion"**
3. Enter **any email** and **any password** (minimum 6 characters)
4. Click **"Se connecter"** or **"Créer un compte"**
5. You'll be redirected to the dashboard

**Example credentials:**
- Email: `demo@example.com`
- Password: `password123`

## 📱 Try These Features

### Dashboard
- View your stats (study time, completed modules, average score, streak)
- Check your proficiency level (circular progress)
- See recent activity
- Continue enrolled modules

### Modules Catalog
- Browse available modules
- Use search bar to find specific topics
- Filter by difficulty (Débutant/Intermédiaire/Avancé)
- Filter by enrollment status
- Click any module to view details

### Take a Lesson
1. Click on a module card
2. Select a lesson
3. Read the theory content
4. Check out resources (videos, PDFs, links)
5. Click **"Marquer comme complété"**

### Take a Practice Test
1. From a lesson detail page, click **"Commencer les exercices"**
2. Answer questions (MCQ or text-based)
3. Use the question navigator to jump between questions
4. Click **"Suivant"** to move forward
5. Click **"Soumettre le test"** when done
6. View your results and score

### View Analytics
1. Click **"Résultats"** in the navigation
2. See your overall statistics
3. View score evolution chart (line graph)
4. Check module progress (bar chart)
5. Identify weak areas

### Admin Console (If logged in as admin)
1. Click **"Administration"** in the navigation
2. Switch between tabs:
   - **Modules:** View and manage all modules
   - **Questions:** Create/edit questions with the QuestionEditor
   - **Users:** View and manage users
3. Click **"Nouvelle question"** to open the editor
4. Choose question type (QCM, Réponse courte, Dissertation)
5. Fill in the details and click **"Créer"**

## 🎨 Customize

### Change Colors
Edit the Tailwind config in `index.html`:
```javascript
colors: {
  ministry: {
    500: '#3b82f6',  // Change to your primary color
    700: '#1d4ed8',
  },
  nature: {
    500: '#22c55e',  // Change to your secondary color
    700: '#15803d',
  }
}
```

### Add Your Logo
Replace the BookOpen icon in `src/components/Navbar.tsx`:
```tsx
<img src="/your-logo.png" alt="Logo" className="w-8 h-8" />
```

### Mock Data
Edit `src/lib/mockData.ts` to customize:
- User profile
- Module listings
- Lesson content
- Notifications
- Analytics data

## 🔧 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder. Deploy to any static host:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Firebase Hosting

## 📖 More Information

- **Full Documentation:** See [FRONTEND_GUIDE.md](./FRONTEND_GUIDE.md)
- **Code Examples:** See [EXAMPLES.md](./EXAMPLES.md)
- **Implementation Details:** See [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- --port 3001
```

### Build errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors
```bash
# Check for type errors
npx tsc --noEmit
```

## 🎯 Key Features Checklist

- ✅ Landing page with marketing content
- ✅ Authentication (mock demo mode)
- ✅ Dashboard with stats and activity
- ✅ Module catalog with search and filters
- ✅ Lesson detail with markdown theory
- ✅ Practice tests with scoring
- ✅ Analytics with charts
- ✅ Admin console with QuestionEditor
- ✅ Notifications system
- ✅ Progress tracking
- ✅ Fully responsive (mobile/tablet/desktop)
- ✅ Animated transitions
- ✅ Loading skeletons

## 🤝 Need Help?

Check the documentation files:
1. `FRONTEND_GUIDE.md` - Architecture and components
2. `EXAMPLES.md` - Code snippets and patterns
3. `IMPLEMENTATION_SUMMARY.md` - What was built

## 🎉 You're Ready!

Start exploring the application. All pages are accessible through the navigation bar.

Happy coding! 🚀
