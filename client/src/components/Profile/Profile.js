import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { AiOutlineSetting } from 'react-icons/ai';
import { BsGrid3X3, BsHeart, BsChat } from 'react-icons/bs';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [followLoading, setFollowLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
    fetchUserPosts();
  }, [username]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`/api/users/profile/${username}`);
      setProfile(response.data.user);
      setError(null);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setError('User not found');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserPosts = async () => {
    try {
      const response = await axios.get(`/api/posts/user/${profile?.id || 'temp'}`);
      setPosts(response.data.posts);
    } catch (error) {
      console.error('Error fetching user posts:', error);
    }
  };

  const handleFollow = async () => {
    if (!profile || followLoading) return;

    try {
      setFollowLoading(true);
      const response = await axios.post(`/api/users/follow/${profile.id}`);
      
      setProfile(prev => ({
        ...prev,
        isFollowing: response.data.isFollowing,
        followersCount: response.data.isFollowing 
          ? prev.followersCount + 1 
          : prev.followersCount - 1
      }));
    } catch (error) {
      console.error('Error following/unfollowing user:', error);
    } finally {
      setFollowLoading(false);
    }
  };

  const defaultAvatar = profile ? 
    `https://ui-avatars.com/api/?name=${profile.fullName}&background=random&size=150` : '';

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
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar-section">
            <img 
              src={profile?.profilePicture || defaultAvatar}
              alt={profile?.username}
              className="profile-avatar"
            />
          </div>
          
          <div className="profile-info">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <h1 className="profile-username">{profile?.username}</h1>
              
              {profile?.isOwnProfile ? (
                <div style={{ marginLeft: '20px' }}>
                  <button className="btn btn-outline" style={{ marginRight: '8px' }}>
                    Edit Profile
                  </button>
                  <button className="btn btn-outline">
                    <AiOutlineSetting />
                  </button>
                </div>
              ) : (
                <div style={{ marginLeft: '20px' }}>
                  <button 
                    className={`btn ${profile?.isFollowing ? 'btn-outline' : 'btn-primary'}`}
                    onClick={handleFollow}
                    disabled={followLoading}
                  >
                    {followLoading ? (
                      <div className="spinner" style={{ width: '16px', height: '16px' }}></div>
                    ) : (
                      profile?.isFollowing ? 'Following' : 'Follow'
                    )}
                  </button>
                  <button className="btn btn-outline" style={{ marginLeft: '8px' }}>
                    Message
                  </button>
                </div>
              )}
            </div>
            
            <div className="profile-stats">
              <div className="profile-stat">
                <strong>{profile?.postsCount || 0}</strong> posts
              </div>
              <div className="profile-stat">
                <strong>{profile?.followersCount || 0}</strong> followers
              </div>
              <div className="profile-stat">
                <strong>{profile?.followingCount || 0}</strong> following
              </div>
            </div>
            
            <div className="profile-bio">
              <div className="profile-fullname">{profile?.fullName}</div>
              {profile?.bio && <div>{profile.bio}</div>}
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="profile-posts">
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            padding: '12px 0',
            borderBottom: '1px solid #dbdbdb',
            marginBottom: '20px'
          }}>
            <BsGrid3X3 style={{ marginRight: '6px' }} />
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#262626', letterSpacing: '1px' }}>
              POSTS
            </span>
          </div>
          
          {posts.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '60px 20px',
              color: '#8e8e8e'
            }}>
              {profile?.isOwnProfile ? (
                <div>
                  <div style={{ fontSize: '28px', marginBottom: '16px' }}>📷</div>
                  <h3 style={{ marginBottom: '8px' }}>Share Photos</h3>
                  <p>When you share photos, they will appear on your profile.</p>
                  <button 
                    className="btn btn-primary"
                    onClick={() => window.location.href = '/create'}
                    style={{ marginTop: '20px' }}
                  >
                    Share your first photo
                  </button>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: '28px', marginBottom: '16px' }}>📷</div>
                  <h3>No Posts Yet</h3>
                  <p>When {profile?.username} shares photos, you'll see them here.</p>
                </div>
              )}
            </div>
          ) : (
            <div className="profile-posts-grid">
              {posts.map(post => (
                <div key={post._id} className="profile-post-item">
                  <img 
                    src={post.image}
                    alt="Post"
                    className="profile-post-image"
                  />
                  <div className="profile-post-overlay">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <BsHeart style={{ marginRight: '6px' }} />
                      {post.likes?.length || 0}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <BsChat style={{ marginRight: '6px' }} />
                      {post.comments?.length || 0}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;