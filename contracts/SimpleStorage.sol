// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract SimpleStorage {
    uint256 private storedData;

    event DataStored(uint256 newValue);

    function set(uint256 value) public {
        storedData = value;
        emit DataStored(value);
    }

    function get() public view returns (uint256) {
        return storedData;
    }
}
