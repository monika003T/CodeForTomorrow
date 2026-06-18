# Posts Application

A React application that fetches posts from JSONPlaceholder API with pagination and delete functionality.

## Features

- ✅ Fetches 100 posts from JSONPlaceholder API
- ✅ Displays 6 posts per page
- ✅ Pagination with next/previous and direct page navigation
- ✅ Delete post functionality
- ✅ 5-second loading state on startup
- ✅ State management using React Context API
- ✅ Responsive design
- ✅ Clean code structure

## Setup & Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually http://localhost:5173)

## Project Structure

```
src/
├── components/
│   ├── PostCard.jsx         # Individual post card component
│   ├── PostCard.css         # Post card styling
│   ├── PostList.jsx         # Post list container
│   ├── PostList.css         # Post list styling
│   ├── Pagination.jsx       # Pagination controls
│   └── Pagination.css       # Pagination styling
├── context/
│   └── PostContext.jsx      # Context API setup and state management
├── App.jsx                   # Main app component
├── App.css                   # App styling
├── main.jsx                  # Entry point
├── index.css                 # Global styles
└── vite.config.js           # Vite configuration
```

## How It Works

### Context API Structure
- **PostContext**: Manages global state for posts, pagination, loading, and errors
- **useReducer**: Handles state transitions for fetching, deleting, and navigation
- **Custom Hook**: `usePostContext()` for easy access to context values

### Key Features Explained

1. **Initial Load**: Shows "Loading..." for 5 seconds, then displays posts
2. **Pagination**: Shows 6 cards at a time with navigation buttons
3. **Delete**: Red ✕ button removes card and shifts the next one up
4. **Direct Navigation**: Click any page number to jump to that page
5. **Responsive**: Works on mobile, tablet, and desktop

## Build & Deploy

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Technologies Used

- React 18.2.0
- Vite 5.0.8
- Context API
- Fetch API

---

Built as an interview task for demonstrating React skills!
