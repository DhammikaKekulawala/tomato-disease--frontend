import React from 'react';

const ImageUploader = ({ onImageChange, preview }) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    onImageChange(file);
  };

  return (
    <div className="image-uploader">
      <div className="upload-container">
        <label htmlFor="file-upload" className="upload-label">
          <div className="upload-area">
            <svg className="upload-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
              <path fill="none" d="M0 0h24v24H0z"></path>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"></path>
            </svg>
            <span>Click to upload</span>
            <span className="upload-text">or drag and drop</span>
            <span className="file-types">PNG, JPG, GIF up to 10MB</span>
          </div>
          <input 
            id="file-upload" 
            type="file" 
            accept="image/*" 
            onChange={handleFileChange} 
            className="file-input"
          />
        </label>
      </div>
      
      {preview && (
        <div className="preview-container">
          <h3>Preview</h3>
          <div className="image-preview">
            <img src={preview} alt="Preview" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;