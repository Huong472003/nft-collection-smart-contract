import React, { useState } from 'react';
import { openContractCall } from '@stacks/connect';
import { StacksTestnet, StacksMainnet } from '@stacks/network';
import {
  uintCV,
  stringAsciiCV,
  standardPrincipalCV,
  PostConditionMode
} from '@stacks/transactions';
import { getCurrentContracts, CURRENT_NETWORK, DEPLOYER_ADDRESS } from '../config/contracts';
import './MintNFT.css';

const MintNFT = () => {
  const [tokenUri, setTokenUri] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleMint = async () => {
    if (!tokenUri.trim()) {
      alert('Please enter a valid Token URI');
      return;
    }

    if (!recipientAddress.trim()) {
      alert('Please enter a recipient address');
      return;
    }

    setIsLoading(true);

    try {
      const contracts = getCurrentContracts();
      const network = CURRENT_NETWORK === 'testnet' ? new StacksTestnet() : new StacksMainnet();

      const functionArgs = [
        standardPrincipalCV(recipientAddress),
        stringAsciiCV(tokenUri)
      ];

      const options = {
        network,
        contractAddress: contracts.nftCollection.split('.')[0],
        contractName: contracts.nftCollection.split('.')[1],
        functionName: 'mint',
        functionArgs,
        postConditionMode: PostConditionMode.Allow,
        onFinish: (data) => {
          console.log('Transaction submitted:', data);
          alert(`NFT minting transaction submitted! Transaction ID: ${data.txId}`);
          setTokenUri('');
          setRecipientAddress('');
          setIsLoading(false);
        },
        onCancel: () => {
          console.log('Transaction cancelled');
          setIsLoading(false);
        }
      };

      await openContractCall(options);
    } catch (error) {
      console.error('Error minting NFT:', error);
      alert('Error minting NFT: ' + error.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="mint-nft">
      <h2 className="mint-title">🚀 Mint New NFT</h2>
      <p className="mint-description">Create your unique digital asset on the blockchain</p>

      <div className="mint-form">
        <div className="input-group">
          <label htmlFor="recipientAddress" className="input-label">Recipient Address</label>
          <input
            id="recipientAddress"
            type="text"
            className="mint-input"
            placeholder="ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM"
            value={recipientAddress}
            onChange={(e) => setRecipientAddress(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="input-group">
          <label htmlFor="tokenUri" className="input-label">Token URI</label>
          <input
            id="tokenUri"
            type="text"
            className="mint-input"
            placeholder="https://example.com/metadata.json"
            value={tokenUri}
            onChange={(e) => setTokenUri(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <button
          className={`mint-button ${isLoading ? 'loading' : ''}`}
          onClick={handleMint}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Minting...
            </>
          ) : (
            <>
              ✨ Mint NFT
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default MintNFT;