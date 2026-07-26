import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const [signer] = await ethers.getSigners();

  const stakingPool = await ethers.getContractAt(
    "StakingPool",
    "0x099A4ab80afb9257C865C99FAc19F9891d5fC2F8"
  );

  const staked = await stakingPool.stakedBalance(signer.address);
  console.log("Your staked balance:", ethers.formatUnits(staked, 18));
}

main().catch(console.error);