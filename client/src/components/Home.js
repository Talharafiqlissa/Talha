import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PostCard from './Posts/PostCard';
import UserSuggestions from './UserSuggestions';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async (pageNum = 1) => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/posts/feed?page=${pageNum}&limit=10`);
      
      if (pageNum === 1) {
        setPosts(response.data.posts);
      } else {
        setPosts(prev => [...prev, ...response.data.posts]);
      }
      
      setHasMore(response.data.hasMore);
      setPage(pageNum);
      setError(null);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      fetchPosts(page + 1);
    }
  };

  const updatePost = (postId, updatedPost) => {
    setPosts(prev => prev.map(post => 
      post._id === postId ? updatedPost : post
    ));
  };

  const removePost = (postId) => {
    setPosts(prev => prev.filter(post => post._id !== postId));
  };

  if (loading && posts.length === 0) {
    return (
      <div className="main-content">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error && posts.length === 0) {
    return (
      <div className="main-content">
        <div className="container" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <h3>{error}</h3>
          <button 
            className="btn btn-primary" 
            onClick={() => fetchPosts(1)}
            style={{ marginTop: '20px' }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="home-container">
        <div className="feed-container">
          {posts.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '40px 20px',
              background: 'white',
              border: '1px solid #dbdbdb',
              borderRadius: '3px'
            }}>
              <h3 style={{ color: '#8e8e8e', marginBottom: '16px' }}>
                Welcome to Instagram!
              </h3>
              <p style={{ color: '#8e8e8e', marginBottom: '20px' }}>
                When you follow people, you'll see the photos and videos they post here.
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => window.location.href = '/explore'}
              >
                Find People to Follow
              </button>
            </div>
          ) : (
            <>
              {posts.map(post => (
                <PostCard 
                  key={post._id} 
                  post={post} 
                  onUpdate={updatePost}
                  onDelete={removePost}
                />
              ))}
              
              {hasMore && (
                <div style={{ textAlign: 'center', padding: '20px' }}>
                  <button 
                    className="btn btn-secondary" 
                    onClick={loadMore}
                    disabled={loading}
                  >
                    {loading ? <div className="spinner"></div> : 'Load More'}
                  </button>
                </div>
              )}
              
              {!hasMore && posts.length > 0 && (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '20px',
                  color: '#8e8e8e',
                  fontSize: '14px'
                }}>
                  You're all caught up!
                </div>
              )}
            </>
          )}
        </div>
        
        <div className="sidebar">
          <UserSuggestions />
        </div>
      </div>
    </div>
  );
};

export default Home;