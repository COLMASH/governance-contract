import { expect } from "chai";
import hre from "hardhat";
import "@nomicfoundation/hardhat-toolbox";
import type { GovernanceProposal } from "../typechain-types";
import { GovernanceProposal__factory } from "../typechain-types/factories/GovernanceProposal__factory";
import { SignerWithAddress } from "@nomicfoundation/hardhat-ethers/signers";

const { ethers } = hre;

describe("GovernanceProposal", function () {
  let governanceProposal: GovernanceProposal;
  let owner: SignerWithAddress;
  let addr1: SignerWithAddress;
  let addr2: SignerWithAddress;

  beforeEach(async function () {
    // Get signers
    [owner, addr1, addr2] = await ethers.getSigners();

    // Deploy contract using typechain factory
    const factory = new GovernanceProposal__factory(owner);
    governanceProposal = await factory.deploy();
    await governanceProposal.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should initialize with zero proposals", async function () {
      expect(await governanceProposal.getProposalCount()).to.equal(0);
    });

    it("Should return empty array for getAllProposals", async function () {
      const proposals = await governanceProposal.getAllProposals();
      expect(proposals.length).to.equal(0);
    });
  });

  describe("Creating Proposals", function () {
    it("Should create a proposal with valid data", async function () {
      const title = "Improve Protocol Governance";
      const description = "This proposal aims to improve the governance process";

      const tx = await governanceProposal.createProposal(title, description);
      const receipt = await tx.wait();

      // Check proposal count
      expect(await governanceProposal.getProposalCount()).to.equal(1);

      // Check event emission
      const event = receipt?.logs[0];
      expect(event).to.not.be.undefined;
    });

    it("Should emit ProposalCreated event with correct parameters", async function () {
      const title = "Test Proposal";
      const description = "Test Description";

      await expect(governanceProposal.createProposal(title, description))
        .to.emit(governanceProposal, "ProposalCreated")
        .withArgs(0, owner.address, title, await (async () => {
          const block = await ethers.provider.getBlock('latest');
          return block!.timestamp + 1; // Next block timestamp
        })());
    });

    it("Should increment proposal IDs correctly", async function () {
      await governanceProposal.createProposal("Proposal 1", "Description 1");
      await governanceProposal.createProposal("Proposal 2", "Description 2");
      await governanceProposal.createProposal("Proposal 3", "Description 3");

      expect(await governanceProposal.getProposalCount()).to.equal(3);
    });

    it("Should revert when title is empty", async function () {
      await expect(
        governanceProposal.createProposal("", "Description")
      ).to.be.revertedWithCustomError(governanceProposal, "EmptyTitle");
    });

    it("Should revert when description is empty", async function () {
      await expect(
        governanceProposal.createProposal("Title", "")
      ).to.be.revertedWithCustomError(governanceProposal, "EmptyDescription");
    });

    it("Should store proposer address correctly", async function () {
      await governanceProposal.connect(addr1).createProposal("Proposal", "Description");

      const proposal = await governanceProposal.getProposal(0);
      expect(proposal.proposer).to.equal(addr1.address);
    });

    it("Should store timestamp correctly", async function () {
      const tx = await governanceProposal.createProposal("Proposal", "Description");
      const receipt = await tx.wait();
      const block = await ethers.provider.getBlock(receipt!.blockNumber);

      const proposal = await governanceProposal.getProposal(0);
      expect(proposal.timestamp).to.equal(block!.timestamp);
    });
  });

  describe("Retrieving Proposals", function () {
    beforeEach(async function () {
      // Create test proposals
      await governanceProposal.connect(owner).createProposal(
        "Owner Proposal 1",
        "Description 1"
      );
      await governanceProposal.connect(addr1).createProposal(
        "Addr1 Proposal 1",
        "Description 2"
      );
      await governanceProposal.connect(owner).createProposal(
        "Owner Proposal 2",
        "Description 3"
      );
    });

    it("Should get a specific proposal by ID", async function () {
      const proposal = await governanceProposal.getProposal(0);

      expect(proposal.id).to.equal(0);
      expect(proposal.title).to.equal("Owner Proposal 1");
      expect(proposal.description).to.equal("Description 1");
      expect(proposal.proposer).to.equal(owner.address);
    });

    it("Should revert when getting proposal with invalid ID", async function () {
      await expect(
        governanceProposal.getProposal(999)
      ).to.be.revertedWithCustomError(governanceProposal, "InvalidProposalId");
    });

    it("Should get all proposals", async function () {
      const proposals = await governanceProposal.getAllProposals();

      expect(proposals.length).to.equal(3);
      expect(proposals[0].title).to.equal("Owner Proposal 1");
      expect(proposals[1].title).to.equal("Addr1 Proposal 1");
      expect(proposals[2].title).to.equal("Owner Proposal 2");
    });

    it("Should get proposal count correctly", async function () {
      expect(await governanceProposal.getProposalCount()).to.equal(3);
    });

    it("Should get proposals by specific proposer", async function () {
      const ownerProposals = await governanceProposal.getProposalsByProposer(owner.address);
      const addr1Proposals = await governanceProposal.getProposalsByProposer(addr1.address);

      expect(ownerProposals.length).to.equal(2);
      expect(addr1Proposals.length).to.equal(1);
      expect(ownerProposals[0].title).to.equal("Owner Proposal 1");
      expect(ownerProposals[1].title).to.equal("Owner Proposal 2");
      expect(addr1Proposals[0].title).to.equal("Addr1 Proposal 1");
    });

    it("Should return empty array for proposer with no proposals", async function () {
      const addr2Proposals = await governanceProposal.getProposalsByProposer(addr2.address);
      expect(addr2Proposals.length).to.equal(0);
    });
  });

  describe("Data Integrity", function () {
    it("Should maintain proposal data integrity", async function () {
      const title = "Data Integrity Test";
      const description = "Testing that all data is stored correctly";

      await governanceProposal.connect(addr1).createProposal(title, description);

      const proposal = await governanceProposal.getProposal(0);

      expect(proposal.id).to.equal(0);
      expect(proposal.title).to.equal(title);
      expect(proposal.description).to.equal(description);
      expect(proposal.proposer).to.equal(addr1.address);
      expect(proposal.timestamp).to.be.gt(0);
    });

    it("Should handle multiple proposals from different users", async function () {
      await governanceProposal.connect(owner).createProposal("Owner", "Owner desc");
      await governanceProposal.connect(addr1).createProposal("Addr1", "Addr1 desc");
      await governanceProposal.connect(addr2).createProposal("Addr2", "Addr2 desc");

      const proposals = await governanceProposal.getAllProposals();

      expect(proposals[0].proposer).to.equal(owner.address);
      expect(proposals[1].proposer).to.equal(addr1.address);
      expect(proposals[2].proposer).to.equal(addr2.address);
    });
  });

  describe("Edge Cases", function () {
    it("Should handle long titles and descriptions", async function () {
      const longTitle = "A".repeat(1000);
      const longDescription = "B".repeat(5000);

      await governanceProposal.createProposal(longTitle, longDescription);

      const proposal = await governanceProposal.getProposal(0);
      expect(proposal.title).to.equal(longTitle);
      expect(proposal.description).to.equal(longDescription);
    });

    it("Should handle special characters in title and description", async function () {
      const title = "Proposal with émojis 🚀 and spëcial chârs";
      const description = "Description with symbols: @#$%^&*()";

      await governanceProposal.createProposal(title, description);

      const proposal = await governanceProposal.getProposal(0);
      expect(proposal.title).to.equal(title);
      expect(proposal.description).to.equal(description);
    });

    it("Should handle rapid proposal creation", async function () {
      const promises = [];
      for (let i = 0; i < 10; i++) {
        promises.push(
          governanceProposal.createProposal(`Proposal ${i}`, `Description ${i}`)
        );
      }

      await Promise.all(promises);

      expect(await governanceProposal.getProposalCount()).to.equal(10);
    });
  });
});
