// const { expect } = require("chai");
// const { ethers } = require("hardhat");

// describe("Gold Token Contract", function () {
//   let Gold, gold;
//   let owner, addr1, addr2,addr3;

//   const initialSupply = ethers.parseUnits("1000000", 18); // 1,000,000 tokens

//   beforeEach(async function () {
//     [owner, addr1, addr2,addr3] = await ethers.getSigners();

//     const GoldFactory = await ethers.getContractFactory("GoldToken");
//     gold = await GoldFactory.deploy(); // constructor params
//     // await tin.deployed();
//   });

//   // -------------------------------
//   // Deployment Tests
//   // -------------------------------
//   it("Should set the right admin", async function () {
//     expect(await gold.admin()).to.equal(owner.address);
//   });

//   it("Should assign the total supply to admin", async function () {
//     const ownerBalance = await gold.balanceOf(owner.address);
//     console.log("Owner Address:", owner.address);
//     console.log("user1 Address:", addr1.address);
//     console.log("user2 Address:", addr2.address);
//     console.log("user3 Address:", addr3.address);
//     console.log("Owner balance:", ownerBalance.toString());
//     expect(ownerBalance).to.equal(initialSupply);
//   });

// //   it("Should set name and symbol correctly", async function () {
// //     expect(await gold.name()).to.equal("Gold");
// //     expect(await gold.symbol()).to.equal("SAU");
// //   });

//   // -------------------------------
//   // Transfer Tests
//   // -------------------------------
// it("Should transfer tokens between accounts", async function () {
//   const amount = ethers.parseUnits("500", 18);

//   // Transfer 500 tokens to addr1
//   await gold.transfer(addr1.address, amount);

//   // Check balance
//   const addr1Balance = await gold.balanceOf(addr1.address);
//   console.log("Addr1 balance:", addr1Balance.toString());

//   // Should be exactly 500 SAU
//   expect(addr1Balance).to.equal(amount);
// });
// it("should add and remove from whiteListed", async function () {
//   await gold.updateLastFeeTimestamp(addr1.address);
//   const userInfo = await gold.getUserInfo(addr1.address);
//   console.log("User info:", userInfo);
//   // Add addr1 to whitelist
//   await gold.transfer(addr1.address, ethers.parseUnits("500", 18));
//   await gold.whiteListUser(addr1.address);
//   expect(await gold.whiteListed(addr1.address)).to.equal(true);
//    console.log("Detail of whitelisted users",await gold.getWhitelistedUsers());
//   // Check addr2 (should not be whitelisted)
//   let isWhite = await gold.whiteListed(addr2.address);
//   console.log("addr2 whitelisted:", isWhite); // expected false

//   // Remove addr1
//   await gold.removeWhitelist(addr1.address);
//   expect(await gold.whiteListed(addr1.address)).to.equal(false);

//   // addr2 should still be false
//   isWhite = await gold.whiteListed(addr2.address);
//   console.log("addr2 whitelisted after remove:", isWhite); // still false

// });


// //  it("Whitelisted user should never pay monthly fee even after 1 min", async function () {
  
// //   // Admin sends tokens to addr1
// //   await gold.transfer(addr1.address, ethers.parseUnits("500", 18));
  
// //   // Whitelist user
// //   await gold.whiteListUser(addr1.address);
// //   expect(await gold.whiteListed(addr1.address)).to.equal(true);

// //   const beforeBalance = await gold.balanceOf(addr1.address);

// //   // Increase time by 61 sec
// //   await network.provider.send("evm_increaseTime", [61]);
// //   await network.provider.send("evm_mine");

// //   // Trigger monthly fee
// //   await gold.connect(addr1).transfer(owner.address, 0);

// //   const afterBalance = await gold.balanceOf(addr1.address);

// //   // Balance should remain same
// //   expect(afterBalance).to.equal(beforeBalance);

// // });



// //   it("Should fail if sender doesn’t have enough tokens", async function () {
// //     await expect(
// //       gold.connect(addr1).transfer(addr2.address, ethers.parseUnits("1", 18))
// //     ).to.be.revertedWith("Insufficient balance");
// //   });

