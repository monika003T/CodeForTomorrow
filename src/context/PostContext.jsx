import React, { createContext, useReducer, useEffect } from 'react';

export const PostContext = createContext();

const initialState = {
  posts: [],
  currentPage: 1,
  postsPerPage: 6,
  loading: true,
  error: null,
};

const postReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_POSTS_START':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'FETCH_POSTS_SUCCESS':
      return {
        ...state,
        posts: action.payload,
        loading: false,
      };
    case 'FETCH_POSTS_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case 'DELETE_POST':
      return {
        ...state,
        posts: state.posts.filter((post) => post.id !== action.payload),
      };
    case 'SET_CURRENT_PAGE':
      return {
        ...state,
        currentPage: action.payload,
      };
    case 'STOP_LOADING':
      return {
        ...state,
        loading: false,
      };
    default:
      return state;
  }
};

export const PostProvider = ({ children }) => {
  const [state, dispatch] = useReducer(postReducer, initialState);

  useEffect(() => {
    const fetchPosts = async () => {
      dispatch({ type: 'FETCH_POSTS_START' });
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        
        // Keep loading for 5 seconds as per requirement
        setTimeout(() => {
          dispatch({ type: 'FETCH_POSTS_SUCCESS', payload: data });
        }, 5000);
      } catch (error) {
        dispatch({ type: 'FETCH_POSTS_ERROR', payload: error.message });
      }
    };

    fetchPosts();
  }, []);

  const deletePost = (postId) => {
    dispatch({ type: 'DELETE_POST', payload: postId });
  };

  const setCurrentPage = (pageNumber) => {
    dispatch({ type: 'SET_CURRENT_PAGE', payload: pageNumber });
  };

  const totalPages = Math.ceil(state.posts.length / state.postsPerPage);

  const value = {
    ...state,
    deletePost,
    setCurrentPage,
    totalPages,
  };

  return <PostContext.Provider value={value}>{children}</PostContext.Provider>;
};

export const usePostContext = () => {
  const context = React.useContext(PostContext);
  if (!context) {
    throw new Error('usePostContext must be used within PostProvider');
  }
  return context;
};
