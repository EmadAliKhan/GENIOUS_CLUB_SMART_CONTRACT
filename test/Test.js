const {
  time,
  loadFixture,
} = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { anyValue } = require("@nomicfoundation/hardhat-chai-matchers/withArgs");
const { expect } = require("chai");
const { ethers } = require("hardhat");

// describe("DAO testing : ", function () {
//   let dao, token, owner, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12;

//   // deployment
//   it("Deployment: ", async () => {
//     // Get the ContractFactory and Signers here.
//     [owner, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12] =
//       await ethers.getSigners();

//     const TOKEN = await ethers.getContractFactory("DAOToken");
//     token = await TOKEN.deploy(owner.address);

//     console.log("Token deployed to:", token.target);

//     const DAO = await ethers.getContractFactory("DAOVoting");
//     dao = await DAO.deploy(token.target, owner.address);

//     console.log("DAO deployed to:", dao.target);
//   });

//   it("Transfer tokens to users:", async () => {
//     await token.transfer(a1.address, ethers.parseEther("1000"));
//     await token.transfer(a2.address, ethers.parseEther("1000"));
//     await token.transfer(a3.address, ethers.parseEther("1000"));
//     await token.transfer(a4.address, ethers.parseEther("1000"));
//     await token.transfer(a5.address, ethers.parseEther("1000"));
//     await token.transfer(a6.address, ethers.parseEther("1000"));
//     await token.transfer(a7.address, ethers.parseEther("1000"));
//     await token.transfer(a8.address, ethers.parseEther("1000"));
//     await token.transfer(a9.address, ethers.parseEther("1000"));
//     await token.transfer(a10.address, ethers.parseEther("1000"));
//     await token.transfer(a11.address, ethers.parseEther("1000"));
//     await token.transfer(a12.address, ethers.parseEther("1000"));
//   });

//   it("Check token balances:", async () => {
//     // console.log(
//     //   (await token.balanceOf(a1.address)).toString(),
//     //   "tokens for a1"
//     // );

//     expect(await token.balanceOf(a1.address)).to.equal(
//       ethers.parseEther("1000")
//     );
//     expect(await token.balanceOf(a2.address)).to.equal(
//       ethers.parseEther("1000")
//     );
//     expect(await token.balanceOf(a3.address)).to.equal(
//       ethers.parseEther("1000")
//     );
//     expect(await token.balanceOf(a4.address)).to.equal(
//       ethers.parseEther("1000")
//     );
//     expect(await token.balanceOf(a5.address)).to.equal(
//       ethers.parseEther("1000")
//     );
//   });
//   // it("createProposal", async () => {
//   //   await dao.connect(owner).createProposal("Description of Proposal 1");
//   // });
//   // it("checkProposal", async () => {
//   //   const [a, b, c] = await dao.proposals(1);
//   //   console.log(a, b, c);
//   // });
//   // it("should allow token holders to vote once per proposal", async () => {
//   //   await dao.connect(a3).vote(1);
//   //   const proposal = await dao.proposals(1);
//   //   console.log("Vote count after a3 vote:", proposal.voteCount.toString());
//   //   await dao.connect(a2).vote(1);
//   //   const newproposal = await dao.proposals(1);
//   //   console.log("Vote count after a2 vote:", newproposal.voteCount.toString());

//   //   await dao.connect(a1).vote(1);
//   //   const anothernewproposal = await dao.proposals(1);
//   //   console.log(
//   //     "Vote count after a1 vote:",
//   //     anothernewproposal.voteCount.toString()
//   //   );
//   //   await dao.connect(a4).vote(1);
//   //   const yetanothernewproposal = await dao.proposals(1);
//   //   console.log(
//   //     "Vote count after a4 vote:",
//   //     yetanothernewproposal.voteCount.toString()
//   //   );
//   // });
//   // it("getVotes", async () => {
//   //   const votes = await dao.getVotes(1);
//   //   console.log("Votes for proposal 1:", votes.toString());
//   // });
//   // it("executeProposal", async () => {
//   //   await dao.connect(owner).executeProposal(1);
//   //   const proposal = await dao.proposals(1);
//   //   console.log("Proposal executed:", proposal.executed);
//   // });

//   //new Proposal
//   it("createProposal 2", async () => {
//     await dao.connect(owner).createProposal("Description of Proposal 2");
//   });
//   it("checkProposal", async () => {
//     const [a, b, c] = await dao.proposals(2);
//     console.log(a, b, c);
//   });
//   it("should allow token holders to vote once per proposal", async () => {
//     await dao.connect(a1).vote(2);
//     const proposal = await dao.proposals(2);
//     console.log("Vote count after a1 vote:", proposal.voteCount.toString());
//   });
// });
// describe("DAO testing", function () {
//   let dao, token, owner, a1, a6;

//   before(async () => {
//     [owner, a1, a6] = await ethers.getSigners();

//     const TOKEN = await ethers.getContractFactory("DAOToken");
//     token = await TOKEN.deploy(owner.address);

//     const DAO = await ethers.getContractFactory("DAOVoting");
//     dao = await DAO.deploy(token.target, owner.address);

//     await token.transfer(a6.address, ethers.parseEther("1000"));
//   });

//   it("should create a proposal and allow token holders to vote once", async () => {
//     await dao.connect(owner).createProposal("Proposal A");

//     // Fetch latest proposalCount
//     const id = await dao.proposalCount();
//     expect(id).to.equal(1); // Confirm that it's 1
//     console.log(id.toString(), "Proposal ID");
//   });
//   it("check proposal", async () => {
//     const proposal = await dao.proposals(1);
//     expect(proposal.description).to.equal("Proposal A");
//   });

//   it("should create a proposalB and allow token holders to vote once", async () => {
//     await dao.connect(owner).createProposal("Proposal B");

//     // Fetch latest proposalCount
//     const id = await dao.proposalCount();
//     expect(id).to.equal(2); // Confirm that it's 2
//     console.log(id.toString(), "Proposal ID");
//   });
//   it("check proposal", async () => {
//     const proposal = await dao.proposals(2);
//     expect(proposal.description).to.equal("Proposal B");
//   });
//   // it("vote on a proposal", async () => {
//   //   await dao.connect(a6).vote(2);
//   //   const proposal = await dao.proposals(2);
//   //   expect(proposal.voteCount).to.equal(ethers.parseEther("1000"));
//   //   console.log("Vote count after a5 vote:", proposal.voteCount.toString());
//   // });
//   it("should create a proposalC and allow token holders to vote once", async () => {
//     await dao.connect(owner).createProposal("Proposal C");

//     // Fetch latest proposalCount
//     const id = await dao.proposalCount();
//     expect(id).to.equal(3); // Confirm that it's 3
//     console.log(id.toString(), "Proposal ID");
//   });
//   it("check proposal", async () => {
//     const proposal = await dao.proposals(3);
//     expect(proposal.description).to.equal("Proposal C");
//   });
//   it("vote on a proposal", async () => {
//     await dao.connect(a6).vote(3);
//     const proposal = await dao.proposals(3);
//     expect(proposal.voteCount).to.equal(ethers.parseEther("1000"));
//     console.log("Vote count after a6 vote:", proposal.voteCount.toString());
//   });
// });

// describe("Dao Testing", function () {
//   let token, dao, timelock;
//   let owner, a1, a2;

//   before(async () => {
//     [owner, a1, a2] = await ethers.getSigners();

//     const TOKEN = await ethers.getContractFactory("DAOToken");
//     token = await TOKEN.deploy(owner.address);

//     const minDelay = 3600;
//     const proposers = [owner.address];
//     const executors = [owner.address];

//     const TimelockFactory = await ethers.getContractFactory(
//       "TimelockController"
//     );
//     timelock = await TimelockFactory.deploy(minDelay, proposers, executors);
//     await timelock.waitForDeployment();

//     const DAO = await ethers.getContractFactory("DAOVoting");
//     dao = await DAO.deploy(token.target, timelock.target, owner.address); // or use .address if needed

//     // Fund voters
//     await token.transfer(a1.address, ethers.parseEther("1000"));
//     await token.transfer(a2.address, ethers.parseEther("1000"));
//   });

//   it("should create a proposal", async () => {
//     await dao
//       .connect(owner)
//       .createProposal(
//         "Proposal 2",
//         a1.address,
//         0,
//         "0x",
//         ethers.encodeBytes32String("salt2")
//       );

//     const id = await dao.proposalCount();
//     expect(id).to.equal(1);
//     console.log("Proposal ID:", id.toString());
//   });
// });

// describe("PostHarvestNFT Testing", function () {
//   let nft, owner, a1, a2;

//   before(async () => {
//     [owner, a1, a2] = await ethers.getSigners();

//     const PostHarvestNFT = await ethers.getContractFactory("PostHarvestNFT");
//     nft = await PostHarvestNFT.deploy("https://myapi.com/metadata/");
//     await nft.waitForDeployment();
//   });

//   it("should deploy with correct baseURI", async () => {
//     const baseUri = await nft.tokenURI(1).catch(() => null); // TokenId not minted yet
//     expect(baseUri).to.equal(null); // because token 1 not minted yet
//   });

//   it("owner should mint NFTs", async () => {
//     await nft.connect(owner).mint(a1.address);
//     expect(await nft.ownerOf(1)).to.equal(a1.address);

//     await nft.connect(owner).mint(a2.address);
//     expect(await nft.ownerOf(2)).to.equal(a2.address);
//   });

//   it("non-owner should not be able to mint", async () => {
//     await expect(nft.connect(a1).mint(a1.address)).to.be
//       .revertedWithCustomError; // onlyOwner modifier revert
//   });

//   it("tokenURI should return correct metadata URL", async () => {
//     const uri1 = await nft.tokenURI(1);
//     expect(uri1).to.equal("https://myapi.com/metadata/1");

