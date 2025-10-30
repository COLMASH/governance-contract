# Deployment Guide

## Step 1: Setup Environment Variables

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
cp .env.example .env
```

Then edit `.env` with your actual values:

### Required Variables

#### 1. PRIVATE_KEY
Your wallet's private key (the account that will deploy the contract).

**How to get it:**
- Open MetaMask
- Click on your account
- Click "Account Details"
- Click "Export Private Key"
- Enter your password
- Copy the private key (remove the `0x` prefix if present)

**⚠️ SECURITY WARNING:**
- NEVER share your private key
- NEVER commit `.env` to git (it's already in `.gitignore`)
- Use a test account, not your main wallet

#### 2. SEPOLIA_RPC_URL
The RPC endpoint to connect to Sepolia testnet.

**Option A: Alchemy (Recommended)**
1. Go to https://www.alchemy.com/
2. Sign up for free account
3. Create a new app (select "Ethereum" and "Sepolia")
4. Copy the HTTPS URL (looks like: `https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY`)

**Option B: Infura**
1. Go to https://www.infura.io/
2. Sign up and create a new project
3. Use: `https://sepolia.infura.io/v3/YOUR_PROJECT_ID`

**Option C: Public RPC (less reliable)**
```
SEPOLIA_RPC_URL=https://rpc.sepolia.org
```

#### 3. ETHERSCAN_API_KEY (Optional, for verification)
1. Go to https://etherscan.io/
2. Sign up/login
3. Go to https://etherscan.io/myapikey
4. Create a new API key

## Step 2: Get Testnet ETH

You need Sepolia ETH to pay for gas fees.

**Free Sepolia Faucets:**
- https://sepoliafaucet.com/
- https://www.alchemy.com/faucets/ethereum-sepolia
- https://faucet.quicknode.com/ethereum/sepolia

You'll need your wallet address (not private key). Get it from MetaMask.

## Step 3: Deploy the Contract

```bash
# Deploy to Sepolia testnet
npx hardhat run scripts/deploy.ts --network sepolia
```

**Expected output:**
```
Deploying GovernanceProposal contract...
GovernanceProposal deployed to: 0x1234567890abcdef...

Save this address for your frontend application!
```

**Save the contract address!** You'll need it for your Next.js frontend.

## Step 4: Verify on Etherscan (Optional)

```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS>
```

Replace `<CONTRACT_ADDRESS>` with the address from Step 3.

Once verified, you can view your contract on Etherscan:
`https://sepolia.etherscan.io/address/<CONTRACT_ADDRESS>`

## Step 5: Export ABI for Frontend

The contract ABI is automatically generated after compilation at:
```
artifacts/contracts/GovernanceProposal.sol/GovernanceProposal.json
```

Copy this file to your Next.js project.

## Troubleshooting

### Error: insufficient funds
- You need Sepolia ETH in your wallet
- Get some from the faucets listed above

### Error: invalid private key
- Make sure you copied the full private key
- Remove the `0x` prefix if present
- Check for extra spaces

### Error: missing trie node
- Your RPC provider might be having issues
- Try a different RPC URL (Alchemy, Infura, or public)

### TypeScript error in deploy.ts
- The `import { ethers } from "hardhat"` is correct
- The error is a TypeScript linting issue that doesn't affect runtime
- The script will work fine when you run it

## Testing Locally First (Recommended)

Before deploying to testnet, test locally:

```bash
# Terminal 1: Start local Hardhat node
npm run node

# Terminal 2: Deploy to local network
npx hardhat run scripts/deploy.ts --network localhost
```

This gives you a local blockchain with test accounts funded with ETH.

## Deployment Cost Estimate

- Sepolia testnet: ~$0 (testnet ETH is free)
- Gas used: ~1,184,698 gas
- Mainnet (if deployed later): ~$20-100 depending on gas prices

## Next Steps

1. Save the deployed contract address
2. Copy the ABI to your Next.js project
3. Build the frontend to interact with your contract
4. Test creating and viewing proposals

## Networks Configured

- `sepolia` - Ethereum Sepolia testnet (recommended)
- `goerli` - Ethereum Goerli testnet (being deprecated)
- `localhost` - Local Hardhat network (for testing)

## Important Files

- `.env` - Your environment variables (NEVER commit!)
- `.env.example` - Template for environment variables
- `hardhat.config.ts` - Network configuration
- `scripts/deploy.ts` - Deployment script
- `artifacts/` - Contains compiled contract and ABI

## Security Checklist

- [ ] `.env` is in `.gitignore`
- [ ] Using a test wallet, not your main wallet
- [ ] Private key is kept secret
- [ ] Contract address is saved
- [ ] Contract is verified on Etherscan (optional but recommended)