//   // -------------------------------
//   // Approval and transferFrom Tests
//   // -------------------------------
// //   it("Should approve and transferFrom correctly", async function () {
// //     await gold.approve(addr1.address, ethers.parseUnits("50", 18));
// //     await gold.connect(addr1).transferFrom(
// //       owner.address,
// //       addr2.address,
// //       ethers.parseUnits("50", 18)
// //     );

// //     const addr2Balance = await gold.balanceOf(addr2.address);
// //     console.log("Addr2 balance:", addr2Balance.toString());
// //     expect(addr2Balance).to.equal(ethers.parseUnits("50", 18));
// //   });

//   // -------------------------------
//   // Mint & Burn Tests (Admin Only)
//   // -------------------------------
// //   it("Admin can mint tokens", async function () {
// //     await gold.mint(addr1.address, ethers.parseUnits("1000", 18));
// //     const addr1Balance = await gold.balanceOf(addr1.address);
// //     console.log("Addr1 balance after mint:", addr1Balance.toString());
// //     expect(addr1Balance).to.equal(ethers.parseUnits("1000", 18));
// //   });

// //   it("Non-admin cannot mint tokens", async function () {
// //     await expect(
// //       gold.connect(addr1).mint(addr1.address, ethers.parseUnits("100", 18))
// //     ).to.be.revertedWith("Only admin can call this");
// //   });

// //  it("Admin can burn tokens", async function () {
// //     const burnAmount = ethers.parseUnits("1000", 18); // bigint
// //     await gold.burn(owner.address, burnAmount);

// //     const ownerBalance = await gold.balanceOf(owner.address);
// //     console.log("Owner balance after burn:", ownerBalance.toString());

// //     // Ethers v6: parseUnits returns bigint, subtraction with - operator
// //     expect(ownerBalance).to.equal(initialSupply - burnAmount);
// // });


//   // -------------------------------
//   // Monthly Fee Tests
//   // -------------------------------
// // it("Should deduct monthly fee after 30 days", async function () {
// //     const transferAmount = ethers.parseUnits("1200", 18); // bigint
// //     const fee = ethers.parseUnits("1", 18); // calculated fee

// //     // Transfer some tokens to addr1
// //     await gold.transfer(addr1.address, transferAmount);

// //     // Increase blockchain time by 31 days
// //     await ethers.provider.send("evm_increaseTime", [60]);
// //     await ethers.provider.send("evm_mine", []);

// //     // Trigger fee deduction by doing a dummy transfer
// //     await gold.connect(addr1).transfer(addr2.address, ethers.parseUnits("0", 18));

// //     // Check addr1 balance after fee deduction
// //     const addr1Balance = await gold.balanceOf(addr1.address);
// //     console.log("Addr1 balance after fee deduction:", addr1Balance.toString());
// //     expect(addr1Balance).to.equal(transferAmount - fee);

// //     // Check admin (owner) balance after fee
// //     const adminBalance = await gold.balanceOf(owner.address);
// //     console.log("Owner balance after fee deduction:", adminBalance.toString());
// //     expect(adminBalance).to.equal(initialSupply - transferAmount + fee);
// // });


// //  it("Should not deduct fee before 1 min", async function () {
// //     const transferAmount = ethers.parseUnits("1200", 18);

// //     // Transfer some tokens to addr1
// //     await gold.transfer(addr1.address, transferAmount);

// //     // Increase time by 30 seconds only (less than 1 min)
// //     await ethers.provider.send("evm_increaseTime", [30]);
// //     await ethers.provider.send("evm_mine", []);

// //     // Trigger fee check via a dummy transfer
// //     await gold.connect(addr1).transfer(addr2.address, ethers.parseUnits("0", 18));

// //     // Balance should remain the same
// //     const addr1Balance = await gold.balanceOf(addr1.address);
// //     console.log("Addr1 balance after no fee deduction:", addr1Balance.toString());
// //     expect(addr1Balance).to.equal(transferAmount);
// // });


// });

