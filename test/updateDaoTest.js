
// // // describe("Complete DAO + Staking Flow", function () {
// // //   let owner, user1, user2;
// // //   let agua, sag, sau;
// // //   let staking, dao;
// // //   const stakeAmount = ethers.parseEther("1000");

// // //   beforeEach(async function () {
// // //     [owner, user1, user2] = await ethers.getSigners();

// // //     // ---------------- Deploy Tokens ----------------
// // //     const Token = await ethers.getContractFactory("ERC20Mock");
// // //     agua = await Token.deploy("Agua Token", "AGUA"); 
// // //     await agua.waitForDeployment(); // ensures .address is available
// // //     sag = await Token.deploy("Silver Token", "SAG");
// // //     await sag.waitForDeployment();
// // //     sau = await Token.deploy("Gold Token", "SAU");
// // //     await sau.waitForDeployment();

// // //     // Mint tokens
// // //     await sag.mint(owner.address, ethers.parseEther("10000")); // treasury
// // //     await sau.mint(owner.address, ethers.parseEther("10000")); // treasury
// // //     await sag.mint(user1.address, stakeAmount); 
// // //     await sag.mint(user2.address, stakeAmount); 
// // //     await agua.mint(user1.address, ethers.parseEther("100")); 
// // //     await agua.mint(user2.address, ethers.parseEther("100")); 

// // //     // ---------------- Deploy DAO ----------------
// // //     const DAO = await ethers.getContractFactory("DAOContract");
// // //     dao = await DAO.deploy(agua.getAddress(), owner.address); // Correct usage
// // //     await dao.waitForDeployment();

// // //     // ---------------- Deploy Staking ----------------
// // //     const Staking = await ethers.getContractFactory("TokenStakingWithDAO");
// // //     staking = await Staking.deploy(sag.getAddress());
// // //     await staking.waitForDeployment();

// // //     // Set DAO in staking
// // //     await staking.setDAOAddress(dao.getAddress());

// // //     // Register staking in DAO
// // //     await dao.addStakingContract(staking.getAddress());
// // //   });

// // //   it("User stakes and receives DAO approval", async function () {
// // //     await sag.connect(user1).approve(staking.getAddress(), stakeAmount);
// // //     await staking.connect(user1).stake(stakeAmount);

// // //     const stake = await staking.stakes(user1.address);
// // //     expect(stake.amount).to.equal(stakeAmount);
// // //     expect(stake.isStaked).to.be.true;
// // //   });

// // //   it("Admin creates proposal and users vote", async function () {
// // //     await sag.connect(user1).approve(staking.getAddress(), stakeAmount);
// // //     await staking.connect(user1).stake(stakeAmount);

// // //     const duration = 3600;
// // //     await dao.createProposal("SAG", sag.getAddress(), ethers.parseEther("500"), duration);

// // //     await agua.connect(user1).approve(dao.getAddress(), ethers.parseEther("50"));
// // //     await agua.connect(user2).approve(dao.getAddress(), ethers.parseEther("50"));

// // //     await dao.connect(user1).vote(1, true, ethers.parseEther("50"));
// // //     await dao.connect(user2).vote(1, false, ethers.parseEther("30"));

// // //     const proposal = await dao.proposals(1);
// // //     expect(proposal.yesVotes).to.equal(ethers.parseEther("50"));
// // //     expect(proposal.noVotes).to.equal(ethers.parseEther("30"));
// // //   });

// // // it("Execute proposal transfers tokens to admin", async function () {
// // //     await sag.connect(user1).approve(staking.getAddress(), stakeAmount);
// // //     await staking.connect(user1).stake(stakeAmount);

// // //     const duration = 3600;
// // //     await dao.createProposal("SAG", sag.getAddress(), ethers.parseEther("500"), duration);

// // //     await agua.connect(user1).approve(dao.getAddress(), ethers.parseEther("100"));
// // //     await dao.connect(user1).vote(1, true, ethers.parseEther("100"));

// // //     // Fast-forward time
// // //     await ethers.provider.send("evm_increaseTime", [duration + 1]);
// // //     await ethers.provider.send("evm_mine", []);

// // //     // Mint tokens to DAO treasury so it can transfer
// // //     await sag.mint(dao.getAddress(), ethers.parseEther("500"));

// // //     const adminBalanceBefore = await sag.balanceOf(owner.address);
// // //     await dao.connect(owner).executeProposal(1);
// // //     const adminBalanceAfter = await sag.balanceOf(owner.address);

// // //     expect(adminBalanceAfter - adminBalanceBefore).to.equal(ethers.parseEther("500"));
// // // });

// // // });
// //completely working
// // const { expect } = require("chai");
// // const { ethers, network } = require("hardhat");

