import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const [signer] = await ethers.getSigners();
  const daoVoting = await ethers.getContractAt(
    "DAOVoting",
    "0x32EA907DF4cF44AA66D6bc4F69203ed68C86B1bB"
  );

  const tx = await daoVoting.vote(0, true); // proposalId 0, voting "yes"
  await tx.wait();
  console.log("Vote cast by:", signer.address);
}

main().catch(console.error);