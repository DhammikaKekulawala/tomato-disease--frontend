// // // src/components/DiseaseInfoSection.jsx
// // import React from 'react';
// // import DiseaseCard from './DiseaseCard';

// // const diseaseAdvice = {
// //   'Tomato_Bacterial_spot': `
// //     - Remove and destroy infected plants immediately to prevent spread.
// //     - Use copper-based bactericides or fungicides like copper hydroxide at the first sign of disease, repeating every 10-14 days.
// //     - Treat seeds with hot water (122°F for 25 minutes) before planting.
// //     - Practice crop rotation (avoid tomatoes/peppers in the same spot for 2-3 years).
// //     - Avoid overhead watering; use drip irrigation to keep foliage dry.
// //     - Alternate with products like Actigard or mancozeb for better control.
// //   `,
// //   'Tomato_Early_blight': `
// //     - Prune lower leaves to prevent soil splash and improve air flow.
// //     - Mulch around plants to reduce spore splash from soil.
// //     - Maintain plant vigor with balanced fertilization and adequate watering.
// //     - Rotate crops every 2-3 years.
// //     - Apply fungicides like chlorothalonil or mancozeb at 7-10 day intervals.
// //     - Remove volunteer weeds and debris.
// //   `,
// //   'Tomato_Late_blight': `
// //     - Apply protectant fungicides like chlorothalonil or copper-based products every 5-7 days after disease detection.
// //     - Use drip irrigation or soaker hoses; water in the morning.
// //     - Space plants for good air circulation and stake/cage them.
// //     - Plant resistant varieties.
// //     - Remove and destroy infected plants promptly.
// //     - Eliminate volunteer plants and rotate crops.
// //   `,
// //   'Tomato_Leaf_Mold': `
// //     - Improve air circulation by spacing plants and pruning.
// //     - Use drip irrigation to avoid wetting foliage.
// //     - Apply fungicides like chlorothalonil, copper, or mancozeb.
// //     - Ventilate greenhouses or hoophouses.
// //     - Remove weeds and use trellising.
// //     - Consider organic options like sulfur dust or Bordeaux mix.
// //   `,
// //   'Tomato_Septoria_leaf_spot': `
// //     - Apply fungicides containing chlorothalonil, mancozeb, or copper every 7-10 days.
// //     - Remove and destroy infected lower leaves.
// //     - Mulch to prevent soil splash.
// //     - Avoid overhead watering; use drip systems.
// //     - Rotate crops for 2-3 years.
// //     - Keep garden weed-free.
// //   `,
// //   'Tomato_Spider_mites_Two_spotted_spider_mite': `
// //     - Use high-pressure water sprays to dislodge mites and webbing.
// //     - Apply insecticidal soaps, horticultural oils, or neem oil.
// //     - Introduce predatory mites for biological control.
// //     - Monitor plants regularly and treat early.
// //     - Avoid broad-spectrum pesticides that kill beneficial insects.
// //     - Keep plants well-watered to reduce stress.
// //   `,
// //   'Tomato__Target_Spot': `
// //     - Apply fungicides like chlorothalonil, mancozeb, or copper oxychloride every 7-10 days.
// //     - Remove and destroy infected leaves or plants.
// //     - Improve air flow by spacing and pruning.
// //     - Use preventive fungal sprays early in the season.
// //     - Rotate crops and clean up debris.
// //   `,
// //   'Tomato__Tomato_YellowLeaf__Curl_Virus': `
// //     - Remove and destroy infected plants immediately.
// //     - Control whitefly vectors with insecticidal soaps, neem oil, or pyrethrins.
// //     - Plant resistant varieties.
// //     - Use reflective mulch to deter whiteflies.
// //     - Avoid planting near infected crops.
// //     - Monitor and treat whitefly infestations early.
// //   `,
// //   'Tomato__Tomato_mosaic_virus': `
// //     - Remove and destroy infected plants promptly.
// //     - Disinfect tools and hands after handling plants.
// //     - Plant resistant varieties.
// //     - Avoid handling plants when wet or smoking near them (tobacco can carry the virus).
// //     - Control weeds that may harbor the virus.
// //     - Treat seeds with sodium hypochlorite if needed.
// //   `,
// //   'Tomato_healthy': `
// //     - Plant in a sunny spot (6-8 hours of sun daily).
// //     - Use quality soil with tomato-specific fertilizer.
// //     - Space plants 2-3 feet apart for air flow.
// //     - Water consistently (1-2 inches/week), preferably at the base.
// //     - Prune suckers and stake/cage for support.
// //     - Mulch to retain moisture and suppress weeds.
// //     - Companion plant with basil for pest deterrence.
// //     - Monitor for pests/diseases regularly.
// //   `
// // };

