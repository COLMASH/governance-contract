# Governance Proposal Smart Contract

A simple, gas-efficient governance proposal system built with Solidity 0.8.28 and Hardhat. This contract allows users to create and view governance proposals on the Ethereum blockchain.

## Features

- ✅ Create governance proposals with title and description
- ✅ Retrieve individual proposals by ID
- ✅ Get all proposals
- ✅ Filter proposals by proposer address
- ✅ Gas-optimized with custom errors and calldata
- ✅ Full NatSpec documentation
- ✅ Comprehensive test suite (20 tests)
- ✅ Event emission for frontend integration

## Quick Start

```bash
# Install dependencies
npm install

# Compile contracts
npm run compile

# Run tests
npm test

# Deploy to local network
npm run node        # In separate terminal
npm run deploy
```

## Contract Overview

### Main Functions

```solidity
// Create a new proposal
function createProposal(string calldata _title, string calldata _description) external returns (uint256)

// Get specific proposal by ID
function getProposal(uint256 _id) external view returns (Proposal memory)

// Get all proposals
function getAllProposals() external view returns (Proposal[] memory)

// Get total proposal count
function getProposalCount() external view returns (uint256)

// Get proposals by proposer address
function getProposalsByProposer(address _proposer) external view returns (Proposal[] memory)
```

### Proposal Structure

```solidity
struct Proposal {
    uint256 id;
    string title;
    string description;
    address proposer;
    uint256 timestamp;
}
```

### Events

```solidity
event ProposalCreated(
    uint256 indexed id,
    address indexed proposer,
    string title,
    uint256 timestamp
);
```

## Deploying to Testnet

### 1. Install dotenv

```bash
npm install dotenv
```

### 2. Update hardhat.config.ts

```typescript
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "https://rpc.sepolia.org",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY || "",
  }
};

export default config;
```

### 3. Create .env file

```bash
PRIVATE_KEY=your_private_key_here
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key
```

**⚠️ IMPORTANT**: Add `.env` to your `.gitignore` file!

### 4. Get Testnet ETH

Get free Sepolia ETH from:
- https://sepoliafaucet.com/
- https://www.alchemy.com/faucets/ethereum-sepolia

### 5. Deploy

```bash
# Deploy to Sepolia testnet
npx hardhat run scripts/deploy.ts --network sepolia

# Verify on Etherscan
npx hardhat verify --network sepolia <CONTRACT_ADDRESS>
```

## Frontend Integration

### Using ethers.js v6

```typescript
import { ethers } from 'ethers';
import GovernanceProposalABI from './artifacts/contracts/GovernanceProposal.sol/GovernanceProposal.json';

const CONTRACT_ADDRESS = "0x..."; // Your deployed address

// Connect to contract
const provider = new ethers.BrowserProvider(window.ethereum);
const signer = await provider.getSigner();
const contract = new ethers.Contract(
  CONTRACT_ADDRESS,
  GovernanceProposalABI.abi,
  signer
);

// Create proposal
const tx = await contract.createProposal("Title", "Description");
await tx.wait();

// Get all proposals
const proposals = await contract.getAllProposals();

// Listen for new proposals
contract.on("ProposalCreated", (id, proposer, title, timestamp) => {
  console.log(`New proposal: ${title}`);
});
```

### ABI Location

After compilation, find the ABI at:
```
artifacts/contracts/GovernanceProposal.sol/GovernanceProposal.json
```

## Gas Estimates

- **Deployment**: ~1,184,698 gas
- **Create Proposal**: ~148,932 - 4,463,042 gas (varies with string length)
- **Read Functions**: Free (view functions)

## Testing

The contract includes 20 comprehensive tests covering:
- Deployment initialization
- Proposal creation with validation
- Event emission
- Data retrieval
- Edge cases (long strings, special characters, rapid creation)

```bash
npm test
```

## Project Structure

```
├── contracts/
│   ├── GovernanceProposal.sol    # Main contract
│   └── SimpleStorage.sol          # Example contract
├── scripts/
│   └── deploy.ts                  # Deployment script
├── test/
│   └── GovernanceProposal.test.ts # Test suite
├── artifacts/                     # Compiled contracts (gitignored)
├── typechain-types/               # TypeScript types (gitignored)
└── hardhat.config.ts              # Hardhat configuration
```

## Security Features

✅ Input validation with custom errors
✅ No external calls or reentrancy risks
✅ Immutable proposals (cannot be edited)
✅ Gas-optimized storage patterns
✅ Comprehensive test coverage

## Development

```bash
# Compile contracts
npm run compile

# Run tests with gas reporting
npm test

# Start local Hardhat node
npm run node

# Deploy to local network
npm run deploy

# Clean artifacts
npx hardhat clean
```

## Frontend Requirements

For the Next.js frontend, you'll need:

1. **Contract Address**: Save the deployed contract address
2. **ABI**: Export from `artifacts/contracts/GovernanceProposal.sol/GovernanceProposal.json`
3. **Web3 Library**: ethers.js v6 (recommended)
4. **Wallet**: MetaMask or WalletConnect

### Example Frontend Features

- 📝 Form to create proposals
- 📋 List view of all proposals
- 🔍 Filter by proposer
- 🔔 Real-time updates via events
- 👤 Display proposer addresses
- ⏰ Show timestamps

## Recommended Testnet

**Sepolia** is the recommended testnet because:
- Most actively maintained Ethereum testnet
- Good faucet availability
- Full tool support (MetaMask, Etherscan)
- Goerli is being deprecated

## License

MIT

## Resources

- [Hardhat Documentation](https://hardhat.org/docs)
- [Ethers.js v6 Docs](https://docs.ethers.org/v6/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
