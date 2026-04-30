const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AguaStaking Contract", function () {
  let stakingToken, stakingContract;
  let owner, user1, user2, admin, dao;

  // beforeEach(async function () {
  //   [owner, user1, user2, admin] = await ethers.getSigners();

  //   // Deploy AGUA token
  //   const AguaToken = await ethers.getContractFactory("AguaToken");
  //   stakingToken = await AguaToken.deploy("Agua Token", "AGUA");
  //   await stakingToken.waitForDeployment();

  //   // Mint tokens using BigInt
  //   await stakingToken.mint(user1.address, 1000n * 10n ** 18n);
  //   await stakingToken.mint(user2.address, 1000n * 10n ** 18n);
  //   await stakingToken.mint(owner.address, 10000n * 10n ** 18n);

  //   // Deploy Staking Contract
  //   const Staking = await ethers.getContractFactory("AguaStaking");
  //   stakingContract = await Staking.deploy(stakingToken.target);
  //   await stakingContract.waitForDeployment();

  //   // Deploy DAO
  //   const DAO = await ethers.getContractFactory("DAO");
  //   dao = await DAO.deploy(
  //     stakingToken.target, // AGUA
  //     stakingToken.target, // SAG dummy
  //     stakingToken.target, // SAU dummy
  //     admin.address        // Admin wallet
  //   );
  //   await dao.waitForDeployment();

  //   // Set DAO and Admin in staking contract
  //   await stakingContract.setDAOAddress(dao.target);
  //   await stakingContract.setAdminWallet(admin.address);

  //   // Register staking contract in DAO
  //   await dao.registerStakingContract(stakingContract.target, true);
  // });
beforeEach(async () => {
  [owner, user1, user2] = await ethers.getSigners();

  const Token = await ethers.getContractFactory("AguaToken");
  stakingToken = await Token.deploy("Agua Token", "AGUA");
  await stakingToken.waitForDeployment();

  const Staking = await ethers.getContractFactory("AguaStaking");
  stakingContract = await Staking.deploy(stakingToken.target);
  await stakingContract.waitForDeployment();

  // Set DAO + Admin (required for stake)
  await stakingContract.setDAOAddress(owner.address);
  await stakingContract.setAdminWallet(owner.address);

  // Mint tokens to users
  const amount = ethers.parseEther("10000");
  await stakingToken.mint(user1.address, amount);
  await stakingToken.mint(user2.address, amount);
});
 it("should allow users to stake tokens and record multiple stakes", async function () {
  const amount1 = ethers.parseEther("100");
  const amount2 = ethers.parseEther("50");

  await stakingToken.connect(user1).approve(stakingContract.target, amount1);
  await stakingContract.connect(user1).stake(amount1);

  await stakingToken.connect(user1).approve(stakingContract.target, amount2);
  await stakingContract.connect(user1).stake(amount2);

 
  
  const allData = await stakingContract.getAllStakingDetails();
  // console.log("allData",allData)
 
  // const allStakingData = await stakingContract.getAllStakingData();
  const [addrs, all] = await stakingContract.getAllStakingData();
  console.log("allStakingData1",addrs)
  console.log("allStakingData2",all)

  const stakes = await stakingContract.getStakesByUser(user1.address);
  // console.log("stakes by user", stakes)
  expect(stakes.length).to.equal(2);
  
});


  // it("should allow manual reward override by owner", async function () {
  //   const amount = 100n * 10n ** 18n;
  //   await stakingToken.connect(user1).approve(stakingContract.target, amount);
  //   await stakingContract.connect(user1).stake(amount);

  //   await stakingContract.setManualReward(user1.address, 0, 20);

  //   const reward = await stakingContract.getCurrentReward(user1.address, 0);
  //   expect(reward).to.equal(20);
  // });

  // it("should prevent withdrawal before 6 months", async function () {
  //   const amount = 100n * 10n ** 18n;
  //   await stakingToken.connect(user1).approve(stakingContract.target, amount);
  //   await stakingContract.connect(user1).stake(amount);

  //   await expect(stakingContract.connect(user1).withdraw(0))
  //     .to.be.revertedWith("Cannot withdraw before 6 months");
  // });

  // it("should allow withdrawal with correct reward after 6 months", async function () {
  //   const amount = 100n * 10n ** 18n;
  //   await stakingToken.connect(user1).approve(stakingContract.target, amount);
  //   await stakingContract.connect(user1).stake(amount);

  //   // Fast-forward 200 days
  //   await ethers.provider.send("evm_increaseTime", [200 * 24 * 3600]);
  //   await ethers.provider.send("evm_mine");

  //   const balanceBefore = await stakingToken.balanceOf(user1.address);
  //   await stakingContract.connect(user1).withdraw(0);
  //   const balanceAfter = await stakingToken.balanceOf(user1.address);

  //   // +6% reward
  //   expect(balanceAfter - balanceBefore).to.equal(amount + (amount * 6n) / 100n);
  // });

  // it("should allow DAO to transfer tokens to admin", async function () {
  //   const amount = 100n * 10n ** 18n;
  //   await stakingToken.connect(user1).approve(stakingContract.target, amount);
  //   await stakingContract.connect(user1).stake(amount);

  //   await stakingContract.connect(dao).transferToAdmin(amount);
  //   const adminBalance = await stakingToken.balanceOf(admin.address);
  //   expect(adminBalance).to.equal(amount);
  // });

  // it("should prevent non-DAO from transferring to admin", async function () {
  //   const amount = 100n * 10n ** 18n;
  //   await stakingToken.connect(user1).approve(stakingContract.target, amount);
  //   await stakingContract.connect(user1).stake(amount);

  //   await expect(stakingContract.connect(user1).transferToAdmin(amount))
  //     .to.be.revertedWith("Only DAO can call this");
  // });

  // it("should return all stakes of user", async function () {
  //   const amount1 = 100n * 10n ** 18n;
  //   const amount2 = 50n * 10n ** 18n;

  //   await stakingToken.connect(user1).approve(stakingContract.target, amount1);
  //   await stakingContract.connect(user1).stake(amount1);

  //   await stakingToken.connect(user1).approve(stakingContract.target, amount2);
  //   await stakingContract.connect(user1).stake(amount2);

  //   const stakes = await stakingContract.getStakesByUser(user1.address);
  //   console.log(stakes);
  //   expect(stakes.length).to.equal(2);
  //   expect(stakes[0].amount).to.equal(amount1);
  //   expect(stakes[1].amount).to.equal(amount2);
  // });
});