// // describe("Agua DAO & Staking Integration", function () {
// //   let owner, user1, user2, admin;
// //   let AguaToken, aguaToken, Staking, staking, DAO, dao;

// //   beforeEach(async () => {
// //     [owner, user1, user2, admin] = await ethers.getSigners();

// //     // 1️⃣ Deploy AGUA Token
// //     AguaToken = await ethers.getContractFactory("AguaToken");
// //     aguaToken = await AguaToken.deploy("Agua Token", "AGUA");
// //     await aguaToken.waitForDeployment();
// //     const aguaTokenAddress = await aguaToken.getAddress();
// //     console.log("AGUA Token deployed at:", aguaTokenAddress);

// //     // Mint tokens to users
// //     await aguaToken.mint(user1.address, ethers.parseEther("10000"));
// //     await aguaToken.mint(user2.address, ethers.parseEther("10000"));
// //     await aguaToken.mint(owner.address, ethers.parseEther("10000"));

// //     // 2️⃣ Deploy Staking Contract
// //     Staking = await ethers.getContractFactory("AguaStaking");
// //     staking = await Staking.deploy(aguaTokenAddress);
// //     await staking.waitForDeployment();
// //     const stakingAddress = await staking.getAddress();
// //     console.log("Staking deployed at:", stakingAddress);

// //     // 3️⃣ Deploy DAO Contract
// //     DAO = await ethers.getContractFactory("DAO");
// //     dao = await DAO.deploy(
// //       aguaTokenAddress, // AGUA
// //       aguaTokenAddress, // SAG (test)
// //       aguaTokenAddress, // SAU (test)
// //       admin.address     // admin wallet
// //     );
// //     await dao.waitForDeployment();
// //     const daoAddress = await dao.getAddress();
// //     console.log("DAO deployed at:", daoAddress);

// //     // Link DAO with Staking
// //     await staking.setDAOAddress(daoAddress);
// //     await staking.setAdminWallet(admin.address);

// //     // ✅ Fund DAO with tokens and ETH
// //     await aguaToken.transfer(daoAddress, ethers.parseEther("1000"));
// //     await owner.sendTransaction({ to: daoAddress, value: ethers.parseEther("2") });
// //     console.log("✅ DAO funded with 1000 AGUA & 2 ETH for treasury");

// //     // Confirm balances
// //     expect(await aguaToken.balanceOf(daoAddress)).to.equal(ethers.parseEther("1000"));
// //   });

// //   it("should transfer ETH and all tokens to new DAO during upgrade", async function () {
// //     const daoAddress = await dao.getAddress();
// //     console.log("DAO Address:", daoAddress);

// //     // ✅ Check balances before upgrade
// //     const ethBalanceBefore = await ethers.provider.getBalance(daoAddress);
// //     const aguaBalanceBefore = await aguaToken.balanceOf(daoAddress);
// //     console.log(`ETH before: ${ethers.formatEther(ethBalanceBefore)}, AGUA before: ${ethers.formatEther(aguaBalanceBefore)}`);

// //     expect(aguaBalanceBefore).to.equal(ethers.parseEther("1000"));

// //     // 1️⃣ User stakes 1000 AGUA
// //     const stakeAmount = ethers.parseEther("1000");
// //     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
// //     await staking.connect(user1).stake(stakeAmount);
// //     // Set minimum stake duration
// //   await dao.connect(owner).setMinStakeDuration(1);
// //     // 2️⃣ Create & vote proposal
// //     await dao.connect(owner).createProposal(
// //       "Upgrade DAO",
// //       await staking.getAddress(),
// //       ethers.parseEther("50"),
// //       60
// //     );

// //     const proposalId = 1;
// //     await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));
// //     await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));

// //     await network.provider.send("evm_increaseTime", [120]);
// //     await network.provider.send("evm_mine");

// //     console.log("✅ Proposal voting phase ended");

// //     // 3️⃣ Deploy New DAO (receiver)
// //     const NewDAO = await ethers.getContractFactory("DAO");
// //     const newDao = await NewDAO.deploy(
// //       await aguaToken.getAddress(),
// //       await aguaToken.getAddress(),
// //       await aguaToken.getAddress(),
// //       admin.address
// //     );
// //     await newDao.waitForDeployment();
// //     const newDaoAddress = await newDao.getAddress();
// //     console.log("New DAO deployed at:", newDaoAddress);

// //     // 4️⃣ Upgrade DAO → transfer all ETH & AGUA to new DAO
// //     await expect(dao.connect(owner).upgradeDAO(newDaoAddress))
// //       .to.emit(dao, "ContractUpgraded")
// //       .withArgs(newDaoAddress);

// //     console.log("✅ Upgrade executed, checking balances...");

