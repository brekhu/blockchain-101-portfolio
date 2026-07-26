import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const signers = await ethers.getSigners();

  const vault = await ethers.getContractAt(
    "SecureVault",
    "0x3894CD5E388bFcc8EAd9B043efcA31f08686bDBb"
  );
  const attackerContract = await ethers.getContractAt(
    "AttackerV2",
    "0xa76F0A915d9087e9b15b0C58A5c627CDa794DCC3",
    signers[3]
  );

  const vaultBalanceBefore = await vault.getBalance();
  console.log("Vault balance BEFORE attack:", ethers.formatEther(vaultBalanceBefore), "ETH");

  try {
    const tx = await attackerContract.attack({ value: ethers.parseEther("1") });
    await tx.wait();
    console.log("Attack transaction succeeded (unexpected!)");
  } catch (err) {
    console.log("Attack transaction reverted, as expected.");
  }

  const vaultBalanceAfter = await vault.getBalance();
  const stolen = await attackerContract.stolenBalance();

  console.log("Vault balance AFTER attack:", ethers.formatEther(vaultBalanceAfter), "ETH");
  console.log("Attacker contract now holds:", ethers.formatEther(stolen), "ETH");
}

main().catch(console.error);