//     const uri2 = await nft.tokenURI(2);
//     expect(uri2).to.equal("https://myapi.com/metadata/2");
//   });

//   it("owner should update baseURI", async () => {
//     await nft.connect(owner).setBaseURI("https://newapi.com/data/");

//     const uri1 = await nft.tokenURI(1);
//     expect(uri1).to.equal("https://newapi.com/data/1");
//   });
// });

// describe("SimpleDAO - full flow", function () {
//   it("deploys token, creates proposal, votes, executes", async function () {
//     const [owner, alice, bob, recipient] = await ethers.getSigners();

//     // Deploy governance token (no args needed)
//     const Token = await ethers.getContractFactory("MyToken");
//     const token = await Token.deploy();
//     await token.waitForDeployment();

//     // Transfer tokens to voters
//     await token.transfer(alice.address, ethers.parseUnits("100", 18));
//     await token.transfer(bob.address, ethers.parseUnits("50", 18));

//     // ✅ Delegation required for ERC20Votes
//     await token.connect(alice).delegate(alice.address);
//     await token.connect(bob).delegate(bob.address);

//     // Deploy DAO with token address
//     const DAO = await ethers.getContractFactory("SimpleDAO");
//     const dao = await DAO.deploy(await token.getAddress());
//     await dao.waitForDeployment();

//     // Fund DAO with 1 ETH
//     await owner.sendTransaction({
//       to: await dao.getAddress(),
//       value: ethers.parseEther("1"),
//     });

//     // Alice creates proposal
//     const createTx = await dao
//       .connect(alice)
//       .createProposal(
//         recipient.address,
//         ethers.parseEther("0.5"),
//         "Pay bounty",
//         24 * 60 * 60
//       );
//     await createTx.wait();

//     const proposalId = 1; // first proposal

//     // Vote: Alice and Bob vote FOR
//     await dao.connect(alice).vote(proposalId, true);
//     await dao.connect(bob).vote(proposalId, true);

//     // Fast-forward time
//     await ethers.provider.send("evm_increaseTime", [24 * 60 * 60 + 1]);
//     await ethers.provider.send("evm_mine");

//     // Execute the proposal
//     const before = await ethers.provider.getBalance(recipient.address);
//     await dao.executeProposal(proposalId);
//     const after = await ethers.provider.getBalance(recipient.address);

//     expect(after - before).to.equal(ethers.parseEther("0.5"));

//     // Check executed flag
//     const p = await dao.getProposal(proposalId);
//     expect(p.executed).to.equal(true);
//   });

//   it("prevents double voting and non-token-holders from voting", async function () {
//     const [owner, alice, nonHolder] = await ethers.getSigners();

//     // Deploy governance token
//     const Token = await ethers.getContractFactory("MyToken");
//     const token = await Token.deploy();
//     await token.waitForDeployment();

//     // Deploy DAO
//     const DAO = await ethers.getContractFactory("SimpleDAO");
//     const dao = await DAO.deploy(await token.getAddress());
//     await dao.waitForDeployment();

//     // Transfer some tokens to Alice
//     await token.transfer(alice.address, ethers.parseUnits("10", 18));

//     // ✅ Delegate votes
//     await token.connect(alice).delegate(alice.address);

//     // Fund DAO
//     await owner.sendTransaction({
//       to: await dao.getAddress(),
//       value: ethers.parseEther("1"),
//     });

//     // Alice creates proposal
//     await dao
//       .connect(alice)
//       .createProposal(owner.address, ethers.parseEther("0.1"), "Test", 60);
//     const id = 1;

//     // nonHolder tries to vote -> should revert
//     await expect(dao.connect(nonHolder).vote(id, true)).to.be.revertedWith(
//       "No voting power"
//     );

//     // Alice votes
//     await dao.connect(alice).vote(id, true);

//     // Alice tries to vote again -> should revert
//     await expect(dao.connect(alice).vote(id, true)).to.be.revertedWith(
//       "Already voted"
//     );
//   });
// });

//FeeToken

// describe("DailyFeeToken", function () {
//   let DailyFeeToken, token, owner, admin, user;

//   beforeEach(async function () {
//     [owner, admin, user] = await ethers.getSigners();
//     DailyFeeToken = await ethers.getContractFactory("DailyFeeToken");
//     token = await DailyFeeToken.deploy(admin.address);
//     await token.waitForDeployment();
//   });

//   it("Should deploy with correct name and symbol", async function () {
//     expect(await token.name()).to.equal("DailyFeeToken");
//     expect(await token.symbol()).to.equal("DFT");
//   });

//   it("Should assign initial supply to admin", async function () {
//     const supply = await token.totalSupply();
//     const balance = await token.balanceOf(admin.address);
//     expect(balance).to.equal(supply);
//     expect(ethers.formatUnits(supply, 18)).to.equal("1000000.0");
//   });

//   it("Should store correct admin wallet", async function () {
//     expect(await token.adminWallet()).to.equal(admin.address);
//   });

//   it("Owner should be able to deduct fee", async function () {
//     // Transfer some tokens from admin -> user
//     await token
//       .connect(admin)
//       .transfer(user.address, ethers.parseUnits("100", 18));

//     // Deduct fee (owner calls)
//     await token
//       .connect(owner)
//       .deductFee(user.address, ethers.parseUnits("10", 18));

//     const userBalance = await token.balanceOf(user.address);
//     const adminBalance = await token.balanceOf(admin.address);

//     expect(userBalance).to.equal(ethers.parseUnits("90", 18));
//     expect(adminBalance).to.be.gt(ethers.parseUnits("999900", 18)); // admin ne extra fee bhi le li
//   });

//   it("Non-owner cannot deduct fee", async function () {
//     await expect(
//       token.connect(admin).deductFee(admin.address, ethers.parseUnits("1", 18))
//     ).to.be.revertedWith("Ownable: caller is not the owner");
//   });
// });

// describe("AutomaticAnnualFeeToken", function () {
//   let Token, token, owner, addr1, addr2, addr3, addr4, addr5;

//   beforeEach(async function () {
//     [owner, addr1, addr2, addr3, addr4, addr5] = await ethers.getSigners();

//     Token = await ethers.getContractFactory("AutomaticAnnualFeeToken");
//     token = await Token.deploy(ethers.parseUnits("1000", 18)); // initial supply = 1000 tokens
//     await token.waitForDeployment();
//   });

//   it("Admin 5 users ko token send kare aur 1 ghante baad sabki fee deduct ho jab koi transaction kare", async function () {
//     // Step 1: Admin 5 users ko tokens bhejta hai (yahan fee check nahi hogi)
//     await token.transfer(addr1.address, ethers.parseUnits("100", 18));
//     await token.transfer(addr2.address, ethers.parseUnits("100", 18));
//     await token.transfer(addr3.address, ethers.parseUnits("100", 18));
//     await token.transfer(addr4.address, ethers.parseUnits("100", 18));
//     await token.transfer(addr5.address, ethers.parseUnits("100", 18));

//     // Verify initial balances (sabko 100 tokens mile)
//     expect(await token.balanceOf(addr1.address)).to.equal(
//       ethers.parseUnits("100", 18)
//     );
//     expect(await token.balanceOf(addr5.address)).to.equal(
//       ethers.parseUnits("100", 18)
//     );

//     // Step 2: Blockchain time aage badhao (1 ghanta)
//     await ethers.provider.send("evm_increaseTime", [3600]); // 1 hour
//     await ethers.provider.send("evm_mine");

//     // Step 3: Ab koi bhi user transaction kare (addr1 -> addr2 ko 10 tokens bhejta hai)
//     await token
//       .connect(addr1)
//       .transfer(addr2.address, ethers.parseUnits("10", 18));

//     // Ab fee deduction trigger hogi for ALL users (jaise 10% ka cut)
//     const balance1 = await token.balanceOf(addr1.address);
//     const balance2 = await token.balanceOf(addr2.address);
//     const balance3 = await token.balanceOf(addr3.address);
//     const balance4 = await token.balanceOf(addr4.address);
//     const balance5 = await token.balanceOf(addr5.address);

//     console.log("Addr1 balance:", ethers.formatUnits(balance1, 18));
//     console.log("Addr2 balance:", ethers.formatUnits(balance2, 18));
//     console.log("Addr3 balance:", ethers.formatUnits(balance3, 18));
//     console.log("Addr4 balance:", ethers.formatUnits(balance4, 18));
//     console.log("Addr5 balance:", ethers.formatUnits(balance5, 18));

//     // Example expectation (agar 10% fee hai):
//     // - Addr1 initially 100 -> fee 10 cut hogi -> 90 bachega, usme se 10 transfer hua -> 80
//     expect(balance1).to.equal(ethers.parseUnits("80", 18));

//     // - Addr2 initially 100 -> fee 10 cut hogi -> 90, + 10 transfer receive -> 100
//     expect(balance2).to.equal(ethers.parseUnits("100", 18));

//     // - Baaki users (addr3, addr4, addr5) -> unka bhi 100 -> 90 bacha
//     expect(balance3).to.equal(ethers.parseUnits("90", 18));
//     expect(balance4).to.equal(ethers.parseUnits("90", 18));
//     expect(balance5).to.equal(ethers.parseUnits("90", 18));
//     time.increase(3600 * 24 * 365 + 1); // 1 year and 1 second
//   });
// });
// describe("MockToken", function () {
//   let Token, token, owner, addr1, addr2;

//   beforeEach(async function () {
//     [owner, addr1, addr2] = await ethers.getSigners();

//     // Deploy the MockToken
//     Token = await ethers.getContractFactory("MockToken");
//     token = await Token.deploy("Mock Token", "MCK", ethers.parseUnits("1000", 18));
//     await token.waitForDeployment();
//   });

