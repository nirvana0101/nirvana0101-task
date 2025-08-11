require("@nomicfoundation/hardhat-toolbox");
require('dotenv').config();
/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      url: 'https://sepolia.infura.io/v3/3bdf99cf6d374ec08c4e4cfb8071ea05',
      accounts: [process.env.SEPOLIA_PRIVATE_KEY],
    },
  },
};
