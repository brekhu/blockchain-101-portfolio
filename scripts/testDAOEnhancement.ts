import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const dao = await ethers.getContractAt("DAOVoting", "0x83437ca57Bab47557E3665C59557332815495058");

  const tx1 = await dao.createProposal("Should we fund the new community garden?");
  await tx1.wait();

  const proposalId = 0;
  const tx2 = await dao.attachDocument(proposalId, "bafkreihg7gixrwlj37qvmposvn5ckb7gul6hq33l336q2uno4hys3mef5y");
  await tx2.wait();

  const proposal = await dao.getProposal(proposalId);
  console.log("Description:", proposal.description);
  console.log("Document CID:", proposal.documentCID);
}

main().catch(console.error);