//   it("Deployment sets correct name, symbol and supply", async function () {
//     expect(await token.name()).to.equal("Mock Token");
//     expect(await token.symbol()).to.equal("MCK");

//     const ownerBalance = await token.balanceOf(owner.address);
//     expect(ownerBalance).to.equal(ethers.parseUnits("1000", 18));
//   });

//   it("Owner can mint new tokens", async function () {
//     await token.mint(addr1.address, ethers.parseUnits("500", 18));
//     const balance = await token.balanceOf(addr1.address);
//     expect(balance).to.equal(ethers.parseUnits("500", 18));
//   });

//   it("Non-owner cannot mint tokens", async function () {
//     // Old OZ versions use a revert string, not a custom error
//     await expect(
//       token.connect(addr1).mint(addr2.address, ethers.parseUnits("100", 18))
//     ).to.be.reverted; // Just check revert without specifying error name
//   });

//   it("Transfer tokens between accounts", async function () {
//     // Owner -> addr1
//     await token.transfer(addr1.address, ethers.parseUnits("100", 18));
//     expect(await token.balanceOf(addr1.address)).to.equal(ethers.parseUnits("100", 18));

//     // addr1 -> addr2
//     await token.connect(addr1).transfer(addr2.address, ethers.parseUnits("50", 18));
//     expect(await token.balanceOf(addr2.address)).to.equal(ethers.parseUnits("50", 18));
//   });

//   it("Cannot transfer more than balance", async function () {
//     await expect(
//       token.connect(addr1).transfer(addr2.address, ethers.parseUnits("10", 18))
//     ).to.be.reverted; // Generic revert check (works across all OZ versions)
//   });
// });


// describe("🧠 SGTokenSale Full Test", function () {
//   let owner, user1;
//   let usdt, sale, sgt;

//   beforeEach(async function () {
//     [owner, user1] = await ethers.getSigners();

//     // 1️⃣ Deploy Mock USDT (6 decimals)
//     const MockUSDT = await ethers.getContractFactory("MockUSDT");
//     usdt = await MockUSDT.deploy();
//     await usdt.waitForDeployment();

//     // 2️⃣ Deploy SGTokenSale (it deploys its own SGToken)
//     const SGTokenSale = await ethers.getContractFactory("SGTokenSale");
//     sale = await SGTokenSale.deploy(await usdt.getAddress());
//     await sale.waitForDeployment();

//     const saleAddress = await sale.getAddress();
//     const tokenAddress = await sale.saleToken();

//     // 3️⃣ Attach to the auto-deployed SGToken
//     const SGToken = await ethers.getContractFactory("SGToken");
//     sgt = SGToken.attach(tokenAddress);

//     // Log addresses for clarity
//     console.log("USDT:", await usdt.getAddress());
//     console.log("Sale Contract:", saleAddress);
//     console.log("SGToken:", tokenAddress);

//     // 4️⃣ Send some USDT to user1
//     await usdt.transfer(user1.address, ethers.parseUnits("100", 6)); // 100 USDT
//   });

//   it("should allow user to buy SGToken using USDT", async function () {
//     const userUSDT = usdt.connect(user1);
//     const userSale = sale.connect(user1);

//     // Approve sale contract
//     const approveTx = await userUSDT.approve(await sale.getAddress(), ethers.parseUnits("10", 6));
//     await approveTx.wait();

//     // Buy package (10 USDT → 50 SGToken)
//     const buyTx = await userSale.buyPackage(ethers.parseUnits("10", 6));
//     await buyTx.wait();

//     // Check balances
//     const userSGTBalance = await sgt.balanceOf(user1.address);
//     const contractUSDTBalance = await usdt.balanceOf(await sale.getAddress());

//     // 10 USDT * rate(5) = 50 SGT → considering 18 decimals
//     expect(userSGTBalance).to.equal(ethers.parseUnits("50", 18));
//     expect(contractUSDTBalance).to.equal(ethers.parseUnits("10", 6));
//   });

//   it("should allow owner to withdraw collected USDT", async function () {
//     const userUSDT = usdt.connect(user1);
//     const userSale = sale.connect(user1);

//     // Approve & buy
//     await userUSDT.approve(await sale.getAddress(), ethers.parseUnits("5", 6));
//     await userSale.buyPackage(ethers.parseUnits("5", 6));

//     // Owner withdraws USDT
//     const before = await usdt.balanceOf(owner.address);
//     await sale.withdrawUSDT(owner.address, ethers.parseUnits("5", 6));
//     const after = await usdt.balanceOf(owner.address);

//     expect(after - before).to.equal(ethers.parseUnits("5", 6));
//   });
// });



// describe("TokenStaking", function () {
//   let owner, user;
//   let token, staking;

//   beforeEach(async () => {
//     [owner, user] = await ethers.getSigners();

//     // Deploy mock ERC20 token
//     const MockToken = await ethers.getContractFactory("ERC20Mock");
//     token = await MockToken.deploy(
//       "MockToken",
//       "MTK",
//       owner.address,
//       ethers.parseEther("1000000")
//     );

//     // Deploy staking contract
//     const TokenStaking = await ethers.getContractFactory("TokenStaking");
//     staking = await TokenStaking.deploy(await token.getAddress());

//     // Send some tokens to user
//     await token.transfer(user.address, ethers.parseEther("1000"));

//     // Approve staking contract
//     await token.connect(user).approve(await staking.getAddress(), ethers.parseEther("1000"));
//   });

//   // -------------------- TEST 1 --------------------
//   it("Should not allow staking less than 25 tokens", async () => {
//     const amount = ethers.parseEther("10"); // less than 25
//     await expect(staking.connect(user).stake(amount)).to.be.revertedWith(
//       "Minimum stake is 25 tokens"
//     );
//   });

//   // -------------------- TEST 2 --------------------
//   it("Should allow staking", async () => {
//     await staking.connect(user).stake(ethers.parseEther("100"));
//     const info = await staking.getStakeInfo(user.address);
//     expect(info.amount).to.equal(ethers.parseEther("100"));
//     expect(info.isStaked).to.equal(true);
//   });

//   // -------------------- TEST 3 --------------------
//   it("Should not allow withdraw before 6 months", async () => {
//     await staking.connect(user).stake(ethers.parseEther("100"));
//     await expect(staking.connect(user).withdraw()).to.be.revertedWith(
//       "Cannot withdraw before 6 months"
//     );
//   });

//   // -------------------- TEST 4 --------------------
//   it("Should give 6% reward after 6 months", async () => {
//     await staking.connect(user).stake(ethers.parseEther("100"));

//     // Move time forward 6 months (approx 181 days)
//     await ethers.provider.send("evm_increaseTime", [181 * 24 * 60 * 60]);
//     await ethers.provider.send("evm_mine", []);

//     const beforeBal = await token.balanceOf(user.address);
//     await staking.connect(user).withdraw();
//     const afterBal = await token.balanceOf(user.address);

//     // Calculate actual difference
//     const diff = afterBal - beforeBal;

//     // Expected: 100 + 6% = 106 tokens
//     const expected = ethers.parseEther("106");
//     // Allow minor rounding diff
//     expect(diff).to.be.closeTo(expected, ethers.parseEther("0.001"));
//   });

//   // -------------------- TEST 5 --------------------
//   it("Should give 12% reward after 1 year", async () => {
//     await staking.connect(user).stake(ethers.parseEther("100"));

//     // Move time forward 12 months (approx 366 days)
//     await ethers.provider.send("evm_increaseTime", [366 * 24 * 60 * 60]);
//     await ethers.provider.send("evm_mine", []);

//     const beforeBal = await token.balanceOf(user.address);
//     await staking.connect(user).withdraw();
//     const afterBal = await token.balanceOf(user.address);

//     const diff = afterBal - beforeBal;

//     // Expected: 100 + 12% = 112 tokens
//     const expected = ethers.parseEther("112");
//     expect(diff).to.be.closeTo(expected, ethers.parseEther("0.001"));
//   });

//   // -------------------- TEST 6 --------------------
//   it("Owner can do emergency unstake", async () => {
//     await staking.connect(user).stake(ethers.parseEther("100"));

//     // Owner forces unstake
//     await staking.connect(owner).emergencyUnstake(user.address);

//     const info = await staking.getStakeInfo(user.address);
//     expect(info.isStaked).to.equal(false);

//     // User should get full 100 tokens back
//     const bal = await token.balanceOf(user.address);
//     expect(Number(ethers.formatEther(bal)).toFixed(0)).to.equal("1000");
//   });
// });

// describe("TokenStaking Contract with DAO Integration", function () {
//   let owner, user, token, dao, staking;

//   beforeEach(async () => {
//     [owner, user] = await ethers.getSigners();

//     // 🧱 Deploy Mock ERC20 Token
//     const ERC20Mock = await ethers.getContractFactory("ERC20Mock");
//     token = await ERC20Mock.deploy(
//       "MockToken",
//       "MTK",
//       owner.address,
//       ethers.parseEther("1000000")
//     );
//     await token.waitForDeployment();

//     // 🧱 Deploy Mock DAO Contract
//     const DAOContract = await ethers.getContractFactory("DAOContract");
//     dao = await DAOContract.deploy(await token.getAddress());
//     await dao.waitForDeployment();

//     // 🧱 Deploy Staking Contract
//     const TokenStaking = await ethers.getContractFactory("TokenStakingWithDAO");
//     staking = await TokenStaking.deploy(await token.getAddress());
//     await staking.waitForDeployment();

//     // 🧱 Set DAO Address
//     await staking.setDAOAddress(await dao.getAddress());

//     // 🧱 Transfer and Approve Tokens for User
//     await token.transfer(user.address, ethers.parseEther("1000"));
//     await token.connect(user).approve(await staking.getAddress(), ethers.parseEther("1000"));
//   });

