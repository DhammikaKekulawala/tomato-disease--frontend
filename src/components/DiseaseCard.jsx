import React from 'react';

const DiseaseCard = ({ disease, advice, image, onSelect }) => {
  const diseaseName = disease.replace(/_/g, ' ');
  
  return (
    <div className="disease-card" onClick={onSelect}>
      <div className="disease-card-image">
        <img src={image} alt={diseaseName} />
      </div>
      <div className="disease-card-content">
        <h3 className="disease-name">{diseaseName}</h3>
        <p className="disease-preview">
          {advice.split('\n')[0].replace('- ', '').trim()}
        </p>
        <span className="view-more">View Details →</span>
      </div>
    </div>
  );
};

export default DiseaseCard;