// // const DiseaseInfoSection = () => {
// //   return (
// //     <div className="disease-info-section">
// //       <h2 className="section-title">Tomato Disease Information</h2>
// //       <p className="section-description">
// //         Learn about common tomato diseases and their treatment methods. Click on any disease to view detailed information.
// //       </p>
      
// //       <div className="disease-cards-container">
// //         {Object.entries(diseaseAdvice).map(([disease, advice]) => (
// //           <DiseaseCard 
// //             key={disease} 
// //             disease={disease} 
// //             advice={advice} 
// //           />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default DiseaseInfoSection;



// // src/components/DiseaseInfoSection.jsx
// import React from 'react';
// import DiseaseCard from './DiseaseCard';

// const diseaseAdvice = {
//   'Tomato_Bacterial_spot': `
//     - Remove and destroy infected plants immediately to prevent spread.
//     - Use copper-based bactericides or fungicides like copper hydroxide at the first sign of disease, repeating every 10-14 days.
//     - Treat seeds with hot water (122°F for 25 minutes) before planting.
//     - Practice crop rotation (avoid tomatoes/peppers in the same spot for 2-3 years).
//     - Avoid overhead watering; use drip irrigation to keep foliage dry.
//     - Alternate with products like Actigard or mancozeb for better control.
//   `,
//   'Tomato_Early_blight': `
//     - Prune lower leaves to prevent soil splash and improve air flow.
//     - Mulch around plants to reduce spore splash from soil.
//     - Maintain plant vigor with balanced fertilization and adequate watering.
//     - Rotate crops every 2-3 years.
//     - Apply fungicides like chlorothalonil or mancozeb at 7-10 day intervals.
//     - Remove volunteer weeds and debris.
//   `,
//   'Tomato_Late_blight': `
//     - Apply protectant fungicides like chlorothalonil or copper-based products every 5-7 days after disease detection.
//     - Use drip irrigation or soaker hoses; water in the morning.
//     - Space plants for good air circulation and stake/cage them.
//     - Plant resistant varieties.
//     - Remove and destroy infected plants promptly.
//     - Eliminate volunteer plants and rotate crops.
//   `,
//   'Tomato_Leaf_Mold': `
//     - Improve air circulation by spacing plants and pruning.
//     - Use drip irrigation to avoid wetting foliage.
//     - Apply fungicides like chlorothalonil, copper, or mancozeb.
//     - Ventilate greenhouses or hoophouses.
//     - Remove weeds and use trellising.
//     - Consider organic options like sulfur dust or Bordeaux mix.
//   `,
//   'Tomato_Septoria_leaf_spot': `
//     - Apply fungicides containing chlorothalonil, mancozeb, or copper every 7-10 days.
//     - Remove and destroy infected lower leaves.
//     - Mulch to prevent soil splash.
//     - Avoid overhead watering; use drip systems.
//     - Rotate crops for 2-3 years.
//     - Keep garden weed-free.
//   `,
//   'Tomato_Spider_mites_Two_spotted_spider_mite': `
//     - Use high-pressure water sprays to dislodge mites and webbing.
//     - Apply insecticidal soaps, horticultural oils, or neem oil.
//     - Introduce predatory mites for biological control.
//     - Monitor plants regularly and treat early.
//     - Avoid broad-spectrum pesticides that kill beneficial insects.
//     - Keep plants well-watered to reduce stress.
//   `,
//   'Tomato__Target_Spot': `
//     - Apply fungicides like chlorothalonil, mancozeb, or copper oxychloride every 7-10 days.
//     - Remove and destroy infected leaves or plants.
//     - Improve air flow by spacing and pruning.
//     - Use preventive fungal sprays early in the season.
//     - Rotate crops and clean up debris.
//   `,
//   'Tomato__Tomato_YellowLeaf__Curl_Virus': `
//     - Remove and destroy infected plants immediately.
//     - Control whitefly vectors with insecticidal soaps, neem oil, or pyrethrins.
//     - Plant resistant varieties.
//     - Use reflective mulch to deter whiteflies.
//     - Avoid planting near infected crops.
//     - Monitor and treat whitefly infestations early.
//   `,
//   'Tomato__Tomato_mosaic_virus': `
//     - Remove and destroy infected plants promptly.
//     - Disinfect tools and hands after handling plants.
//     - Plant resistant varieties.
//     - Avoid handling plants when wet or smoking near them (tobacco can carry the virus).
//     - Control weeds that may harbor the virus.
//     - Treat seeds with sodium hypochlorite if needed.
//   `,
//   'Tomato_healthy': `
//     - Plant in a sunny spot (6-8 hours of sun daily).
//     - Use quality soil with tomato-specific fertilizer.
//     - Space plants 2-3 feet apart for air flow.
//     - Water consistently (1-2 inches/week), preferably at the base.
//     - Prune suckers and stake/cage for support.
//     - Mulch to retain moisture and suppress weeds.
//     - Companion plant with basil for pest deterrence.
//     - Monitor for pests/diseases regularly.
//   `
// };