//   // 🧩 Test 1: Minimum stake limit
//   it("Should revert if user stakes less than 25 tokens", async () => {
//     await expect(staking.connect(user).stake(ethers.parseEther("10"))).to.be.revertedWith(
//       "Minimum stake is 25 tokens"
//     );
//   });

//   // 🧩 Test 2: Valid staking
//   it("Should allow valid staking and record data", async () => {
//     await staking.connect(user).stake(ethers.parseEther("100"));
//     const info = await staking.getStakeInfo(user.address);
//     expect(info.amount).to.equal(ethers.parseEther("100"));
//     expect(info.isStaked).to.be.true;
//   });

//   // 🧩 Test 3: DAO approval check after staking
//   it("Should approve DAO to use staked tokens", async () => {
//     await staking.connect(user).stake(ethers.parseEther("50"));
//     const allowance = await token.allowance(await staking.getAddress(), await dao.getAddress());
//     expect(allowance).to.equal(ethers.parseEther("50"));
//   });

//   // 🧩 Test 4: Withdraw before 6 months should fail
//   it("Should revert withdraw before 6 months", async () => {
//     await staking.connect(user).stake(ethers.parseEther("100"));
//     await expect(staking.connect(user).withdraw()).to.be.revertedWith("Wait 6 months");
//   });

//   // 🧩 Test 5: Withdraw after 6 months returns same tokens
//   it("Should allow withdraw after 6 months and return staked tokens", async () => {
//     await staking.connect(user).stake(ethers.parseEther("100"));

//     // Increase time by 6 months (181 days)
//     await ethers.provider.send("evm_increaseTime", [181 * 24 * 60 * 60]);
//     await ethers.provider.send("evm_mine");

//     const before = await token.balanceOf(user.address);
//     await staking.connect(user).withdraw();
//     const after = await token.balanceOf(user.address);

//     // ✅ User got 100 tokens back
//     const diff = after - before;
//     expect(Number(ethers.formatEther(diff)).toFixed(0)).to.equal("100");

//     const info = await staking.getStakeInfo(user.address);
//     expect(info.isStaked).to.be.false;
//   });

//   // 🧩 Test 6: Emergency unstake by owner
//   it("Should allow owner to emergency unstake user", async () => {
//     await staking.connect(user).stake(ethers.parseEther("200"));
//     await staking.connect(owner).emergencyUnstake(user.address);

//     const info = await staking.getStakeInfo(user.address);
//     expect(info.isStaked).to.be.false;

//     const allowance = await token.allowance(await staking.getAddress(), await dao.getAddress());
//     expect(allowance).to.equal(0);
//   });
// });


// working one
// describe("Agua DAO & Staking Integration", function () {
//   let owner, user1, user2, admin;
//   let AguaToken, aguaToken, Staking, staking, DAO, dao;

//   beforeEach(async () => {
//     [owner, user1, user2, admin] = await ethers.getSigners();

//     // 1️⃣ Deploy AGUA token
//     AguaToken = await ethers.getContractFactory("AguaToken");
//     aguaToken = await AguaToken.deploy("Agua Token", "AGUA");
//     await aguaToken.waitForDeployment();

//     // Mint tokens to users
//     await aguaToken.mint(user1.address, ethers.parseEther("1000"));
//     await aguaToken.mint(user2.address, ethers.parseEther("1000"));
//     await aguaToken.mint(owner.address, ethers.parseEther("10000"));

//     // 2️⃣ Deploy Staking Contract
//     Staking = await ethers.getContractFactory("AguaStaking");
//     staking = await Staking.deploy(await aguaToken.getAddress());
//     await staking.waitForDeployment();

//     // 3️⃣ Deploy DAO Contract
//     DAO = await ethers.getContractFactory("DAO");
//     dao = await DAO.deploy(
//       await aguaToken.getAddress(),
//       await aguaToken.getAddress(),
//       await aguaToken.getAddress(),
//       admin.address
//     );
//     await dao.waitForDeployment();

//     // 🔗 Link DAO with Staking
//     await staking.connect(owner).setDAOAddress(await dao.getAddress());
//     await staking.connect(owner).setAdminWallet(admin.address);

//     // ✅ Verify relationships
//     expect(await staking.daoAddress()).to.equal(await dao.getAddress());
//     expect(await staking.adminWallet()).to.equal(admin.address);
//   });

//   // ✅ Test 1: Stake works correctly
//   it("should allow user to stake tokens and record it", async () => {
//     const stakeAmount = ethers.parseEther("100");

//     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user1).stake(stakeAmount);

//     const stakeInfo = await staking.stakes(user1.address, 0);
//     expect(stakeInfo.amount).to.equal(stakeAmount);
//     expect(stakeInfo.isStaked).to.be.true;
//   });

//   // ✅ Test 2: Create proposal and vote if stake duration met
//   it("should create proposal and allow user to vote if stake duration met", async () => {
//     const stakeAmount = ethers.parseEther("100");

//     // User stakes
//     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user1).stake(stakeAmount);

//     // Admin sets minimum stake duration to 100 seconds
//     await dao.connect(owner).setMinStakeDuration(1);

//     // Simulate stake duration passing
//     await network.provider.send("evm_increaseTime", [101]);
//     await network.provider.send("evm_mine");

//     // Create proposal with 1 hour duration
//     await dao.connect(owner).createProposal(
//       "AGUA",
//       await staking.getAddress(),
//       ethers.parseEther("50"),
//       3600
//     );

//     const proposalId = 1; // ✅ Proposal IDs usually start from 0

//     // Approve tokens for voting
//     await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));

//     // Vote
//     await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));

//     const proposal = await dao.proposals(proposalId);
//     console.log(proposal);
//     expect(proposal.yesVotes).to.equal(ethers.parseEther("10"));
//   });

//   // // ✅ Test 3: Execute proposal after voting period ends
//   it("should execute proposal after voting ends", async () => {
//     const stakeAmount = ethers.parseEther("100");

//     // Stake
//     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user1).stake(stakeAmount);

//     // Admin sets min stake duration
//     await dao.connect(owner).setMinStakeDuration(1);

//     // Simulate stake duration passing
//     await network.provider.send("evm_increaseTime", [2]);
//     await network.provider.send("evm_mine");

//     // Create proposal (voting duration = 5 seconds)
//     await dao.connect(owner).createProposal(
//       "AGUA",
//       await staking.getAddress(),
//       ethers.parseEther("50"),
//       5
//     );

//     const proposalId = 1;

//     // Vote before time ends ✅
//     await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));
//     await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));

//     // Move time forward (voting period ends)
//     await network.provider.send("evm_increaseTime", [10]);
//     await network.provider.send("evm_mine");

//     // Fund DAO with tokens so it can execute
//     await aguaToken.connect(owner).transfer(await dao.getAddress(), ethers.parseEther("100"));

//     // Execute proposal ✅
//     await dao.connect(owner).executeProposal(proposalId);

//     const executedProposal = await dao.proposals(proposalId);
//     console.log(executedProposal);
//     expect(executedProposal.executed).to.be.true;
//   });
//   //✅ test 4 :should allow owner to deposit ETH and emit event
//   it("should allow owner to deposit ETH and emit event", async () => {
//     const depositAmount = ethers.parseEther("1"); // 1 ETH

//     await expect(
//       dao.connect(owner).depositMintingProfit({ value: depositAmount })
//     )
//       .to.emit(dao, "ProfitTransferredToTreasury")
//       .withArgs(depositAmount);
//   });
//    //✅ test 5 :should revert if non-owner tries to deposit
//    it("❌ should revert if non-owner tries to deposit", async () => {
//     const depositAmount = ethers.parseEther("0.5");

//     await expect(
//       dao.connect(user1).depositMintingProfit({ value: depositAmount })
//     ).to.be.revertedWith("Ownable: caller is not the owner");
//   });
//    //✅ test 6 :should revert if 0 ETH is sent
//   it("❌ should revert if 0 ETH is sent", async () => {
//     await expect(
//       dao.connect(owner).depositMintingProfit({ value: 0 })
//     ).to.be.revertedWith("No ETH sent");
//   });
//    // ✅ Test 7: Owner transfers tokens to admin
//   it("should allow owner to transfer tokens to admin", async () => {
//     // Send tokens to DAO first
//     await aguaToken.connect(owner).transfer(await dao.getAddress(), ethers.parseEther("200"));

//     const adminBalanceBefore = await aguaToken.balanceOf(admin.address);
//     const amount = ethers.parseEther("50");

//     await expect(dao.connect(owner).transferTokensToAdmin(await aguaToken.getAddress(), amount))
//       .to.emit(dao, "TokensTransferred")
//       .withArgs(await aguaToken.getAddress(), amount);

//     const adminBalanceAfter = await aguaToken.balanceOf(admin.address);
//     expect(adminBalanceAfter - adminBalanceBefore).to.equal(amount);
//   });
//     // ✅ Test 8: Should revert if non-owner tries to transfer
//   it("should revert if non-owner tries to transfer tokens", async () => {
//     const amount = ethers.parseEther("10");
//     await expect(
//       dao.connect(user1).transferTokensToAdmin(await aguaToken.getAddress(), amount)
//     ).to.be.revertedWith("Ownable: caller is not the owner");
//   });
//  // ✅ Test 9: Should revert if token address is invalid
//   it("should revert if invalid token address is passed", async () => {
//     const amount = ethers.parseEther("10");
//     await expect(
//       dao.connect(owner).transferTokensToAdmin(ethers.ZeroAddress, amount)
//     ).to.be.revertedWith("Invalid token");
//   });
//   //Test 10: Should revert if DAO has insufficient token balance
//   it("should revert if DAO has insufficient token balance", async () => {
//     const amount = ethers.parseEther("5000");
//     await expect(
//       dao.connect(owner).transferTokensToAdmin(await aguaToken.getAddress(), amount)
//     ).to.be.revertedWith("Insufficient balance");
//   });
//  // ✅ Test 11: Should return proposal voters correctly
// it("should return proposal voters list", async () => {
//   // Create proposal
//   await dao.connect(owner).setMinStakeDuration(1);
//   await dao.connect(owner).createProposal(
//     "AGUA",
//     await staking.getAddress(),
//     ethers.parseEther("50"),
//     3600
//   );

