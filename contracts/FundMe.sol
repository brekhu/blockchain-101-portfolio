// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract FundMe {
    mapping(address => uint) public addressToAmountFunded;

    function fund() public payable {
        addressToAmountFunded[msg.sender] += msg.value;
    }

    function getBalance() public view returns (uint) {
        return address(this).balance;
    }
}