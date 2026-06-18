import React, { useEffect } from 'react';
import { usePostContext } from '../context/PostContext';
import PostCard from './PostCard';
import Pagination from './Pagination';
import './PostList.css';

const PostList = () => {
  const { posts, currentPage, postsPerPage, setCurrentPage } = usePostContext();

  useEffect(() => {
    setCurrentPage(1);
  }, []);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <div className="post-list-container">
      <div className="posts-grid">
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      {posts.length > 0 && <Pagination />}
    </div>
  );
};

export default PostList;