//   const proposalId = 1;

//   // ✅ Step 1: Stake tokens before voting
//   await aguaToken.connect(owner).transfer(user1.address, ethers.parseEther("100"));
//   await aguaToken.connect(user1).approve(await staking.getAddress(), ethers.parseEther("50"));
//   await staking.connect(user1).stake(ethers.parseEther("50"));

//   // ✅ Step 2: Approve DAO and vote
//   await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));
//   await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));

//   // ✅ Step 3: Verify voter list
//   const voters = await dao.getProposalVoters(proposalId);
//   console.log("Voters:", voters);
//   expect(voters.length).to.equal(1);
//   expect(voters[0]).to.equal(user1.address);
// });
// // ✅ Test 12: Should revert when fetching voters of invalid proposal ID
//   it("should revert when fetching voters of invalid proposal ID", async () => {
//     await expect(dao.getProposalVoters(999)).to.be.revertedWith("Invalid proposal ID");
//   });

//   // ✅ Test 13: Should return proposal details correctly
//   it("should return full proposal details", async () => {
//     await dao.connect(owner).createProposal(
//       "AGUA",
//       await staking.getAddress(),
//       ethers.parseEther("100"),
//       3600
//     );

//     const proposal = await dao.getProposal(1);
//     expect(proposal.tokenSymbol).to.equal("AGUA");
//     expect(proposal.stakingContract).to.equal(await staking.getAddress());
//     expect(proposal.requestedAmount).to.equal(ethers.parseEther("100"));
//   });
//    // ✅ Test 14: Should revert on invalid proposal ID in getProposal
//   it("should revert if invalid proposal ID is given", async () => {
//     await expect(dao.getProposal(999)).to.be.revertedWith("Invalid proposal ID");
//   });
//  // ✅ Test 15: Should allow owner to set min stake duration
//   it("should allow owner to set minimum stake duration", async () => {
//     await dao.connect(owner).setMinStakeDuration(200);
//     const duration = await dao.minStakeDuration();
//     expect(duration).to.equal(200);
//   });
//    // ✅ Test 16: Should revert if duration <= 0
//   it("should revert if duration is zero", async () => {
//     await expect(
//       dao.connect(owner).setMinStakeDuration(0)
//     ).to.be.revertedWith("Duration must be greater than zero");
//   });
// });

////working for previous contract
// describe("Agua DAO & Staking Integration", function () {
//   let owner, user1, user2, admin;
//   let AguaToken, aguaToken, Staking, staking, DAO, dao;

//   beforeEach(async () => {
//     [owner, user1, user2, admin] = await ethers.getSigners();

//     // 1️⃣ Deploy AGUA token
//     AguaToken = await ethers.getContractFactory("AguaToken");
//     aguaToken = await AguaToken.deploy("Agua Token", "AGUA");
//     await aguaToken.waitForDeployment();

//     // Mint tokens to users and owner
//     await aguaToken.mint(user1.address, ethers.parseEther("1000"));
//     await aguaToken.mint(user2.address, ethers.parseEther("1000"));
//     await aguaToken.mint(owner.address, ethers.parseEther("10000"));

//     // 2️⃣ Deploy Staking Contract
//     Staking = await ethers.getContractFactory("AguaStaking");
//     staking = await Staking.deploy(await aguaToken.getAddress());
//     await staking.waitForDeployment();

//     // 3️⃣ Deploy DAO Contract
//     DAO = await ethers.getContractFactory("DAO");
//     dao = await DAO.deploy(
//       await aguaToken.getAddress(),
//       await aguaToken.getAddress(),
//       await aguaToken.getAddress(),
//       admin.address
//     );
//     await dao.waitForDeployment();

//     // 🔗 Link DAO with Staking
//     await staking.connect(owner).setDAOAddress(await dao.getAddress());
//     await staking.connect(owner).setAdminWallet(admin.address);

//     // ✅ Verify relationships
//     expect(await staking.daoAddress()).to.equal(await dao.getAddress());
//     expect(await staking.adminWallet()).to.equal(admin.address);
//   });

//   // ✅ Test 1: Stake works correctly
//   it("should allow user to stake tokens and record it", async () => {
//     const stakeAmount = ethers.parseEther("100");

//     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user1).stake(stakeAmount);

//     const stakeInfo = await staking.stakes(user1.address, 0);
//     expect(stakeInfo.amount).to.equal(stakeAmount);
//     expect(stakeInfo.isStaked).to.be.true;
//   });

//   // ✅ Test 2: Create proposal and vote if stake duration met
//   it("should create proposal and allow user to vote if stake duration met", async () => {
//     const stakeAmount = ethers.parseEther("100");

//     // User stakes
//     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user1).stake(stakeAmount);

//     // Admin sets minimum stake duration to 1 second
//     await dao.connect(owner).setMinStakeDuration(1);

//     // Simulate time passing
//     await network.provider.send("evm_increaseTime", [2]);
//     await network.provider.send("evm_mine");

//     // Create proposal (1 hour duration)
//     await dao.connect(owner).createProposal(
//       "AGUA",
//       await staking.getAddress(),
//       ethers.parseEther("50"),
//       3600
//     );

//     const proposalId = 1; // Proposal IDs start from 1 in your DAO

//     // Approve tokens for voting
//     await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));

//     // Vote
//     await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));

//     const proposal = await dao.proposals(proposalId);
//     expect(proposal.yesVotes).to.equal(ethers.parseEther("10"));
//   });

//  // ✅ Test 3: Execute proposal after voting period ends
// it("should execute proposal after voting ends", async () => {
//   const stakeAmount = ethers.parseEther("100");

//   // Stake tokens
//   await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//   await staking.connect(user1).stake(stakeAmount);

//   // Set minimum stake duration
//   await dao.connect(owner).setMinStakeDuration(1);

//   // Fast-forward time to meet stake duration
//   await network.provider.send("evm_increaseTime", [2]);
//   await network.provider.send("evm_mine");

//   // Create proposal (voting = 5 seconds)
//   await dao.connect(owner).createProposal(
//     "AGUA",
//     await staking.getAddress(),
//     ethers.parseEther("50"),
//     5
//   );

//   const proposalId = 1;

//   // User votes
//   await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));
//   await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));

//   // Move time forward (voting period ends)
//   await network.provider.send("evm_increaseTime", [10]);
//   await network.provider.send("evm_mine");

//   // ✅ Fund the treasury (staking contract) instead of DAO
//   await aguaToken.connect(owner).transfer(await staking.getAddress(), ethers.parseEther("100"));

//   // Execute proposal (DAO will now pull from treasury)
//   await dao.connect(owner).executeProposal(proposalId);

//   // Verify it executed successfully
//   const executedProposal = await dao.proposals(proposalId);
//   expect(executedProposal.executed).to.be.true;
// });


//   // ✅ Test 4: Allow owner to deposit ETH and emit event
//   it("should allow owner to deposit ETH and emit event", async () => {
//     const depositAmount = ethers.parseEther("1");

//     await expect(
//       dao.connect(owner).depositMintingProfit({ value: depositAmount })
//     )
//       .to.emit(dao, "ProfitTransferredToTreasury")
//       .withArgs(depositAmount);
//   });

//   // ✅ Test 5: Revert if non-owner tries to deposit
//   it("should revert if non-owner tries to deposit", async () => {
//     const depositAmount = ethers.parseEther("0.5");

//     await expect(
//       dao.connect(user1).depositMintingProfit({ value: depositAmount })
//     ).to.be.revertedWith("Ownable: caller is not the owner");
//   });

//   // ✅ Test 6: Revert if 0 ETH sent
//   it("should revert if 0 ETH is sent", async () => {
//     await expect(
//       dao.connect(owner).depositMintingProfit({ value: 0 })
//     ).to.be.revertedWith("No ETH sent");
//   });

//   // ✅ Test 7: Owner transfers tokens to admin
//   it("should allow owner to transfer tokens to admin", async () => {
//     await aguaToken.connect(owner).transfer(await dao.getAddress(), ethers.parseEther("200"));
//     const adminBalanceBefore = await aguaToken.balanceOf(admin.address);
//     const amount = ethers.parseEther("50");

//     await expect(
//       dao.connect(owner).transferTokensToAdmin(await aguaToken.getAddress(), amount)
//     )
//       .to.emit(dao, "TokensTransferred")
//       .withArgs(await aguaToken.getAddress(), amount);

//     const adminBalanceAfter = await aguaToken.balanceOf(admin.address);
//     expect(adminBalanceAfter - adminBalanceBefore).to.equal(amount);
//   });

//   // ✅ Test 8: Revert if non-owner tries to transfer
//   it("should revert if non-owner tries to transfer tokens", async () => {
//     const amount = ethers.parseEther("10");
//     await expect(
//       dao.connect(user1).transferTokensToAdmin(await aguaToken.getAddress(), amount)
//     ).to.be.revertedWith("Ownable: caller is not the owner");
//   });

//   // ✅ Test 9: Revert if token address is invalid
//   it("should revert if invalid token address is passed", async () => {
//     const amount = ethers.parseEther("10");
//     await expect(
//       dao.connect(owner).transferTokensToAdmin(ethers.ZeroAddress, amount)
//     ).to.be.revertedWith("Invalid token");
//   });

