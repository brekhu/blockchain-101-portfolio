import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const [signer] = await ethers.getSigners();

  const myToken = await ethers.getContractAt(
    "MyToken",
    "0x5F679788BA6875AF743c98aCCE493cE5E60C14eF"
  );

  const stakingPoolAddress = "0x099A4ab80afb9257C865C99FAc19F9891d5fC2F8";
  const fundAmount = ethers.parseUnits("100", 18); // 1000 tokens as reward budget

  const tx = await myToken.transfer(stakingPoolAddress, fundAmount);
  await tx.wait();

  console.log("Funded StakingPool with 1000 tokens.");
}

main().catch(console.error);