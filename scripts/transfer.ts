import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const [deployer] = await ethers.getSigners();

  const recipientAddress = "0xA99DBFfEbdd4Bb8eC89804ce7e544FeD18F2C762"; // your recipient from last time

  const token = await ethers.getContractAt(
    "MyToken",
    "0x5F679788BA6875AF743c98aCCE493cE5E60C14eF"
  );

  console.log("Deployer:", deployer.address);
  console.log("Recipient:", recipientAddress);

  const supplyBefore = await token.totalSupply();
  console.log("Total supply before:", supplyBefore.toString());

  const beforeDeployer = await token.balanceOf(deployer.address);
  const beforeRecipient = await token.balanceOf(recipientAddress);
  console.log("Before — Deployer balance:", beforeDeployer.toString());
  console.log("Before — Recipient balance:", beforeRecipient.toString());

  const amount = ethers.parseUnits("50", 18);
  const tx = await token.transfer(recipientAddress, amount);
  await tx.wait();

  const afterDeployer = await token.balanceOf(deployer.address);
  const afterRecipient = await token.balanceOf(recipientAddress);
  console.log("After — Deployer balance:", afterDeployer.toString());
  console.log("After — Recipient balance:", afterRecipient.toString());

  const supplyAfter = await token.totalSupply();
  console.log("Total supply after:", supplyAfter.toString());
}

main().catch(console.error);