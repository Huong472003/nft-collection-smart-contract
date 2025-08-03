import React, { useState } from 'react';
import './NFTCard.css';

const NFTCard = ({ nft }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <div className="nft-card">
      <div className="nft-image-container">
        {!imageLoaded && (
          <div className="image-placeholder">
            <div className="loading-spinner"></div>
          </div>
        )}
        <img
          src={nft.image}
          alt={nft.name}
          className={`nft-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
        {imageError && (
          <div className="image-error">
            <span>🖼️</span>
            <p>Image not available</p>
          </div>
        )}
      </div>

      <div className="nft-content">
        <div className="nft-header">
          <h3 className="nft-name">{nft.name}</h3>
          <span className="nft-id">#{nft.id}</span>
        </div>
        <p className="nft-description">{nft.description}</p>

        <div className="nft-actions">
          <button className="action-button primary">
            💎 View Details
          </button>
          <button className="action-button secondary">
            🔄 Transfer
          </button>
        </div>
      </div>
    </div>
  );
};

export default NFTCard;