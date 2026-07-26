import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const signers = await ethers.getSigners();
  const secondAccount = signers[1];

  console.log("Voting from address:", secondAccount.address);

  const daoVoting = await ethers.getContractAt(
    "DAOVoting",
    "0x523c3b7744590Df3298D5b8019E2e1a5b8d3Cca7",
    secondAccount
  );

  const tx = await daoVoting.vote(0, true);
  await tx.wait();
  console.log("Vote cast by:", secondAccount.address);
}

main().catch(console.error);