// const diseaseImages = {
//   'Tomato_Bacterial_spot': 'https://example.com/images/bacterial_spot.jpg',
//   'Tomato_Early_blight': 'https://example.com/images/early_blight.jpg',
//   'Tomato_Late_blight': 'https://example.com/images/late_blight.jpg',
//   'Tomato_Leaf_Mold': 'https://example.com/images/leaf_mold.jpg',
//   'Tomato_Septoria_leaf_spot': 'https://example.com/images/septoria_leaf_spot.jpg',
//   'Tomato_Spider_mites_Two_spotted_spider_mite': 'https://example.com/images/spider_mites.jpg',
//   'Tomato__Target_Spot': 'https://example.com/images/target_spot.jpg',
//   'Tomato__Tomato_YellowLeaf__Curl_Virus': 'https://example.com/images/yellow_leaf_curl.jpg',
//   'Tomato__Tomato_mosaic_virus': 'https://example.com/images/mosaic_virus.jpg',
//   'Tomato_healthy': 'https://example.com/images/healthy_tomato.jpg'
// };

// const DiseaseInfoSection = ({ onDiseaseSelect }) => {
//   return (
//     <div className="disease-info-section">
//       <h2 className="section-title">Tomato Disease Information</h2>
//       <p className="section-description">
//         Learn about common tomato diseases and their treatment methods. Click on any disease to view detailed information.
//       </p>
      
//       <div className="disease-cards-container">
//         {Object.entries(diseaseAdvice).map(([disease, advice]) => (
//           <DiseaseCard 
//             key={disease} 
//             disease={disease} 
//             advice={advice}
//             image={diseaseImages[disease]}
//             onSelect={() => onDiseaseSelect(disease)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DiseaseInfoSection;


// // src/components/DiseaseInfoSection.jsx
// import React from 'react';
// import DiseaseCard from './DiseaseCard';

// const diseaseAdvice = {
//   // ... same as before
// };

