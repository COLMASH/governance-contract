import hre from "hardhat";
import "@nomicfoundation/hardhat-toolbox";

async function main() {
  console.log("Deploying GovernanceProposal contract...");

  // Get the contract factory
  const GovernanceProposal = await hre.ethers.getContractFactory("GovernanceProposal");

  // Deploy the contract
  const governanceProposal = await GovernanceProposal.deploy();

  // Wait for deployment to complete
  await governanceProposal.waitForDeployment();

  const address = await governanceProposal.getAddress();

  console.log("GovernanceProposal deployed to:", address);
  console.log("\nSave this address for your frontend application!");
  console.log("\nTo verify on Etherscan (if deploying to testnet), run:");
  console.log(`npx hardhat verify --network <network-name> ${address}`);
}

// Execute deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
