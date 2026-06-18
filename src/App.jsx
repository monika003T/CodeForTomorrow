import React from 'react';
import { PostProvider, usePostContext } from './context/PostContext';
import PostList from './components/PostList';
import './App.css';

const AppContent = () => {
  const { loading, posts } = usePostContext();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading posts...</p>
      </div>
    );
  }

  return (
    <div className="app-content">
      <h1>Posts Application</h1>

      <p className="total-posts">
        Total Posts: {posts.length}
      </p>

      <PostList />
    </div>
  );
}; // <-- Missing this

function App() {
  return (
    <PostProvider>
      <AppContent />
    </PostProvider>
  );
}

export default App;