// const diseaseImages = {
//   'Tomato_Bacterial_spot': '/images/Tomato_Bacterial_spot.jpg',
//   'Tomato_Early_blight': '/images/Tomato_Early_blight.jpg',
//   'Tomato_Late_blight': '/images/Tomato_Late_blight.jpg',
//   'Tomato_Leaf_Mold': '/images/Tomato_Leaf_Mold.jpg',
//   'Tomato_Septoria_leaf_spot': '/images/Tomato_Septoria_leaf_spot.jpg',
//   'Tomato_Spider_mites_Two_spotted_spider_mite': '/images/Tomato_Spider_mites_Two_spotted_spider_mite.jpg',
//   'Tomato__Target_Spot': '/images/Tomato__Target_Spot.jpg',
//   'Tomato__Tomato_YellowLeaf__Curl_Virus': '/images/Tomato__Tomato_YellowLeaf__Curl_Virus.jpg',
//   'Tomato__Tomato_mosaic_virus': '/images/Tomato__Tomato_mosaic_virus.jpg',
//   'Tomato_healthy': '/images/Tomato_healthy.jpg'
// };

// const DiseaseInfoSection = ({ onDiseaseSelect }) => {
//   return (
//     <div className="disease-info-section">
//       <h2 className="section-title">Tomato Disease Information</h2>
//       <p className="section-description">
//         Learn about common tomato diseases and their treatment methods. Click on any disease to view detailed information.
//       </p>
      
//       <div className="disease-cards-container">
//         {Object.entries(diseaseAdvice).map(([disease, advice]) => (
//           <DiseaseCard 
//             key={disease} 
//             disease={disease} 
//             advice={advice}
//             image={diseaseImages[disease]}
//             onSelect={() => onDiseaseSelect(disease)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DiseaseInfoSection;


// src/components/DiseaseInfoSection.jsx
import React from 'react';
import DiseaseCard from './DiseaseCard';

