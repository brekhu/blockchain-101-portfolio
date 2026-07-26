import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("StakingPoolModule", (m) => {
  const tokenAddress = "0x5F679788BA6875AF743c98aCCE493cE5E60C14eF";
  const stakingPool = m.contract("StakingPool", [tokenAddress]);
  return { stakingPool };
});