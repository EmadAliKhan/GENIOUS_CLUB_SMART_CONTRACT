const hre = require("hardhat");

async function main() {
  const Contract = await hre.ethers.getContractFactory("GeniosClubDai");

  const USDT_ADDRESS = "0x29E89A10ab263BDEa6b02Ef6C00d10daF5765d99";

  const id0 = "0xf629AE69C2E88657c14596f22B3b8fB5456d0c16";
  0xf629AE69C2E88657c14596f22B3b8fB5456d0c16
  const academy = "0xf629AE69C2E88657c14596f22B3b8fB5456d0c16";

  const contract = await Contract.deploy(
    id0,
    USDT_ADDRESS,
    academy
  );

  await contract.waitForDeployment();

  console.log("Main contract:", await contract.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});