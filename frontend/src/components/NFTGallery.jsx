import React from 'react';
import NFTCard from './NFTCard';

const NFTGallery = ({ nfts }) => {
  return (
    <div className="nft-gallery">
      {nfts.map((nft) => (
        <NFTCard key={nft.id} nft={nft} />
      ))}
    </div>
  );
};

export default NFTGallery;