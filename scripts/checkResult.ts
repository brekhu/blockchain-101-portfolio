import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const daoVoting = await ethers.getContractAt(
    "DAOVoting",
    "0x32EA907DF4cF44AA66D6bc4F69203ed68C86B1bB"
  );

  const result = await daoVoting.getProposal(0);
  console.log("Description:", result[0]);
  console.log("Yes votes:", result[1].toString());
  console.log("No votes:", result[2].toString());
}

main().catch(console.error);