// //     // ✅ Check balances after upgrade
// //     const oldDaoAgua = await aguaToken.balanceOf(daoAddress);
// //     const newDaoAgua = await aguaToken.balanceOf(newDaoAddress);
// //     const newDaoEth = await ethers.provider.getBalance(newDaoAddress);

// //     console.log(`Old DAO AGUA: ${ethers.formatEther(oldDaoAgua)}`);
// //     console.log(`New DAO AGUA: ${ethers.formatEther(newDaoAgua)}`);
// //     console.log(`New DAO ETH: ${ethers.formatEther(newDaoEth)}`);

// //     // ✅ All tokens & ETH moved
// //     expect(newDaoAgua).to.be.greaterThan(0n);
// //     expect(newDaoEth).to.be.greaterThan(0n);
// //     expect(oldDaoAgua).to.equal(0n);

// //     console.log("✅ DAO upgraded and balances transferred successfully!");
    
// //   });
  
// // });
// const { expect } = require("chai");
// const { ethers, network } = require("hardhat");

// describe("Agua DAO & Staking Integration", function () {
//   let owner, user1, user2, admin, newDAO;
//   let AguaToken, aguaToken, Staking, staking, DAO, dao;

//   beforeEach(async () => {
//     [owner, user1, user2, admin, newDAO] = await ethers.getSigners();

//     // 1️⃣ Deploy AGUA Token
//     AguaToken = await ethers.getContractFactory("AguaToken");
//     aguaToken = await AguaToken.deploy("Agua Token", "AGUA");
//     await aguaToken.waitForDeployment();
//     const aguaTokenAddress = await aguaToken.getAddress();
//     console.log("AGUA Token deployed at:", aguaTokenAddress);

//     // Mint tokens to users
//     await aguaToken.mint(user1.address, ethers.parseEther("10000"));
//     await aguaToken.mint(user2.address, ethers.parseEther("10000"));
//     await aguaToken.mint(owner.address, ethers.parseEther("10000"));

//     // 2️⃣ Deploy Staking Contract
//     Staking = await ethers.getContractFactory("AguaStaking");
//     staking = await Staking.deploy(aguaTokenAddress);
//     await staking.waitForDeployment();
//     const stakingAddress = await staking.getAddress();
//     console.log("Staking deployed at:", stakingAddress);

//     // 3️⃣ Deploy DAO Contract
//     DAO = await ethers.getContractFactory("DAO");
//     dao = await DAO.deploy(
//       aguaTokenAddress, // AGUA
//       aguaTokenAddress, // SAG (test)
//       aguaTokenAddress, // SAU (test)
//       admin.address     // admin wallet
//     );
//     await dao.waitForDeployment();
//     const daoAddress = await dao.getAddress();
//     console.log("DAO deployed at:", daoAddress);

//     // Link DAO with Staking
//     await staking.setDAOAddress(daoAddress);
//     await staking.setAdminWallet(admin.address);

//     // ✅ Fund DAO with tokens and ETH
//     await aguaToken.transfer(daoAddress, ethers.parseEther("1000"));
//     await owner.sendTransaction({ to: daoAddress, value: ethers.parseEther("2") });
//     console.log("✅ DAO funded with 1000 AGUA & 2 ETH for treasury");

//     // Confirm balances
//     expect(await aguaToken.balanceOf(daoAddress)).to.equal(ethers.parseEther("1000"));
//   });

//   // --------------------------------------------------------------------
//   // 🔹 DAO UPGRADE TEST
//   // --------------------------------------------------------------------
//   it("should transfer ETH and all tokens to new DAO during upgrade", async function () {
//     const daoAddress = await dao.getAddress();

//     const ethBefore = await ethers.provider.getBalance(daoAddress);
//     const aguaBefore = await aguaToken.balanceOf(daoAddress);
//     console.log(`ETH before: ${ethers.formatEther(ethBefore)}, AGUA before: ${ethers.formatEther(aguaBefore)}`);

//     expect(aguaBefore).to.equal(ethers.parseEther("1000"));

//     // 1️⃣ User stakes tokens
//     const stakeAmount = ethers.parseEther("1000");
//     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user1).stake(stakeAmount);

//     // Allow quick proposal execution
//     await dao.connect(owner).setMinStakeDuration(1);

//     // 2️⃣ Create + vote proposal
//     await dao.connect(owner).createProposal(
//       "Upgrade DAO",
//       await staking.getAddress(),
//       ethers.parseEther("50"),
//       60
//     );

//     const proposalId = 1;
//     await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));
//     await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));

//     await network.provider.send("evm_increaseTime", [120]);
//     await network.provider.send("evm_mine");

//     console.log("✅ Proposal voting phase ended");

