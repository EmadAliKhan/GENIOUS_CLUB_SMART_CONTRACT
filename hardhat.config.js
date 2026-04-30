require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  // solidity: "0.8.28",
  solidity: {
    version: "0.8.28",
    settings: {
      optimizer: {
        enabled: true,
        runs: 50, // reduce contract size (recommended for big contracts)
      },
    },
  },
  networks: {
      amoy: {
      url: process.env.POLYGON_AMOY_RPC,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
};
