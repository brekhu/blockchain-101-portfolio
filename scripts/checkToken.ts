import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();

  const nft = await ethers.getContractAt(
    "MyNFT",
    "0x42CE57D5b57786Dc56D8492756cA0271A074cB76"
  );

  const uri = await nft.tokenURI(0);
  console.log("Token #0 points to:", uri);
}

main().catch(console.error);