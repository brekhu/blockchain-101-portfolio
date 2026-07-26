// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
 
contract AccessControlDemo {
    address public owner;
    string public message;
    uint256 public totalUpdates;
 
    constructor() {
        owner = msg.sender;
    }
 
    // MODIFIER — uses require to check permission
    modifier onlyOwner() {
        require(msg.sender == owner, "Not the owner");
        _;
    }
 
    // REQUIRE — checks a condition, stops with a message if false
    function setMessage(string memory _message) public onlyOwner {
        require(bytes(_message).length > 0, "Message cannot be empty");
        message = _message;
        totalUpdates += 1;
    }
 
    // REVERT — same idea as require, written using if + revert
    function setMessageStrict(string memory _message) public onlyOwner {
        if (bytes(_message).length == 0) {
            revert("Message cannot be empty");
        }
        message = _message;
        totalUpdates += 1;
    }
 
    // ASSERT — checks something that should always be true
    function checkInvariant() public view returns (bool) {
        assert(totalUpdates >= 0);
        return true;
    }
}
