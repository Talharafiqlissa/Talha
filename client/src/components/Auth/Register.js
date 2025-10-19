import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  
  const { register, loading, error, clearError } = useAuth();

  useEffect(() => {
    clearError();
  }, [clearError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear field error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.fullName) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.username) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9._]+$/.test(formData.username)) {
      newErrors.username = 'Username can only contain letters, numbers, periods, and underscores';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = await register(
      formData.username,
      formData.email,
      formData.password,
      formData.fullName
    );
    
    if (!result.success) {
      setErrors({ general: result.message });
    }
  };

  const isFormValid = formData.email && formData.fullName && 
                     formData.username && formData.password &&
                     formData.username.length >= 3 && formData.password.length >= 6;

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-logo">Instagram</div>
        
        <p style={{ 
          fontSize: '17px', 
          color: '#8e8e8e', 
          fontWeight: '600', 
          textAlign: 'center', 
          margin: '0 40px 20px' 
        }}>
          Sign up to see photos and videos from your friends.
        </p>
        
        <form className="auth-form" onSubmit={handleSubmit}>
          {(error || errors.general) && (
            <div className="error-message" style={{ marginBottom: '10px' }}>
              {error || errors.general}
            </div>
          )}
          
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Mobile Number or Email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.email && <div className="error-message">{errors.email}</div>}
          </div>
          
          <div className="form-group">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              className="form-control"
              value={formData.fullName}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.fullName && <div className="error-message">{errors.fullName}</div>}
          </div>
          
          <div className="form-group">
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.username && <div className="error-message">{errors.username}</div>}
          </div>
          
          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.password && <div className="error-message">{errors.password}</div>}
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading || !isFormValid}
          >
            {loading ? <div className="spinner"></div> : 'Sign Up'}
          </button>
        </form>
        
        <p style={{ 
          fontSize: '12px', 
          color: '#8e8e8e', 
          textAlign: 'center', 
          margin: '20px 0 0',
          lineHeight: '16px'
        }}>
          By signing up, you agree to our Terms, Data Policy and Cookies Policy.
        </p>
      </div>
      
      <div className="auth-switch">
        Have an account? <Link to="/login">Log in</Link>
      </div>
    </div>
  );
};

export default Register;