import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';

const CreatePost = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      setSelectedImage(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError(null);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024 // 10MB
  });

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedImage) {
      setError('Please select an image');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Convert image to base64
      const base64Image = await convertToBase64(selectedImage);

      const postData = {
        image: base64Image,
        caption: caption.trim(),
        location: location.trim(),
        tags: [] // You can add tag parsing logic here
      };

      const response = await axios.post('/api/posts', postData);
      
      // Redirect to home or the new post
      navigate('/');
    } catch (error) {
      console.error('Error creating post:', error);
      setError(error.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
  };

  return (
    <div className="main-content">
      <div className="create-post-container">
        <div className="create-post-form">
          <h2 style={{ 
            textAlign: 'center', 
            marginBottom: '24px',
            color: '#262626',
            fontSize: '24px',
            fontWeight: '600'
          }}>
            Create New Post
          </h2>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="error-message" style={{ marginBottom: '16px' }}>
                {error}
              </div>
            )}

            {/* Image Upload */}
            {!imagePreview ? (
              <div 
                {...getRootProps()} 
                className={`image-upload ${isDragActive ? 'dragover' : ''}`}
              >
                <input {...getInputProps()} />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📷</div>
                  <p style={{ fontSize: '22px', marginBottom: '8px', color: '#262626' }}>
                    Drag photos and videos here
                  </p>
                  <button 
                    type="button"
                    className="btn btn-primary"
                    style={{ marginTop: '16px' }}
                  >
                    Select from computer
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ marginBottom: '20px' }}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="image-preview"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'rgba(0, 0, 0, 0.5)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '30px',
                      height: '30px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            )}

            {/* Caption */}
            <div className="form-group">
              <textarea
                placeholder="Write a caption..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="create-post-textarea"
                maxLength={2200}
                disabled={loading}
              />
              <div style={{ 
                textAlign: 'right', 
                fontSize: '12px', 
                color: '#8e8e8e',
                marginTop: '4px'
              }}>
                {caption.length}/2,200
              </div>
            </div>

            {/* Location */}
            <div className="form-group">
              <input
                type="text"
                placeholder="Add location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="form-control"
                disabled={loading}
              />
            </div>

            {/* Submit Buttons */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="btn btn-outline"
                style={{ flex: 1 }}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ flex: 1 }}
                disabled={loading || !selectedImage}
              >
                {loading ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="spinner" style={{ marginRight: '8px' }}></div>
                    Sharing...
                  </div>
                ) : (
                  'Share'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;