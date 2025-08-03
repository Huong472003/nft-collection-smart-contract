# NFT Collection Project

A complete NFT collection smart contract deployed on Stacks blockchain with a React frontend.

## 🚀 Deployment Status

### ✅ Testnet (LIVE)
- **Contract Address**: `ST26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ41W3HXVN.nft-collection`
- **Deployer Address**: `ST26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ41W3HXVN`
- **Explorer**: [View on Testnet Explorer](https://explorer.stacks.co/txid/ST26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ41W3HXVN.nft-collection?chain=testnet)

### ⏳ Mainnet (PENDING)
- **Expected Address**: `SP26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ42AKDNQZ.nft-collection`
- **Status**: Waiting for wallet funding (needs ~0.02 STX)

## 🔑 Wallet Information
- **Mnemonic**: `stick spell must foster juice very arrive heart pair unfair action side sauce stone cash dismiss future coach guess social lock duck excite fine`
- **Testnet Address**: `ST26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ41W3HXVN`
- **Mainnet Address**: `SP26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ42AKDNQZ`

## 📋 Project Structure

```
project2_nft_collection/
├── contracts/
│   ├── nft-collection.clar      # Main NFT contract
│   └── traits/
│       └── nft-trait.clar       # SIP-009 NFT trait
├── frontend/                    # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── MintNFT.jsx     # Minting interface
│   │   │   ├── NFTGallery.jsx  # NFT display
│   │   │   └── WalletConnect.jsx # Wallet connection
│   │   └── config/
│   │       └── contracts.js     # Contract addresses
├── settings/                    # Clarinet network settings
├── deployments/                 # Deployment plans
└── Clarinet.toml               # Project configuration
```

## 🛠️ Setup & Development

### Prerequisites
- Node.js 16+
- Clarinet CLI
- Stacks Wallet (Hiro Wallet or Xverse)

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Contract Development
```bash
# Check contract syntax
clarinet check

# Run tests
clarinet test

# Deploy to testnet
clarinet deployments apply --testnet

# Deploy to mainnet (after funding wallet)
clarinet deployments apply --mainnet
```

## 🎯 Features

### Smart Contract
- **SIP-009 Compliant**: Standard NFT implementation
- **Owner-Only Minting**: Only contract deployer can mint
- **Metadata Support**: Token URI for off-chain metadata
- **Transfer Function**: Standard NFT transfers

### Frontend
- **Wallet Integration**: Connect with Stacks wallets
- **Minting Interface**: Mint NFTs directly from the UI
- **Network Support**: Testnet/Mainnet switching
- **Responsive Design**: Mobile-friendly interface

## 🔧 Contract Functions

### Public Functions
- `mint(recipient: principal, token-uri: string-ascii)` - Mint new NFT
- `transfer(token-id: uint, sender: principal, recipient: principal)` - Transfer NFT

### Read-Only Functions
- `get-last-token-id()` - Get the last minted token ID
- `get-token-uri(token-id: uint)` - Get token metadata URI
- `get-owner(token-id: uint)` - Get token owner

## 🌐 Usage

### Minting NFTs
1. Connect your Stacks wallet
2. Enter recipient address
3. Provide metadata URI (JSON file with NFT metadata)
4. Click "Mint NFT"
5. Confirm transaction in wallet

### Example Metadata JSON
```json
{
  "name": "My NFT #1",
  "description": "A unique digital collectible",
  "image": "https://example.com/image.png",
  "attributes": [
    {
      "trait_type": "Color",
      "value": "Blue"
    }
  ]
}
```

## 💰 Mainnet Deployment

To deploy to mainnet:

1. **Fund the wallet**: Send at least 0.02 STX to `SP26A3RQ7RW7XVQ0YM2YW3S14F2025TDQ42AKDNQZ`
2. **Run deployment**: `clarinet deployments apply --mainnet`
3. **Update frontend**: Change `CURRENT_NETWORK` to `'mainnet'` in `frontend/src/config/contracts.js`

## 🔗 Links
- [Stacks Documentation](https://docs.stacks.co/)
- [Clarinet Documentation](https://docs.hiro.so/clarinet)
- [SIP-009 NFT Standard](https://github.com/stacksgov/sips/blob/main/sips/sip-009/sip-009-nft-standard.md)
