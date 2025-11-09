import React from 'react';

const PredictionButton = ({ onPredict, loading, disabled }) => {
  return (
    <div className="prediction-button-container">
      <button 
        onClick={onPredict} 
        disabled={disabled || loading}
        className={`predict-button ${loading ? 'loading' : ''}`}
      >
        {loading ? (
          <>
            <span className="button-spinner"></span>
            Analyzing...
          </>
        ) : (
          'Analyze Image'
        )}
      </button>
    </div>
  );
};

export default PredictionButton;