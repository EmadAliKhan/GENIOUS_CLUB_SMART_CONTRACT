const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GoldToken", function () {
  let GoldToken, token, owner, user1, user2,user3;

  beforeEach(async () => {
    [owner, user1, user2,user3] = await ethers.getSigners();
    GoldToken = await ethers.getContractFactory("GoldToken");
    token = await GoldToken.deploy();
    await token.waitForDeployment();
  });

  it("should deploy with correct initial supply", async () => {
    const total = await token.totalSupply();
    expect(total).to.equal(ethers.parseEther("1000000"));
  });

  it("should allow transfer and apply fee logic", async () => {
    await token.transfer(user1.address, ethers.parseEther("100"));
    expect(await token.balanceOf(user1.address)).to.equal(ethers.parseEther("100"));
        await ethers.provider.send("evm_increaseTime", [61]);
    await ethers.provider.send("evm_mine", []);
    let totalFees;
   totalFees = await token.calculatePotentialMonthlyFee(user1.address);
   console.log("Total Fees after 61 seconds:", totalFees);
    await ethers.provider.send("evm_increaseTime", [121]);
    await ethers.provider.send("evm_mine", []);
    totalFees = await token.calculatePotentialMonthlyFee(user1.address);
    console.log("Total Fees after 121 seconds:", totalFees);
    await token.transfer(user1.address, ethers.parseEther("10"));
  });

  it("should whitelist a user and skip fees", async () => {
        await token.transfer(user1.address, ethers.parseEther("100"));
        expect(await token.balanceOf(user1.address)).to.equal(ethers.parseEther("100"));
    await token.whiteListUser(user1.address);
    const isWhite = await token.whiteListed(user1.address);
    console.log("isWhiteListed",isWhite)
    expect(isWhite).to.equal(true);
        await token.transfer(user1.address, ethers.parseEther("10"));
  });

//   it("should not deduct fee if user is whitelisted", async () => {
//     await token.transfer(user1.address, ethers.parseEther("100"));
//     await token.whiteListUser(user1.address);

//     await ethers.provider.send("evm_increaseTime", [61]);
//     await ethers.provider.send("evm_mine", []);

//     const before = await token.balanceOf(user1.address);
//     await token.transfer(user2.address, 1);
//     const after = await token.balanceOf(user1.address);

//     // expect(after).to.equal(before.sub(1));
//     expect(after).to.equal(before - 1n);
//   });
// it("should not deduct fee if user is whitelisted", async () => {
//   await token.transfer(user2.address, ethers.parseEther("100"));
//   console.log("user2Address",user2.address)
//   console.log("user3Address",user3.address)
//     await token.whiteListUser(user2.address);
//   const isWhite = await token.whiteListed(user2.address);
//     console.log("isWhiteListed",isWhite)

//   await ethers.provider.send("evm_increaseTime", [61]);
//   await ethers.provider.send("evm_mine", []);

//   const before = await token.balanceOf(user2.address);
//     console.log("Before transfer user1:", ethers.formatEther(before));
//   const feeTranfer = await token.transfer(user3.address, ethers.parseEther("2"));
// //   console.log("Fee Transfer of User", feeTranfer)
//   const after = await token.balanceOf(user3.address);
//   console.log("after transfer for user3", ethers.formatEther(after));
//     const afterUser2 = await token.balanceOf(user2.address);
//   console.log("after transfer for user2", ethers.formatEther(afterUser2));

// //   expect(after).to.equal(before - 1n);
// });

//   it("should deduct fee from non-whitelisted users", async () => {
//     await token.transfer(user1.address, ethers.parseEther("120"));

//     await ethers.provider.send("evm_increaseTime", [61]);
//     await ethers.provider.send("evm_mine", []);

//     const before = await token.balanceOf(user1.address);
//     await token.transfer(user2.address, 1);
//     const after = await token.balanceOf(user1.address);

//     // expect(after).to.be.below(before.sub(1));
//     expect(after).to.be.lessThan(before - 1n);
//   });
// it("should deduct fee from non-whitelisted users", async () => {
//   await token.transfer(user1.address, ethers.parseEther("120"));

//   await ethers.provider.send("evm_increaseTime", [61]);
//   await ethers.provider.send("evm_mine", []);

//   const before = await token.balanceOf(user1.address);
//   await token.transfer(user2.address, 1);
//   const after = await token.balanceOf(user1.address);

//   expect(after).to.be.lessThan(before - 1n);
// });

//   it("should allow admin to mint", async () => {
//     await token.mint(user1.address, ethers.parseEther("50"));
//     expect(await token.balanceOf(user1.address)).to.equal(ethers.parseEther("50"));
//   });

//   it("should allow admin to burn", async () => {
//     await token.transfer(user1.address, ethers.parseEther("100"));
//     await token.burn(user1.address, ethers.parseEther("20"));
//     expect(await token.balanceOf(user1.address)).to.equal(ethers.parseEther("80"));
//   });

//   it("should prevent non-admin from minting", async () => {
//     await expect(
//       token.connect(user1).mint(user2.address, 100)
//     ).to.be.revertedWith("Only admin can call this");
//   });

//   it("should change admin correctly", async () => {
//     await token.changeAdmin(user1.address);
//     expect(await token.admin()).to.equal(user1.address);
//   });
});