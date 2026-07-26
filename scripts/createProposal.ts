import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const daoVoting = await ethers.getContractAt(
    "DAOVoting",
    "0x32EA907DF4cF44AA66D6bc4F69203ed68C86B1bB"
  );

  const tx = await daoVoting.createProposal("Should we fund the new library wing?");
  await tx.wait();
  console.log("Proposal created.");
}

main().catch(console.error);