//   // ✅ Test 10: Revert if DAO has insufficient token balance
//   it("should revert if DAO has insufficient token balance", async () => {
//     const amount = ethers.parseEther("5000");
//     await expect(
//       dao.connect(owner).transferTokensToAdmin(await aguaToken.getAddress(), amount)
//     ).to.be.revertedWith("Insufficient balance");
//   });

//   // ✅ Test 11: Return proposal voters correctly
//   it("should return proposal voters list", async () => {
//     await dao.connect(owner).setMinStakeDuration(1);
//     await dao.connect(owner).createProposal(
//       "AGUA",
//       await staking.getAddress(),
//       ethers.parseEther("50"),
//       3600
//     );

//     const proposalId = 1;

//     // Stake before voting
//     await aguaToken.connect(owner).transfer(user1.address, ethers.parseEther("100"));
//     await aguaToken.connect(user1).approve(await staking.getAddress(), ethers.parseEther("50"));
//     await staking.connect(user1).stake(ethers.parseEther("50"));

//     // Vote
//     await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));
//     await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));

//     const voters = await dao.getProposalVoters(proposalId);
//     expect(voters.length).to.equal(1);
//     expect(voters[0]).to.equal(user1.address);
//   });

//   // ✅ Test 12: Revert on invalid proposal ID in getProposalVoters
//   it("should revert when fetching voters of invalid proposal ID", async () => {
//     await expect(dao.getProposalVoters(999)).to.be.revertedWith("Invalid proposal ID");
//   });

//   // ✅ Test 13: Return full proposal details correctly
//   it("should return full proposal details", async () => {
//     await dao.connect(owner).createProposal(
//       "AGUA",
//       await staking.getAddress(),
//       ethers.parseEther("100"),
//       3600
//     );

//     const proposal = await dao.getProposal(1);
//     expect(proposal.tokenSymbol).to.equal("AGUA");
//     expect(proposal.stakingContract).to.equal(await staking.getAddress());
//     expect(proposal.requestedAmount).to.equal(ethers.parseEther("100"));
//   });

//   // ✅ Test 14: Revert on invalid proposal ID in getProposal
//   it("should revert if invalid proposal ID is given", async () => {
//     await expect(dao.getProposal(999)).to.be.revertedWith("Invalid proposal ID");
//   });

//   // ✅ Test 15: Allow owner to set min stake duration
//   it("should allow owner to set minimum stake duration", async () => {
//     await dao.connect(owner).setMinStakeDuration(200);
//     const duration = await dao.minStakeDuration();
//     expect(duration).to.equal(200);
//   });

//   // ✅ Test 16: Revert if duration <= 0
//   it("should revert if duration is zero", async () => {
//     await expect(dao.connect(owner).setMinStakeDuration(0))
//       .to.be.revertedWith("Duration must be greater than zero");
//   });
// });

describe("Agua DAO & Staking Integration", function () {
  let owner, user1, user2, admin, masterAdmin,user3,user4;
  let AguaToken, aguaToken, Staking, staking, DAO, dao;

  beforeEach(async () => {
    [owner, user1, user2,user3,user4, admin, masterAdmin] = await ethers.getSigners();

    // 1️⃣ Deploy AGUA token
    AguaToken = await ethers.getContractFactory("AguaToken");
    aguaToken = await AguaToken.deploy("Agua Token", "AGUA");
    await aguaToken.waitForDeployment();

    // Mint tokens to users and owner
    await aguaToken.mint(user1.address, ethers.parseEther("1000"));
    await aguaToken.mint(user2.address, ethers.parseEther("1000"));
    await aguaToken.mint(user3.address, ethers.parseEther("1000"));
    await aguaToken.mint(user4.address, ethers.parseEther("1000"));
    await aguaToken.mint(owner.address, ethers.parseEther("10000"));

    // 2️⃣ Deploy Staking Contract
    Staking = await ethers.getContractFactory("AguaStaking");
    staking = await Staking.deploy(await aguaToken.getAddress());
    await staking.waitForDeployment();

    // 3️⃣ Deploy DAO Contract
    DAO = await ethers.getContractFactory("DAO");
    dao = await DAO.deploy(
      await aguaToken.getAddress(),
      await aguaToken.getAddress(),
      await aguaToken.getAddress(),
      admin.address,
      masterAdmin.address
    );
    await dao.waitForDeployment();

    // 🔗 Link DAO with Staking
    await staking.connect(owner).setDAOAddress(await dao.getAddress());
    await staking.connect(owner).setAdminWallet(admin.address);

    // ✅ Verify relationships
    expect(await staking.daoAddress()).to.equal(await dao.getAddress());
    expect(await staking.adminWallet()).to.equal(admin.address);
  });

  // ✅ Test 1: Stake works correctly
  it("should allow user to stake tokens and record it", async () => {
    const stakeAmount1 = ethers.parseEther("100");
    const stakeAmount2 = ethers.parseEther("10");
    const stakeAmount3 = ethers.parseEther("20");
    const stakeAmount4 = ethers.parseEther("5");

    await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount1);
    await staking.connect(user1).stake(stakeAmount1);
    await aguaToken.connect(user2).approve(await staking.getAddress(), stakeAmount2);
    await staking.connect(user2).stake(stakeAmount2);
    await aguaToken.connect(user3).approve(await staking.getAddress(), stakeAmount3);
    await staking.connect(user3).stake(stakeAmount3);
    await aguaToken.connect(user4).approve(await staking.getAddress(), stakeAmount4);
    await staking.connect(user4).stake(stakeAmount4);
    //getting stake info for single user
    const stakesUser1 = await staking.getStakesByUser(user1.address);
    console.log("Stakes for User1:", stakesUser1);
    //only giving addresses of stakers
    // const getAllStakers = await staking.getAllStakers();
    // console.log("All Stakers:", getAllStakers);
    const allStakingDetail = await staking.getAllStakingDetails();
    console.log("All Staking Details:", allStakingDetail);
    const activeStakers = await staking.connect(owner).getAllActiveStakes();
    console.log("Active Stakers:", activeStakers);
    const transferToAdmin = await staking.transferTokens(user1.address,stakeAmount2);
    console.log("Transfer to Admin:", transferToAdmin);
    // const stakeInfo = await staking.stakes(user1.address, 0);
    // console.log("Stake Info:", stakeInfo);
    // expect(stakeInfo.amount).to.equal(stakeAmount);
    // expect(stakeInfo.isStaked).to.be.true;
   const total = await staking.getTotalBalance();
   console.log("Total Balance:", total);
  });

  // ✅ Test 2: Create proposal and vote if stake duration met
  it("should create proposal and allow user to vote if stake duration met", async () => {
    const stakeAmount1 = ethers.parseEther("100");
    const stakeAmount2 = ethers.parseEther("500");
    const stakeAmount3 = ethers.parseEther("600");

    // User stakes
    await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount1);
    await staking.connect(user1).stake(stakeAmount1);
    await aguaToken.connect(user2).approve(await staking.getAddress(), stakeAmount2);
    await staking.connect(user2).stake(stakeAmount2);
    await aguaToken.connect(user3).approve(await staking.getAddress(), stakeAmount3);
    await staking.connect(user3).stake(stakeAmount3);

    // Admin sets minimum stake duration to 1 second
    await dao.connect(owner).setMinStakeDuration(1);

    // Simulate time passing
    await network.provider.send("evm_increaseTime", [2]);
    await network.provider.send("evm_mine");

    // Create proposal (1 hour duration)
    await dao.connect(owner).createProposal(
      "AGUA",
      await staking.getAddress(),
      "Dao Testing Proposal",
      ethers.parseEther("50"),
      5
    );
let withdrawAmount = ethers.parseEther("50");
    const proposalId = 1; // Proposal IDs start from 1
const proposalFetch = await dao.getProposal(proposalId);
    console.log("ProposalFetch:", proposalFetch);
       await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));
    await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));

       await aguaToken.connect(user2).approve(await dao.getAddress(), ethers.parseEther("10"));
    await dao.connect(user2).vote(proposalId, true, ethers.parseEther("10"));
    
    const depositingMintingProfit = await dao.depositMintingProfit({value: ethers.parseEther("30")})
  const daoBalance=await dao.getContractBalances();
  console.log("depositingMintingProfit",depositingMintingProfit)
  console.log("DAO Contract Balances (ETH, AGUA):", daoBalance);
    //     // Move time forward (voting period ends)
    await network.provider.send("evm_increaseTime", [10]);
    await network.provider.send("evm_mine");
  await dao.connect(owner).executeProposal(proposalId)
  const getProposalVoters = await dao.getProposalVoters(proposalId)
  console.log("Proposal Voters:", getProposalVoters);
  const getSingleVoterInfo = await dao.getVoterInfo(proposalId,user1.address)
  console.log("Single Voter Info:", getSingleVoterInfo);

  const allVotersWithTotalVotes=await dao.getAllVotersWithTotalVotes()
  console.log("All Voters With Total Votes:", allVotersWithTotalVotes);

  const totalUnlockedTokens = await staking.getTotalUnlockedTokens()
  console.log("Total Unlocked Tokens:", totalUnlockedTokens);
  const proposalExecutedBefore = await staking.isProposalExecuted(proposalId)
  console.log("Proposal Executed:", proposalExecutedBefore);
  const adminWalletBalanceBefore = await aguaToken.balanceOf(admin.address);
  console.log("Admin Wallet Balance Before Withdraw:", adminWalletBalanceBefore);
  const adminWithdraw= await staking.connect(admin).adminWithdraw(withdrawAmount,proposalId);
    console.log("Admin Withdraw:", adminWithdraw);
    const proposalExecutedAfter = await staking.isProposalExecuted(proposalId)
    console.log("Proposal Executed After Withdraw:", proposalExecutedAfter);
    const unlockedTokensAfterWithdraw = await staking.getTotalUnlockedTokens()
    console.log("Total Unlocked Tokens After Withdraw:", unlockedTokensAfterWithdraw);
    const adminWalletBalance = await aguaToken.balanceOf(admin.address);
    console.log("Admin Wallet Balance After Withdraw:", adminWalletBalance);
    // expect(proposal.yesVotes).to.equal(ethers.parseEther("10"));
  });

