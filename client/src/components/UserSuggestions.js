import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const UserSuggestions = () => {
  const { user } = useAuth();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const defaultAvatar = (fullName) => 
    `https://ui-avatars.com/api/?name=${fullName}&background=random&size=32`;

  // Mock suggestions for now - in a real app, this would come from the backend
  useEffect(() => {
    // You can implement actual user suggestions logic here
    const mockSuggestions = [
      {
        id: '1',
        username: 'johndoe',
        fullName: 'John Doe',
        profilePicture: '',
        isFollowing: false
      },
      {
        id: '2',
        username: 'janesmith',
        fullName: 'Jane Smith',
        profilePicture: '',
        isFollowing: false
      },
      {
        id: '3',
        username: 'mikejohnson',
        fullName: 'Mike Johnson',
        profilePicture: '',
        isFollowing: false
      }
    ];
    
    setSuggestions(mockSuggestions);
  }, []);

  const handleFollow = async (userId, index) => {
    try {
      setLoading(true);
      await axios.post(`/api/users/follow/${userId}`);
      
      setSuggestions(prev => prev.map((suggestion, i) => 
        i === index ? { ...suggestion, isFollowing: !suggestion.isFollowing } : suggestion
      ));
    } catch (error) {
      console.error('Error following user:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      background: 'white',
      border: '1px solid #dbdbdb',
      borderRadius: '3px',
      padding: '16px'
    }}>
      {/* Current User */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        marginBottom: '16px',
        paddingBottom: '16px',
        borderBottom: '1px solid #efefef'
      }}>
        <img 
          src={user?.profilePicture || defaultAvatar(user?.fullName)}
          alt={user?.username}
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            marginRight: '12px',
            objectFit: 'cover'
          }}
        />
        <div style={{ flex: 1 }}>
          <Link 
            to={`/profile/${user?.username}`}
            style={{
              fontWeight: '600',
              color: '#262626',
              textDecoration: 'none',
              fontSize: '14px'
            }}
          >
            {user?.username}
          </Link>
          <div style={{ color: '#8e8e8e', fontSize: '14px' }}>
            {user?.fullName}
          </div>
        </div>
        <button
          style={{
            background: 'none',
            border: 'none',
            color: '#0095f6',
            fontSize: '12px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Switch
        </button>
      </div>

      {/* Suggestions Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px'
      }}>
        <h4 style={{
          fontSize: '14px',
          fontWeight: '600',
          color: '#8e8e8e',
          margin: 0
        }}>
          Suggestions For You
        </h4>
        <Link 
          to="/explore"
          style={{
            fontSize: '12px',
            fontWeight: '600',
            color: '#262626',
            textDecoration: 'none'
          }}
        >
          See All
        </Link>
      </div>

      {/* Suggestions List */}
      {suggestions.map((suggestion, index) => (
        <div 
          key={suggestion.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '12px'
          }}
        >
          <img 
            src={suggestion.profilePicture || defaultAvatar(suggestion.fullName)}
            alt={suggestion.username}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              marginRight: '12px',
              objectFit: 'cover'
            }}
          />
          <div style={{ flex: 1 }}>
            <Link 
              to={`/profile/${suggestion.username}`}
              style={{
                fontWeight: '600',
                color: '#262626',
                textDecoration: 'none',
                fontSize: '14px'
              }}
            >
              {suggestion.username}
            </Link>
            <div style={{ color: '#8e8e8e', fontSize: '12px' }}>
              Suggested for you
            </div>
          </div>
          <button
            onClick={() => handleFollow(suggestion.id, index)}
            disabled={loading}
            style={{
              background: 'none',
              border: 'none',
              color: '#0095f6',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            {suggestion.isFollowing ? 'Following' : 'Follow'}
          </button>
        </div>
      ))}

      {/* Footer */}
      <div style={{
        marginTop: '20px',
        paddingTop: '16px',
        borderTop: '1px solid #efefef',
        fontSize: '11px',
        color: '#c7c7c7',
        lineHeight: '13px'
      }}>
        <div style={{ marginBottom: '8px' }}>
          About • Help • Press • API • Jobs • Privacy • Terms • Locations • Language
        </div>
        <div>
          © 2024 Instagram Clone
        </div>
      </div>
    </div>
  );
};

export default UserSuggestions;