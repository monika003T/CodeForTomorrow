import React from 'react';
import { usePostContext } from '../context/PostContext';
import './PostCard.css';

const PostCard = ({ post }) => {
  const { deletePost } = usePostContext();

  const handleDelete = () => {
    deletePost(post.id);
  };

  return (
    <div className="post-card">
      <img
        className="post-image"
        src={`https://picsum.photos/300/200?random=${post.id}`}
        alt="Post"
      />

      <div className="post-header">
        <h3 className="post-title">{post.title}</h3>

        <button
          className="delete-btn"
          onClick={handleDelete}
          title="Delete post"
        >
          ✕
        </button>
      </div>

      <p className="post-body">{post.body}</p>

      <div className="post-footer">
        <span className="post-id">ID: {post.id}</span>
        <span className="post-user">User: {post.userId}</span>
      </div>
    </div>
  );
};

export default PostCard;