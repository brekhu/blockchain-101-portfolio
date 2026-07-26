import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();
  const [signer] = await ethers.getSigners();

  const nft = await ethers.getContractAt(
    "MyNFT",
    "0x42CE57D5b57786Dc56D8492756cA0271A074cB76"
  );

  const tokenURI = "ipfs://bafkreig6rpijgsrlstemv7fhnbd2s7hv7gti6vhcld646fbvhn3emo2hdu";
  const tx = await nft.mintNFT(tokenURI);
  await tx.wait();

  console.log("Minted by:", signer.address);
  console.log("Token URI:", tokenURI);
}

main().catch(console.error);