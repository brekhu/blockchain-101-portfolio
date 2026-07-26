import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();

  const myToken = await ethers.getContractAt(
    "MyToken",
    "0x5F679788BA6875AF743c98aCCE493cE5E60C14eF"
  );

  const stakingPoolAddress = "0x099A4ab80afb9257C865C99FAc19F9891d5fC2F8";
  const poolBalance = await myToken.balanceOf(stakingPoolAddress);

  console.log("StakingPool token balance:", ethers.formatUnits(poolBalance, 18));
}

main().catch(console.error);