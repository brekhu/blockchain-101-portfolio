# Blockchain 101 — Full Course Portfolio

A collection of smart contracts and decentralized applications built while learning blockchain development, from basic tokens through oracles, decentralized storage, and enhanced DApps.

**Stack:** Solidity · Hardhat 3 · Ethers.js v6 · Ganache · IPFS (Pinata)

## Projects

**Tokens & NFTs**
- `MyToken.sol` — a standard ERC-20 token
- `MyNFT.sol` — NFT minting with IPFS-hosted metadata

**DeFi**
- `StakingPool.sol` — a simple token staking and reward system

**Governance**
- `DAOVoting.sol` — a proposal and voting system, later enhanced to link IPFS-hosted documents to each proposal via a stored CID

**Security**
- `VulnerableVault.sol` / `Attacker.sol` — a working reentrancy exploit
- `SecureVault.sol` — the same contract, fixed against that exploit

**Oracles**
- `MockOracle.sol` / `DataConsumer.sol` — a simulated oracle pattern, where one contract holds trusted external data and a second contract reads it

**Decentralized Storage**
- `scripts/uploadToIPFS.ts` / `retrieveFromIPFS.ts` — uploading and retrieving files on IPFS by content hash (CID), independent of any single server

## Running These Projects

```bash
npm install
npx hardhat compile
npx hardhat ignition deploy ignition/modules/<ModuleName>.ts --network ganache
```

Each contract has a matching Ignition deployment module under `ignition/modules/`, and most have an example interaction script under `scripts/`.

## About This Repository

This project was built as part of a hands-on Blockchain 101 course, progressing from fundamental Solidity concepts through DeFi, security auditing, oracles, and decentralized file storage.