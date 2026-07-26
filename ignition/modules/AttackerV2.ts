import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("AttackerV2Module", (m) => {
  const attacker = m.contract("AttackerV2", ["0x3894CD5E388bFcc8EAd9B043efcA31f08686bDBb"]);
  return { attacker };
});