const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GoldToken Contract", function () {
  let gold;
  let owner, addr1, addr2, addr3;

  const initialSupply = 1_000_000n * 10n ** 18n; // BigInt

  beforeEach(async function () {
    [owner, addr1, addr2, addr3] = await ethers.getSigners();
    const GoldFactory = await ethers.getContractFactory("GoldToken");
    gold = await GoldFactory.deploy();
  });

  // -------------------------------
  // Deployment Tests
  // -------------------------------
  it("Should set the right admin", async function () {
    expect(await gold.admin()).to.equal(owner.address);
  });

  it("Should assign the total supply to admin", async function () {
    const ownerBalance = await gold.balanceOf(owner.address);
    expect(ownerBalance).to.equal(initialSupply);
  });

  it("Should transfer tokens between accounts", async function () {
    const amount = 500n * 10n ** 18n;

    await gold.transfer(addr1.address, amount);

    const addr1Balance = await gold.balanceOf(addr1.address);
    expect(addr1Balance).to.equal(amount);
  });

  // -------------------------------
  // Whitelist Tests
  // -------------------------------
  it("should add and remove from whitelist", async function () {
    const timestamp = BigInt(Math.floor(Date.now() / 1000));
    
    // Add addr1 to whitelist
    await gold.whiteListUser(addr1.address, timestamp);
    expect(await gold.whiteListed(addr1.address)).to.equal(true);

    let whitelistedUsers = await gold.getWhitelistedUsers();
    expect(whitelistedUsers[0][0]).to.equal(addr1.address); // first array = users

    // addr2 should not be whitelisted
    expect(await gold.whiteListed(addr2.address)).to.equal(false);

    // Remove addr1
    await gold.removeWhitelist(addr1.address);
    expect(await gold.whiteListed(addr1.address)).to.equal(false);
    expect(await gold.whiteListed(addr2.address)).to.equal(false);
  });

  // -------------------------------
  // Mint & Burn Tests (Admin Only)
  // -------------------------------
  it("Admin can mint tokens", async function () {
    const mintAmount = 1000n * 10n ** 18n;
    await gold.mint(addr1.address, mintAmount);
    const addr1Balance = await gold.balanceOf(addr1.address);
    expect(addr1Balance).to.equal(mintAmount);
  });

  it("Non-admin cannot mint tokens", async function () {
    const mintAmount = 100n * 10n ** 18n;
    await expect(
      gold.connect(addr1).mint(addr1.address, mintAmount)
    ).to.be.revertedWith("Only admin can call this");
  });

  it("Admin can burn tokens", async function () {
    const burnAmount = 1000n * 10n ** 18n;
    await gold.burn(owner.address, burnAmount);
    const ownerBalance = await gold.balanceOf(owner.address);
    expect(ownerBalance).to.equal(initialSupply - burnAmount);
  });

  // -------------------------------
  // Monthly Fee Tests
  // -------------------------------
  it("Whitelisted user should never pay monthly fee", async function () {
    const transferAmount = 500n * 10n ** 18n;
    await gold.transfer(addr1.address, transferAmount);

    const timestamp = BigInt(Math.floor(Date.now() / 1000));
    console.log("Timestamp:", timestamp);
    
    await gold.whiteListUser(addr1.address, timestamp);
    expect(await gold.whiteListed(addr1.address)).to.equal(true);
    
    const beforeBalance = await gold.balanceOf(addr1.address);

    // Increase time by 61 seconds
    await ethers.provider.send("evm_increaseTime", [61]);
    await ethers.provider.send("evm_mine", []);

    // Trigger fee by dummy transfer
    await gold.connect(addr1).transfer(owner.address, 0);

    const afterBalance = await gold.balanceOf(addr1.address);
    expect(afterBalance).to.equal(beforeBalance);
  });

  // it("Non-whitelisted user should pay monthly fee after interval", async function () {
  //   const transferAmount = 1000n * 10n ** 18n;
  //   await gold.transfer(addr1.address, transferAmount);

  //   const feePerInterval = transferAmount / 1200n; // as per MONTHLY_FEE_NUMERATOR/DENOMINATOR

  //   // Increase time by 61 seconds
  //   await ethers.provider.send("evm_increaseTime", [61]);
  //   await ethers.provider.send("evm_mine", []);

  //   // Trigger fee
  //   await gold.connect(addr1).transfer(owner.address, 0);

  //   const addr1Balance = await gold.balanceOf(addr1.address);
  //   const ownerBalance = await gold.balanceOf(owner.address);

  //   expect(addr1Balance).to.equal(transferAmount - feePerInterval);
  //   expect(ownerBalance).to.equal(initialSupply - transferAmount + feePerInterval);
  // });
});
