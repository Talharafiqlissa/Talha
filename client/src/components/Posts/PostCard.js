import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  AiOutlineHeart, 
  AiFillHeart, 
  AiOutlineComment, 
  AiOutlineShareAlt,
  AiOutlineBookmark,
  AiFillBookmark
} from 'react-icons/ai';
import axios from 'axios';
import moment from 'moment';

const PostCard = ({ post, onUpdate, onDelete }) => {
  const { user } = useAuth();
  const [newComment, setNewComment] = useState('');
  const [showAllComments, setShowAllComments] = useState(false);
  const [loading, setLoading] = useState(false);

  const isLiked = post.likes?.some(like => like.user === user?.id);
  const likesCount = post.likes?.length || 0;
  const commentsToShow = showAllComments ? post.comments : post.comments?.slice(0, 2) || [];

  const defaultAvatar = `https://ui-avatars.com/api/?name=${post.user?.fullName}&background=random&size=32`;

  const handleLike = async () => {
    try {
      const response = await axios.post(`/api/posts/${post._id}/like`);
      
      // Update the post with new like status
      const updatedPost = {
        ...post,
        likes: isLiked 
          ? post.likes.filter(like => like.user !== user.id)
          : [...(post.likes || []), { user: user.id, createdAt: new Date() }]
      };
      
      onUpdate(post._id, updatedPost);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || loading) return;

    try {
      setLoading(true);
      const response = await axios.post(`/api/posts/${post._id}/comment`, {
        text: newComment.trim()
      });

      // Update the post with new comment
      const updatedPost = {
        ...post,
        comments: [...(post.comments || []), response.data.comment]
      };
      
      onUpdate(post._id, updatedPost);
      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(`/api/posts/${post._id}/comment/${commentId}`);
      
      // Update the post by removing the comment
      const updatedPost = {
        ...post,
        comments: post.comments.filter(comment => comment._id !== commentId)
      };
      
      onUpdate(post._id, updatedPost);
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  return (
    <div className="post-card">
      {/* Post Header */}
      <div className="post-header">
        <img 
          src={post.user?.profilePicture || defaultAvatar}
          alt={post.user?.username}
          className="post-avatar"
        />
        <div className="post-user-info">
          <Link to={`/profile/${post.user?.username}`} className="post-username">
            {post.user?.username}
          </Link>
          {post.location && (
            <div className="post-location">{post.location}</div>
          )}
        </div>
      </div>

      {/* Post Image */}
      <img 
        src={post.image} 
        alt="Post content"
        className="post-image"
      />

      {/* Post Actions */}
      <div className="post-actions">
        <button 
          className={`post-action ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          {isLiked ? <AiFillHeart /> : <AiOutlineHeart />}
        </button>
        
        <button className="post-action">
          <AiOutlineComment />
        </button>
        
        <button className="post-action">
          <AiOutlineShareAlt />
        </button>
        
        <button className="post-action" style={{ marginLeft: 'auto' }}>
          <AiOutlineBookmark />
        </button>
      </div>

      {/* Likes Count */}
      {likesCount > 0 && (
        <div className="post-stats">
          {likesCount} {likesCount === 1 ? 'like' : 'likes'}
        </div>
      )}

      {/* Caption */}
      {post.caption && (
        <div className="post-caption">
          <Link to={`/profile/${post.user?.username}`} className="post-caption-user">
            {post.user?.username}
          </Link>
          <span className="post-caption-text">{post.caption}</span>
        </div>
      )}

      {/* Comments */}
      <div className="post-comments">
        {post.comments?.length > 2 && !showAllComments && (
          <button 
            onClick={() => setShowAllComments(true)}
            style={{
              background: 'none',
              border: 'none',
              color: '#8e8e8e',
              fontSize: '14px',
              cursor: 'pointer',
              padding: 0,
              marginBottom: '4px'
            }}
          >
            View all {post.comments.length} comments
          </button>
        )}
        
        {commentsToShow.map(comment => (
          <div key={comment._id} className="post-comment">
            <Link to={`/profile/${comment.user?.username}`} className="post-comment-user">
              {comment.user?.username}
            </Link>
            <span>{comment.text}</span>
            {(comment.user?._id === user?.id || post.user?._id === user?.id) && (
              <button
                onClick={() => handleDeleteComment(comment._id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#8e8e8e',
                  fontSize: '12px',
                  cursor: 'pointer',
                  marginLeft: '8px'
                }}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Timestamp */}
      <div className="post-timestamp">
        {moment(post.createdAt).fromNow()}
      </div>

      {/* Add Comment */}
      <form className="post-add-comment" onSubmit={handleAddComment}>
        <input
          type="text"
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          disabled={loading}
        />
        <button 
          type="submit"
          disabled={!newComment.trim() || loading}
        >
          {loading ? 'Posting...' : 'Post'}
        </button>
      </form>
    </div>
  );
};

export default PostCard;