// //   // ✅ Test 3: Execute proposal after voting period ends
//   it("should execute proposal after voting ends", async () => {
//     const stakeAmount = ethers.parseEther("100");

//     // Stake tokens
//     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user1).stake(stakeAmount);

//     // Set minimum stake duration
//     await dao.connect(owner).setMinStakeDuration(1);

//     // Fast-forward time to meet stake duration
//     await network.provider.send("evm_increaseTime", [2]);
//     await network.provider.send("evm_mine");

//     // Create proposal (voting = 5 seconds)
//     await dao.connect(owner).createProposal(
//       "AGUA",
//       await staking.getAddress(),
//       "Dao StartUp",
//       ethers.parseEther("50"),
//       5
//     );

//     const proposalId = 1;

//     // User votes
//     await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));
//     await dao.connect(user1).vote(proposalId, true, ethers.parseEther("10"));
//     const contractBalance = await dao.getContractBalances();
//  console.log("Contract balances (ETH, AGUA):", contractBalance);
//     // Move time forward (voting period ends)
//     await network.provider.send("evm_increaseTime", [10]);
//     await network.provider.send("evm_mine");

//     // Fund the treasury (staking contract)
//     await aguaToken.connect(owner).transfer(await staking.getAddress(), ethers.parseEther("100"));
// let totalUnlockTokens;
//  totalUnlockTokens = await staking.getTotalUnlockedTokens();
//  console.log("Total unlocked tokens Before Execution:", totalUnlockTokens);
//     // Execute proposal
//     await dao.connect(owner).executeProposal(proposalId);
//     const adminBalanceBefore = await aguaToken.balanceOf(admin.address);
//     console.log("Admin balance before withdraw:", adminBalanceBefore.toString());
//   const stakingBalanceBefore = await aguaToken.balanceOf(await staking.getAddress());
//   console.log("Staking balance before withdraw:", stakingBalanceBefore.toString());
//   const withdrawAmount = ethers.parseEther("50");
//    totalUnlockTokens = await staking.getTotalUnlockedTokens();
//    console.log("Total unlocked tokens Before Withdraw:", totalUnlockTokens);
//     await staking.connect(admin).adminWithdraw(withdrawAmount,proposalId);
//     totalUnlockTokens = await staking.getTotalUnlockedTokens();
//     console.log("Total unlocked tokens After Withdraw:", totalUnlockTokens);
//     // await staking.connect(admin).adminWithdraw(withdrawAmount,proposalId);
//    const executed= await staking.connect(admin).isProposalExecuted(proposalId)
//    console.log("Proposal executed status:",executed)
//     const adminBalanceAfter = await aguaToken.balanceOf(admin.address);
//     console.log("Admin balance after withdraw:", adminBalanceAfter.toString());
//   const stakingBalanceAfter = await aguaToken.balanceOf(await staking.getAddress());
//   console.log("Staking balance after withdraw:", stakingBalanceAfter.toString());
//   // ✅ Checks
//   expect(adminBalanceAfter - adminBalanceBefore).to.equal(withdrawAmount);
//   expect(stakingBalanceBefore - stakingBalanceAfter).to.equal(withdrawAmount);
//     // Verify execution
//     const executedProposal = await dao.proposals(proposalId);
//     expect(executedProposal.executed).to.be.true;
//   });
it("should allow master admin to propose, vote and execute withdrawal", async () => {
  const transferAmount = ethers.parseEther("100");

  // 1️⃣ Deposit ETH into DAO
  await dao.connect(owner).depositMintingProfit({ value: transferAmount });

  const [contractETHBalance, contractAGUABalance] = await dao.getContractBalances();
  console.log("Contract balances (ETH, AGUA):", contractETHBalance.toString(), contractAGUABalance.toString());

  // 2️⃣ Define co-admins
  const coAdmins = [user1.address, user2.address];

  // 3️⃣ Master admin proposes withdrawal
  await dao.connect(masterAdmin).proposeWithdrawal(transferAmount, coAdmins);

  let allWithdrawalProposals = await dao.getAllWithdrawalProposals();
  console.log("All withdrawal proposals:", allWithdrawalProposals);

  // 4️⃣ Check hasVotedWithdraw before voting
  let user1Voted = await dao.hasVotedWithdraw(1, user1.address);
  let user2Voted = await dao.hasVotedWithdraw(1, user2.address);
  console.log("Has user1 voted?", user1Voted);
  console.log("Has user2 voted?", user2Voted);

  // 5️⃣ Co-admins vote
  await dao.connect(user1).voteWithdrawal(1, false);
  await dao.connect(user2).voteWithdrawal(1, false);

  // 6️⃣ Check hasVotedWithdraw after voting
  user1Voted = await dao.hasVotedWithdraw(1, user1.address);
  user2Voted = await dao.hasVotedWithdraw(1, user2.address);
  console.log("Has user1 voted after voting?", user1Voted);
  console.log("Has user2 voted after voting?", user2Voted);
  voterInfoWithdrawl = await dao.getWithdrawalVoterInfo(1,user1.address);
  console.log("Withdrawal voter info for user1:", voterInfoWithdrawl);
  // 7️⃣ Execute withdrawal
  const masterInitialBalance = await ethers.provider.getBalance(masterAdmin.address);
  console.log("Master admin initial balance:", masterInitialBalance.toString());

  await dao.connect(masterAdmin).executeWithdrawal(1);

  const masterFinalBalance = await ethers.provider.getBalance(masterAdmin.address);
  console.log("Master admin final balance:", masterFinalBalance.toString());

  // 8️⃣ Check votes and executed status
  const withdrawalVotes = await dao.getWithdrawalVotes(1);
  console.log("Withdrawal votes for proposal 1:", withdrawalVotes);
  expect(withdrawalVotes.executed).to.equal(true);
});


//   // it("should return correct stake info for single user", async () => {
//   //   const stakeAmount = ethers.parseEther("100");
//   //       await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//   //   await staking.connect(user1).stake(stakeAmount);
//   //       await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//   //   await staking.connect(user1).stake(stakeAmount);
//   //       await aguaToken.connect(user2).approve(await staking.getAddress(), stakeAmount);
//   //   await staking.connect(user2).stake(stakeAmount);
//   //   const [totalAmount, earliestStart] = await staking.getStakeInfo(user1.address);
//   //   expect(totalAmount).to.equal(stakeAmount * 2n);
//   //   console.log("Earliest start time:", earliestStart.toString());
//   //   console.log("Total staked amount:", totalAmount.toString());
//   //   expect(earliestStart).to.be.gt(0);
//   // });

//   it("should return correct stake info for single user", async () => {
//     const stakeAmount = ethers.parseEther("100");
//     // User1 stakes twice
//     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user1).stake(stakeAmount);
//     await aguaToken.connect(user1).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user1).stake(stakeAmount);

//     // User2 stakes once (doesn't affect user1)
//     await aguaToken.connect(user2).approve(await staking.getAddress(), stakeAmount);
//     await staking.connect(user2).stake(stakeAmount);

//     // Fetch stake info
//     const [totalAmount, earliestStart] = await staking.getStakeInfo(user1.address);

//     console.log("Earliest start time:", earliestStart.toString());
//     console.log("Total staked amount:", totalAmount.toString());

//     expect(totalAmount).to.equal(stakeAmount * 2n); // 2 stakes
//     expect(earliestStart).to.be.gt(0);
// });

// it("should allow user to withdraw after 6 months with default reward", async () => {
//     const amount = ethers.parseEther("100"); // BigInt in ethers v6

//     // Approve and stake
//     await aguaToken.connect(user1).approve(await staking.getAddress(), amount);
//     await staking.connect(user1).stake(amount);
//     await aguaToken.connect(user2).approve(await staking.getAddress(), amount);
//     await staking.connect(user2).stake(amount);

//     // Increase time by 6 months + 1 day
//     await ethers.provider.send("evm_increaseTime", [181 * 24 * 60 * 60 + 86400]);
//     await ethers.provider.send("evm_mine");

//     const balanceBefore = await aguaToken.balanceOf(user1.address);
  
//     // Withdraw
//     await staking.connect(user1).withdraw(0);

//     const balanceAfter = await aguaToken.balanceOf(user1.address);

//     console.log("Balance before withdraw:", balanceBefore.toString());
//     console.log("Balance after withdraw:", balanceAfter.toString());

//     const expectedReward = (amount * 6n) / 100n; // ✅ BigInt math
//     console.log("Expected reward:", expectedReward.toString());

//     expect(balanceAfter - balanceBefore).to.equal(amount + expectedReward);
// });
// it("should allow user to withdraw after 5 minutes with default reward", async () => {
//     const amount = ethers.parseEther("100");

//     // Approve & stake
//     await aguaToken.connect(user1).approve(await staking.getAddress(), amount);
//     await staking.connect(user1).stake(amount);
//     await aguaToken.connect(user2).approve(await staking.getAddress(), amount);
//     await staking.connect(user2).stake(amount);

//     // Increase time by 5 minutes + 1 second
//    const time = await ethers.provider.send("evm_increaseTime", [6 * 60 + 5]);
//     await ethers.provider.send("evm_mine");
//   console.log("Time increased by:", time);
//     const balanceBefore = await aguaToken.balanceOf(user1.address);
//   console.log("Balance before withdraw:", balanceBefore.toString());
//     // Withdraw
//     await staking.connect(user1).withdraw(0);

//     const balanceAfter = await aguaToken.balanceOf(user1.address);
//   console.log("Balance after withdraw:", balanceAfter.toString());
//     // const expectedReward = (amount * 6n) / 100n; // 6% reward

