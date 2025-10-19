import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  AiOutlineHome, 
  AiFillHome, 
  AiOutlinePlusSquare, 
  AiFillPlusSquare,
  AiOutlineHeart,
  AiFillHeart,
  AiOutlineCompass,
  AiFillCompass
} from 'react-icons/ai';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const defaultAvatar = `https://ui-avatars.com/api/?name=${user?.fullName}&background=random&size=24`;

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-logo">
          Instagram
        </Link>
        
        <div className="navbar-search">
          <input 
            type="text" 
            placeholder="Search" 
          />
        </div>
        
        <div className="navbar-nav">
          <Link to="/" title="Home">
            <AiOutlineHome />
          </Link>
          
          <Link to="/create" title="Create">
            <AiOutlinePlusSquare />
          </Link>
          
          <Link to="/explore" title="Explore">
            <AiOutlineCompass />
          </Link>
          
          <Link to="/activity" title="Activity">
            <AiOutlineHeart />
          </Link>
          
          <div 
            className="navbar-profile-container"
            style={{ position: 'relative' }}
          >
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              style={{ 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer',
                padding: 0
              }}
              title="Profile"
            >
              <img 
                src={user?.profilePicture || defaultAvatar}
                alt={user?.username}
                className="navbar-profile"
              />
            </button>
            
            {showProfileMenu && (
              <div 
                className="profile-dropdown"
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '8px',
                  background: 'white',
                  border: '1px solid #dbdbdb',
                  borderRadius: '6px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  minWidth: '200px',
                  zIndex: 1000
                }}
              >
                <Link 
                  to={`/profile/${user?.username}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '8px 16px',
                    textDecoration: 'none',
                    color: '#262626',
                    fontSize: '14px'
                  }}
                  onClick={() => setShowProfileMenu(false)}
                >
                  <span style={{ marginRight: '12px' }}>👤</span>
                  Profile
                </Link>
                
                <Link 
                  to="/settings"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '8px 16px',
                    textDecoration: 'none',
                    color: '#262626',
                    fontSize: '14px'
                  }}
                  onClick={() => setShowProfileMenu(false)}
                >
                  <span style={{ marginRight: '12px' }}>⚙️</span>
                  Settings
                </Link>
                
                <hr style={{ margin: '8px 0', border: 'none', borderTop: '1px solid #efefef' }} />
                
                <button
                  onClick={() => {
                    handleLogout();
                    setShowProfileMenu(false);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '8px 16px',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: '#262626',
                    fontSize: '14px'
                  }}
                >
                  <span style={{ marginRight: '12px' }}>🚪</span>
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {showProfileMenu && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999
          }}
          onClick={() => setShowProfileMenu(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;