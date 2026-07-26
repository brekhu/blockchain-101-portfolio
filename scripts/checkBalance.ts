import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const [deployer] = await ethers.getSigners();
  console.log("Deployer address:", deployer.address);

  const token = await ethers.getContractAt(
    "MyToken",
    "0x5F679788BA6875AF743c98aCCE493cE5E60C14eF"
  );
  const balance = await token.balanceOf(deployer.address);
  console.log("Balance:", balance.toString());
}

main().catch(console.error);