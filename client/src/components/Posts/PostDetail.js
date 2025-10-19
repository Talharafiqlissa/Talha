import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import PostCard from './PostCard';

const PostDetail = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`/api/posts/${postId}`);
      setPost(response.data.post);
      setError(null);
    } catch (error) {
      console.error('Error fetching post:', error);
      setError('Post not found');
    } finally {
      setLoading(false);
    }
  };

  const updatePost = (postId, updatedPost) => {
    setPost(updatedPost);
  };

  const handleDelete = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="main-content">
        <div className="container" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <h3>{error}</h3>
          <button 
            className="btn btn-primary" 
            onClick={() => navigate('/')}
            style={{ marginTop: '20px' }}
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="container" style={{ maxWidth: '614px', padding: '30px 20px' }}>
        {post && (
          <PostCard 
            post={post} 
            onUpdate={updatePost}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
};

export default PostDetail;