//     // expect(balanceAfter - balanceBefore).to.equal(amount + expectedReward);
// });

//  it("should revert if user tries to withdraw before 6 months without manual reward", async () => {
//     const amount = ethers.parseEther("50");

//     await aguaToken.connect(user1).approve(await staking.getAddress(), amount);
//     await staking.connect(user1).stake(amount);

//     await expect(
//       staking.connect(user1).withdraw(0)
//     ).to.be.revertedWith("Cannot withdraw before 6 months");
//   });
// it("should allow user to withdraw with manual reward set by owner", async () => {
//     const amount = ethers.parseEther("200"); // BigInt in ethers v6

//     // Stake
//     await aguaToken.connect(user2).approve(await staking.getAddress(), amount);
//     await staking.connect(user2).stake(amount);
//     // Stake
//     await aguaToken.connect(user1).approve(await staking.getAddress(), amount);
//     await staking.connect(user1).stake(amount);

//     // Owner sets manual reward 50%
//     await staking.connect(owner).setManualRewardForUser(user2.address, 50);

//     // Increase time by 6 months + 1 day
//     await ethers.provider.send("evm_increaseTime", [181 * 24 * 60 * 60 + 86400]);
//     await ethers.provider.send("evm_mine");


//     const balanceBefore = await aguaToken.balanceOf(user2.address);

//     // Withdraw
//     await staking.connect(user2).withdraw(0);

//     const balanceAfter = await aguaToken.balanceOf(user2.address);
//   console.log("Balance after withdraw:", balanceAfter.toString());
//     // ✅ BigInt arithmetic for manual reward
//     const expectedReward = (amount * 50n) / 100n;
//   console.log("Expected reward:", expectedReward.toString());
//     expect(balanceAfter - balanceBefore).to.equal(amount + expectedReward);
// });
// it("should allow user to withdraw after 12 months with default reward", async () => {
//     const amount = ethers.parseEther("100"); // BigInt in ethers v6

//     // Approve and stake
//     await aguaToken.connect(user1).approve(await staking.getAddress(), amount);
//     await staking.connect(user1).stake(amount);
//     await aguaToken.connect(user2).approve(await staking.getAddress(), amount);
//     await staking.connect(user2).stake(amount);

//     // Increase time by 12 months + 1 day
//     await ethers.provider.send("evm_increaseTime", [366 * 24 * 60 * 60 + 86400]);
//     await ethers.provider.send("evm_mine");

//     const balanceBefore = await aguaToken.balanceOf(user1.address);
  
//     // Withdraw
//     await staking.connect(user1).withdraw(0);

//     const balanceAfter = await aguaToken.balanceOf(user1.address);

//     console.log("Balance before withdraw:", balanceBefore.toString());
//     console.log("Balance after withdraw:", balanceAfter.toString());

//     const expectedReward = (amount * 12n) / 100n; // ✅ BigInt math
//     console.log("Expected reward:", expectedReward.toString());

//     expect(balanceAfter - balanceBefore).to.equal(amount + expectedReward);
// });



// // ✅ Test 3.1: Revert if non-admin tries to call adminWithdraw
// it("should revert if non-admin tries to call adminWithdraw", async () => {
//   const withdrawAmount = ethers.parseEther("10");

//   // Fund staking contract (so failure is due to authorization, not balance)
//   await aguaToken.connect(owner).transfer(await staking.getAddress(), ethers.parseEther("100"));

//   // Set admin wallet
//   await staking.connect(owner).setAdminWallet(admin.address);

//   // Non-admin tries to withdraw
//   await expect(
//     staking.connect(user1).adminWithdraw(withdrawAmount)
//   ).to.be.revertedWith("Not authorized");
// });

//   // ✅ Test 4: Allow owner to deposit ETH and emit event
//   it("should allow owner to deposit ETH and emit event", async () => {
//     const depositAmount = ethers.parseEther("1");

//     await expect(
//       dao.connect(owner).depositMintingProfit({ value: depositAmount })
//     )
//       .to.emit(dao, "ProfitTransferredToTreasury")
//       .withArgs(depositAmount);
//   });

//   // ✅ Test 5: Revert if non-owner tries to deposit
//   it("should revert if non-owner tries to deposit", async () => {
//     const depositAmount = ethers.parseEther("0.5");

//     await expect(
//       dao.connect(user1).depositMintingProfit({ value: depositAmount })
//     ).to.be.revertedWith("Ownable: caller is not the owner");
//   });

//   // ✅ Test 6: Revert if 0 ETH sent
//   it("should revert if 0 ETH is sent", async () => {
//     await expect(
//       dao.connect(owner).depositMintingProfit({ value: 0 })
//     ).to.be.revertedWith("No ETH sent");
//   });

//   // ✅ Test 7: Owner transfers tokens to admin
//   it("should allow owner to transfer tokens to admin", async () => {
//   await aguaToken.connect(owner).transfer(await dao.getAddress(), ethers.parseEther("200"));
//   const adminBalanceBefore = await aguaToken.balanceOf(admin.address);
//   const amount = ethers.parseEther("50");

//   await expect(
//     dao.connect(owner).transferTokensToAdmin(await aguaToken.getAddress(), amount)
//   )
//     .to.emit(dao, "TokensTransferred")
//     .withArgs(await aguaToken.getAddress(), amount);

//   const adminBalanceAfter = await aguaToken.balanceOf(admin.address);

//   // ✅ Use native BigInt arithmetic
//   expect(adminBalanceAfter - adminBalanceBefore).to.equal(amount);
// });


//   // ✅ Test 8: Revert if non-owner tries to transfer
//   it("should revert if non-owner tries to transfer tokens", async () => {
//     const amount = ethers.parseEther("10");
//     await expect(
//       dao.connect(user1).transferTokensToAdmin(await aguaToken.getAddress(), amount)
//     ).to.be.revertedWith("Ownable: caller is not the owner");
//   });

//   // ✅ Test 9: Revert if token address is invalid
//   it("should revert if invalid token address is passed", async () => {
//     const amount = ethers.parseEther("10");
//     await expect(
//       dao.connect(owner).transferTokensToAdmin(ethers.ZeroAddress, amount)
//     ).to.be.revertedWith("Invalid token");
//   });

//   // ✅ Test 10: Revert if DAO has insufficient token balance
//   it("should revert if DAO has insufficient token balance", async () => {
//     const amount = ethers.parseEther("5000");
//     await expect(
//       dao.connect(owner).transferTokensToAdmin(await aguaToken.getAddress(), amount)
//     ).to.be.revertedWith("Insufficient balance");
//   });

//   // ✅ Test 11: Return proposal voters correctly
  // it("should return proposal voters list", async () => {
  //   await dao.connect(owner).setMinStakeDuration(1);
  //   await dao.connect(owner).createProposal(
  //     "AGUA",
  //     await staking.getAddress(),
  //     "Agua Dao",
  //     ethers.parseEther("50"),
  //     3600
  //   );

  //   const proposalId = 1;

  //   // Stake before voting
  //   await aguaToken.connect(owner).transfer(user1.address, ethers.parseEther("100"));
  //   await aguaToken.connect(user1).approve(await staking.getAddress(), ethers.parseEther("50"));
  //   await staking.connect(user1).stake(ethers.parseEther("50"));
  //   await aguaToken.connect(user2).approve(await staking.getAddress(), ethers.parseEther("50"));
  //   await staking.connect(user2).stake(ethers.parseEther("50"));

  //   // Vote
  //   await aguaToken.connect(user1).approve(await dao.getAddress(), ethers.parseEther("10"));
  //   await dao.connect(user1).vote(proposalId, false, ethers.parseEther("10"));
  //   await aguaToken.connect(user2).approve(await dao.getAddress(), ethers.parseEther("10"));
  //   await dao.connect(user2).vote(proposalId, false, ethers.parseEther("10"));

  //   const voters = await dao.getProposalVoters(proposalId);
  //   const votersData= await dao.getAllVotersWithTotalVotes();
  //   console.log("votersData",votersData);
  //   expect(voters.length).to.equal(2);
  //   expect(voters[0]).to.equal(user1.address);
  //       // await dao.connect(owner).executeProposal(proposalId);

  // });

//   // ✅ Test 12: Revert on invalid proposal ID in getProposalVoters
//   it("should revert when fetching voters of invalid proposal ID", async () => {
//     await expect(dao.getProposalVoters(999)).to.be.revertedWith("Invalid proposal ID");
//   });

//   // ✅ Test 13: Return full proposal details correctly
//   it("should return full proposal details", async () => {
//     await dao.connect(owner).createProposal(
//       "AGUA",
//       await staking.getAddress(),
//       ethers.parseEther("100"),
//       3600
//     );

//     const proposal = await dao.getProposal(1);
//     expect(proposal.tokenSymbol).to.equal("AGUA");
//     expect(proposal.stakingContract).to.equal(await staking.getAddress());
//     expect(proposal.requestedAmount).to.equal(ethers.parseEther("100"));
//   });

//   // ✅ Test 14: Revert on invalid proposal ID in getProposal
//   it("should revert if invalid proposal ID is given", async () => {
//     await expect(dao.getProposal(999)).to.be.revertedWith("Invalid proposal ID");
//   });

//   // ✅ Test 15: Allow owner to set min stake duration
//   it("should allow owner to set minimum stake duration", async () => {
//     await dao.connect(owner).setMinStakeDuration(200);
//     const duration = await dao.minStakeDuration();
//     expect(duration).to.equal(200);
//   });

//   // ✅ Test 16: Revert if duration <= 0
//   it("should revert if duration is zero", async () => {
//     await expect(dao.connect(owner).setMinStakeDuration(0))
//       .to.be.revertedWith("Duration must be greater than zero");
//   });
});
