import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("AttackerModule", (m) => {
  const attacker = m.contract("Attacker", ["0xD9E0C0b854a8c43810DBcE04c30404613Ec7e7d3"]);
  return { attacker };
});