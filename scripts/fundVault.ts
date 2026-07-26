import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const signers = await ethers.getSigners();

  const vaultAsDepositor1 = await ethers.getContractAt(
    "VulnerableVault",
    "0xD9E0C0b854a8c43810DBcE04c30404613Ec7e7d3",
    signers[1]
  );
  const tx1 = await vaultAsDepositor1.deposit({ value: ethers.parseEther("5") });
  await tx1.wait();
  console.log("Depositor 1 deposited 5 ETH");

  const vaultAsDepositor2 = await ethers.getContractAt(
    "VulnerableVault",
    "0xD9E0C0b854a8c43810DBcE04c30404613Ec7e7d3",
    signers[2]
  );
  const tx2 = await vaultAsDepositor2.deposit({ value: ethers.parseEther("5") });
  await tx2.wait();
  console.log("Depositor 2 deposited 5 ETH");

  const vault = await ethers.getContractAt(
    "VulnerableVault",
    "0xD9E0C0b854a8c43810DBcE04c30404613Ec7e7d3"
  );
  const balance = await vault.getBalance();
  console.log("Vault total balance:", ethers.formatEther(balance), "ETH");
}

main().catch(console.error);