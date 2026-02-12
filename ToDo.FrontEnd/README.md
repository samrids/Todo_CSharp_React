# 🚀 Todo Master - Frontend

A beautiful and intuitive todo list application built with **React** + **Vite** and **TailwindCSS**.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-7.3.1-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-CDN-cyan)

## ✨ Features

- ✅ **Complete Todo Management** - Create, Read, Update, Delete operations
- 🎨 **Beautiful UI** - Modern gradient design with glassmorphism effects
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🔄 **Real-time Updates** - Instant synchronization with backend
- 📊 **Statistics Dashboard** - Track your progress with visual stats
- 🎯 **Priority Levels** - Organize tasks by High, Medium, Low priority
- 📅 **Due Dates** - Set deadlines for your tasks
- 🏷️ **Filter & Sort** - View All, Active, or Completed tasks
- 💫 **Smooth Animations** - Delightful micro-interactions

## 🛠️ Tech Stack

- **React 19.2.0** - UI Library
- **Vite 7.3.1** - Build Tool & Dev Server
- **React Router DOM 7.6.2** - Client-side routing
- **Axios 1.7.2** - HTTP Client for API calls
- **TailwindCSS (CDN)** - Utility-first CSS framework
- **Google Fonts (Inter)** - Modern typography

## 📁 Project Structure

```
ToDo.FrontEnd/
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Main layout with navigation
│   ├── pages/
│   │   ├── TodoList.jsx        # All todos page
│   │   ├── AddTodo.jsx         # Create new todo
│   │   ├── EditTodo.jsx        # Edit existing todo
│   │   ├── ViewTodo.jsx        # View todo details
│   │   ├── CompletedTodos.jsx  # Completed todos page
│   │   └── IncompleteTodos.jsx # Active todos page
│   ├── services/
│   │   └── todoService.js      # API service layer
│   ├── App.jsx                 # Main app with routes
│   ├── App.css                 # App-specific styles
│   ├── index.css               # Global styles
│   └── main.jsx               # App entry point
├── .env                        # Environment variables
├── index.html                  # HTML template
├── package.json                # Dependencies
└── vite.config.js             # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:5232/`

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   
   The `.env` file is already configured:
   ```env
   VITE_BACKEND_API_URL=http://localhost:5232/
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173/` (or the URL shown in terminal)

### Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎯 Available Pages

| Route | Description |
|-------|-------------|
| `/` | Home - All todos list |
| `/add` | Create new todo |
| `/edit/:id` | Edit existing todo |
| `/view/:id` | View todo details |
| `/completed` | View completed todos |
| `/incomplete` | View active/incomplete todos |

## 🔌 API Integration

The app connects to the backend API using the following endpoints:

- `GET /api/todos` - Get all todos
- `GET /api/todos/{id}` - Get specific todo
- `POST /api/todos` - Create new todo
- `PUT /api/todos/{id}` - Update todo
- `DELETE /api/todos/{id}` - Delete todo

All API calls are handled through the `todoService.js` service layer.

## 🎨 Design Features

### Color Palette
- **Primary Gradient**: Purple to Blue (`from-purple-900 via-indigo-900 to-blue-900`)
- **Accent Gradient**: Pink to Purple (`from-pink-500 to-purple-600`)
- **Success**: Green tones for completed tasks
- **Warning**: Yellow/Orange for active tasks
- **Error**: Red tones for high priority/delete actions

### UI Components
- **Glassmorphism Cards** - Translucent cards with backdrop blur
- **Smooth Transitions** - All interactive elements have smooth animations
- **Custom Scrollbar** - Styled scrollbar matching the theme
- **Responsive Navigation** - Clean and intuitive top navigation
- **Loading States** - Beautiful loading spinners
- **Empty States** - Helpful messages when no data is available

## 📝 Features by Page

### 📋 All Todos (Home)
- View all todos with filtering options
- Quick stats showing total, completed, and active tasks
- Toggle completion status directly from list
- Edit, view, and delete actions
- Priority indicators and due dates

### ➕ Add Todo
- Create new todos with form validation
- Set title, description, priority, and due date
- Mark as completed on creation (optional)
- User-friendly form with helpful tips

### ✏️ Edit Todo
- Update existing todo details
- Pre-filled form with current data
- Same validation as Add Todo form

### 👁️ View Todo
- Detailed view of single todo
- Large visual display of status
- All metadata (created date, updated date, etc.)
- Quick actions: Edit and Delete

### ✅ Completed Todos
- List of all completed tasks
- Motivational messages
- Quick actions to view or delete
- Option to mark as incomplete

### ⚡ Active Todos
- List of incomplete tasks
- Priority breakdown statistics
- Overdue task warnings
- Mark tasks as complete quickly

## 🔧 Configuration

### Environment Variables

Create or modify the `.env` file:

```env
# Backend API URL
VITE_BACKEND_API_URL=http://localhost:5232/
```

**Note**: Vite requires environment variables to be prefixed with `VITE_` to be exposed to the client.

## 🐛 Troubleshooting

### Backend Connection Issues

If you see "Failed to load todos" error:
1. Make sure the backend is running on `http://localhost:5232/`
2. Check CORS settings on the backend
3. Verify the API URL in `.env` file

### Port Already in Use

If port 5173 is already in use, Vite will automatically use the next available port. Check the terminal for the actual URL.

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [TailwindCSS](https://tailwindcss.com/)
- [Axios](https://axios-http.com/)

## 👨‍💻 Development

### Code Style
- Components use functional components with hooks
- Service layer separates API logic from UI
- Consistent naming conventions
- Responsive design patterns

### Best Practices
- Error handling on all API calls
- Loading states for better UX
- Form validation
- Accessible HTML structure
- SEO-friendly meta tags

## 🎉 Happy Coding!

Built with ❤️ using React + Vite + TailwindCSS
