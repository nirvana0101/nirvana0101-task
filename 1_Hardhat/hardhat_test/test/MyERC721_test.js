const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('MyERC721', function () {
  let myToken;
  let owner;
  beforeEach(async function () {
    [owner] = await ethers.getSigners();
    myToken = await ethers.deployContract('MyERC721');
  });
  it('应该返回正确的代币信息', async function () {
    expect(await myToken.name()).to.equal('MyERC721');
    expect(await myToken.symbol()).to.equal('MTK');
  });
});