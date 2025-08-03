// Contract configuration for different networks
export const CONTRACTS = {
  testnet: {
    nftTrait: 'ST26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ41W3HXVN.nft-trait',
    nftCollection: 'ST26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ41W3HXVN.nft-collection',
    network: 'testnet'
  },
  mainnet: {
    nftTrait: 'SP26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ42AKDNQZ.nft-trait',
    nftCollection: 'SP26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ42AKDNQZ.nft-collection',
    network: 'mainnet'
  }
};

// Current environment - change this to 'mainnet' when ready
export const CURRENT_NETWORK = 'testnet';

// Get current contract addresses
export const getCurrentContracts = () => CONTRACTS[CURRENT_NETWORK];

// Wallet address for the deployer
export const DEPLOYER_ADDRESS = {
  testnet: 'ST26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ41W3HXVN',
  mainnet: 'SP26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ42AKDNQZ'
};