const diseaseAdvice = {
  'Tomato_Bacterial_spot': `
    - Remove and destroy infected plants immediately to prevent spread.
    - Use copper-based bactericides or fungicides like copper hydroxide at the first sign of disease, repeating every 10-14 days.
    - Treat seeds with hot water (122°F for 25 minutes) before planting.
    - Practice crop rotation (avoid tomatoes/peppers in the same spot for 2-3 years).
    - Avoid overhead watering; use drip irrigation to keep foliage dry.
    - Alternate with products like Actigard or mancozeb for better control.
  `,
  'Tomato_Early_blight': `
    - Prune lower leaves to prevent soil splash and improve air flow.
    - Mulch around plants to reduce spore splash from soil.
    - Maintain plant vigor with balanced fertilization and adequate watering.
    - Rotate crops every 2-3 years.
    - Apply fungicides like chlorothalonil or mancozeb at 7-10 day intervals.
    - Remove volunteer weeds and debris.
  `,
  'Tomato_Late_blight': `
    - Apply protectant fungicides like chlorothalonil or copper-based products every 5-7 days after disease detection.
    - Use drip irrigation or soaker hoses; water in the morning.
    - Space plants for good air circulation and stake/cage them.
    - Plant resistant varieties.
    - Remove and destroy infected plants promptly.
    - Eliminate volunteer plants and rotate crops.
  `,
  'Tomato_Leaf_Mold': `
    - Improve air circulation by spacing plants and pruning.
    - Use drip irrigation to avoid wetting foliage.
    - Apply fungicides like chlorothalonil, copper, or mancozeb.
    - Ventilate greenhouses or hoophouses.
    - Remove weeds and use trellising.
    - Consider organic options like sulfur dust or Bordeaux mix.
  `,
  'Tomato_Septoria_leaf_spot': `
    - Apply fungicides containing chlorothalonil, mancozeb, or copper every 7-10 days.
    - Remove and destroy infected lower leaves.
    - Mulch to prevent soil splash.
    - Avoid overhead watering; use drip systems.
    - Rotate crops for 2-3 years.
    - Keep garden weed-free.
  `,
  'Tomato_Spider_mites_Two_spotted_spider_mite': `
    - Use high-pressure water sprays to dislodge mites and webbing.
    - Apply insecticidal soaps, horticultural oils, or neem oil.
    - Introduce predatory mites for biological control.
    - Monitor plants regularly and treat early.
    - Avoid broad-spectrum pesticides that kill beneficial insects.
    - Keep plants well-watered to reduce stress.
  `,
  'Tomato__Target_Spot': `
    - Apply fungicides like chlorothalonil, mancozeb, or copper oxychloride every 7-10 days.
    - Remove and destroy infected leaves or plants.
    - Improve air flow by spacing and pruning.
    - Use preventive fungal sprays early in the season.
    - Rotate crops and clean up debris.
  `,
  'Tomato__Tomato_YellowLeaf__Curl_Virus': `
    - Remove and destroy infected plants immediately.
    - Control whitefly vectors with insecticidal soaps, neem oil, or pyrethrins.
    - Plant resistant varieties.
    - Use reflective mulch to deter whiteflies.
    - Avoid planting near infected crops.
    - Monitor and treat whitefly infestations early.
  `,
  'Tomato__Tomato_mosaic_virus': `
    - Remove and destroy infected plants promptly.
    - Disinfect tools and hands after handling plants.
    - Plant resistant varieties.
    - Avoid handling plants when wet or smoking near them (tobacco can carry the virus).
    - Control weeds that may harbor the virus.
    - Treat seeds with sodium hypochlorite if needed.
  `,
  'Tomato_healthy': `
    - Plant in a sunny spot (6-8 hours of sun daily).
    - Use quality soil with tomato-specific fertilizer.
    - Space plants 2-3 feet apart for air flow.
    - Water consistently (1-2 inches/week), preferably at the base.
    - Prune suckers and stake/cage for support.
    - Mulch to retain moisture and suppress weeds.
    - Companion plant with basil for pest deterrence.
    - Monitor for pests/diseases regularly.
  `
};

const diseaseImages = {
  'Tomato_Bacterial_spot': '/images/Tomato_Bacterial_spot.jpg',
  'Tomato_Early_blight': '/images/Tomato_Early_blight.jpg',
  'Tomato_Late_blight': '/images/Tomato_Late_blight.jpg',
  'Tomato_Leaf_Mold': '/images/Tomato_Leaf_Mold.jpg',
  'Tomato_Septoria_leaf_spot': '/images/Tomato_Septoria_leaf_spot.jpg',
  'Tomato_Spider_mites_Two_spotted_spider_mite': '/images/Tomato_Spider_mites_Two_spotted_spider_mite.jpg',
  'Tomato__Target_Spot': '/images/Tomato__Target_Spot.jpg',
  'Tomato__Tomato_YellowLeaf__Curl_Virus': '/images/Tomato__Tomato_YellowLeaf__Curl_Virus.jpg',
  'Tomato__Tomato_mosaic_virus': '/images/Tomato__Tomato_mosaic_virus.jpg',
  'Tomato_healthy': '/images/Tomato_healthy.jpg'
};

const DiseaseInfoSection = ({ onDiseaseSelect }) => {
  return (
    <div className="disease-info-section">
      <h2 className="section-title">Tomato Disease Information</h2>
      <p className="section-description">
        Learn about common tomato diseases and their treatment methods. Click on any disease to view detailed information.
      </p>
      
      <div className="disease-cards-container">
        {Object.entries(diseaseAdvice).map(([disease, advice]) => (
          <DiseaseCard 
            key={disease} 
            disease={disease} 
            advice={advice}
            image={diseaseImages[disease]}
            onSelect={() => onDiseaseSelect(disease)}
          />
        ))}
      </div>
    </div>
  );
};

export default DiseaseInfoSection;