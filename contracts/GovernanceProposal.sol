// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

/**
 * @title GovernanceProposal
 * @author Miguel Santana
 * @notice A simple governance proposal system for submitting and viewing proposals
 * @dev This contract stores proposals on-chain and emits events for frontend consumption
 */
contract GovernanceProposal {
    /// @notice Represents a governance proposal
    struct Proposal {
        uint256 id;
        string title;
        string description;
        address proposer;
        uint256 timestamp;
    }

    /// @notice Array storing all proposals
    Proposal[] private proposals;

    /// @notice Counter for proposal IDs
    uint256 private proposalCount;

    /// @notice Emitted when a new proposal is created
    /// @param id The unique identifier of the proposal
    /// @param proposer The address of the proposal creator
    /// @param title The title of the proposal
    /// @param timestamp The block timestamp when the proposal was created
    event ProposalCreated(
        uint256 indexed id,
        address indexed proposer,
        string title,
        uint256 timestamp
    );

    /// @notice Error thrown when proposal title is empty
    error EmptyTitle();

    /// @notice Error thrown when proposal description is empty
    error EmptyDescription();

    /// @notice Error thrown when proposal ID is invalid
    error InvalidProposalId();

    /**
     * @notice Creates a new governance proposal
     * @dev Validates input and emits ProposalCreated event
     * @param _title The title of the proposal (must not be empty)
     * @param _description The description of the proposal (must not be empty)
     * @return id The ID of the newly created proposal
     */
    function createProposal(
        string calldata _title,
        string calldata _description
    ) external returns (uint256) {
        // Input validation
        if (bytes(_title).length == 0) revert EmptyTitle();
        if (bytes(_description).length == 0) revert EmptyDescription();

        // Create proposal in memory
        Proposal memory newProposal = Proposal({
            id: proposalCount,
            title: _title,
            description: _description,
            proposer: msg.sender,
            timestamp: block.timestamp
        });

        // Store proposal
        proposals.push(newProposal);

        // Emit event for frontend
        emit ProposalCreated(
            proposalCount,
            msg.sender,
            _title,
            block.timestamp
        );

        // Increment counter and return ID
        return proposalCount++;
    }

    /**
     * @notice Retrieves a specific proposal by ID
     * @param _id The ID of the proposal to retrieve
     * @return Proposal struct containing all proposal data
     */
    function getProposal(uint256 _id) external view returns (Proposal memory) {
        if (_id >= proposalCount) revert InvalidProposalId();
        return proposals[_id];
    }

    /**
     * @notice Retrieves all proposals
     * @dev Returns a memory array of all proposals - use pagination for large datasets
     * @return Array of all Proposal structs
     */
    function getAllProposals() external view returns (Proposal[] memory) {
        return proposals;
    }

    /**
     * @notice Gets the total number of proposals
     * @return The total count of proposals created
     */
    function getProposalCount() external view returns (uint256) {
        return proposalCount;
    }

    /**
     * @notice Gets proposals by a specific proposer
     * @dev Filters proposals by proposer address
     * @param _proposer The address of the proposer
     * @return Array of Proposal structs created by the specified proposer
     */
    function getProposalsByProposer(
        address _proposer
    ) external view returns (Proposal[] memory) {
        // Count proposals by proposer
        uint256 count = 0;
        for (uint256 i = 0; i < proposals.length; i++) {
            if (proposals[i].proposer == _proposer) {
                count++;
            }
        }

        // Create result array
        Proposal[] memory result = new Proposal[](count);
        uint256 index = 0;

        // Populate result array
        for (uint256 i = 0; i < proposals.length; i++) {
            if (proposals[i].proposer == _proposer) {
                result[index] = proposals[i];
                index++;
            }
        }

        return result;
    }
}
