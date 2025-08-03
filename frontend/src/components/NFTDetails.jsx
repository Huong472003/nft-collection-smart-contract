import React from 'react';

const NFTDetails = ({ nft }) => {
  return (
    <div className="nft-details">
      <h2>{nft.name}</h2>
      <img src={nft.image} alt={nft.name} />
      <p>{nft.description}</p>
      <p>Owner: {nft.owner}</p>
    </div>
  );
};

export default NFTDetails;