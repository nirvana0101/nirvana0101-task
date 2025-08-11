const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('MyToken', function () {
  let myToken;
  let owner;
  const INIT_SUPPLY = ethers.parseUnits('1000000', 18); // 100万代币

  beforeEach(async function () {
    [owner] = await ethers.getSigners();
    myToken = await ethers.deployContract('MyToken', [INIT_SUPPLY]);
  });

  it('应该正确分配初始供应量', async function () {
    expect(await myToken.balanceOf(owner.address)).to.equal(INIT_SUPPLY);
  });

  it('应该返回正确的代币信息', async function () {
    expect(await myToken.name()).to.equal('MyToken');
    expect(await myToken.symbol()).to.equal('MTK');
    expect(await myToken.decimals()).to.equal(18);
  });
});