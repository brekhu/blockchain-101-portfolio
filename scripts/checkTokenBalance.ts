import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const [signer] = await ethers.getSigners();

  const myToken = await ethers.getContractAt(
    "MyToken",
    "0x5F679788BA6875AF743c98aCCE493cE5E60C14eF"
  );

  const balance = await myToken.balanceOf(signer.address);
  console.log("Your address:", signer.address);
  console.log("Your token balance:", ethers.formatUnits(balance, 18));
}

main().catch(console.error);