//     // 3️⃣ Deploy new DAO
//     const NewDAO = await ethers.getContractFactory("DAO");
//     const newDao = await NewDAO.deploy(
//       await aguaToken.getAddress(),
//       await aguaToken.getAddress(),
//       await aguaToken.getAddress(),
//       admin.address
//     );
//     await newDao.waitForDeployment();
//     const newDaoAddress = await newDao.getAddress();
//     console.log("New DAO deployed at:", newDaoAddress);

//     // 4️⃣ Perform upgrade
//     await expect(dao.connect(owner).upgradeDAO(newDaoAddress))
//       .to.emit(dao, "ContractUpgraded")
//       .withArgs(newDaoAddress);

//     console.log("✅ Upgrade executed, checking balances...");

//     const oldDaoAgua = await aguaToken.balanceOf(daoAddress);
//     const newDaoAgua = await aguaToken.balanceOf(newDaoAddress);
//     const newDaoEth = await ethers.provider.getBalance(newDaoAddress);

//     console.log(`Old DAO AGUA: ${ethers.formatEther(oldDaoAgua)}`);
//     console.log(`New DAO AGUA: ${ethers.formatEther(newDaoAgua)}`);
//     console.log(`New DAO ETH: ${ethers.formatEther(newDaoEth)}`);

//     expect(newDaoAgua).to.be.greaterThan(0n);
//     expect(newDaoEth).to.be.greaterThan(0n);
//     expect(oldDaoAgua).to.equal(0n);

//     console.log("✅ DAO upgraded and balances transferred successfully!");
//   });

//   // --------------------------------------------------------------------
//   // 🔹 reapproveForNewDAO FUNCTION TESTS
//   // --------------------------------------------------------------------
//   it("should revert if called by non-owner", async function () {
//     await aguaToken.transfer(await staking.getAddress(), ethers.parseEther("500"));
//     await expect(
//   staking.connect(user1).reapproveForNewDAO(await dao.getAddress())
// ).to.be.revertedWith("Ownable: caller is not the owner");
//   });

//   it("should revert if newDAO is zero address", async function () {
//     await expect(staking.reapproveForNewDAO(ethers.ZeroAddress)).to.be.revertedWith(
//       "Invalid new DAO address"
//     );
//   });

//   it("should revert if contract has zero tokens", async function () {
//     // Deploy new staking contract without tokens
//     const NewStaking = await Staking.deploy(await aguaToken.getAddress());
//     await NewStaking.waitForDeployment();

//     await expect(
//       NewStaking.reapproveForNewDAO(await newDAO.getAddress())
//     ).to.be.revertedWith("No tokens to approve");
//   });

//  it("should approve all treasury tokens to the new DAO", async function () {
//   const daoAddress = await newDAO.getAddress();

//   // 🔹 Transfer tokens to staking treasury before approving
//   await aguaToken.transfer(await staking.getAddress(), ethers.parseEther("500"));

//   const balance = await aguaToken.balanceOf(await staking.getAddress());
//   expect(balance).to.be.greaterThan(0n);

//   expect(await aguaToken.allowance(await staking.getAddress(), daoAddress)).to.equal(0n);

//   const tx = await staking.reapproveForNewDAO(daoAddress);
//   await expect(tx)
//     .to.emit(staking, "ReapprovedForNewDAO")
//     .withArgs(daoAddress, balance);

//   const newAllowance = await aguaToken.allowance(await staking.getAddress(), daoAddress);
//   expect(newAllowance).to.equal(balance);
// });

// it("should reset old allowance before approving", async function () {
//   const daoAddress = await newDAO.getAddress();

//   // 🔹 Again, ensure staking has tokens
//   await aguaToken.transfer(await staking.getAddress(), ethers.parseEther("300"));

//   // First approval
//   await staking.reapproveForNewDAO(daoAddress);

//   // Second approval should reset and reapprove
//   const tx = await staking.reapproveForNewDAO(daoAddress);
//   await tx.wait();

//   const finalAllowance = await aguaToken.allowance(await staking.getAddress(), daoAddress);
//   const balance = await aguaToken.balanceOf(await staking.getAddress());
//   expect(finalAllowance).to.equal(balance);
// });


//  it("should reset old allowance before approving", async function () {
//   const daoAddress = await newDAO.getAddress();

//   // Send tokens to staking contract (so it has something to approve)
//   await aguaToken.transfer(await staking.getAddress(), ethers.parseEther("500"));

//   // First approval
//   await staking.reapproveForNewDAO(daoAddress);

//   // Second approval (should reset and reapprove again)
//   const tx = await staking.reapproveForNewDAO(daoAddress);
//   await tx.wait();

//   const finalAllowance = await aguaToken.allowance(await staking.getAddress(), daoAddress);
//   expect(finalAllowance).to.equal(await aguaToken.balanceOf(await staking.getAddress()));
// });

// });
