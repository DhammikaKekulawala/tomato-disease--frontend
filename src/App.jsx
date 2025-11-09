
// import { useState } from 'react';
// import axios from 'axios';
// import Header from './components/Header';
// import ImageUploader from './components/ImageUploader';
// import PredictionButton from './components/PredictionButton';
// import ResultDisplay from './components/ResultDisplay';
// import DiseaseInfoSection from './components/DiseaseInfoSection';
// import './App.css';

// function App() {
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [prediction, setPrediction] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleImageChange = (file) => {
//     if (file) {
//       setSelectedImage(file);
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handlePredict = async () => {
//     if (!selectedImage) return;

//     setLoading(true);
//     const formData = new FormData();
//     formData.append('file', selectedImage);

//     try {
//       const response = await axios.post('http://localhost:8000/predict', formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });
//       setPrediction(response.data);
//     } catch (error) {
//       console.error('Error predicting:', error);
//       alert('Failed to get prediction. Make sure the backend is running.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="app-container">
//       <Header />
//       <div className="main-content">
//         <div className="analysis-section">
//           <ImageUploader 
//             onImageChange={handleImageChange} 
//             preview={preview} 
//           />
//           <PredictionButton 
//             onPredict={handlePredict} 
//             loading={loading} 
//             disabled={!selectedImage} 
//           />
//           {prediction && (
//             <ResultDisplay prediction={prediction} />
//           )}
//         </div>
//         <DiseaseInfoSection />
//       </div>
//     </div>
//   );
// }

// export default App;







// src/App.jsx
import { useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PredictionButton from './components/PredictionButton';
import ResultDisplay from './components/ResultDisplay';
import DiseaseInfoSection from './components/DiseaseInfoSection';
import DiseaseDetail from './components/DiseaseDetail';
import './App.css';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedDisease, setSelectedDisease] = useState(null);

  const handleImageChange = (file) => {
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePredict = async () => {
    if (!selectedImage) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', selectedImage);

    try {
      const response = await axios.post('http://localhost:8000/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setPrediction(response.data);
      // Auto-select the predicted disease
      setSelectedDisease(response.data.predicted_class);
    } catch (error) {
      console.error('Error predicting:', error);
      alert('Failed to get prediction. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleDiseaseSelect = (disease) => {
    setSelectedDisease(disease);
  };

  const handleBackToList = () => {
    setSelectedDisease(null);
  };

  return (
    <div className="app-container">
      <Header />
      <div className="main-content">
        <div className="desktop-layout">
          {/* Left Column - Image Analysis */}
          <div className="analysis-column">
            <div className="analysis-section">
              <ImageUploader 
                onImageChange={handleImageChange} 
                preview={preview} 
              />
              <PredictionButton 
                onPredict={handlePredict} 
                loading={loading} 
                disabled={!selectedImage} 
              />
              {prediction && (
                <ResultDisplay 
                  prediction={prediction} 
                  onDiseaseSelect={handleDiseaseSelect}
                />
              )}
            </div>
          </div>
          
          {/* Right Column - Disease Information */}
          <div className="disease-column">
            {selectedDisease ? (
              <DiseaseDetail 
                disease={selectedDisease} 
                onBack={handleBackToList}
              />
            ) : (
              <DiseaseInfoSection onDiseaseSelect={handleDiseaseSelect} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;