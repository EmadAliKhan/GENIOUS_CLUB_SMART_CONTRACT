const hre = require("hardhat");

async function main() {
  const Token = await hre.ethers.getContractFactory("MockUSDT");
  const token = await Token.deploy();

  await token.waitForDeployment();

  console.log("Mock USDT deployed at:", await token.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});